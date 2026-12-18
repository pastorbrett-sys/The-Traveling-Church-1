# AI routing, orchestration, and safety

## 1. Model routing and orchestration

All chat and search model selection is centralized in `server/aiRouter.ts` and depends solely on the active Bible translation code — **not** on query complexity, intent, or sensitivity.

| Task / endpoint | Translation / condition | Selected model | Orchestration pattern | Failure fallback in code |
|---|---|---|---|---|
| **Signed-in chat & Verse Insight** (`POST /api/conversations/:id/messages`) | `ETH` or `AMPROT` (`isNonEnglish`) | `gemini-2.5-flash` (`geminiStreamContent`) | Single-shot SSE stream (or instant hit from `verseInsightCache`) | SSE `{ error: "Failed to send message" }` or HTTP 500; **no model fallback** |
| **Signed-in chat & Verse Insight** (`POST /api/conversations/:id/messages`) | Any other translation (`KJV`, `BSB`, `WEB`, `ASV`, `ETHE`) | `gpt-5-mini` (`openaiClient`) | Single-shot SSE stream (`max_completion_tokens: 2048`, `reasoning_effort: "minimal"`) | SSE `{ error: "Failed to send message" }` or HTTP 500; **no model fallback** |
| **Guest chat** (`POST /api/chat/guest`) | `ETH`/`AMPROT` vs. English | `gemini-2.5-flash` vs. `gpt-5-mini` | Single-shot stateless SSE stream (current message only, no DB persistence) | SSE error or HTTP 500; **no model fallback** |
| **Smart Search** (`POST /api/bible/smart-search`) | `ETH`/`AMPROT` vs. English | `gemini-2.5-flash` (`2048` tokens, `temp: 0.7`, `thinkingBudget: 0`) vs. `gpt-5` (`2000` tokens, `reasoning_effort: "minimal"`) | Single non-streamed JSON completion; strips markdown fences and slices `{ ... }` before `JSON.parse` | HTTP 500 (`"Failed to parse search results"` or `"Smart search failed"`); **no fallback to keyword search** |
| **Book Synopsis** (`POST /api/bible/book-synopsis`) | `ETH`/`AMPROT` vs. English | `gemini-2.5-flash` (`1200` + `400` tokens) vs. `gpt-5-mini` (`800` + `400` tokens) | **Parallel fan-out (`Promise.all`)** generating synopsis + follow-up question simultaneously | Per-field default strings (`"Unable to generate synopsis at this time."` / `"What would you like to explore about this book?"`) if empty; HTTP 500 on throw |
| **Discussion follow-up** (`POST /api/conversations/:id/follow-up`) | `ETH`/`AMPROT` vs. English | `gemini-2.5-flash` (`500` tokens) vs. `gpt-5-mini` (`600` tokens) | Single-shot SSE stream saved to `messages` | SSE error or HTTP 500 |
| **Tradition classifier** (`POST /api/user/tradition/classify`) | Any (unauthenticated, 5 req/min/IP) | `gpt-5-mini` (`json_object`, `400` tokens, `reasoning_effort: "minimal"`) | Single JSON classification call; server validates enum fields | Invalid fields fall back to `"other"` / `"Pastor"`; client catches HTTP errors and saves raw text as `{ traditionCategory: "other", personaTitle: "Pastor" }` |
| **Weekly verse selector** (`server/verseSelection.ts`) | Cron job | `gpt-5` | Single JSON completion keyed to week-of-year theme | **Explicit fallback:** rotates through 32 hardcoded public-domain WEB verses (`FALLBACK_VERSES`) |
| **Notification translation** (`server/notificationTranslation.ts`) | `language !== "en"` | `gemini-2.5-flash` via `openaiClient` (`temp: 0.3`, `json_object`) | In-memory `translationCache` lookup → single JSON completion | **Explicit fallback:** returns original English verse text and reference on error |

- **Agent loops, tool/function calling, multi-step chains, query-difficulty routing, and cross-provider chat fallbacks:** all **(not built)**.
- **Remote feature flags / prompt A/B testing:** **(not built)** — models and prompts are hardcoded in server TypeScript files.

## 2. Usage limits and metering quirks

- **Exact caps:** Free monthly, Pro Premium daily, Pro Emerging daily, and Guest 24h limits are documented in `ai-quality-cost-privacy.md`.
- **Feature-conversation limit bypass (`server/replit_integrations/chat/routes.ts`, lines 308–349):** Conversations whose title begins with `Insight:`, `Give me a short synopsis`, or `Discussion:` set `isFeatureConversation = true` and **bypass** both the authentication guard and `chat_message` usage metering on `POST /api/conversations/:id/messages`. While creating an `Insight:` conversation consumes 1 `verse_insight` credit and `POST /api/bible/book-synopsis` consumes 1 `book_synopsis` credit, subsequent follow-up messages inside those threads are not counted against `chat_message` limits.
- **Smart Search two-step metering (`server/bibleRoutes.ts`):** `POST /api/bible/smart-search` checks `checkUsageLimit` (blocking at 0 remaining) but does **not** call `incrementUsage`. The credit is only deducted when the user clicks a result card (`POST /api/bible/smart-search/use-credit`). This means users who type multiple searches without clicking a result trigger `gpt-5` / `gemini-2.5-flash` calls without consuming quota.

## 3. Guardrails and theological safety

### What exists in code today
1. **Pastoral boundary in `SYSTEM_PROMPT_BASE` (`server/replit_integrations/chat/routes.ts`):** Instructs the model to offer empathy, biblical wisdom, non-judgmental support, and respect all beliefs, and states: *"Remember: You are here to support, not to replace professional counseling or in-person pastoral care. For serious mental health concerns, always encourage seeking professional help."*
2. **Denominational framing (`shared/traditions.ts`):** User-selected tradition (`Catholic`, `Orthodox`, `Protestant`, `Other`) appends explicit doctrinal framing (e.g., Catechism/Church Fathers/7 sacraments for Catholic; patristic theology/theosis/Ecumenical Councils for Orthodox; sola scriptura/Reformation theology for Protestant; ecumenical essentials for Other) and sets `"Father Brett"` vs. `"Pastor Brett"`.
3. **Classifier validation (`server/replit_integrations/auth/routes.ts`):** Custom tradition strings are capped at 200 chars on input, 80 chars on storage, rate-limited at 5 req/min per IP, and constrained to valid enum values.
4. **Amharic prompt note:** `SYSTEM_PROMPT_AMHARIC_BASE` is much shorter than `SYSTEM_PROMPT_BASE` and **does not include** the counseling/mental-health disclaimer sentence.

### Safety and guardrail gaps — **(not built)**
- **Anti-hallucination / verse verification:** `(not built)` — no check ensures quoted verses match the selected translation or even exist.
- **Crisis detection & hotline routing:** `(not built)` — no keyword/classifier detection for self-harm, suicide, or abuse, and no structured hotline card or emergency handoff (relies solely on the base LLM following the one-sentence English prompt reminder).
- **Medical / legal / financial advice guardrails:** `(not built)` — not mentioned in any system prompt and no classifier blocks them.
- **Off-topic refusal policy:** `(not built)` — the prompt does not instruct the model to refuse non-Biblical or unrelated tasks.
- **Provider moderation API:** `(not built)` — user inputs and assistant outputs are never passed through an external moderation endpoint.
- **Doctrinal source verification:** `(not built)` — Catholic/Orthodox/Protestant prompt instructions rely purely on LLM training data, not curated catechisms or patristic corpora.
- **In-app answer feedback / flagging:** `(not built)` — users have no thumbs-down, "report inaccurate verse", or safety flag button on messages.
