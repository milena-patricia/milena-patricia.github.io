// Après le build : ajoute à chaque page une Content Security Policy avec l'empreinte exacte
// de ses scripts en ligne. Aucun script injecté ne peut donc s'exécuter ('unsafe-inline' est inutile).
import { createHash } from "node:crypto";
import { globSync, readFileSync, writeFileSync } from "node:fs";

const form = /web3formsKey:\s*["']/.test(readFileSync("content/site.ts", "utf8"));
const files = globSync("out/**/*.html");
for (const file of files) {
  const html = readFileSync(file, "utf8");
  const hashes = new Set();
  for (const [, attrs, code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/\bsrc=|ld\+json/.test(attrs) && code) hashes.add(`'sha256-${createHash("sha256").update(code).digest("base64")}'`);
  }
  const csp = [
    "default-src 'none'", `script-src 'self' ${[...hashes].join(" ")}`, "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:", "font-src 'self'", `connect-src 'self'${form ? " https://api.web3forms.com" : ""}`,
    "manifest-src 'self'", "base-uri 'none'", "form-action 'none'", "upgrade-insecure-requests",
  ].join("; ");
  if (!html.includes("<head>")) throw new Error(`Pas de <head> dans ${file}`);
  writeFileSync(file, html.replace("<head>", () => `<head><meta http-equiv="Content-Security-Policy" content="${csp}"/><meta name="referrer" content="strict-origin-when-cross-origin"/>`));
}
console.log(`CSP ajoutée à ${files.length} pages`);
