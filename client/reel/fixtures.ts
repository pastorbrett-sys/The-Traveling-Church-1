import { QueryClient } from "@tanstack/react-query";
import type { SmartSearchResponse } from "@shared/models/bible";

const noop = () => {};
export const preferences = { getItem: () => "KJV", setItem: noop };
export const usePlatform = () => ({
  platform: "ios",
  isNative: true,
  isSimulating: true,
});
export const useAuth = () => ({ user: { id: "demo" }, isLoading: false });
export const useOnboardingState = () => ({
  isReady: false,
  shouldShowTooltip: () => false,
  markSeen: noop,
  getTooltipText: () => "",
});
export const LoginSheet = () => null;
export const UpgradeDialog = () => null;
export const OnboardingTooltip = () => null;
export const ImpactStyle = { Light: "light", Medium: "medium" };
export const Haptics = { impact: async () => {} };
export const getGlobalActiveTab = () => document.body.dataset.tab;
export const setGlobalActiveTab = noop;
export const subscribeToActiveTab = () => noop;
const silentTimer = {
  isPlaying: false,
  currentTrack: "",
  tracks: [],
  isLoading: false,
  pause: noop,
  startWithTimer: noop,
  resumeWithTimer: noop,
  selectTrack: noop,
  isTimerRunning: false,
  timerTimeRemaining: 300,
  timerDuration: 5,
  timerProgress: 0,
  startGlobalTimer: noop,
  pauseGlobalTimer: noop,
  resumeGlobalTimer: noop,
  stopGlobalTimer: noop,
};
export const usePrayerAudioContext = () => silentTimer;

export const client = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      gcTime: Infinity,
      retry: false,
      queryFn: ({ queryKey }) => {
        throw Error(`Missing reel fixture: ${queryKey.join("/")}`);
      },
    },
  },
});
const books =
  "Genesis Exodus Leviticus Numbers Deuteronomy Joshua Judges Ruth 1_Samuel 2_Samuel 1_Kings 2_Kings 1_Chronicles 2_Chronicles Ezra Nehemiah Esther Job Psalms".split(
    " "
  );
const chapters = [
  50, 40, 27, 36, 34, 24, 21, 4, 31, 24, 22, 25, 29, 36, 10, 13, 10, 42, 150,
];
client.setQueryData(
  ["/api/bible/translations"],
  [{ short_name: "KJV", full_name: "King James Version" }]
);
client.setQueryData(
  ["/api/bible/books", "KJV"],
  books.map((name, i) => ({
    bookid: i + 1,
    name: name.replace("_", " "),
    chapters: chapters[i],
  }))
);
const psalm = [
  "§The Lord is my shepherd§The LORD is my shepherd; I shall not want.",
  "He maketh me to lie down in green pastures: he leadeth me beside the still waters.",
  "He restoreth my soul: he leadeth me in the paths of righteousness for his name’s sake.",
  "Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.",
  "Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.",
  "Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.",
];
client.setQueryData(["/api/bible/chapter", "KJV", 19, 23], {
  book: "Psalms",
  chapter: 23,
  verses: psalm.map((text, i) => ({ pk: i + 1, verse: i + 1, text })),
});

const insight = `**Why still waters?**\n\nA shepherd knows where the flock can drink safely. In this psalm, David imagines God doing that for him: finding a quiet place and giving him time to rest.\n\n**A moment for today**\n\nThink of a place where your breathing slows down. What would it feel like to let God lead you there, even for a few minutes?`;
export async function apiFetch(path: string) {
  if (path === "/api/conversations") return Response.json({ id: "reel" });
  if (path !== "/api/conversations/reel/messages")
    throw Error(`Unexpected reel request: ${path}`);
  const words = insight.match(/\S+\s*/g)!;
  const encoder = new TextEncoder();
  return new Response(
    new ReadableStream({
      async pull(controller) {
        await new Promise((r) =>
          setTimeout(
            r,
            words.length > 2 && words[0].startsWith("**Why") ? 700 : 107
          )
        );
        const content = words.splice(0, 2).join("");
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ content })}\n\n`)
        );
        if (!words.length) controller.close();
      },
    })
  );
}
export const apiRequest = apiFetch;
export const question = "Verses about anxiety";
export async function runSmartSearch(
  query: string,
  _translation: string,
  signal: AbortSignal,
  show: (r: SmartSearchResponse) => void
) {
  if (query !== question) return;
  const results: SmartSearchResponse["results"] = [
    {
      type: "verse",
      reference: "Philippians 4:6–7",
      bookId: 50,
      chapter: 4,
      verse: 6,
      preview:
        "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.",
    },
    {
      type: "verse",
      reference: "Matthew 6:34",
      bookId: 40,
      chapter: 6,
      verse: 34,
      preview:
        "Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself.",
    },
    {
      type: "question",
      question: "What does the Bible say about anxiety?",
      briefAnswer:
        "Jesus invites us to take one day at a time. Paul offers a practical way to begin: bring a specific worry to God in prayer.",
      suggestedPrompt: question,
    },
    {
      type: "topic",
      title: "Peace in uncertain times",
      description: "Passages about trust, rest, and courage.",
      verses: [
        {
          reference: "1 Peter 5:7",
          bookId: 60,
          chapter: 5,
          verse: 7,
          preview: "Casting all your care upon him; for he careth for you.",
        },
        {
          reference: "John 14:27",
          bookId: 43,
          chapter: 14,
          verse: 27,
          preview: "Peace I leave with you, my peace I give unto you.",
        },
        {
          reference: "Psalm 56:3",
          bookId: 19,
          chapter: 56,
          verse: 3,
          preview: "What time I am afraid, I will trust in thee.",
        },
      ],
    },
  ];
  for (let i = 1; i <= results.length; i++) {
    await new Promise((r) => setTimeout(r, i === 1 ? 170 : 440));
    if (signal.aborted) return;
    show({ query, interpretation: "", results: results.slice(0, i) });
  }
}
