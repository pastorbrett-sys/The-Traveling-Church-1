# AI evaluation, cost, latency, observability, and privacy

## 1. Evaluation and quality measurement

- **Automated AI evals / benchmark question sets:** **(not built)** — no golden Q&A dataset, scripture-accuracy test, or LLM-as-judge script exists in the repository.
- **Citation accuracy checks:** **(not built)**.
- **Human review workflow / in-app user feedback (thumbs up/down, flag answer):** **(not built)**.
- **Result:** There are no measured accuracy, hallucination, or user-satisfaction scores in the codebase.

## 2. Cost, rate limits, and latency controls

### Usage limits (from `shared/schema.ts`, `server/usageService.ts`, `server/replit_integrations/chat/routes.ts`)

| Tier / surface | Reset window | Chat | Smart Search | Book Synopsis | Verse Insight | Notes |
|---|---|---:|---:|---:|---:|---:|
| **Guest chat** (`/api/chat/guest`) | Rolling 24h (in-memory `guestMessageCounts` per `pastor_session` cookie) | 5 | Login required | Login required | Login required | Login required |
| **Free** (`FEATURE_LIMITS`) | Monthly (1st of month, 00:00 UTC) | 10 | 5 | 2 | 6 | 3 total |
| **Pro — Premium** (`PRO_LIMITS_PREMIUM`) | Daily (00:00 UTC) + `user_credits` overage | 50 | 15 | 8 | 25 | Unlimited |
| **Pro — Emerging** (`PRO_LIMITS_EMERGING`) | Daily (00:00 UTC) + `user_credits` overage | 25 | 8 | 4 | 12 | Unlimited |

- **IP rate limit on tradition classifier (`server/replit_integrations/auth/routes.ts`):** `POST /api/user/tradition/classify` is unauthenticated and limited to **5 requests / 60 seconds per IP** in memory (`classifyHits`).
- **Warning thresholds & overage credits (`server/usageService.ts`):** Pro daily usage emits `warningLevel: 'warning'` at ≥80% and `'urgent'` at ≥90%. Once a Pro daily limit is hit, the user can continue by spending 1 credit per request from `user_credits`.
- **Token ceilings per request:**
  - English chat (`gpt-5-mini`): `max_completion_tokens: 2048`
  - Amharic chat (`gemini-2.5-flash`): `maxOutputTokens: 1024`
  - English Smart Search (`gpt-5`): `max_completion_tokens: 2000`
  - Amharic Smart Search (`gemini-2.5-flash`): `maxOutputTokens: 2048`
  - Book Synopsis + follow-up: `800 + 400` (English) or `1200 + 400` (Amharic)
  - Discussion follow-up: `600` (English) or `500` (Amharic)
  - Tradition classifier: `400`
- **Latency optimizations implemented in code:**
  - `reasoning_effort: "minimal"` on all GPT-5 / GPT-5 mini calls.
  - `thinkingConfig: { thinkingBudget: 0 }` on all Gemini 2.5 Flash calls (`server/aiRouter.ts`).
  - SSE streaming on chat, verse insight, and discussion follow-up.
  - Concurrent `Promise.all` for Book Synopsis + follow-up generation (`server/bibleRoutes.ts`).
  - 500 ms input debounce (min 2 chars) before firing Smart Search.
- **In-memory caches (process-local — wiped on server restart, not shared across instances):**
  - `verseInsightCache` (`server/replit_integrations/chat/routes.ts`): caches verse insights by `insight:${translation}:${ref}`. **Two real code quirks:** (a) regex only matches singular `"Please explain this Bible verse"` or Amharic `"በአጭሩ ይህን ጥቅስ አብራራ"`, so multi-verse English selections bypass the cache; (b) cache key omits `tradition`, so a Catholic-flavored insight cached by User A can be served to Protestant User B.
  - `translationCache` (`server/notificationTranslation.ts`): caches translated push verses by `${language}:${verseRef}:${verseText.substring(0, 50)}`.
  - `booksCache` (`server/helloaoBibleService.ts`) and `orthodoxDataCache` / `protestantDataCache` (`server/amharicBibleService.ts`): cache Bible book lists and local JSON files in memory.
