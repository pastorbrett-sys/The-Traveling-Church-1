# Account and authentication

## User-visible methods

- Google sign-in, Apple sign-in, email/password registration and sign-in, email verification, password reset, sign-out.
- Login page supports `redirect` and `tab=signup` query parameters.
- Guests can read scripture and send limited chat messages; notes/profile/Smart Search/verse insight/synopsis require an authenticated account.

## Browser

1. Login or create an account.
2. Google and Apple use Firebase OAuth popup, with redirect fallback if popups are blocked.
3. Email registration requires at least six characters in the client and sends verification email.
4. Password reset requires an email value.
5. After auth, the user returns to the requested route. The app checks redirect result on load.

## Android and iOS

- Google/Apple/email are wired through Firebase's Capacitor Authentication plugin/native SDK.
- A browser/Safari sign-in handoff may generate a one-time code with a short expiration, then a deep link returns to the app; server exchanges it for a Firebase custom token.
- Native flow includes a distinct “use a different account” path.
- Exact provider configuration, test outcome and OS-version requirements are outside this repository.

## Guest and session behavior

- Guest chat uses a cookie session plus client-side counter; server enforces a separate in-memory count and 24-hour window.
- Authenticated conversations are stored against user/session identifiers and fetched on revisit.
- Some guest operations prompt login, then return to Study/Bible.
- Sign-out clears Firebase/account client state and routes to login.

## Backend auth ambiguity

- The visible login UI uses Firebase for Google, Apple and email/password.
- The database contains a cookie-session table marked as required for Replit Auth, and server integration code exists for additional session/auth routes.
- The repository does not establish whether the Replit Auth path is an active fallback, an internal compatibility path, or leftover infrastructure. This case study documents Firebase as the user-visible flow and flags the backend status for Brett's review.
