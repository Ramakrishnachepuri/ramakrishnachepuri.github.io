#!/usr/bin/env node
/**
 * Serves out/ the way GitHub Pages does: /dir/ -> dir/index.html, /dir -> 301 to /dir/,
 * and anything missing -> 404.html with status 404. Used by the e2e tests.
 */
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "out");
const port = Number(process.env.PORT || 4321);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".txt": "text/plain", ".xml": "application/xml", ".woff2": "font/woff2", ".pdf": "application/pdf", ".wasm": "application/wasm", ".mjs": "text/javascript", ".gz": "application/gzip", ".traineddata": "application/octet-stream" };

createServer((req, res) => {
  const url = new URL(req.url || "/", "http://x");
  const rel = decodeURIComponent(url.pathname);
  let file = path.join(root, rel);
  if (!file.startsWith(root)) file = root;
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!rel.endsWith("/")) {
      res.writeHead(301, { Location: `${rel}/${url.search}` });
      return res.end();
    }
    file = path.join(file, "index.html");
  } else if (!existsSync(file) && existsSync(`${file}.html`)) file = `${file}.html`;
  if (existsSync(file) && statSync(file).isFile()) {
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    return res.end(readFileSync(file));
  }
  res.writeHead(404, { "Content-Type": types[".html"] });
  res.end(readFileSync(path.join(root, "404.html")));
}).listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
