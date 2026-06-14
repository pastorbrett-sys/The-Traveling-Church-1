---
name: GPT-5 model params on Replit AI integration
description: Required parameter changes when using gpt-5 / gpt-5-mini via the Replit OpenAI integration
---

# GPT-5 family parameter constraints (Replit AI integration)

When using `gpt-5` / `gpt-5-mini` through `AI_INTEGRATIONS_OPENAI_*` (the Replit OpenAI integration), these are hard requirements — verified live, not guesses:

- **`temperature` must be omitted** (only the default `1` is accepted). Any other value → HTTP 400 `Unsupported value: 'temperature'`.
- **Use `max_completion_tokens`, not `max_tokens`.**
- **Reasoning tokens count against `max_completion_tokens`.** With default reasoning effort, a small budget (e.g. 50–200) gets entirely consumed by hidden reasoning and the call returns an **empty string** (no error). 

**Why:** GPT-5 are reasoning models; gpt-4o was not. A naive model-string swap silently breaks short-output calls and 400s on any non-default temperature.

**How to apply:** For latency-sensitive / short-output calls (chat streaming, classification, synopsis, follow-up questions, verse selection), add `reasoning_effort: "minimal"` AND give `max_completion_tokens` headroom above the expected output. `response_format: { type: "json_object" }` works fine combined with `reasoning_effort: "minimal"`.

This app's English AI paths route through `getChatModel`→`gpt-5-mini` and `getSearchModel`→`gpt-5` in `server/aiRouter.ts`; non-English stays on `gemini-2.5-flash`. Gemini calls keep their own `temperature`/`maxTokens` (handled by the gemini helper, unaffected).
