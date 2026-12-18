# Task analysis: estimated steps

Counts below are **interaction estimates**, not measured usability results. “Launch” means the user has opened Sea Scroll. Typing is not counted as a tap/click. Exact count changes with the starting route, authentication and remembered browser state.

| Task | Web desktop | Web mobile | Android | iOS | Wait/friction |
|---|---:|---:|---:|---:|---|
| Read a chosen chapter | ~3–5 clicks | ~3–5 taps | ~3–5 taps | ~3–5 taps | Translation/books/chapter data request |
| Ask a first chat question | ~2–4 clicks plus typing | ~2–4 taps plus typing | ~2–4 taps plus typing | ~2–4 taps plus typing | Guest cap/login; stream waits for model |
| Smart Search and open a result | ~4–6 clicks | ~4–6 taps | ~4–6 taps | ~4–6 taps | 500 ms debounce plus full AI JSON response; sign-in/usage limit |
| Save verse note | ~5–7 clicks | ~5–7 taps | ~5–7 taps | ~5–7 taps | Account gate; note save API; text entry |
| Compare selected verse | ~4–6 clicks | ~4–6 taps | ~4–6 taps | ~4–6 taps | Select verse, open compare, fetch selected translations |
| Get verse insight | ~4–6 clicks | ~4–6 taps | ~4–6 taps | ~4–6 taps | Account/usage gate; conversation creation and streamed model response |
| Start prayer timer | ~1–3 clicks | ~1–3 taps | ~1–3 taps | ~1–3 taps | Optional track loading; audio permissions/platform behavior not measured |

On native, most tasks may require one initial tap on the appropriate bottom tab. On web, landing-page entry may add a click before Study/Bible. These ranges are based on visible controls and do not include install, account creation, app-store review or typing time.
