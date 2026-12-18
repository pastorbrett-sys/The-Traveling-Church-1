# Cross-device continuity

| Data or preference | What code shows | Continuity |
|---|---|---|
| Account identity | Firebase user is used by client and server authentication | Same account can sign in on browser and native clients |
| Chat history | Authenticated messages/conversations are stored in the shared database and fetched for the user/session | Available when the same account can access the conversation; actual production migration history was not inspected |
| User notes | Main Notes screen reads and writes user-scoped notes through authenticated API routes | Account-based service supports cross-device access |
| Tradition/persona choice | Cached in local storage and also loaded/saved on the signed-in profile | Local instantly; server profile can carry the selection across account sessions |
| Bible translation | Stored in browser/app local storage as `bibleTranslation` | Device-local; no profile sync field or cross-device sync flow found |
| Onboarding tooltip completion | Server fields attached to the user record | Account-based |
| Chat guest allowance | Client local-storage counter plus server session-cookie/in-memory counter | Not a durable cross-device guest identity |
| Prayer timer state | In-memory provider/global client state survives navigation within the running app | Not demonstrated across app restarts or devices |
| Reading history/progress | A session-scoped database API exists; the current primary reader's use and cross-device behavior are unclear | Needs Brett's review |
| Push token/preferences | Device token and per-user preference rows | Token is device-specific; preferences are user-scoped |
| Purchases | RevenueCat links a native app user to the service; Stripe subscription is available on web | Server recognizes Stripe and RevenueCat entitlement fields; cross-store transfer policy not verified |

## Moving between web and app

- The Sea Scroll landing page includes app-store links and study/reading entry points.
- Native Firebase sign-in uses a short-lived, single-use code exchanged through a custom URL scheme to return from the browser flow to the app.
- Push notifications can deep-link to a Bible book/chapter/verse and optionally highlight/select the verse.
- No QR-based handoff, universal-link/app-link association, or authenticated “continue on another device” flow was found.
- Do not assume local UI state, current reader position or an in-progress prayer timer follows the user to another device.
