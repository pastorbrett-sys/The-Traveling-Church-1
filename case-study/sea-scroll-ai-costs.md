# Sea Scroll — AI cost per request

Portfolio case study · 20 December 2026 · USD

**42 development API attempts · 39 successful responses · 3 notification translation failures · $0.03814 estimated total.** Token usage came from API responses. Dollar amounts use published provider rates, not an invoice reconciliation.

## What the benchmark showed

- **Smart Search cost 43.7× as much as a first-turn authenticated English chat.** At the measured mix of cache hits and response lengths, 100,000 searches would cost approximately **$431.14**, versus **$9.87** for 100,000 first-turn chats.
- **Amharic cost more in these samples:** 26.3× for chat, 19.6× for Verse Insight and 9.7× for the combined synopsis. Five of six Amharic chat and insight outputs reached their token ceiling.
- **Book Synopsis generates two responses.** The combined rows below represent what a single user action costs.

## Per-request measurements

Each run shows **input / cached input / output / reasoning** tokens. Cached input is part of input; reasoning is part of output. A dash means not separately reported, not necessarily zero. System counts are approximate, excluding message framing and optional tradition instructions. Model aliases and prices appear below.

| Feature | Model · effort or thinking budget | System tokens ≈ | Run 1 | Run 2 | Run 3 | Mean I/C/O/R | Mean USD | USD per 1,000 | Call site and reuse |
|---|---|---:|---|---|---|---|---:|---:|---|
| Pastor Chat · authenticated | Luna · none | 157 | 178/0/171/0 | 177/0/131/0 | 176/0/184/0 | 177/0/162/0 | $0.0000987 | $0.0987 | `chat/routes.ts:391` — Shared pastoral prompt; full history on later turns. |
| Pastor Chat · guest | Luna · none | 157 | 178/0/123/0 | 177/0/108/0 | 176/0/185/0 | 177/0/138.7/0 | $0.0000870 | $0.0870 | `chat/routes.ts:476` — Same base prompt, no prior messages. |
| Follow-up invitation | Luna · none | 0 | 171/0/24/0 | 169/0/24/0 | 164/0/24/0 | 168/0/24/0 | $0.0000288 | $0.0288 | `chat/routes.ts:587` — User-message template with variable question and answer. Not a full chat reply. |
| Verse Insight | Luna · none | 157 | 222/0/223/0 | 215/0/223/0 | 230/0/195/0 | 222.3/0/213.7/0 | $0.0001291 | $0.1291 | `chat/routes.ts:391` — Shared chat prompt plus verse template (bible-reader.tsx:1092). In-memory response cache; misses tested. |
| Book Synopsis · main | Luna · none | 101 | 125/0/116/0 | 125/0/115/0 | 125/0/115/0 | 125/0/115.3/0 | $0.0000702 | $0.0702 | `bibleRoutes.ts:549` — Fixed instructions; the book varies in the user message. |
| Synopsis follow-up | Luna · none | 55 | 80/0/30/0 | 80/0/35/0 | 80/0/34/0 | 80/0/33/0 | $0.0000245 | $0.0245 | `bibleRoutes.ts:558` — Book name embedded in reusable template. |
| **Book Synopsis · combined** | Luna · none | 156 | 205/0/146/0 | 205/0/150/0 | 205/0/149/0 | 205/0/148.3/0 | $0.0000947 | $0.0947 | `bibleRoutes.ts:549–565` — Two parallel calls. Count this row instead of the preceding two. |
| **Smart Search** | Sol · low | 1115 | 1131/0/461/0 | 1129/1118/407/0 | 1130/1118/115/0 | 1130/745.3/327.7/0 | $0.0043114 | $4.3114 | `bibleRoutes.ts:233` — Shared JSON schema and book map. Confirmed cache hits. |
| Weekly Verse Selection | Sol · low | 169 | 194/0/139/41 | 196/0/171/88 | 194/0/136/50 | 194.7/0/148.7/59.7 | $0.0018760 | $1.8760 | `verseSelection.ts:106` — Shared rules and schema; rotating theme. One selection can serve many recipients. |
| Tradition Classifier | Luna · none | 284 | 299/0/28/0 | 297/0/26/0 | 296/0/26/0 | 297.3/0/26.7/0 | $0.0000431 | $0.0431 | `auth/routes.ts:128` — Fixed classification rules and JSON schema. |
| Pastor Chat · Amharic | Flash · 0 | 114 | 127/—/1024/— | 131/—/1024/— | 128/—/1024/— | 128.7/—/1024/— | $0.0025986 | $2.5986 | `chat/routes.ts:384` — Shared pastoral prompt. All three outputs reached the 1,024-token ceiling. |
| Verse Insight · Amharic | Flash · 0 | 114 | 158/—/931/— | 145/—/1024/— | 167/—/1024/— | 156.7/—/993/— | $0.0025295 | $2.5295 | `chat/routes.ts:384` — Shared chat prompt and verse template. Two of three outputs reached the ceiling. Cache misses tested. |
| Book Synopsis · Amharic | Flash · 0 | 230 | 244/—/236/— | 244/—/240/— | 244/—/205/— | 244/—/227/— | $0.0006407 | $0.6407 | `bibleRoutes.ts:535` — Shared synopsis and language instructions. |
| Synopsis follow-up · Amharic | Flash · 0 | 184 | 200/—/76/— | 200/—/103/— | 200/—/79/— | 200/—/86/— | $0.0002750 | $0.2750 | `bibleRoutes.ts:539` — Shared language instructions; book varies. |
| **Book Synopsis · Amharic combined** | Flash · 0 | 414 | 444/—/312/— | 444/—/343/— | 444/—/284/— | 444/—/313/— | $0.0009157 | $0.9157 | `bibleRoutes.ts:535–542` — Two parallel calls. Do not double-count. |

