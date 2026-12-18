# AI model inventory, grounding strategy, and corpus

Every claim below is tied directly to the current Sea Scroll server and client codebase (`server/aiRouter.ts`, `server/bibleRoutes.ts`, `server/replit_integrations/chat/routes.ts`, `server/replit_integrations/auth/routes.ts`, `server/verseSelection.ts`, `server/notificationTranslation.ts`, `server/helloaoBibleService.ts`, and `server/amharicBibleService.ts`).

## 1. Model inventory

Sea Scroll uses **three LLM endpoints** and **zero specialized non-LLM AI models**:

| Model ID | Client & provider path | Exact Sea Scroll callers | Parameters in code | Why chosen (from code & git history) |
|---|---|---|---|---|
| `gpt-5-mini` | `openaiClient` (`server/aiRouter.ts`, `server/replit_integrations/auth/routes.ts`) via Replit OpenAI-compatible proxy (`AI_INTEGRATIONS_OPENAI_BASE_URL`) | 1) Signed-in & guest English chat (`POST /api/conversations/:id/messages`, `POST /api/chat/guest`)<br>2) English Verse Insight (same chat message route)<br>3) English Book Synopsis + follow-up (`POST /api/bible/book-synopsis`)<br>4) English Discussion follow-up (`POST /api/conversations/:id/follow-up`)<br>5) Custom tradition classifier (`POST /api/user/tradition/classify`) | Chat: `stream: true`, `max_completion_tokens: 2048`, `reasoning_effort: "minimal"`, no `temperature`.<br>Synopsis: `800` + `400` tokens, `reasoning_effort: "minimal"`.<br>Follow-up: `600` tokens, `reasoning_effort: "minimal"`.<br>Classifier: `response_format: { type: "json_object" }`, `max_completion_tokens: 400`, `reasoning_effort: "minimal"`. | Commit `7c8e6e0c` migrated away from retired `gpt-4o-mini` to `gpt-5-mini`. `reasoning_effort: "minimal"` prevents GPT-5 reasoning overhead from stalling or returning empty short completions. |
| `gpt-5` | `openaiClient` (`server/aiRouter.ts`, `server/verseSelection.ts`) via Replit OpenAI-compatible proxy | 1) English Smart Search (`POST /api/bible/smart-search`)<br>2) Weekly Verse of the Week selector (`selectVerseOfTheWeek` in `server/verseSelection.ts`) | Smart Search: `max_completion_tokens: 2000`, `reasoning_effort: "minimal"`.<br>Weekly verse: JSON prompt; falls back to 32-verse hardcoded WEB array on error. | Commit `7c8e6e0c` migrated away from retired `gpt-4o` to `gpt-5` for heavier structured JSON intent classification and verse selection. |
| `gemini-2.5-flash` | 1) Direct REST fetch to `${AI_INTEGRATIONS_GEMINI_BASE_URL}/models/gemini-2.5-flash:{generateContent\|streamGenerateContent}` (`server/aiRouter.ts`)<br>2) `openaiClient` with `model: "gemini-2.5-flash"` (`server/notificationTranslation.ts`) | 1) Amharic (`ETH`, `AMPROT`) chat & guest chat<br>2) Amharic Smart Search<br>3) Amharic Book Synopsis + follow-up<br>4) Amharic Discussion follow-up<br>5) Non-English push notification translation (`translateNotificationToLanguage`) | Chat: `maxOutputTokens: 1024`, `temperature: 0`, `thinkingConfig: { thinkingBudget: 0 }`.<br>Smart Search: `maxOutputTokens: 2048`, `temperature: 0.7`, `thinkingBudget: 0`.<br>Synopsis: `1200` + `400` tokens, `temperature: 0.7`, `thinkingBudget: 0`.<br>Notification translation: `temperature: 0.3`, `response_format: { type: "json_object" }`. | Routed specifically for `NON_ENGLISH_TRANSLATIONS = new Set(["ETH", "AMPROT"])` and multi-language push notifications (Amharic Ge'ez script quality and speed, with `thinkingBudget: 0` to keep first-token latency low). |

### AI model categories explicitly **(not built)**
- **Embedding models:** `(not built)` — no embedding calls, vector columns, or vector database (`pgvector`, Pinecone, etc.).
- **Reranking / retrieval models:** `(not built)`.
- **Fine-tuned or custom theological models:** `(not built)`.
- **Speech-to-text / text-to-speech models:** `(not built)` — Prayer Timer plays 10 pre-recorded static music tracks, not TTS.
- **Dedicated moderation / crisis-classification models:** `(not built)` — no OpenAI Moderation API or safety classifier is called.
- **Image generation in Sea Scroll:** Generic Replit image-generation scaffolding exists in `server/replit_integrations/`, but no Sea Scroll screen or route calls it (flagged in `README.md`).

## 2. Grounding strategy: how the LLM is guided

Sea Scroll uses **prompt-and-context grounding only — not RAG**. How each AI feature is grounded in code:

| Feature | Grounding technique used | What is sent to the model | What is NOT done |
|---|---|---|---|
| **Pastor/Father Brett Chat** (`server/replit_integrations/chat/routes.ts`) | System persona prompt + tradition instruction (`getTraditionInstruction`) + language instruction (`getMultilingualInstruction`) + raw conversation history | System prompt (`SYSTEM_PROMPT_BASE` or `SYSTEM_PROMPT_AMHARIC_BASE`), optional tradition block (`Catholic`, `Orthodox`, `Protestant`, `Other`), and all prior `messages` rows for that `conversationId` (or just the 1 message for `/api/chat/guest`). | No scripture retrieval before answering; no commentary lookup; no user notes or reading history injected; no post-generation verse check. |
| **Verse Insight** (`client/src/components/bible-reader.tsx` → `/api/conversations/:id/messages`) | **Direct passage injection** (the only feature that passes verified scripture text into the prompt) | The client embeds the exact selected verse text, verse reference, and translation code inside the user message (`Please explain ... "{{selectedVerseText}}" Reference: {{verseReference}} ({{translation}})`). | Only the selected verse(s) are sent — surrounding chapter context, cross-references, and commentaries are not retrieved. |
| **Smart Search** (`server/bibleRoutes.ts`) | Schema-constrained zero-shot prompt (`SMART_SEARCH_PROMPT`) + 66-book ID lookup table in the prompt | User query string + JSON schema for 6 result types (`verse`, `topic`, `question`, `book`, `character`, `word_study`) + hardcoded `Genesis=1 ... Revelation=66` ID map. | Does **not** search the Bible corpus or database before calling `gpt-5` / `gemini-2.5-flash`. Generated previews and verse references are returned straight to the UI without verifying they exist. |
| **Book Synopsis & Follow-up** (`server/bibleRoutes.ts`) | Role prompt (`synopsisSystemPrompt` + `followUpSystemPrompt`) | Book name + optional Amharic language instruction. | Does not retrieve book introductions, chapter summaries, or canon metadata. |
| **Custom Tradition Classifier** (`server/replit_integrations/auth/routes.ts`) | Strict JSON classification prompt (`response_format: { type: "json_object" }`) + server schema validation | User's free-text tradition description (max 200 chars). Server validates category (`isValidCategory`) and persona (`isValidPersonaTitle`) with safe defaults (`other`, `Pastor`). | No external denomination database lookup. |
| **Weekly Verse Selector** (`server/verseSelection.ts`) | Rotating theme prompt (8 themes based on week-of-year) + hardcoded fallback | Theme string + JSON format rules requesting World English Bible (WEB) text. Falls back to a 32-verse hardcoded WEB array (`FALLBACK_VERSES`) on error. | Does not verify that the AI-selected verse text matches the actual WEB Bible text. |

## 3. Knowledge base and scripture corpus

Actual scripture text is served **exclusively to the Bible Reader UI** (and passed into Verse Insight only when the user selects a verse). It is **not** indexed for AI retrieval.

| Translation code | Name | Books | Source & storage | Exposed in `/api/bible/translations`? | Compare supported? |
|---|---|---:|---|---|---|
| `KJV` | King James Version (`eng_kjv`) | 66 | External REST API: `https://bible.helloao.org/api` (`server/helloaoBibleService.ts`), book list cached in memory (`booksCache`) | Yes | Yes |
| `BSB` | Berean Standard Bible (`BSB`) | 66 | External REST API: HelloAO | Yes | Yes |
| `WEB` | World English Bible (`ENGWEBP`) | 66 | External REST API: HelloAO (also 32 hardcoded public-domain WEB verses in `server/verseSelection.ts`) | Yes | Yes |
| `ASV` | American Standard Version (`eng_asv`) | 66 | External REST API: HelloAO | Yes | Yes |
| `ETH` | አማርኛ ኦርቶዶክስ (Ethiopian Orthodox Amharic) | 81 | Local per-book JSON files in `server/data/ethiopian-orthodox/` (`server/amharicBibleService.ts`), lazy-cached in `orthodoxDataCache` | Yes | **No** (filtered out in `POST /api/bible/compare`) |
| `AMPROT` | አማርኛ ፕሮቴስታንት (Amharic Protestant) | 66 | Single local JSON file `server/data/amharic-protestant/amharic_bible.json`, cached in `protestantDataCache` | Yes | **No** (filtered out in `POST /api/bible/compare`) |
| `ETHE` | Ethiopian Orthodox (81 Books, English) | 81 | Local per-book JSON files in `server/data/ethiopian-orthodox-english/`, cached in `orthodoxEnglishDataCache` | **No** (book/chapter/verse/search routes exist in `bibleRoutes.ts`, but `ETHE` is not returned by `GET /api/bible/translations`) | **No** (filtered out in `POST /api/bible/compare`) |

- **Commentaries, lexicons, cross-references, and study notes corpus:** `(not built)`. Any original-language (`word_study`) or historical/cultural explanations come purely from the base LLM's parametric training knowledge.
- **Licensing notes:** `FALLBACK_VERSES` in `server/verseSelection.ts` is annotated as `World English Bible (WEB) - Public Domain`. No license or attribution metadata for HelloAO translations or local `server/data/` files was found in the repository (flagged for Brett's review in `README.md`).
