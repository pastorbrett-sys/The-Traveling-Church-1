# Scripture content preparation and serving

```mermaid
flowchart TD
  HelloAO[HelloAO translation API] --> ServiceMap[Map translation and book identifiers]
  ServiceMap --> ChapterParse[Parse chapter headings and verse content]
  ChapterParse --> ReaderAPI[Chapter and verse API response]
  ReaderAPI --> ClientReader[Render in Bible reader]
  LocalFiles[Local Ethiopian / Amharic JSON files] --> LoadBook[Load and cache book data]
  LoadBook --> LocalParse[Map book, chapter, section and verse]
  LocalParse --> ReaderAPI
  Query[Smart Search query] --> SmartPrompt[Add query to task prompt and book-ID map]
  SmartPrompt --> LLM[Generate structured search JSON]
  LLM --> SearchUI[Show typed result cards]
```

Plain English: actual Bible text is fetched from the translation service or parsed from local Ethiopian files, then sent to the reader. Smart Search does not use this content-serving path as an ingestion pipeline: it asks an LLM to propose results from its prompt and query. No cleaning/chunking pipeline, embeddings, document index or searchable AI corpus was found.
