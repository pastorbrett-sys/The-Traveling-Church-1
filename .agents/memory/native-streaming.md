---
name: Native streaming
description: Why a server that streams correctly can still look slow on iOS and Android
---
Keep streaming POSTs on the WebView's original fetch, not the default CapacitorHttp transport.

**Why:** The Capacitor bridge resolves its POST promise with the entire body before constructing a Response. A reader on that Response does not mean the device is receiving live chunks.

**How to apply:** Preserve authentication and CORS for native origins. Compare time to the first nonempty text event against response completion, not just headers or conversation metadata.
