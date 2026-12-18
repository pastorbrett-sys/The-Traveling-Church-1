# Content model

## Reader content

- **Translation** → has a title/code and a collection of books.
- **Book** → has an order/ID and chapter count.
- **Chapter** → belongs to a book and translation; contains ordered verses.
- **Verse** → numbered text, optionally displayed with section headings/poetry formatting; can be selected singly or as a range.
- External Bible provider content: HelloAO returns supported common translation data. Local Ethiopian Orthodox/Amharic files supply ETH, ETHE and AMPROT content.

## Study content

- **Conversation** → has a title, account/session owner, creation time; contains ordered user/assistant messages.
- **Message** → role, content, timestamp and conversation ID.
- **Verse insight/discussion** → uses the same conversation/message store but is started with a verse or question prompt.
- **User note** → account owner, verse reference/text, note body, tags, book/chapter/verse and timestamps. A separate session-scoped `bible_notes` schema/API also exists; current usage is unclear.
- **Reading progress** → session ID plus book/chapter/completion time in the schema/API; actual current-reader wiring is uncertain.
- **Smart-search result** → typed JSON suggestion: verse, topic, question, book, character or word study. AI-created preview text is not checked against the text service before display.

## Account and service content

- **User profile** → account identity, billing links/entitlements, language, tradition/persona, onboarding tooltip flags.
- **Usage** → feature counts by period; a daily row is used for Pro usage. Credits can be stored separately.
- **Push token / preference** → per-device token and timezone, per-user opt-in for notification types.
- **Prayer request/session** → submitted request and optional response; timer duration/completion and whether music was active.

The ERD covers relevant entities and marks schema-only or uncertain relationships. It excludes church content tables.
