import { dailyVerses } from './dailyVerseData';
import type { SmartSearchResultVerse } from './models/bible';

// Match whole words in the curated World English Bible collection. Opening a
// preview still goes through Smart Search's credit check and selected translation.
const groups = [
  'anxiety anxious worry worries worrying worried', 'fear afraid scared fears',
  'peace peaceful', 'pray praying prayer prayers', 'hope hopeful',
  'forgive forgiving forgiveness forgiven', 'strength strong strengthen',
  'sad sadness sorrow grief grieving', 'patience patient', 'joy joyful rejoice',
  'love loving loved', 'trust trusting', 'loneliness lonely alone',
  'wisdom wise', 'grace gracious', 'anger angry', 'thankful gratitude thanksgiving',
];
const aliases = new Map<string, string>();
for (const group of groups) {
  const words = group.split(' ');
  for (const word of words) aliases.set(word, words[0]);
}
const stop = new Set('what when where which does have about bible biblical holy scripture scriptures verse verses mean meaning says said with from tell give show some this that there these them they their your should would could jesus christ lord god help find search into through looking teach teaches will more need feel feeling dealing deal please'.split(' '));
const terms = (text: string) => new Set((text.toLowerCase().match(/[a-z]{4,}/g) ?? [])
  .filter(word => !stop.has(word)).map(word => aliases.get(word) ?? word));
const index = dailyVerses.map(v => ({ v, words: terms(v.text), summary: terms(v.notificationText) }));

export function quickVerses(query: string, translation: string): SmartSearchResultVerse[] {
  if (!['KJV', 'BSB', 'ASV', 'WEB'].includes(translation) || /\d/.test(query)) return [];
  const keywords = Array.from(terms(query));
  if (!keywords.length) return [];
  const seen = new Set<string>();
  return index.filter(({ words, summary }) => keywords.every(k => words.has(k) || summary.has(k)))
    .sort((a,b) => keywords.filter(k => b.words.has(k)).length - keywords.filter(k => a.words.has(k)).length)
    .filter(({v}) => {
      const key = `${v.bookId}:${v.chapter}:${v.verse}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 2).map(({v}) => ({
      type: 'verse', bookId: v.bookId, chapter: v.chapter, verse: v.verse,
      reference: `${v.book} ${v.chapter}:${v.verse}${v.endVerse ? `–${v.endVerse}` : ''}`,
      preview: `WEB · ${v.text}`,
    }));
}
