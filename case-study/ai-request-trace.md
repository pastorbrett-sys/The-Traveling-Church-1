# Signed-in AI chat request trace

```mermaid
sequenceDiagram
  actor Person as User
  participant Client as Sea Scroll client
  participant API as Shared Express API
  participant DB as Shared PostgreSQL
  participant Model as Selected AI model

  Person->>Client: Type and send question
  Client->>API: POST conversation message + translation + tradition
  API->>API: Resolve account, feature type and usage limit
  API->>DB: Save user message; load conversation history
  API->>API: Add system persona, language and tradition instructions
  API->>Model: Send messages to GPT-5 mini or Gemini 2.5 Flash
  Model-->>API: Stream answer chunks
  API-->>Client: SSE content chunks
  Client-->>Person: Render partial Markdown response
  API->>DB: Save completed assistant message
  API-->>Client: SSE done event
```

Plain English: the client sends the question and current translation/tradition. The server checks the signed-in user's allowance, stores the message, loads conversation history, adds the prompt instructions and asks the routed model to respond. Text streams back to the screen while the final answer is stored. This is a code trace only; no live request or timing benchmark was run. The path has no scripture-retrieval call between the question and the model.

## Timing visible from code

| Step | Timing evidence |
|---|---|
| Tap and local UI update | Starts immediately; no measured duration |
| Auth token, server checks, database write/history read | Calls are sequential/asynchronous; no timeout or latency metric found |
| First model output | Variable; Gemini stream logs first-token elapsed time, but no result was collected for this case study |
| Remaining response | Streamed as provider chunks; total generation duration is not fixed |
| Save assistant response and final SSE event | Occurs after generation; database latency is not measured |

Web desktop, web mobile, Android and iOS use this same request sequence. Native sign-in/purchase gates and keyboard/safe-area behavior happen around it; they do not select a different chat pipeline.