Paths are relative to server/, with chat/ and auth/ under server/replit_integrations/. Gemini routing and thinking settings are in server/aiRouter.ts.

## Other routes and translation failures

| Feature | Model and reasoning | System tokens ≈ | Result and reuse | Call site |
|---|---|---:|---|---|
| Notification translation · English → Amharic | Gemini 2.5 Flash via OpenAI client; thinking unspecified | 204 | **HTTP 400 UNSUPPORTED_MODEL on all three attempts.** No usage returned; price unavailable. Falls back to English. Shared translation template; app cache keyed by language, reference and verse prefix. | notificationTranslation.ts:71 |
| English notifications | None | 0 | Original English returned without inference; $0 translation cost. Code inspection only. | notificationTranslation.ts:51 |
| Guest Chat · Amharic | Flash · 0 | 114 | Shared pastoral prompt; not separately benchmarked. | chat/routes.ts:470 |
| Follow-up invitation · Amharic | Flash · 0 | 0 | User-message template with multilingual instructions; 500-token ceiling. Not benchmarked. | chat/routes.ts:581 |
| Smart Search · Amharic | Flash · 0 | 1,411 | Reusable schema and multilingual instructions; 2,048-token ceiling. Not benchmarked. | bibleRoutes.ts:227 |

## Billing and cache behavior

