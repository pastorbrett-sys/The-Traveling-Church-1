# AI citations, conversation memory, and output handling

## 1. Citations and verification

Sea Scroll makes scripture references inside AI answers **interactive**, but does **not** verify them.

| Mechanism | Source file | What it actually does | Limitations & failure modes |
|---|---|---|---|
| **Chat scripture linking** | `client/src/lib/verse-linker.tsx` (`parseVerseReferences`, `renderTextWithVerseLinks`) | Scans rendered assistant text with `VERSE_REGEX` against `BOOK_MAP` (full names + standard abbreviations like `Gen`, `Ps`, `Rom`, `1 Cor`) and turns matches into clickable gold (`#bf8e00`) `<button>` elements that open `BibleReader` at that book/chapter/verse. | 1) **66-book Protestant canon only:** `BOOK_MAP` omits deuterocanonical/Orthodox books (e.g. Tobit, Sirach, Wisdom of Solomon, 1–3 Maccabees, Enoch), even though Catholic/Orthodox tradition prompts encourage citing them and `ETH`/`ETHE` contain 81 books.<br>2) **No bounds validation:** Regex only checks `\d{1,3}` — a hallucinated reference like `John 99:42` still becomes a clickable link and only fails when `BibleReader` fetches the chapter.<br>3) **No quote verification:** If the AI misquotes a verse, the text is never compared against HelloAO or local Bible files. |
| **Smart Search references** | `server/bibleRoutes.ts` (`POST /api/bible/smart-search`) | Prompts `gpt-5` / `gemini-2.5-flash` to emit `bookId` (1–66), `chapter`, `verse`, and `preview` text in JSON. | The server does **not** look up returned `bookId`/`chapter`/`verse` against HelloAO or local files before responding. Previews are LLM-generated and may not match the user's chosen translation. Actual scripture is only fetched after the user clicks a result card. |
| **Verse Insight grounding** | `client/src/components/bible-reader.tsx` | Embeds the real selected verse text and reference into the user prompt sent to `/api/conversations/:id/messages`. | The assistant's explanation and any additional cross-referenced verses it mentions are not verified afterward. |
| **Unverified-citation UI badge** | — | **(not built)** | There is no visual distinction between verified scripture text from the reader and unverified LLM-quoted scripture in chat. |

## 2. Conversation memory and personalization

### Within a conversation
- **Signed-in chat (`POST /api/conversations/:id/messages`):** Loads **every** saved row from `messages` for that `conversationId` (`chatStorage.getMessagesByConversation(conversationId)`) and sends `[systemPrompt, ...allMessages]` to `gpt-5-mini` or `gemini-2.5-flash`.
- **Context-window trimming / summarization:** **(not built)** — there is no token counter, sliding window, or conversation summary step. Very long threads will grow input token cost linearly until hitting the provider's context limit.
- **Guest chat (`POST /api/chat/guest`):** Completely **stateless** on the server — sends only `[systemPrompt, currentUserMessage]`. Prior turns in the guest UI are **not** sent back to the model, so follow-up questions in guest mode lose conversational context.

### Across sessions & personalization signals
- **Persisted & used by AI:**
  - `conversations` + `messages` tables in PostgreSQL (also migrates anonymous `pastor_session` cookie conversations to `userId` on `GET /api/conversations` via `chatStorage.migrateSessionToUser`).
  - `users.tradition`, `users.traditionCategory`, `users.personaTitle` — sent from client on each message, with a server-side DB fallback (`getUserTradition(authUserId)`) if the client omits it.
  - Active `translation` code (`KJV`, `ETH`, `AMPROT`, etc.) — sent per request from client `localStorage` (`bibleTranslation`), controlling both model routing and Amharic language instructions.
- **Stored in the app but NOT passed to the AI:**
  - User's saved `notes` (reflections & tags)
  - Reading history / `reading_progress`
  - Prayer timer sessions (`prayer_sessions`) or `prayer_requests`
  - Long-term user memory / profile facts across separate conversations **(not built)**

## 3. Output handling and platform presentation

- **Streaming protocol:** Both signed-in and guest chat use **Server-Sent Events (SSE)** (`Content-Type: text/event-stream`), emitting `data: {"content":"..."}` chunks followed by `data: {"done":true}` (or `data: {"error":"..."}`). The client incrementally appends chunks into the active assistant bubble and auto-scrolls to the bottom. Malformed SSE lines are silently ignored; there is no stream resume/reconnect protocol.
- **Formatting:** Chat messages render Markdown with `renderTextWithVerseLinks` converting inline Bible references into interactive buttons.
- **Structured vs. streamed outputs:**
  - **Streamed SSE:** Pastor/Father Brett chat, guest chat, Verse Insight, Discussion follow-up (`/api/conversations/:id/follow-up`).
  - **Non-streamed JSON:** Smart Search (rendered as 6 distinct typed card layouts), Book Synopsis (returns `{ question, answer, followUp }` where `followUp` is prefixed with `Synopsis Above ☝️\n\n`), and Custom Tradition classification.
- **Follow-up suggestions:**
  - First-time chat offers 4 static quick-start buttons (`Study a specific passage`, `I'm confused about a verse`, `I'm struggling with something`, `Something else`).
  - Verse Insight offers 3 static quick-prompt chips (`What does this mean to me?`, `A prayer based on this`, `How can I apply this?`).
  - Book Synopsis and Smart Search `question` cards generate a dynamic AI follow-up question to bridge into an ongoing conversation.
- **Platform parity:** Web desktop, Web mobile, Android, and iOS render the exact same React output components (`PastorChat`, `BibleReader`, `verse-linker.tsx`). Platform differences are strictly container-level (desktop `max-w-4xl` + hover vs. mobile keyboard/viewport handling vs. native `NativeTabBar`, safe-area insets, and light haptics).
