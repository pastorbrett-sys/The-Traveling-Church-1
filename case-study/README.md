# Sea Scroll UX case study — source-based documentation

This folder documents the product represented by the current repository. It does not document The Traveling Church website. It records implementation behavior, not a proposed redesign. A feature marked **not built** or **uncertain** must not be read as a product commitment.

## Scope and evidence

- Source checked: React/Vite client, Express API, shared TypeScript schemas, styles, PWA and Capacitor configuration, plus local Git history.
- Android and iOS use the same React UI inside Capacitor; this repository contains native configuration and plugins, not separate native screen implementations.
- The backend, database and account services are shared services. Only Sea Scroll-facing paths and behavior are described here.
- No production account, app-store console, Google Cloud console, live customer data, or device build was inspected.
- No product file was edited. No database or paid AI endpoint was called.
- **Partial screenshots captured in `case-study/screens/`:** 14 portfolio-clean, toggle-free PNG screenshots (12 Web desktop from live `https://seascroll.org` + 2 Web mobile `390×844` login screens) are saved under `case-study/screens/` with a full inventory and skip list in `case-study/screens/README.md`. Signed-in screens, interactive/AI states, non-login dev mobile screens (blocked by the dev `PlatformToggle`), and iOS/Android native previews were skipped under the read-only and no-dev-toggle constraints.

## File inventory

| File | Contents |
|---|---|
| `platform-overview.md` | Four platform targets, implementation and shared services |
| `feature-parity.md` | Feature-by-platform status |
| `platform-conventions.md` | Navigation and platform behavior |
| `cross-device-continuity.md` | Account, saved data, preferences and handoff |
| `information-architecture.md` | Sea Scroll routes, hierarchy and navigation |
| `screen-inventory.md` | Screen purpose, entry, exit and actions |
| `content-model.md` | Product content and its relationships |
| `flow-reading.md` | Browse and read a Bible chapter |
| `flow-search.md` | Bible search and search-result paths |
| `flow-ai-study.md` | Pastor Brett chat, verse insight and synopsis |
| `flow-notes-sharing.md` | Select, save, manage, copy and share verses |
| `onboarding.md` | First visit, study onboarding and install boundaries |
| `account-auth.md` | Guest and registered account flows |
| `settings-personalization.md` | Translation, tradition, billing and account preferences |
| `notifications.md` | Native push permission, preferences and deep links |
| `task-analysis.md` | Estimated steps and waiting points for core tasks |
| `journey-map.md` | Main study journey and code-based friction points |
| `screen-states.md` | Loading, empty, success, partial and error states |
| `edge-cases-offline.md` | Failures, permissions, offline and recovery |
| `reader-state.md` | Mermaid reader state diagram |
| `chat-state.md` | Mermaid chat state diagram |
| `prayer-timer-state.md` | Mermaid prayer-timer state diagram |
| `interaction-specs.md` | Gestures, motion, haptics and keyboard behavior |
| `design-tokens.md` | Colors, typography, radii, spacing and breakpoints |
| `component-inventory.md` | Custom UI and shared component families |
| `responsive-web.md` | Responsive behavior in browser layouts |
| `microcopy.md` | Visible copy grouped by core screen |
| `accessibility.md` | Code-evidenced accessibility support and gaps |
| `performance.md` | Loading, caching, streaming and known unknowns |
| `analytics.md` | Explicit client-side analytics calls |
| `data-model-erd.md` | Mermaid ERD of Sea Scroll-relevant entities |
| `system-architecture.md` | Mermaid client/server/service architecture |
| `release-flow.md` | Web, Android and iOS release/update evidence |
| `ai-models-grounding.md` | Model inventory, grounding and source corpus |
| `ai-ingestion.md` | Mermaid of actual scripture-content preparation |
| `ai-retrieval.md` | Mermaid of actual retrieval/search behavior |
| `ai-prompts.md` | Prompt templates and prompt layers, with secrets omitted |
| `ai-request-trace.md` | Mermaid sequence diagram of chat request path |
| `ai-routing-safety.md` | Model selection, limits, fallbacks and safety gaps |
| `ai-citations-memory-output.md` | Citations, conversation context and output rendering |
| `ai-quality-cost-privacy.md` | Evaluation, cost, observability and data handling |
| `ai-differentiation-roadmap.md` | Implemented product distinctions and unbuilt ideas |
| `gaps-and-reality-check.md` | Master checklist of what is real, partial/quirky, not built, and unverified |

See `screens/README.md` for the 14 captured PNG screenshots and the full list of skipped screens, states, and platforms.

## Coverage map

The files above cover the requested 48 topics: platforms (1–4), structure (5–8), flows (9–15), states and edge cases (16–19), interaction and visual system (20–23), words (24), quality (25–27), system (28–30), AI deep dive (31–47), and screenshots (48).

## Design decisions visible in code and history

