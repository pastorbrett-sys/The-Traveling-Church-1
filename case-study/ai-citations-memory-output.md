# AI citations, memory and output

## Citations and verification

- Chat prompt says to share relevant scripture when appropriate but does not require a citation format.
- Smart Search requests references, book IDs and previews in a JSON schema. The server parses the JSON but does not look up every generated reference in the scripture provider before returning it.
- Verse insight uses user-selected verse text/reference as context; the answer is not post-checked against that text.
- `renderTextWithVerseLinks` can turn recognized Bible references in assistant text into reader links. A link is navigation, not a validity check.
- No automatic citation audit, quote matching or “unverified citation” state was found.

## Conversation memory and personalization

- Signed-in chat reloads saved messages and sends the full conversation message list to the model with the system prompt.
- No token-based trimming, summary memory or separate long-term AI memory was found.
- Tradition is supplied as a prompt instruction. Translation selection is supplied with each request.
- Notes, reading progress, prior prayer activity and other account data are not added to chat context in the reviewed route.
- Guest chat sends only the current question with the system prompt and does not persist message history through the guest endpoint.

## Output formatting and UI

- Signed-in and guest chat stream via SSE. The client progressively updates the last assistant message and renders Markdown.
- Smart Search returns complete structured JSON; the client chooses a card layout based on the result type.
- Synopsis returns a paragraph plus a separately generated follow-up question; verse insight uses the conversation renderer.
- Web, Android and iOS use the same assistant output UI. Platform differences are safe areas, keyboard behavior and native navigation, not response content.
