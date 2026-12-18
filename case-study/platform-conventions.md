# Platform conventions

## Web desktop

- Browser URL routing through Wouter; landing-page anchor navigation; content uses centered maximum-width containers and desktop hover styles where declared.
- Browser back is available through history on profile and page-specific back links. No global custom desktop back shortcut was identified.
- Dialogs, menus, selects, switches and drawers use shared Radix-based UI components.
- A PWA install prompt can be offered when the browser emits `beforeinstallprompt`; actual timing and browser support vary.

## Web mobile

- Same route and component model as desktop, with narrow-width layouts, touch controls, a mobile landing-page menu and no native bottom-tab bar.
- The browser owns back, text selection, keyboard and share presentation. Some action sheets are custom web dialogs rather than OS sheets.
- No browser push subscription flow was found. Notification settings are hidden outside native apps.

## Android

- Same React screens inside a Capacitor WebView, with a fixed bottom tab bar, Android status-bar overlay and bottom safe-area padding.
- Light haptics are called for selected tab/reader interactions. Failures are caught and do not block navigation.
- Firebase Authentication's native plugin is used for Google and Apple provider flows; Capacitor browser/deep-link bridges participate in account handoff.
- Push permission, Firebase token registration, local notification configuration and RevenueCat are native-only.
- This is custom app UI, not evidence of Material Design component compliance.

## iOS

- Same React screens in a Capacitor WebView, with safe-area insets, native sign-in providers, push and RevenueCat.
- The native tab bar and most controls are custom React UI. System authentication, purchase and share experiences may be supplied by plugins/platform APIs.
- Code includes light haptic calls, but no platform-specific gesture map or complete iOS Human Interface Guidelines audit is present.

## Shared limitations

- No home-screen widgets, keyboard shortcuts, screen-specific native menus or verified OS-version fallbacks were identified.
- No native screenshots or device test results were available. The presence of a plugin does not prove every OS version or store build works.
