# Release and update flow

## Web

- Vite builds the React client; esbuild bundles the Express server.
- Web behavior changes when the deployed server/client bundle is updated. No in-product feature-flag framework was identified in the reviewed Sea Scroll paths.
- PWA service worker claims clients but does not cache a previous app version or provide offline content.

## Android and iOS

- `capacitor.config.ts` sets `appId: 'com.vagabondbible.app'`, `appName: 'Sea Scroll'`, `webDir: 'dist/public'`, `androidScheme: 'https'`, and `iosScheme: 'capacitor'`. Built-in Capacitor `SystemBars` inset handling is disabled in favor of `@capacitor-community/safe-area`.
- Native build preparation runs `npm install` → `npm run build` → `node scripts/prepare-native-build.js` → `npx cap sync android` (or `ios`) → `npx cap open android` (or `ios`). `prepare-native-build.js` strips large non-Sea-Scroll assets before syncing so the native bundle stays smaller.
- Native code and web assets must be synchronized and released through platform-specific store builds. Store submission, review, staged rollout, minimum OS policy and update enforcement are not described in this repository.
- Store billing identity is integrated through RevenueCat (`"Vagabond Bible Pro"` entitlement identifier). Product and entitlement settings live outside the repository.
- No forced-update check or remote feature-flag rollout was identified.

## Scope caveat

This documents the repository's build boundary, not the currently published binary or the actual release team's process. No app store was accessed and no release action was taken.
