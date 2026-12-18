# Edge cases and offline behavior

## Network and service failures

- The global offline banner follows `navigator.onLine` and online/offline events.
- Service worker fetch is network-only; on failure it returns an empty 503 response. It does not cache app pages, Bible chapters or images for offline reading.
- TanStack Query has no persistent cache, uses in-memory query cache (`staleTime: Infinity`) and disables automatic query/mutation retry. A network loss can leave cached values on the current runtime but does not create a usable offline library.
- API/model errors generally show a toast or generic chat error; response timeout limits are not explicit in the reviewed path.

## Search/chat/reader

- Empty/short search is blocked until two characters. Smart Search debounces 500 ms and can return 429 or malformed JSON.
- Bible chapter/source failures return server errors; no local fallback for common translations.
- Chat limit, guest cap and auth gates have separate client/server checks. Guest server counts are in memory and therefore are not durable across server restarts.
- Stream parse ignores incomplete/malformed SSE lines; there is no visible reconnect/resume flow.
- Long conversation history is sent to the model as retrieved messages; no trim/window is evident in the route.

## Permissions and interrupted work

- Push denied: app stops native registration and exposes an enable action in Profile. No mic/camera/storage permission workflow was found.
- Prayer timer/audio state is held in app-level client context to survive route navigation. Background execution, OS termination and cross-restart recovery are not verified.
- Sign-in popups can be blocked/cancelled; browser redirect fallback exists. Native provider errors map to user-facing messages.
- A purchase may be cancelled; RevenueCat returns false without treating cancellation as an error.
- No universal older-OS compatibility or store update enforcement policy is encoded here.

## Sync and conflicts

- Account-backed data travels through server APIs. No offline mutation queue, conflict resolution, optimistic retry queue or merge UI was identified.
- Local translation and selected UI state are not a reliable cross-device source of truth.
