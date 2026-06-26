---
name: Firebase authorized domains gate web OAuth
description: Adding a new web domain to the app requires adding it to Firebase authorized domains or Google/Apple sign-in breaks there.
---

# Firebase authorized domains gate web OAuth sign-in

When a new public web domain is pointed at this app (e.g. a rebrand or marketing
domain), Google/Apple sign-in (Firebase popup/redirect OAuth) will fail on that
domain with `auth/unauthorized-domain` UNLESS the domain is in the Firebase
project's **Authorized Domains** list.

**Why:** Firebase validates the page's hostname against its authorized-domains
allowlist before opening the OAuth handler. This check happens entirely
client-side — the failed attempt never reaches our Express server, so there are
**no server logs** for it. Native (Capacitor) logins are unaffected because they
use Bearer ID tokens, not the web OAuth popup, and don't depend on domains.
Email/password also bypasses this check, so a missing domain looks like "only
Google/Apple broken" — but users perceive it as "login is completely broken."

**How to apply:**
- The project is `travelingchurch-1b4ab`; authDomain is hardcoded in
  `client/src/lib/firebase.ts`.
- Read the current list publicly (no secret needed):
  `GET https://identitytoolkit.googleapis.com/v1/projects?key=<WEB_API_KEY>` →
  `authorizedDomains`.
- Add a domain programmatically with the Firebase service account (server-side,
  where `FIREBASE_SERVICE_ACCOUNT_KEY` is readable — it is NOT exposed in the
  code_execution sandbox; `viewEnvVars` only returns a boolean presence flag):
  GET then PATCH `admin/v2/projects/<projectId>/config?updateMask=authorizedDomains`.
  PATCH replaces the whole array, so merge new domains into the existing list.
  See `scripts/add-firebase-authorized-domain.mjs`.
- Add both bare and `www.` variants — entries are exact-host matches.
