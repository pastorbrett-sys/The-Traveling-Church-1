# Release and update flow

## Web

- Vite builds the React client; esbuild bundles the Express server.
- Web behavior changes when the deployed server/client bundle is updated. No in-product feature-flag framework was identified in the reviewed Sea Scroll paths.
- PWA service worker claims clients but does not cache a previous app version or provide offline content.

## Android and iOS

- Capacitor configuration points at a built web directory and defines iOS/Android app shells and native plugins.
- Native code and web assets must be synchronized and released through platform-specific store builds. Store submission, review, staged rollout, minimum OS policy and update enforcement are not described in this repository.
- Store billing identity is integrated through RevenueCat. Product and entitlement settings live outside the repository.
- No forced-update check or remote feature-flag rollout was identified.

## Scope caveat

This documents the repository's build boundary, not the currently published binary or the actual release team's process. No app store was accessed and no release action was taken.
