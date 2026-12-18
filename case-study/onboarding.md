# First-run and onboarding

## Web desktop and mobile browser

1. A visitor lands on the public Sea Scroll entry page.
2. They can choose **Start Reading**, **Start Studying**, sign in, or follow an app listing link.
3. The chat welcome screen offers quick-start choices and tradition selection if no tradition is stored.
4. Bible reader has one-time tooltips for translation selection, verse selection and the action bar. Signed-in tooltip completion is saved to the profile.
5. PWA installation is browser-dependent. iOS installation behavior is not prompted by the same Chromium `beforeinstallprompt` path.

## Android and iOS

1. Store installation and app launch happen outside this repository; exact app-store onboarding/screens are not available here.
2. Capacitor loads the shared app. First launch defaults to the same Sea Scroll UI and native bottom tabs.
3. Native notification permission is requested when the authenticated push setup runs; the user can deny it.
4. Sign-in can use native provider controls or email.
5. Study/Bible tooltips are shared app UI. Native status/safe-area and optional notification setup differ from browser.

## Unknown or not built

- No native first-run carousel, required tutorial, app-store onboarding screens or in-code guided setup sequence was found.
- No screenshot of onboarding was created. No test account or seeded content was used.
- App-store installation journey and exact install-state resume behavior require review on real devices.
