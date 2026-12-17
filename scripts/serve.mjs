// Aperçu local du site construit : npm run build puis npm run preview
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve("out");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".pdf": "application/pdf", ".ico": "image/x-icon" };
createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (f.startsWith(root) && existsSync(f) && statSync(f).isDirectory()) f = path.join(f, "index.html");
  const ok = f.startsWith(root) && existsSync(f);
  if (!ok) f = path.join(root, "404.html");
  res.writeHead(ok ? 200 : 404, { "Content-Type": types[path.extname(f)] ?? "application/octet-stream" });
  res.end(readFileSync(f));
}).listen(4173, "127.0.0.1", () => console.log("http://localhost:4173"));
