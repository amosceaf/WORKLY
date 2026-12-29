import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const index = read("../index.html");
const admin = read("../admin.html");
const worker = read("../sw.js");
const manifest = read("../manifest.webmanifest");

const checks = [
  ["Interface principale présente", index.includes('<nav id="nav"></nav>') && index.includes('<main id="view"></main>')],
  ["Authentification candidat/entreprise conservée", index.includes("SB.auth.signUp") && index.includes("SB.auth.signInWithPassword")],
  ["Espace carrière conservé", index.includes("function vCareer()") && index.includes("function vCompare()")],
  ["Recherche globale conservée", index.includes("search_workly_companies")],
  ["Fil communautaire conservé", index.includes("public_workly_feed") && index.includes("openFeed")],
  ["Centre de notifications conservé", index.includes("loadNotifs") && index.includes('table:"notifications"')],
  ["Administration protégée côté serveur", admin.includes('rpc("admin_me")') && admin.includes("is_admin")],
  ["Connexion administrateur par lien sécurisé conservée", admin.includes("signInWithOtp")],
  ["Service worker avec cycle de vie présent", worker.includes('"install"') && worker.includes('"activate"') && worker.includes('"fetch"')],
  ["Manifest PWA présent", manifest.includes('"start_url": "./"') && manifest.includes('"display": "standalone"')],
];

for (const [label, ok] of checks) {
  assert.ok(ok, `Échec : ${label}`);
  console.log(`✓ ${label}`);
}
console.log(`\n${checks.length} vérifications structurelles réussies.`);
