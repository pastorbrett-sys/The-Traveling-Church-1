# What makes Sea Scroll's AI distinct — and what is not built

This document separates **what is genuinely implemented in code today** from **what does not exist yet**, so the case study holds up under scrutiny in design and engineering interviews.

## 1. What is actually distinct in the current implementation

Compared to a generic chatbot wrapper answering Bible questions, Sea Scroll has **six concrete, code-backed differentiators**:

1. **Unified reading + AI study workspace (`PastorChat` + `BibleReader`):** Reading scripture, selecting single or multi-verse ranges, requesting an AI Verse Insight (with the exact selected verse text injected), comparing translations, saving tagged notes, and asking follow-up questions all happen inside one shared `/pastor-chat` workspace without losing place.
2. **Tradition-aware persona & doctrinal framing (`shared/traditions.ts`, `TraditionSettings`, `POST /api/user/tradition/classify`):** Rather than one generic voice, users pick from 5 tradition presets (`Protestant`, `Catholic`, `Orthodox`, `Other`, `I'm not sure`) or type any custom Christian tradition. An LLM classifier (`gpt-5-mini`, JSON mode) normalizes custom input into a canonical label, doctrinal category, and clergy title (`Pastor Brett` vs. `Father Brett` / `ፓስተር ብሬት` vs. `አባ ብሬት`) that reshapes both the UI greeting and the system prompt.
3. **First-class Amharic & 81-book Ethiopian Orthodox support (`server/amharicBibleService.ts`, `server/aiRouter.ts`):** Selecting `ETH` (81-book Ethiopian Orthodox Amharic) or `AMPROT` (66-book Amharic Protestant) switches the entire UI dictionary (`en` → `am`), reads local Ethiopian JSON scripture files, and dynamically routes chat, Smart Search, and Book Synopsis from OpenAI (`gpt-5`/`gpt-5-mini`) to Google `gemini-2.5-flash` with Ge'ez script (`ፊደል`) instructions and `thinkingBudget: 0`.
4. **Typed multi-intent Smart Search (`POST /api/bible/smart-search`):** Instead of returning plain prose or raw keyword matches, Smart Search classifies a query into 6 structured UI card types (`verse`, `topic`, `question`, `book`, `character`, `word_study`) that deep-link directly into `BibleReader` or seed a `Discussion:` chat thread.
5. **Interactive scripture linking (`client/src/lib/verse-linker.tsx`):** `renderTextWithVerseLinks` parses Bible references inside streaming assistant replies into clickable gold buttons that jump directly to the referenced chapter and verse in `BibleReader`.
6. **Regional-tier SaaS metering + native habit loop (`server/usageService.ts`, `server/notificationCron.ts`):** Pairs IP/store regional Pro pricing (`PRO_LIMITS_PREMIUM` vs. `PRO_LIMITS_EMERGING` + `user_credits` overage) with timezone-aware FCM push notifications (`Verse of the Day` / `Verse of the Week`, AI-translated via `gemini-2.5-flash`) that deep-link directly to a highlighted verse (`.verse-burst-highlight`) inside the native app.

## 2. What is NOT built (reality check for interviews)

To avoid overclaiming in a portfolio or interview, every item below is **(not built)** in the current repository:

- **No RAG / vector search / embeddings:** The AI does not retrieve passages, commentaries, or lexicons from a database before answering.
- **No citation or quote verification:** Neither Smart Search previews nor chat verse quotes are verified against HelloAO or local Bible files. `verse-linker.tsx` only recognizes the 66 Protestant books (missing Catholic/Orthodox deuterocanonical books) and does not check chapter/verse bounds.
- **No cross-session memory or user-data context:** The AI cannot see the user's saved notes, reading progress, or prayer history, and guest chat is stateless (no multi-turn memory).
- **No context-window trimming:** Signed-in chat sends the entire conversation history on every turn.
- **No safety/crisis detection layer:** No moderation API, no crisis hotline routing, no off-topic refusal rules, and the Amharic system prompt omits the English mental-health disclaimer.
- **No AI evaluation suite or user feedback loop:** No golden test set, no citation accuracy tracking, no thumbs-up/down UI, and no token/cost ledger.
- **No offline Bible or offline AI queue:** `public/sw.js` returns HTTP 503 when offline.

## 3. Roadmap status

**No documented product or AI roadmap exists in the repository or Git history.** Commit history reflects recent completed work (migrating from `gpt-4o`/`gpt-4o-mini` to `gpt-5`/`gpt-5-mini`, expanding the tradition picker with AI classification, animating Pastor/Priest on the landing hero, and fixing Firebase authorized domains). Any future improvements (such as adding scripture verification, deuterocanonical verse-linker support, crisis routing, or offline chapter caching) are **unscheduled observations from this audit — not committed roadmap items**.
