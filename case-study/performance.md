# Performance notes

## Code-evidenced behavior

- React UI renders while native RevenueCat initializes in the background; failure clears its bootstrapping state instead of blocking initial rendering.
- Chat streams assistant output via Server-Sent Events, allowing partial display before completion.
- Gemini stream code logs HTTP response, first-token and completion elapsed milliseconds. These are logs, not a user-visible performance metric.
- Smart Search waits for a 500 ms input debounce, then waits for a full structured response.
- Reader fetches chapter/books through server APIs; HelloAO book lists and Ethiopian file data use in-process caches.
- Translation compare requests selected translations in parallel.
- Prayer timer renders a local animation loop using `requestAnimationFrame`; music is loaded separately.
- Service worker installs/activates but does not cache resources.

## Unknown / not measured

- No real launch-time, request latency percentile, bundle-size, memory, battery or image transfer benchmark was produced.
- No production performance dashboard or per-user AI token meter was queried.
- No native app-size measurement or minimum-device benchmark is present.
- No automatic API retry is configured in the common query client; slow/offline recovery may require user action.
- Website and native WebView share a bundle; cold-start comparisons between platforms were not run.

## By platform

- **Web desktop and mobile:** same bundle and API; mobile keyboard/viewport handling adds layout work. No separate performance profile or benchmark is defined.
- **Android and iOS:** same React bundle in Capacitor; RevenueCat initialization is explicitly non-blocking. Native launch time, memory, battery, asset size and OS audio behavior were not measured.
