# Core flow: ask the AI for Bible study

## Pastor Brett chat

1. Open Study/Chat.
2. New users are greeted and offered a tradition choice (Protestant, Catholic, Orthodox, Other or Not sure); signed-in users can change it later.
3. Optionally tap one of the quick-start choices, or type a question.
4. Guests can send a limited number of messages. Further use prompts sign-in. Signed-in messages are checked against feature limits.
5. The client posts the message and translation, then reads a Server-Sent Events stream.
6. Assistant text appears incrementally; it is saved to conversation history for authenticated chats.

## Verse insight and book synopsis

- Select one or more verses → **Get insight** → app creates an `Insight:` conversation and sends selected verse text/reference in the user prompt. Assistant response streams as a conversation.
- On chapter screen choose synopsis → server generates a short synopsis plus a follow-up prompt in parallel → discussion UI opens. Account and usage limits apply.

## Platform differences

Web desktop/mobile and both native apps share prompts, model routing and message rendering. Native adds tabs, haptics and native keyboard/safe-area handling. No different model or theological policy per device was found.

## End states and failure

- Chat ends with a rendered response or a retry-oriented error message.
- Usage-limit responses open an upgrade dialog.
- Guest messages are not stored as durable conversation history by the guest endpoint.
- Streaming interruption, model timeout, output truth, crisis handling and actual provider moderation are not made explicit in this UI.
