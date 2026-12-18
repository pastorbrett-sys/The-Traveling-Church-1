# Platform overview

## Four experiences

| Experience | What it is for | Implementation |
|---|---|---|
| Web desktop | Public Sea Scroll entry, Bible reading/study, account and subscription management | Responsive React 18 + TypeScript client served by Vite/Express; browser URL selects the Sea Scroll route |
| Web mobile | Same browser product on a narrow/touch viewport | Same React components and API as desktop; responsive Tailwind/CSS, no separate mobile web app |
| Android | Installed app experience with the same study content plus Android device integrations | Capacitor WebView, shared React bundle, Android project/plugins, native Firebase auth, push and RevenueCat |
| iOS | Installed app experience with the same study content plus iOS device integrations | Capacitor WebView, shared React bundle, iOS project/plugins, native Firebase auth, push and RevenueCat |

## Shared and different

- **Shared client code:** React pages and components, API request helpers, Wouter routes, TanStack Query, translation catalogs and most styling.
- **Shared service:** Express API and PostgreSQL/Neon data store. Sea Scroll and another product in the repository share infrastructure, but only Sea Scroll behavior is covered here.
- **Shared account:** Firebase Authentication-backed user identity is sent to the server; an account can be used on web and native clients.
- **Shared data:** account-scoped conversations, user notes, billing entitlement fields, tradition settings, usage counts and notification preferences are represented in the shared service schema.
- **Different device layer:** Capacitor plugins provide platform sign-in, push notification, haptics, status bar, native sharing/audio controls and RevenueCat purchase handling where used. Desktop and mobile web do not initialize the native RevenueCat SDK or native push registration.
- **Not separate native UI:** no standalone UIKit/SwiftUI or Android Compose screen implementation was found. Do not infer full platform-native navigation or styling from the installed app targets.

The native app configuration uses the display name “Sea Scroll.” Build identifiers and service details are intentionally not reproduced here.
