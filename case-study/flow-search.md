# Core flow: search the Bible

## Text / reference search

1. Open Bible mode and open the search field.
2. Type at least two characters.
3. After a 500 ms debounce, signed-in users submit a Smart Search request with query and current translation.
4. A JSON interpretation and up to five typed results can appear: verse, topic, question, book, character or word study.
5. Choose a result. Verse/book results navigate the reader; question opens a discussion; topic/character/word-study results present linked verse choices.

## Platform and gate differences

- All four platforms use the same search UI and endpoint. The native version keeps the fixed tabs and safe-area layout.
- Smart Search requires authentication. Guests see a login prompt rather than an AI result.
- Search result click-through uses a separate credit endpoint; a limit response opens limit/upgrade UI.
- Regular text search route exists, but the current Smart Search UI primarily calls the AI endpoint. Exact use of the basic search route is not assumed.

## Wait and failure points

- Input waits 500 ms before request.
- AI response is not streamed in this endpoint; the screen waits for the full JSON response.
- Invalid JSON returns an error. Client shows “Search failed” / “Please try again.”
- Usage limit returns 429, clears current results and records reset information.
- AI-generated previews, references and relevance are not independently verified against returned Bible text in this flow.