Both providers normally run through [Replit AI Integrations](https://docs.replit.com/features/integrations/replit-ai-integrations). Replit deducts credits at public API rates; no additional markup is documented. These are not separate direct OpenAI or Google account charges.

**Standard text prices in USD per million tokens**

| Model | Input | Cached input | Cache write | Output |
|---|---:|---:|---:|---:|
| [Luna · gpt-6-luna](https://developers.openai.com/api/docs/models/gpt-6-luna) | $0.10 | $0.01 | $0.125 | $0.50 |
| [Sol · gpt-6.1-sol](https://developers.openai.com/api/docs/models/gpt-6.1-sol) | $2.00 | $0.10 | $2.50 | $10.00 |
| [Flash · gemini-2.5-flash](https://ai.google.dev/pricing?hl=en) | $0.30 | $0.03 | — | $2.50 |

Smart Search exceeded OpenAI’s [1,024-token cache minimum](https://developers.openai.com/api/docs/guides/prompt-caching). Both warm requests reused about 99% of input. Short standalone prompts did not qualify; longer conversation histories may. Cache writes replace ordinary input pricing for the affected tokens. Gemini did not separately report cache or thinking tokens; input was priced as uncached.

| Smart Search | Cache reads | Cache writes | Estimated USD |
|---|---:|---:|---:|
| Run 1 · cold | 0 | 1,128 | $0.0074360 |
| Run 2 · warm | 1,118 | 8 | $0.0042078 |
| Run 3 · warm | 1,118 | 9 | $0.0012903 |
| Mean | 745.3 | 381.7 | $0.0043114 |

Response lengths also varied, so caching alone does not explain the cost differences.

## Production usage — read-only aggregates

**Historical token averages and P90 are unavailable.** The app stores feature counters, not per-request input, cached, output or reasoning tokens. Its logging does not retain those usage objects.

| Counter | Recorded uses | Distinct users | Recorded periods in 2026 |
|---|---:|---:|---|
| Free · Pastor Chat | 595 | 104 | March–December |
| Free · Verse Insight | 80 | 33 | March–December |
| Free · Book Synopsis | 17 | 10 | March–December |
| Free · Smart Search result selections | 34 | 10 | March–July |
| Pro · Smart Search result selections | 4 | 3 across all active Pro days | April 23–December 20 |

**Actual searches per user per day cannot be inferred.** Pro users recorded 4 result selections across 44 active user-days, or **0.091 selections per active user-day**. Four user-days included a selection. The sample is small. The search endpoint generates results, but the counter increments separately on selection (server/bibleRoutes.ts:191–301). Free counters are monthly. Neither counts every model request.

## Credit packs

**Not commercially live end-to-end.** These are Sea Scroll user credits, distinct from Replit AI billing credits.

| Component | Finding |
|---|---|
| Balance storage | Production user_credits exists; 0 records and 0 funded accounts at inspection. |
| Spending after daily limit | Implemented for Pro users. server/usageService.ts:86–96 and 143–150 check the balance and deduct one available credit when incrementing over-limit usage. |
| Buy Credits button | client/src/pages/pastor-chat.tsx:1227 opens the subscription upgrade dialog. |
| Purchase and fulfillment | Stripe and RevenueCat flows offer subscriptions. No dedicated pack checkout, fulfillment or purchase-triggered addCredits call was found. |

## Method and limitations

Three synthetic requests per measured operation used the existing development model settings and prompt templates. The benchmark isolated provider calls from app writes. OpenAI streaming usage was requested for measurement only; Gemini usage came from response metadata. No app settings, prompts, models, code, deployment or user records changed during the benchmark. No notifications were sent. Inference itself was billable.

- **Chat and follow-ups:** anxiety and prayer, Jesus and Lazarus, forgiveness. First-turn chat had no previous messages or denomination profile.
- **Verse Insight:** Psalm 23:1, John 11:35 and Proverbs 3:5.
- **Book Synopsis:** Genesis, John and Romans.
- **Smart Search:** anxiety and peace, Ruth, John 3:16.
- **Weekly themes:** hope and promise, encouragement and strength, love and acceptance.
- **Tradition classification:** Baptist, Coptic Orthodox and Roman Catholic.
- **System prompt estimates:** o200k_base for OpenAI and the Gemma 3 tokenizer vocabulary for Gemini. Full-request usage came from provider responses.

These are small development samples, not population averages. Longer histories, language, caching and output length can materially change costs. Scale projections assume the same request mix and exclude non-model operating costs.
