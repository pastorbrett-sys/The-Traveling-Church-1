# Sea Scroll Screenshots

All screenshots below were captured strictly **read-only** without modifying any product code, styles, config, database records, or settings, without creating test accounts or sending AI prompts, and without showing the development web/native `PlatformToggle`.

- **Web desktop** shots were captured from the live production site (`https://seascroll.org`, where `import.meta.env.PROD === true` hides `PlatformToggle`) at full desktop viewport (`1920×1080` PNG via Replit's external-URL capture, which does not accept custom viewport dimensions).
- **Web mobile** shots of `/login` were captured from the local dev preview at exact `390×844` (because `client/src/components/platform-toggle.tsx` explicitly returns `null` on `/login`) and converted to PNG.

## Captured screenshots (14 total)

| Screen | State | Platform | File name |
|---|---|---|---|
| Sea Scroll Landing (`VagabondBible`) | Default | Web desktop | `web-desktop/web-desktop-landing-default.png` |
| AI Study Chat (`PastorChat`) | Empty / tradition picker | Web desktop | `web-desktop/web-desktop-pastorchat-empty.png` |
| Bible Reader (`BibleReader`) | Default (book grid, KJV) | Web desktop | `web-desktop/web-desktop-biblereader-default.png` |
| Bible Reader (`BibleReader`) | Open chapter (John 3, verse 16 highlighted, onboarding tooltip) | Web desktop | `web-desktop/web-desktop-biblereader-chapter.png` |
| Login (`Login`) | Sign In tab | Web desktop | `web-desktop/web-desktop-login-signin.png` |
| Login (`Login`) | Create Account tab | Web desktop | `web-desktop/web-desktop-login-signup.png` |
| Prayer Timer (`PrayerTimer`) | Default (5 min countdown) | Web desktop | `web-desktop/web-desktop-prayertimer-default.png` |
| Prayer Requests (`PrayerRequests`) | Default (lit candle + CTA) | Web desktop | `web-desktop/web-desktop-prayerrequests-default.png` |
| Privacy Policy (`PrivacyPolicy`) | Default | Web desktop | `web-desktop/web-desktop-privacypolicy-default.png` |
| Terms of Service (`TermsOfService`) | Default | Web desktop | `web-desktop/web-desktop-termsofservice-default.png` |
| Support (`Support`) | Default | Web desktop | `web-desktop/web-desktop-support-default.png` |
| Delete Account (`DeleteAccount`) | Default | Web desktop | `web-desktop/web-desktop-deleteaccount-default.png` |
| Login (`Login`) | Sign In tab (`390×844`) | Web mobile | `web-mobile/web-mobile-login-signin.png` |
| Login (`Login`) | Create Account tab (`390×844`) | Web mobile | `web-mobile/web-mobile-login-signup.png` |

## Skipped screens and states

### Platforms & viewports skipped
- **Web mobile (`390×844`) — all non-`/login` screens:** `Skipped` — the local dev server runs with `import.meta.env.PROD === false`, so `PlatformToggle` (`client/src/components/platform-toggle.tsx`) renders a fixed yellow-bordered overlay in the top-left corner on every route except `/login`. Hiding it requires editing code or rebuilding a production bundle, and the external-URL screenshot tool does not support custom mobile viewport dimensions.
- **iOS native preview (`case-study/screens/ios`):** `Skipped` — `isSimulatingNativeApp()` (`client/src/lib/host-detection.ts`) is controlled exclusively by `localStorage.getItem('simulate-native-app') === 'true'` with no URL parameter, so static screenshot capture cannot activate it; furthermore, in dev mode `PlatformToggle` stays visible while `isSimulating` is true (`if (isNative && !isSimulating) return null`).
- **Android native preview (`case-study/screens/android`):** `Skipped` — same `localStorage` and `PlatformToggle` limitations as iOS, plus `client/src/contexts/platform-context.tsx` line 76 hardcodes `platform: isSimulating ? 'ios' : platform`, so no Android native preview mode exists in the web app (requires an actual Android Capacitor build/emulator).

### Screens skipped on Web desktop
- **Notes (`Notes`, `/notes`):** `Skipped` — requires authentication; when signed out, `/notes` redirects immediately to `/pastor-chat?tab=bible`.
- **Profile (`Profile`, `/profile`):** `Skipped` — requires authentication; when signed out, `/profile` redirects immediately to `/pastor-chat?tab=bible`.
- **Checkout Success & Cancel (`CheckoutSuccess`, `/checkout/success`; `CheckoutCancel`, `/checkout/cancel`):** `Skipped` — live pages render shared Traveling Church header navigation links (`Home`, `Missions`, `Programs`, `Find a Bible Study`) and The Traveling Church footer, which are excluded under the Sea Scroll–only rule.
- **Native Auth Callback (`NativeAuthCallback`, `/native-auth-callback`):** `Skipped` — native OAuth handoff route requiring an active mobile auth flow.

### Interactive & conditional states skipped across all platforms
- **Chat populated / streaming / error / limit states:** `Skipped` — capturing requires sending live AI requests or creating/signing into an account, which is forbidden.
- **Smart Search loading / results / empty / error / 429 states:** `Skipped` — requires sign-in, interactive typing, and live AI requests.
- **Verse action bar, Verse Insight, Book Synopsis, Compare Translations, `VerseShareSheet`, `UpgradeDialog`, `LoginSheet`:** `Skipped` — require interactive clicks/taps or authentication; static screenshot capture cannot click UI controls.
- **Prayer Timer track selector / active audio / Prayer Requests form & confirmation:** `Skipped` — require interactive clicks or submitting a prayer request to the database.
- **Notification Settings (`NotificationSettings`) & OS permission dialogs:** `Skipped` — native-only (`isNative`) and requires signed-in profile + OS permission state.
- **Offline banner (`OfflineBanner`) & API error states:** `Skipped` — requires simulating network disconnection or forcing server errors, which cannot be triggered read-only in static capture.
