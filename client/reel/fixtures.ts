import { QueryClient } from "@tanstack/react-query";
import type {
  SmartSearchResponse,
  SmartSearchResult,
} from "@shared/models/bible";
import bible from "./bible.json";
import answers from "./answers.json";
export { usePrayerAudioContext } from "./sound";

// No access to the viewer's account, preferences, or notes. These adapters
// serve the app components only inside the isolated recording iframe.
const noop = () => {};
export const preferences = {
  getItem: (key: string) => (key === "bibleTranslation" ? "KJV" : null),
  setItem: noop,
};
export const usePlatform = () => ({
  platform: "ios",
  isNative: true,
  isSimulating: true,
});
export const useAuth = () => ({
  user: { id: "reel" },
  isAuthenticated: true,
  isLoading: false,
});
export const useOnboardingState = () => ({
  isReady: false,
  shouldShowTooltip: () => false,
  markSeen: noop,
  getTooltipText: () => "",
});
export const LoginSheet = () => null;
export const UpgradeDialog = () => null;
export const OnboardingTooltip = () => null;
export default function Navigation() {
  return null;
}
export const ImpactStyle = { Light: "light", Medium: "medium" };
export const Haptics = { impact: async () => {} };
export const getGlobalActiveTab = () => document.body.dataset.tab;
export const setGlobalActiveTab = noop;
export const subscribeToActiveTab = () => noop;
export const getBottomNavOffset = () => "98px";
export const getBottomInset = () => "34px";
export const client = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      gcTime: Infinity,
      retry: false,
      queryFn: ({ queryKey }) => {
        throw Error(`Missing recording: ${queryKey.join("/")}`);
      },
    },
  },
});
export const queryClient = client;
client.setQueryData(["/api/notes"], { notes: [], count: 0 });
client.setQueryData(
  ["/api/bible/translations"],
  [{ short_name: "KJV", full_name: "King James Version" }]
);
client.setQueryData(["/api/bible/books", "KJV"], bible.books);
for (const chapter of bible.chapters)
  client.setQueryData(
    ["/api/bible/chapter", "KJV", chapter.bookId, chapter.chapter],
    chapter
  );

// Captured SSE text, re-chunked for repeatable playback. No generated copy or
// network fallbacks: a new script needs a matching recording from the backend.
export async function apiFetch(path: string, request: RequestInit) {
  // A replayed result must never debit a viewer's search credits.
  if (
    path === "/api/bible/smart-search/use-credit" &&
    request.method === "POST"
  )
    return new Response(null, { status: 204 });
  const { title, content } = JSON.parse(String(request.body));
  if (path === "/api/conversations" && title === "Insight: Philippians 4:6")
    return Response.json({ id: "philippians" });
  if (path !== "/api/conversations/philippians/messages")
    throw Error(`No recorded exchange: ${path}`);
  const first =
    content.startsWith("Please explain this Bible verse") &&
    content.includes("Philippians 4:6");
  if (!first && content !== answers.follow.prompt)
    throw Error("Unrecorded follow-up");
  const text = first ? answers.insight.text : answers.follow.text;
  const words = text.match(/\S+\s*/g)!;
  const encoder = new TextEncoder();
  return new Response(
    new ReadableStream({
      async pull(controller) {
        await new Promise((r) => setTimeout(r, 85));
        const content = words.splice(0, 3).join("");
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ content })}\n\n`)
        );
        if (!words.length) controller.close();
      },
    })
  );
}
export const apiRequest = apiFetch;
export const question = answers.search[1].query;
export async function runSmartSearch(
  query: string,
  _translation: string,
  signal: AbortSignal,
  show: (r: SmartSearchResponse) => void
) {
  if (query !== question) return;
  const [quick, final] = answers.search;
  const passages = bible.searchPassages;
  const results: SmartSearchResult[] = quick.results.map((r) => ({
    type: "verse" as const,
    ...passages.find(
      (v) => v.reference === ("reference" in r ? r.reference : "")
    )!,
  }));
  show({ query, interpretation: "", results: [...results] });
  for (const card of final.results) {
    await new Promise((r) => setTimeout(r, 480));
    if (signal.aborted) return;
    if ("question" in card && card.question)
      results.push({ ...card, type: "question" });
    if ("verses" in card && card.verses)
      results.push({
        ...card,
        type: "topic",
        verses: passages.filter(
          (v) =>
            !results.some(
              (r) => r.type === "verse" && v.reference === r.reference
            )
        ),
      });
    show({ query, interpretation: "", results: [...results] });
  }
}
