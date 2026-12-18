# Information architecture and navigation

This sitemap describes only the Sea Scroll routes and shared user features used by Sea Scroll. It omits church-site pages and ambiguous routes.

## Web desktop

- **Sea Scroll landing (`/`)**
  - Feature/about/community/contact sections and calls to start reading/studying or sign in.
- **Study (`/pastor-chat`, alias `/bible-buddy`)**
  - Chat mode
  - Bible mode: translations, books, chapters, search, verse actions, insight/discussion overlays
- **Notes (`/notes`)**
- **Profile (`/profile`)**
  - Account, subscription, tradition, usage, deletion/legal links
- **Login (`/login`)**
  - Sign in, sign up, password reset; provider options
- **Utility screens**
  - Native-auth callback, checkout success/cancel, privacy policy, terms, support, account deletion, prayer timer and prayer requests

## Web mobile

- Same URLs and screens as desktop; narrow layouts collapse marketing navigation into a mobile menu.
- Study contains in-page Chat/Bible switching. No bottom tab bar is shown in browser mode.
- Notes/profile are account-gated; a guest is redirected to the Bible mode.
- Back navigation uses links or browser history.

## Android and iOS

- The same Sea Scroll routes render in Capacitor.
- Main bottom tabs: **Study**, **Bible**, **Prayer**, **Notes**, **Profile**. Study and Bible select chat/Bible modes within `/pastor-chat`.
- Notes and Profile open a login sheet for guests. Other gates can open login or upgrade dialogs.
- Deep links can open a Bible passage and can trigger an action menu.
- Legal/payment/auth utility routes remain available through the shared router.

## Modals, sheets and menus

- Reader overlays: book picker, search, comparison, note editor, verse insight and continuing discussion.
- Chat overlays: login, tradition selection, usage limit/upgrade, account menu.
- Profile: notification controls, subscription actions, account-deletion confirmation.
- Native: login sheet and fixed tabs; OS-owned sign-in/purchase/permission sheets may appear through plugins.

## Deliberately omitted

Routes with unclear ownership (`/join`, `/find-a-service`, `/secretbible`, admin and ambassador screens) are listed for review in the README, not described as Sea Scroll product IA.
