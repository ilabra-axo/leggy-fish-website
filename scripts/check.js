// Checks a built site in _site/: the conditions every proposal must meet
// before Publish. Run `npm run build && npm run check`. Exits non-zero on failure.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(import.meta.dirname, "../_site");
const PAGE_BUDGET = 400 * 1024; // bytes per page: HTML + its CSS, JS, images and fonts

const failures = new Set();
const fail = (msg) => failures.add(msg);

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });

const resolveUrl = (url) => {
  const clean = decodeURI(url.split(/[?#]/)[0]);
  const p = path.join(OUT, clean);
  if (clean.endsWith("/")) return path.join(p, "index.html");
  return p;
};

if (!fs.existsSync(OUT)) {
  console.error("No _site/ — run `npm run build` first.");
  process.exit(2);
}

const files = walk(OUT);
const pages = files.filter((f) => f.endsWith(".html"));
const fontBytes = files.filter((f) => f.endsWith(".woff2")).reduce((n, f) => n + fs.statSync(f).size, 0);

for (const file of pages) {
  const rel = "/" + path.relative(OUT, file);
  const html = fs.readFileSync(file, "utf8");

  if (!/<meta name="leggy:source" content="[^"]+\.md">/.test(html)) fail(`${rel}: missing leggy:source`);
  if (/fonts\.googleapis|fonts\.gstatic/.test(html)) fail(`${rel}: loads fonts from Google`);
  if (/\[object Object\]|undefined<\//.test(html)) fail(`${rel}: template rendered an empty value`);

  let bytes = Buffer.byteLength(html);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const target = resolveUrl(url);
    if (!fs.existsSync(target)) fail(`${rel}: broken link ${url}`);
    else if (/\.(css|js|png|svg|jpe?g|webp)$/.test(target)) bytes += fs.statSync(target).size;
  }
  // Fonts are shared and cached, but count them once per page to stay honest.
  bytes += fontBytes;
  if (bytes > PAGE_BUDGET) fail(`${rel}: page weight ${Math.round(bytes / 1024)} KB over ${PAGE_BUDGET / 1024} KB`);
}

try {
  const nip05 = JSON.parse(fs.readFileSync(path.join(OUT, ".well-known/nostr.json"), "utf8"));
  for (const [name, key] of Object.entries(nip05.names || {})) {
    if (!/^[a-z0-9._-]+$/.test(name)) fail(`nostr.json: invalid name ${name}`);
    if (!/^[0-9a-f]{64}$/.test(key)) fail(`nostr.json: ${name} has a non-hex key`);
  }
} catch (e) {
  fail(`nostr.json: ${e.message}`);
}

if (failures.size) {
  console.error([...failures].map((f) => "✗ " + f).join("\n"));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages: links resolve, sources mapped, under ${PAGE_BUDGET / 1024} KB each.`);
