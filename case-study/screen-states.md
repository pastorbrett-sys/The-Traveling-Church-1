# Screen states

| Screen | Loading | Empty | Success / partial | Error / limit |
|---|---|---|---|---|
| Landing | Asset/page load | Not applicable | Marketing entry and links | No explicit offline replacement |
| Bible reader | Translation/books/chapter loading indicators | No chapter/no result state | Rendered chapter, selected verse, comparison; partial translation list possible | API failure; Smart Search toast; 429 limit; guest login prompt |
| Smart Search | Searching indicator after debounce | No query/results | Typed result cards and interpretation | Invalid JSON/server error, “Search failed,” usage cap |
| Chat | Assistant streaming indicator and partial message | Welcome/quick selects | Streamed response saved to signed-in conversation | Guest/auth/limit gate; generic response-generation error; no retry action in the message itself |
| Notes | Skeleton/loading indicator | “No notes yet” empty copy | Note list, filtered/sorted results, saved toast | Failed create/update/delete toast; empty filter result; usage upgrade dialog |
| Profile | Skeleton and data loaders | Guest redirected to Bible/login; free-plan state | Subscription, usage and account cards | Restore/delete/portal feedback; data load behavior depends on API |
| Login | Full-page spinner, button spinners | Sign-in form | Success message or redirect | Provider/network/email validation messages |
| Prayer timer | Entrance animation, audio loading | No track selected state | Timer active/paused/stopped; selected track | Audio/permission errors are mostly console logs; no general offline mode |
| Prayer requests | Request submission state | Empty personal request list | Submitted request/confirmation | Form/API error; authentication needed to view own requests |
| Notifications | Permission check / preference loader | No notification types available | Toggle saved | Permission denied; token registration failure is logged |

Offline status appears as a global banner (“You're offline. Some features may be unavailable.”). The banner is not an offline-data mode.

## Platform note

Most states are shared React states across desktop web, mobile web, Android and iOS. Native adds OS permission, app-store purchase, status/safe-area and push-registration states. No separate native-only reader, chat or note state model was found; live device validation remains unperformed.
