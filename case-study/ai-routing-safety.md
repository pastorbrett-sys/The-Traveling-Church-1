# AI routing, orchestration and safety

## Routing

- **Chat:** English/default translations → GPT-5 mini; ETH/AMPROT → Gemini 2.5 Flash.
- **Smart Search:** English/default → GPT-5; ETH/AMPROT → Gemini 2.5 Flash.
- **Book synopsis and its follow-up:** chat model route for selected translation.
- **Custom tradition classification:** GPT-5 mini, JSON output.
- **Weekly verse selection:** GPT-5, with a rotating hardcoded verse fallback on error or invalid output.
- **Notification translation:** Gemini 2.5 Flash through the configured OpenAI-compatible client; translation is cached in process memory, with original-language fallback on error.
- No agent loop, tool/function calling, complex-vs-simple classifier, model ensemble or general chat model fallback was found.

## Limits and output control

- Authenticated feature requests check user allowances. Free-tier and Pro-tier limits are defined in schema/usage service; guest chat uses a separate 5-message/24-hour server count.
- Chat streams with a token ceiling; Smart Search requires parseable JSON and fails when parsing fails.
- Gemini generation has temperature/max-output settings; GPT-5 calls use minimal reasoning and completion-token limits where shown.
- Models and prompts are selected in server code; no remote model flag or A/B rollout was found.

## Theological and safety behavior

Evidence present:

- Chat persona asks for empathy, non-judgment, respect for beliefs and relevant scripture.
- It says it does not replace professional counseling or in-person pastoral care and asks the model to recommend professional help for serious mental health concerns.
- Tradition selection appends Catholic, Orthodox, Protestant or ecumenical guidance.
- Custom tradition input is categorized by an LLM and constrained to allowed JSON fields/categories.

Gaps:

- No crisis detection/routing, self-harm flow, emergency contact policy, medical/legal advice classifier, topic refusal layer or provider moderation API was identified.
- No guardrail ensures a quoted verse exists in the selected translation or prevents inaccurate references.
- Tradition-specific prompt recommendations are not checked against a controlled source library.
- The system prompt says “respect all beliefs” but does not define a refusal behavior for off-topic prompts.
- No human review or feedback path is wired to an answer-quality workflow in the reviewed chat.
