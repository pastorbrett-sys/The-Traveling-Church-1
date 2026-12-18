# Chat state

```mermaid
stateDiagram-v2
  [*] --> Welcome
  Welcome --> TraditionChoice: no stored tradition
  TraditionChoice --> Welcome: choose preset or submit custom
  Welcome --> GuestReady: not signed in
  Welcome --> SignedInReady: signed in
  GuestReady --> Streaming: send within guest allowance
  GuestReady --> LoginPrompt: guest allowance reached
  SignedInReady --> Streaming: send within usage allowance
  SignedInReady --> UpgradePrompt: limit reached
  Streaming --> SignedInReady: response received and saved
  Streaming --> GuestReady: guest response received
  Streaming --> Error: request or stream fails
  Error --> GuestReady: guest retries manually
  Error --> SignedInReady: signed-in user retries manually
  LoginPrompt --> SignedInReady: sign in
  UpgradePrompt --> SignedInReady: upgrade/close
  SignedInReady --> Welcome: start new chat
```

Plain English: the welcome state may ask for a tradition, then routes to a guest or signed-in chat path. Messages stream until completion; login and usage limits interrupt sending. Errors show a retry-oriented message, but no automatic resume of a partially streamed answer is implemented.
