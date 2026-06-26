// One-off operational runbook utility (run manually).
// Adds web domains to the Firebase project's Auth "authorized domains" list so
// Google/Apple OAuth works on them. GET -> merge -> PATCH; only authorizedDomains
// is modified. NOTE: this is a read-modify-write with no locking — do not run
// concurrently with other edits to authorized domains, or one may overwrite the other.
// Usage: node scripts/add-firebase-authorized-domain.mjs
import admin from "firebase-admin";

const saRaw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
if (!saRaw) {
  console.error("Missing FIREBASE_SERVICE_ACCOUNT_KEY");
  process.exit(1);
}
const sa = JSON.parse(saRaw);
const projectId = sa.project_id;

const app = admin.initializeApp({ credential: admin.credential.cert(sa) }, "domain-fix");
const { access_token } = await app.options.credential.getAccessToken();

const base = `https://identitytoolkit.googleapis.com/admin/v2/projects/${projectId}/config`;

const getRes = await fetch(base, { headers: { Authorization: `Bearer ${access_token}` } });
const cfg = await getRes.json();
if (getRes.status !== 200) {
  console.error("GET config failed:", getRes.status, JSON.stringify(cfg));
  process.exit(1);
}

const current = cfg.authorizedDomains || [];
console.log("Current authorized domains:", JSON.stringify(current));

const toAdd = ["seascroll.org", "www.seascroll.org"];
const merged = [...current];
for (const d of toAdd) if (!merged.includes(d)) merged.push(d);

if (merged.length === current.length) {
  console.log("Nothing to add — domains already present.");
  process.exit(0);
}

const patchRes = await fetch(`${base}?updateMask=authorizedDomains`, {
  method: "PATCH",
  headers: {
    Authorization: `Bearer ${access_token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ authorizedDomains: merged }),
});
const patched = await patchRes.json();
if (patchRes.status !== 200) {
  console.error("PATCH failed:", patchRes.status, JSON.stringify(patched));
  process.exit(1);
}
console.log("Updated authorized domains:", JSON.stringify(patched.authorizedDomains));
