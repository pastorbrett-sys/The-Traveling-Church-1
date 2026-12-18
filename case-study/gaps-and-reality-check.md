# Gaps and reality check: what is real vs. what isn't

Use this checklist before presenting Sea Scroll in a portfolio review or interview. Every item is verified directly against the repository so you know **what is genuinely built**, **what is partial or has code quirks**, and **what is not built**.

## 1. What is REAL and working in code

- **Shared 4-platform React codebase:** One React 18 + Vite + Tailwind app serves Web desktop, Web mobile, Android, and iOS (via Capacitor `com.vagabondbible.app`), with `scripts/prepare-native-build.js` stripping non-Sea-Scroll assets before native sync.
- **Core Bible reading & study loop:** 4 HelloAO English translations (`KJV`, `BSB`, `WEB`, `ASV`) + local Amharic/Ethiopian Orthodox (`ETH` 81 books) and Amharic Protestant (`AMPROT` 66 books) scripture files; single/multi-verse selection; Verse Insights; Book Synopsis; Copy; Verse Share Sheet; tagged Notes journal (`Faith`, `Hope`, `Gratitude`, `Prayer`, `Question`).
- **AI Pastor/Father Brett + Tradition personalization:** SSE-streamed chat (`gpt-5-mini` English, `gemini-2.5-flash` Amharic), 5 tradition presets + AI-classified custom `"Other"` tradition (`POST /api/user/tradition/classify`), and dynamic `"Pastor"` vs. `"Father"` persona framing.
- **Structured Smart Search:** `POST /api/bible/smart-search` (`gpt-5` English, `gemini-2.5-flash` Amharic) returning 6 typed UI card layouts (`verse`, `topic`, `question`, `book`, `character`, `word_study`).
- **Dual-rail monetization & regional metering:** Stripe Checkout/Portal on web, RevenueCat IAP (`"Vagabond Bible Pro"`) on Android/iOS, Free monthly limits, Pro Premium/Emerging daily limits, 80%/90% warning thresholds, and `user_credits` overage.
- **Native mobile enhancements:** 5-tab `NativeTabBar` with light haptics & 300 ms bounce, safe-area offsets (`@capacitor-community/safe-area`), native Firebase Google/Apple/email auth, timezone-aware FCM push notifications (`Verse of the Day` / `Verse of the Week`) with verse deep-linking and `.verse-burst-highlight`, and Prayer Timer with 10 tracks + local completion chime (`timer_chime.wav`).

## 2. What is PARTIAL or has real code quirks (good to know in interviews)

