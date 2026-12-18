# AI retrieval and ranking

```mermaid
flowchart TD
  UserQuery[User search query] --> AuthGate[Check account and usage allowance]
  AuthGate --> Prompt[Attach Smart Search instructions, book IDs and JSON result schema]
  Prompt --> Route{Bible translation}
  Route -->|English/common| GPT[GPT-5]
  Route -->|Amharic ETH or AMPROT| Flash[Gemini 2.5 Flash]
  GPT --> Parse[Parse model JSON]
  Flash --> Parse
  Parse --> Cards[Return up to five typed result suggestions]
  Cards --> UserChoice[User selects result]
  UserChoice --> Credit[Check and consume search credit]
  Credit --> Navigate[Open verse/book or discussion]
  Navigate --> VerseAPI[Fetch actual passage separately when reader opens]
```

Plain English: Smart Search uses the words the user typed plus a prompt describing result types; the LLM invents/chooses structured suggestions. The server parses JSON and the user then picks a result. A separate credit check occurs on click-through, and the reader fetches real scripture text after navigation. There is no keyword-plus-vector search, ranked passage retrieval, reranker, reference verification or cross-reference chain in this Smart Search path.
