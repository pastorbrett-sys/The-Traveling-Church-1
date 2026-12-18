# Analytics and metrics

The client contains optional `window.gtag('event', ...)` calls. No analytics query, event volume or downstream dashboard was accessed.

## Sea Scroll landing events found

| Event | What the code says it records |
|---|---|
| `nav_click_features` | Click landing navigation to Features |
| `nav_click_about` | Click landing navigation to About |
| `nav_click_community` | Click landing navigation to Community |
| `nav_click_contact` | Click landing navigation to Contact |
| `footer_click_features`, `footer_click_about`, `footer_click_community` | Click matching landing footer links |
| `click_login_signup` | Click sign-in/sign-up entry |
| `start_studying` | Click “Start Studying” |
| `start_reading` | Click “Start Reading” |
| `click_download_app` | Click app download, with platform value in the call |
| `click_get_app` | Click app-get CTA |
| `click_try_free_bottom` | Click lower-page free-trial/start CTA |

## Not established

- The reviewed core reader, chat, notes, profile and prayer flows have no comparable explicit user-event calls in the inspected code.
- Whether GA is initialized, which property receives events, consent handling, retention and native event collection were not confirmed.
- No suggested events were added; this document is descriptive only.
- Events whose names or placement imply church operations were not included because the task excludes the other product.

## Platform coverage

- **Web desktop/mobile:** landing-page events are called from shared React code; no distinct desktop-versus-mobile event schema was found.
- **Android/iOS:** the same landing-page calls can run in the WebView. No native Firebase Analytics event calls were identified in the reviewed Sea Scroll paths.
