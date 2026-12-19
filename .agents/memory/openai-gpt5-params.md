---
name: GPT-6 model params on Replit AI integration
description: Required parameter constraints for gpt-6-luna and gpt-6.1-sol via the Replit OpenAI integration
---

# GPT-6 family parameter constraints (Replit AI integration)

`gpt-5` and `gpt-5-mini` were retired on the Replit OpenAI integration (HTTP 400 `UNSUPPORTED_MODEL`). Current active models and their live-verified parameter rules:

- **`gpt-6-luna`** (chat, insights, synopsis, follow-ups, tradition classifier):
  - Does **not** accept `reasoning_effort: "minimal"` (HTTP 400).
  - Supported `reasoning_effort` values: `'none'`, `'low'`, `'medium'`, `'high'`, `'xhigh'`.
  - Use **`reasoning_effort: "none"`** + `max_completion_tokens` for fast, low-latency streaming and short JSON outputs.
- **`gpt-6.1-sol`** (Smart Search, weekly verse selection):
  - Does **not** accept `reasoning_effort: "minimal"` or `"none"` (HTTP 400).
  - Supported `reasoning_effort` values: `'low'`, `'medium'`, `'high'`, `'xhigh'`.
  - Use **`reasoning_effort: "low"`** + `max_completion_tokens` with headroom for reasoning tokens.
- Keep `temperature` omitted and use `max_completion_tokens` (not `max_tokens`).

**Why:** Switching model IDs without updating `reasoning_effort` causes every OpenAI call to fail with HTTP 400 `unsupported_value`.

**How to apply:** English AI paths route through `getChatModel`→`gpt-6-luna` and `getSearchModel`→`gpt-6.1-sol` in `server/aiRouter.ts`; non-English (Amharic) remains on `gemini-2.5-flash`.
