import { z } from 'zod';
import type { SmartSearchResult } from '@shared/models/bible';
import { getAIClient, getSearchModel, geminiStreamContent, isNonEnglish } from './aiRouter';

const text = z.string().min(1);
const number = z.number().int().positive();
const ref = z.object({ reference: text, bookId: number, chapter: number, verse: number });
const verse = ref.extend({ preview: text });
const example = ref.extend({ context: text });
const card = z.discriminatedUnion('type', [
  verse.extend({ type: z.literal('verse') }),
  z.object({ type: z.literal('book'), bookId: number, chapters: number, bookName: text, description: text }),
  z.object({ type: z.literal('question'), question: text, briefAnswer: text, suggestedPrompt: text }),
  z.object({ type: z.literal('topic'), title: text, description: text, verses: z.array(verse).min(1) }),
  z.object({ type: z.literal('character'), name: text, description: text, keyVerses: z.array(example).min(1) }),
  z.object({ type: z.literal('word_study'), word: text, originalLanguage: text, meaning: text, usageExamples: z.array(example).min(1) }),
]);

// Finish only at a complete object inside results[], never inside a quotation
// or a nested reference. Parse the prefix as JSON before making a card tappable.
export async function* searchCards(chunks: AsyncIterable<string>) {
  let buffer = '', quoted = false, escaped = false, depth = 0, emitted = 0;
  for await (const chunk of chunks) {
    for (const c of chunk) {
      if (!buffer && c !== '{') continue;
      buffer += c;
      if (quoted) {
        if (escaped) escaped = false;
        else if (c === '\\') escaped = true;
        else if (c === '"') quoted = false;
        continue;
      }
      if (c === '"') quoted = true;
      if (c === '{' || c === '[') depth++;
      if (c === '}' || c === ']') depth--;
      if (c !== '}' || (depth !== 2 && depth !== 0)) continue;
      const parsed = JSON.parse(buffer + (depth ? ']}' : ''));
      const results: SmartSearchResult[] = z.array(card).max(5).parse(parsed.results);
      if (results.length > emitted || !depth) {
        emitted = results.length;
        yield { interpretation: typeof parsed.interpretation === 'string' ? parsed.interpretation : '', results, done: !depth };
      }
      if (!depth) return;
    }
  }
  throw new Error('Incomplete search response');
}

export async function* searchTokens(translation: string, prompt: string, query: string, signal: AbortSignal) {
  const model = getSearchModel(translation);
  const messages = [
    { role: 'system' as const, content: prompt + '\nKeep interpretation under ten words. For questions, put the concise question result first, followed by a topic with 3 relevant passages. Keep previews short.' },
    { role: 'user' as const, content: query },
  ];
  if (isNonEnglish(translation)) {
    yield* geminiStreamContent(model, messages, { maxTokens: 2048, temperature: 0.7, signal });
    return;
  }
  const stream = await getAIClient(translation).chat.completions.create({
    messages, model, max_completion_tokens: 2000, reasoning_effort: 'low', stream: true,
  }, { signal });
  for await (const part of stream) {
    const text = part.choices[0]?.delta?.content;
    if (text) yield text;
  }
}