- **Cost gaps — `(not built)`:** No per-request dollar calculation, no token-usage ledger (`prompt_tokens` / `completion_tokens` are not logged or stored), no provider prompt caching configuration, no embedding cache, and no cost-per-user dashboard. Also note that Smart Search calls `gpt-5` before click-through credit deduction (`POST /api/bible/smart-search/use-credit`), and `Insight:`/`Synopsis`/`Discussion:` follow-up messages bypass `chat_message` limits.

## 3. Observability

### What is logged today (`console.log` / `console.error`)
- **Chat routing:** `[Chat AI] Translation: ..., Model: ..., NonEnglish: ...` and `[Chat AI] Cache HIT / Cached response for ...`.
- **Gemini streaming timing (`server/aiRouter.ts`):** Logs exact millisecond timings for `[Gemini Stream] HTTP response`, `[Gemini Stream] First token`, and `[Gemini Stream] Complete`. (No equivalent timing log exists for OpenAI streams.)
- **Errors:** Logs exceptions and raw unparseable Smart Search JSON (`console.error("Failed to parse AI response:", responseText)`).
- **Notifications:** `notification_log` table records `notificationTypeId`, `verseReference`, `verseText`, `sentAt`, `recipientCount`, and `status`.

### Observability gaps — **(not built)**
- No structured tracing / correlation IDs, no OpenTelemetry/APM spans, no persisted latency percentiles (p50/p95), no token/cost metrics, no prompt/model version registry, and no log-redaction policy.

## 4. Privacy and data handling for AI

| Endpoint | Data sent to third-party AI provider | Provider | Stored in Sea Scroll DB? |
|---|---|---|---|
| `POST /api/conversations/:id/messages` | System prompt + user's tradition label/category + **full message history** of the conversation (including any pasted verse text in Verse Insight) | OpenAI (`gpt-5-mini`) or Google Gemini (`gemini-2.5-flash`) via Replit AI proxy | Yes — `conversations` and `messages` tables in shared PostgreSQL |
| `POST /api/chat/guest` | System prompt + optional tradition + current user message only | OpenAI (`gpt-5-mini`) or Google Gemini (`gemini-2.5-flash`) | **No** — only an in-memory count per `pastor_session` cookie |
| `POST /api/bible/smart-search` | User's search query + translation code | OpenAI (`gpt-5`) or Google Gemini (`gemini-2.5-flash`) | **No** — search queries are not persisted in DB (only `smart_search` usage count increments on click-through) |
| `POST /api/bible/book-synopsis` | Book name + translation code | OpenAI (`gpt-5-mini`) or Google Gemini (`gemini-2.5-flash`) | Synopsis is seeded into a conversation if user continues discussion; usage count stored |
| `POST /api/user/tradition/classify` | User's free-text tradition description (max 200 chars) | OpenAI (`gpt-5-mini`) | Resulting profile saved to `users` table if signed in |
| `translateNotificationToLanguage` | Verse text, short preview, verse reference, target language | Google Gemini (`gemini-2.5-flash`) | No PII sent; cached in server memory |

- **PII minimization:** User email, full name, and user ID are **not** included in AI prompts. However, anything a user types into chat (personal struggles, health/family details, prayer burdens) is sent verbatim to the configured AI provider and stored in `messages`.
- **Privacy gaps — `(not built)`:** No in-app AI opt-out toggle, no conversation data-export button, no automated message-retention TTL, and no documented provider zero-data-retention (ZDR) agreement inside the repository. Users can delete individual conversations (`DELETE /api/conversations/:id`) or their full account (`/profile` and `/delete-account`).