- **One web codebase, wrapped for mobile:** React screens are reused in Capacitor; platform checks add native tabs, safe areas, haptics, push, native authentication and in-app purchase behavior. The repository has no independent Swift or Kotlin screen layer.
- **Domain selection chooses the web product:** a host-detection helper selects a product router. Sea Scroll domains and native builds resolve to the Sea Scroll router. This case study only describes that router's Sea Scroll use.
- **Native tabs favor frequent tasks:** five bottom destinations are Study, Bible, Prayer, Notes and Profile. Chat and Bible are two modes under one route.
- **The Bible source differs for Amharic:** common translations are requested from the HelloAO Bible API; Amharic and Ethiopian Orthodox content is served from local files. This is a product/data-source split rather than a model fine-tune.
- **AI model routing separates chat from search, and migrated off retired GPT-4o models:** Git history (`7c8e6e0c`) shows a migration from retired `gpt-4o`/`gpt-4o-mini` to `gpt-5`/`gpt-5-mini`, with `reasoning_effort: "minimal"` added for latency and non-empty short responses, while Amharic translations route to `gemini-2.5-flash` with `thinkingBudget: 0`.
- **Tradition is a user-selected personalization layer:** Git history (`3f17b226`, `2fc599cf`) shows the tradition picker evolving from initial chat selection into 5 quick bubbles plus an AI-classified "Other" option and a Profile settings editor; it changes both the assistant title ("Pastor" vs. "Father") and theological prompt emphasis.
- **Animated "Pastor / Priest" hero title reserves fixed width:** Git history (`eb9f517e`, `8d6c3d37`) shows the landing hero title was updated to animate between "Pastor" and "Priest" while reserving width for the longest word to avoid horizontal layout shift.
- **Light-mode-only visual policy:** `client/src/index.css` explicitly notes dark mode was removed so the web surfaces remain light-only, while the native bottom tab bar and prayer screens use dark chrome.
- **The interface has platform-specific safe-area work:** native spacing, status-bar overlay (`@capacitor-community/safe-area` with Capacitor's built-in `SystemBars` insets disabled), dark native tab chrome and responsive web containers are custom rather than a separately implemented native design system.
- **Brand changed while technical identifiers remained:** repository history records Sea Scroll-facing rebranding while intentionally keeping `vagabondbible.com`, `com.vagabondbible.app`, and the `"Vagabond Bible Pro"` RevenueCat entitlement intact so existing subscriptions, webhooks, and store listings do not break.
- **Native builds strip non-Sea-Scroll assets:** `scripts/prepare-native-build.js` is run before `npx cap sync` to remove large unrelated workspace assets from the mobile bundle.
- **Offline scope is deliberately limited in implementation:** a service worker does not cache pages or Bible content; it returns a 503 response when network fetch fails. The app shows an offline banner rather than advertising offline Bible access.

## Unsure — needs Brett's review

- Are the service-finding and church-joining routes intended to be part of Sea Scroll? They exist in the Sea Scroll router, but their product ownership is ambiguous, so this case study does not describe their content.
- Is the `/secretbible` route a current end-user feature, an experiment, or legacy? It is omitted from the screen inventory pending confirmation.
- Should the admin, ambassador and Ethiopian Bible maintenance screens be treated as Sea Scroll product UX or internal tools? They are not documented as customer-facing screens here.
- Which translations are licensed for redistribution, and what attribution or licensing terms apply to the externally sourced HelloAO translations and local Amharic files? No license metadata was found in the reviewed code.
- Is the generic image-generation route in the shared integration layer intended for Sea Scroll? No Sea Scroll screen invoking it was established, so image generation is not included as a product feature pending review.
- What are the actual shipped Android/iOS versions, minimum OS versions, store release procedures and current store listing copy? Those settings are outside this repository.
- Which browser/device versions are officially supported, and what are the measured contrast, screen-reader, reduced-motion and dynamic-type results?
- Is the Replit Auth/session path active alongside the Firebase login shown in the Sea Scroll UI, or is it leftover infrastructure? The database and server contain Replit session/auth code, while the visible login uses Firebase.
- Is the old session-scoped Bible notes/progress data still used by a deployed client? Its API/schema exists, but the current main notes page uses account-scoped notes.
- Which analytics property receives the `gtag` events, what consent policy governs it, and are additional events configured outside this repository?
- What are the actual AI provider retention terms, price per request, and production latency percentiles? No billing or provider console was inspected.
- Are message histories subject to a retention or export policy? The reviewed client exposes deletion of conversations but no retention settings.
- Are browser notifications planned? No web push registration or notification preference UI was found; native push is implemented.
- Which screenshot states should be reviewed on real devices? This documentation contains no screenshots, as allowed by the task.

## Verification

The only new project content from this task is the Markdown files listed above under `case-study/`. Existing product files were not modified. This was verified with the working-tree diff after documentation was added.
