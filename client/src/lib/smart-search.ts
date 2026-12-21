import type { SmartSearchResponse, SmartSearchResultVerse } from '@shared/models/bible';
import { readChatEvents } from './chat-stream';
import { chatStreamRequest, apiFetch } from './queryClient';

type Update = SmartSearchResponse & { quick?: boolean; done?: boolean; error?: string };

export async function runSmartSearch(query: string, translation: string, signal: AbortSignal,
  show: (response: SmartSearchResponse) => void, limit: (resetAt: string | null) => void) {
  let matches: SmartSearchResultVerse[] = [];
  let received = false;
  const publish = (data: SmartSearchResponse) => {
    if (signal.aborted) return;
    const seen = new Set(matches.map(v => `${v.bookId}:${v.chapter}:${v.verse}`));
    const results = [...matches];
    const rest = data.results.flatMap((card): SmartSearchResponse['results'] => {
      if (card.type === 'verse' && seen.has(`${card.bookId}:${card.chapter}:${card.verse}`)) return [];
      if (card.type === 'topic' && matches.length) {
        const verses = card.verses.filter(v => !seen.has(`${v.bookId}:${v.chapter}:${v.verse}`));
        return verses.length ? [{ ...card, verses }] : [];
      }
      return [card];
    });
    show({ query, interpretation: matches.length ? '' : data.interpretation, results: [...results, ...rest] });
  };

  // Older live servers respond with a single JSON body. If no headers arrive
  // promptly, check the existing quota endpoint before offering local matches.
  const fallback = setTimeout(async () => {
    try {
      const { quickVerses } = await import('@shared/quick-verses');
      const local = quickVerses(query, translation);
      if (received || signal.aborted || !local.length) return;
      const summary = await apiFetch('/api/usage/summary', { signal });
      if (!summary.ok) return;
      const usage = await summary.json();
      if (received || signal.aborted) return;
      if (usage.smart_search?.remaining > 0 || (usage.isPro && usage.credits > 0)) {
        matches = local;
        publish({ query, interpretation: '', results: [] });
      }
    } catch (error) {
      if (!signal.aborted) console.warn('Smart Search preview unavailable', error);
    }
  }, 350);

  try {
    const response = await chatStreamRequest('/api/bible/smart-search', { query, translation, stream: true }, signal);
    received = true;
    if (signal.aborted) return;
    if (response.status === 429) {
      const data = await response.json();
      if (!signal.aborted) limit(data.resetAt ?? null);
      return;
    }
    if (!response.ok) throw new Error(`Search failed (${response.status})`);
    if (!response.headers.get('content-type')?.includes('text/event-stream')) {
      publish(await response.json());
      return;
    }
    for await (const update of readChatEvents<Update>(response)) {
      if (signal.aborted) return;
      if (update.quick) {
        matches = update.results.filter((v): v is SmartSearchResultVerse => v.type === 'verse');
      }
      publish(update);
      if (update.done) return;
    }
    throw new Error('Search stream closed before completion');
  } finally {
    received = true;
    clearTimeout(fallback);
  }
}
