# Core flow: read a Bible chapter

## Common flow

1. Open Study and switch to **Bible**, or open the Bible tab on native.
2. Choose a Bible translation (the default is selected from language/browser preference; otherwise KJV).
3. Open book picker, choose a book, then choose a chapter.
4. Wait for chapter retrieval. Read and scroll the verses.
5. Optional branches: select one/more verses, compare translations, copy/share, save a note, request an insight, or continue discussion.
6. Move chapter back/forward or return to Chat/another tab.

## Platform differences

- **Web desktop:** click controls and use browser scrolling. Search and book picker are shared React overlays.
- **Web mobile:** same controls in a narrow layout; keyboard dismissal and visual viewport handling have explicit reader code paths.
- **Android/iOS:** same reader; native tab bar, haptics, safe-area offsets and notification deep links add device behavior.

## Decision points and endings

- No sign-in: reading is available, but AI Smart Search, notes, verse insights and book synopsis lead to a login prompt.
- Missing book/chapter response: API reports a server error; reader exposes loading/error behavior, no offline source fallback is documented.
- A chapter can end as normal reading, selected verse action, saved note, open comparison, insight or discussion.

## Evidence

Reader uses `/api/bible/translations`, `/books/:translation`, `/chapter/:translation/:bookId/:chapter`, `/compare`, `/notes` and AI endpoints documented separately.