| Area | What exists | The real quirk / gap in code |
|---|---|---|
| **Verse linking (`client/src/lib/verse-linker.tsx`)** | Turns scripture references in AI chat into clickable gold links. | Only maps the **66 Protestant books** (omits Catholic/Orthodox deuterocanonical books even when those traditions are selected) and **never validates** chapter/verse bounds (`John 99:42` still links). |
| **Verse Insight caching (`chat/routes.ts`)** | In-memory `verseInsightCache` speeds up repeat verse insights. | Regex only matches singular `"Please explain this Bible verse"` (multi-verse English selections miss cache), and the cache key (`insight:${translation}:${ref}`) **omits tradition**, so a cached insight from one tradition can be served to another. |
| **Smart Search metering (`bibleRoutes.ts`)** | Limits checked before calling `gpt-5` / `gemini-2.5-flash`. | Credit is only deducted on **result click-through** (`/smart-search/use-credit`), not on search execution — repeated unclicked searches still incur LLM cost. |
| **Feature-thread chat limits (`chat/routes.ts`)** | Creating a Verse Insight or Book Synopsis is metered. | Follow-up messages inside `Insight:`, `Give me a short synopsis`, and `Discussion:` threads set `isFeatureConversation = true` and **bypass** `chat_message` limits. |
| **Translation comparison (`POST /api/bible/compare`)** | Side-by-side comparison works for `KJV`, `BSB`, `WEB`, `ASV`. | Server explicitly **filters out** `ETH`, `ETHE`, and `AMPROT` — Amharic/Ethiopian users cannot compare their translation. |
| **Ethiopian Orthodox English (`ETHE`)** | Book/chapter/verse/search routes exist in `server/bibleRoutes.ts`. | `GET /api/bible/translations` does **not** include `ETHE` in the returned translation picker list. |
| **Amharic safety prompt (`chat/routes.ts`)** | `SYSTEM_PROMPT_AMHARIC_BASE` sets persona and Ge'ez script rules. | Unlike `SYSTEM_PROMPT_BASE` (English), the Amharic prompt **omits** the counseling / mental-health disclaimer sentence. |
| **Guest chat (`POST /api/chat/guest`)** | Allows 5 free messages / 24h without login. | Server is **stateless** (does not receive prior guest turns, so follow-ups lack context) and counts are **in-memory** (reset on server restart). |
| **Native guest tab redirect (`native-tab-bar.tsx`)** | Tapping `Notes` or `Profile` while signed out opens `LoginSheet`. | `LoginSheet` hardcodes `redirectUrl="/pastor-chat?tab=bible"` instead of sending the user back to `/notes` or `/profile`. |
| **Prayer Request error UI (`prayer-requests.tsx`)** | Form submits cleanly to `POST /api/prayer-requests`. | `catch` block only logs to `console.error` — **no visible error toast** is shown if submission fails. |
| **Auth backend overlap (`shared/models/auth.ts`)** | Visible Sea Scroll UI uses Firebase Auth (Google, Apple, Email). | Database and server still carry Replit Auth session/middleware code (`sessions` table, passport check); whether it is an active fallback or legacy needs confirmation. |
| **Translation persistence** | Saved in `localStorage` (`bibleTranslation`). | **Device-local only** — does not sync to the `users` table across web and mobile. |

## 3. What is NOT BUILT (`(not built)`)

- **AI & Grounding:** RAG, vector database, embeddings, reranking, commentary/lexicon corpus, citation/quote verification, fine-tuning, tool/function calling, agent loops, cross-provider chat fallback, long-term cross-session user memory, context-window trimming, AI evaluation benchmarks, token/cost logging, user thumbs-up/down feedback.
- **Safety & Privacy:** Crisis/self-harm detection and hotline routing, medical/legal advice refusal guardrails, off-topic refusal rules, external moderation API, in-app AI opt-out, conversation export, automated data-retention TTL.
- **Offline & Sync:** Offline Bible reading, offline service-worker caching (`sw.js` returns 503), offline note/chat mutation queue, conflict resolution, verified cross-device reading-position sync.
- **Platforms & UI:** Independent Swift/Kotlin native screens, tablet/iPad split-view layouts, web push notifications, home-screen widgets, dark mode / theme switcher, in-app reader font-size controls, in-app profile name/photo editor, forced app-update checks, remote feature flags.
- **Accessibility & QA:** `prefers-reduced-motion` handling, VoiceOver/TalkBack label audit, measured WCAG contrast ratios, Dynamic Type scaling verification, keyboard focus-return audit.
- **Analytics & Screenshots:** Comprehensive product-usage analytics (only landing-page `gtag` events exist; no in-app study funnel events), native Firebase Analytics events, and live multi-platform screenshots (skipped under read-only constraints).

## 4. What is UNVERIFIED (lives outside this repository)

- Live App Store / Google Play listings, store copy, shipped binary versions, and minimum supported OS versions.
- RevenueCat dashboard products/entitlements, Stripe live price/webhook config, Firebase Console authorized domains/APNs keys, and Google Analytics property/consent setup.
- Production AI provider retention terms, actual per-request dollar costs, and real-world p50/p95 latency numbers.
- Real-device testing on physical iOS and Android hardware.
