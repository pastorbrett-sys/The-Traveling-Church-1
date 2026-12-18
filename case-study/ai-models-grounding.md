# AI model inventory and grounding

## Models found in Sea Scroll-facing code

| Model ID | Provider path | Use evidenced in code | Notes |
|---|---|---|---|
| `gpt-5-mini` | Replit OpenAI-compatible integration | English Pastor Brett chat, book synopsis/follow-up, custom tradition classification | Chat uses `reasoning_effort: "minimal"` and max output settings. Tradition classifier requests JSON. |
| `gpt-5` | Replit OpenAI-compatible integration | English Smart Search; weekly verse selector | Search is structured-result generation, not passage retrieval. Weekly selection has a preset fallback list. |
| `gemini-2.5-flash` | Gemini generation endpoint or OpenAI-compatible client configured for the Gemini model | Chat/search/synopsis for Amharic Bible translation codes; notification translation | Chat translation codes are ETH and AMPROT. Notification translations are cached in memory. |

No embeddings, vector database, fine-tuning, retrieval model, speech model, or dedicated moderation model was found in the Sea Scroll flows reviewed.

## Grounding strategy

- Pastor Brett receives a role/persona system prompt, optional tradition instruction, translation-language instruction and conversation messages.
- Verse insight passes the selected verse text and reference as part of the user message. The general chat route then uses its ordinary system prompt/history.
- Book synopsis asks the model to explain a named book but does not retrieve a commentary or Bible text.
- Smart Search sends the query to an LLM with a task/schema prompt that includes book IDs and expected JSON shapes. It does not query scripture passages before generation.
- Bible reader separately retrieves real chapter/verse text from HelloAO or local files. The current AI prompts do not include those retrieved results as a verified retrieval context, except where the client embeds selected verse text into an insight prompt.
- Weekly verse generation asks for WEB text and parses returned JSON; on failure it picks from a hardcoded WEB fallback list. The generated model text is not checked against a Bible source after generation.

Therefore this is prompt/context grounding, not RAG. There is no evidence of chunked corpus indexing, vector search, retrieved commentaries, cross-reference retrieval or fine-tuning in this product.

## Corpus and rights

- Common translation text is served through HelloAO API mappings (KJV, BSB, WEB, ASV in the reviewed service).
- Ethiopian Orthodox Amharic/English and Protestant Amharic content is read from local data files.
- WEB fallback verse data is marked public domain in code. Licensing/attribution for all other source data was not established in the repository; Brett should review.
- User notes, reading progress and other users' conversations are not supplied to the model as a knowledge base.
