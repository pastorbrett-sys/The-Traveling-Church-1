# AI evaluation, cost, observability and privacy

## Evaluation and feedback

- No benchmark question set, citation-accuracy test, human evaluation rubric, AI-specific test suite, user thumbs-up/down or quality-results report was found in the reviewed product code.
- This case study did not call a model or create evaluation data.

## Cost and latency controls

- Model token ceilings and per-user feature allowances are explicit; the schema distinguishes free monthly and Pro daily feature use.
- Guest chat has a five-message counter per 24-hour window in server memory. This is an allowance, not a per-user provider-cost estimate.
- No per-request dollar estimate, cost report, AI token ledger, embedding cache or prompt cache was identified.
- Gemini stream logs HTTP response, first token and completion times. These are not persisted as a performance series; no production latency figures are known.
- Verse insight responses may be cached in process memory by translation/reference; notification translations also have in-memory cache. Neither survives process restart.
- No automatic model fallback is present for chat; user-facing failure is generic.

## Observability

- Server logs translation/model choice for chat and timing markers for Gemini streaming.
- Errors are logged for chat, Smart Search JSON parsing, synopsis, translation and weekly verse generation.
- Notification delivery logs include type, verse reference/text, recipient count and status.
- No AI prompt/model version registry, tracing span, request ID, evaluation dashboard or deployment experiment system was identified.
- Some errors may include response text/provider details in logs; no log-redaction or retention policy was established here.

## Data sent and stored

- Chat sends current question and, for an authenticated conversation, prior messages to the configured model provider. Tradition/language instructions are included. Verse insight additionally embeds selected verse text and reference in the user prompt.
- Smart Search sends the query and translation-dependent instructions to a model.
- Custom tradition classification sends the user's custom tradition description to GPT-5 mini.
- Push translation sends verse text, short notification text and reference to Gemini for non-English language groups.
- Signed-in conversation messages are stored in the shared database. Guest chat responses are not stored by the guest route. Smart Search query storage was not found in the reviewed handler.
- No in-app AI opt-out, export, provider retention control or AI-specific deletion setting was found. General account/conversation deletion routes exist, but provider retention rules are not established in this repository.
