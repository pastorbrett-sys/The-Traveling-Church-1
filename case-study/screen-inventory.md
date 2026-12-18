# Screen inventory

All Sea Scroll routes live in `VagabondBibleRouter` (`client/src/App.tsx`). Web desktop and web mobile render the same React pages with responsive breakpoints (`responsive-web.md`). Android and iOS render the same pages inside Capacitor (`com.vagabondbible.app`) with `NativeTabBar` and safe-area offsets.

## Customer-facing Sea Scroll screens

| Screen & component | Route(s) | Purpose | Primary entry points | Main user actions | Exits | Platform coverage |
|---|---|---|---|---|---|---|
| **Sea Scroll Landing** (`VagabondBible`) | `/` (on Sea Scroll host), `/vagabond-bible` | Marketing entry, feature overview, app-store links, PWA install | Direct URL, brand logo | `Talk to Pastor or Priest`, `Start Reading`, `Sign In`, section anchor links, app store links | `/pastor-chat`, `/pastor-chat?tab=bible`, `/login` | All four (native launches here or directly into tabs depending on deep link; `NativeTabBar` hidden here) |
| **AI Study Chat** (`PastorChat` — chat mode) | `/pastor-chat`, `/pastor-chat?tab=chat`, `/bible-buddy` | 24/7 pastoral Q&A with Pastor/Father Brett | Landing CTA, `Study` native tab, Bible/Chat switcher | Pick tradition (`WelcomeMessage`), pick quick prompt, send/stream message, start/resume/delete conversation, tap linked verses | `?tab=bible`, `/login`, `/profile`, `UpgradeDialog` | All four |
| **Bible Reader** (`PastorChat` + `BibleReader`) | `/pastor-chat?tab=bible` (plus `?book=&chapter=&verse=&highlight=`) | Scripture reading, Smart Search, verse selection, compare, insights, synopsis, sharing | Landing `Start Reading`, `Bible` native tab, linked verse in chat, push deep link | Switch translation/book/chapter, Smart Search, select 1+ verses, open Verse Insight / Book Synopsis / Compare / Add Note / Copy / `VerseShareSheet` | `?tab=chat`, `/notes`, `/login`, `UpgradeDialog` | All four |
| **Notes Journal** (`Notes`) | `/notes` | Personal study notes list, search, filter, sort, create/edit/delete | Header nav, `Notes` native tab | Search notes, filter by book or tag (`Faith`, `Hope`, `Gratitude`, `Prayer`, `Question`), sort (`newest`, `oldest`, `byBook`), create/view/edit/delete note | `/pastor-chat`, `UpgradeDialog`, `/login` (if signed out) | All four (sign-in required; native guest tap opens `LoginSheet`) |
| **Profile & Settings** (`Profile`) | `/profile` | Account info, tradition picker, billing/subscription, usage meters, notifications, account deletion | Header nav, `Profile` native tab | Sign out, edit tradition (`TraditionSettings`), upgrade or manage Stripe/RevenueCat subscription, `Restore Purchases` (native), toggle push preferences (`NotificationSettings`, native), delete account | `/login`, Stripe Portal (web), `/pastor-chat` | All four (native guest tap opens `LoginSheet`) |
| **Login & Registration** (`Login`) | `/login` (`?redirect=&tab=signup`) | Account creation, sign-in, password reset, email verification | Header `Login`, `LoginSheet`, auth-gated actions | Sign in / sign up with Google, Apple, or Email/Password; `Forgot password?`; `Use a Different Account` (native) | `redirect` param or `/pastor-chat` | All four (`NativeTabBar` hidden) |
| **Native Auth Callback** (`NativeAuthCallback`) | `/native-auth-callback` | Completes browser-to-app Firebase OAuth handoff on native | External browser OAuth redirect | Automatic one-time auth-code exchange (`exchangeAuthCode`) | Deep link back into app | Android & iOS only |
| **Prayer Timer** (`PrayerTimer`) | `/prayer-timer` | Guided countdown prayer with rotating phrases and meditation music | `Prayer` native tab, `FloatingPrayerButton` | Select `5` / `10` / `30` min, `START` / `STOP`, open track picker (10 tracks), mute/unmute, open Prayer Requests | `/prayer-requests`, other tabs | All four (native adds local completion notification `timer_chime.wav` & haptics) |
| **Prayer Requests** (`PrayerRequests`) | `/prayer-requests` | View prayer streak/stats and submit personal or anonymous prayer requests | `PRAYERS` button on `PrayerTimer` | View stats (`Streak`, `Time`, `Prayers`), toggle `Submit Anonymously`, submit prayer form, view confirmation (`AnimatedCandle`) | Back to `/prayer-timer` or `/pastor-chat?tab=bible` | All four |
| **Checkout Success / Cancel** (`CheckoutSuccess`, `CheckoutCancel`) | `/checkout/success`, `/checkout/cancel` | Post-Stripe Checkout confirmation or cancellation feedback | Stripe redirect URLs | Continue to Study/Profile or retry upgrade | `/profile`, `/pastor-chat` | Web desktop & Web mobile (Stripe web billing) |
| **Legal, Support & Account Deletion** (`PrivacyPolicy`, `TermsOfService`, `Support`, `DeleteAccount`) | `/privacy-policy`, `/terms-of-service`, `/support`, `/delete-account` | App-store-required policies, support info, standalone account deletion | Footer links, `UpgradeDialog`, `Login`, `Profile` | Read policy/terms, contact support, trigger account deletion | Back / `/profile` / `/` | All four |

## Key overlays & modal surfaces (not standalone routes)

- `LoginSheet`: Bottom/modal sign-in prompt opened from `NativeTabBar` (guest tap on `Notes`/`Profile`) and `BibleReader` auth gates.
- `UpgradeDialog`: Feature-limit paywall and Pro checkout/IAP sheet (shows Apple Schedule 2 disclosures on native, `"Cancel anytime."` on web).
- `VerseShareSheet`: Background image picker and verse card share/save sheet inside `BibleReader`.
- Insight, Book Synopsis, and Discussion drawers/overlays inside `BibleReader`.

## Excluded or deferred routes (see `README.md` — "Unsure — needs Brett's review")

`/admin`, `/admin/ethiopian-bible`, `/ambassador`, `/email-preview`, `/find-a-service`, `/join`, and `/secretbible` exist in `VagabondBibleRouter` but are excluded from customer-facing Sea Scroll screens because they are internal/operational tools or have ambiguous ownership with The Traveling Church.
