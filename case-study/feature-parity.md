# Feature parity matrix

Status describes code presence, not a verified production test. **Built** means an implementation exists; **partial** means it is conditional or lacks an equivalent native/browser capability; **not found** means no implementation was identified in the reviewed Sea Scroll code.

| Feature | Web desktop | Web mobile | Android | iOS |
|---|---|---|---|---|
| Sea Scroll landing/entry page | Built | Built, responsive | Built in WebView | Built in WebView |
| Bible reader, book/chapter navigation | Built | Built, responsive | Built | Built |
| Translation selection | Built | Built | Built | Built |
| Text search / AI Smart Search | Built | Built | Built | Built |
| Verse selection, compare, copy | Built | Built, touch layout | Built; haptics on selected actions | Built; haptics on selected actions |
| Verse insight / book synopsis | Built; sign-in required | Built; sign-in required | Built | Built |
| Pastor Brett conversation | Built; guest and signed-in paths | Built; guest and signed-in paths | Built | Built |
| Conversation history | Built for signed-in accounts | Same | Same account service | Same account service |
| Saved user notes | Built; sign-in required | Built; sign-in required | Built | Built |
| Prayer timer and audio | Built | Built | Built, native audio integrations | Built, native audio integrations |
| Prayer requests | Route and API exist | Same | Same | Same |
| Google sign-in | Built | Built | Native Firebase flow | Native Firebase flow |
| Apple sign-in | Browser OAuth flow in code | Browser OAuth flow in code | Native Firebase flow is present | Native Firebase flow is present |
| Email/password sign-in | Built | Built | Native Firebase SDK path | Native Firebase SDK path |
| Account and subscription profile | Built | Built | Built | Built |
| Web subscriptions | Stripe portal/checkout integration | Same | Not applicable to native billing path | Not applicable to native billing path |
| Native in-app purchase / restore | Not applicable | Not applicable | RevenueCat integration | RevenueCat integration |
| Push reminders | Not found | Not found | Built, permission-dependent | Built, permission-dependent |
| Notification preference panel | Not shown in browser UI | Not shown in browser UI | Built | Built |
| PWA install prompt | Partial, browser-dependent | Partial, browser-dependent | Browser installation only | Browser installation only |
| Offline Bible access | Not built | Not built | Not built | Not built |
| Offline status banner | Built | Built | Built | Built |
| Native tab bar | Not applicable | Not applicable | Built | Built |
| Native share sheet | Browser/API behavior not fully verified | Browser/API behavior not fully verified | Plugin available; specific fallback unverified | Plugin available; specific fallback unverified |
| Camera or microphone workflow | Not found | Not found | Not found | Not found |
| Home-screen widgets | Not found | Not found | Not found | Not found |

Web desktop and mobile use the same feature code except responsive layout and browser APIs. Android and iOS also share the app UI; device permissions, plugin behavior and store billing are the main differences.
