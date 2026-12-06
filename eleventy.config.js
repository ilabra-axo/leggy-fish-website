// Engineering-owned. The team edits Markdown under content/; nothing in here.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const BANDS = [
  { key: "land", name: "Land", sub: "applications", bg: "#F6F1E7" },
  { key: "shore", name: "Shore", sub: "tools", bg: "#EFE7D6" },
  { key: "shallows", name: "Shallows", sub: "protocols", bg: "#DCE6EC" },
  { key: "deep", name: "Deep water", sub: "substrate", bg: "#C9D8E2" },
];
const BAND_H = 160;
const COL_X = (i) => 280 + i * 260;

export const bandOf = (habitat = "") => {
  const first = habitat.split("·")[0].trim().toLowerCase();
  return BANDS.findIndex((b) => b.name.toLowerCase() === first);
};

const HEX64 = /^[0-9a-f]{64}$/;

export default function (eleventyConfig) {
  eleventyConfig.setNunjucksEnvironmentOptions({ autoescape: true, throwOnUndefined: false });

  // CSS and JS are published under content-hashed names (site.<hash>.css), so a
  // release swap never serves a new page with an old stylesheet or vice versa.
  // The hash is computed at render time, so live reload picks up edits.
  const HASHED = ["site.css", "site.js"];
  const hashedName = (file) => {
    const hash = crypto.createHash("sha256").update(fs.readFileSync(path.join("assets", file))).digest("hex").slice(0, 10);
    const ext = path.extname(file);
    return `${path.basename(file, ext)}.${hash}${ext}`;
  };
  eleventyConfig.addFilter("asset", (file) => `/assets/${HASHED.includes(file) ? hashedName(file) : file}`);
  eleventyConfig.on("eleventy.after", ({ dir }) => {
    fs.mkdirSync(path.join(dir.output, "assets"), { recursive: true });
    for (const file of HASHED) fs.copyFileSync(path.join("assets", file), path.join(dir.output, "assets", hashedName(file)));
  });
  eleventyConfig.addPassthroughCopy({ "assets/fish.png": "assets/fish.png" });
  // Self-hosted fonts: no third-party requests from the live site.
  for (const [pkg, files] of Object.entries({
    archivo: ["400-normal", "500-normal", "700-normal", "800-normal"],
    "eb-garamond": ["400-normal", "400-italic", "500-normal", "600-normal"],
    "ibm-plex-mono": ["400-normal", "500-normal", "600-normal"],
  })) {
    for (const f of files) {
      eleventyConfig.addPassthroughCopy({
        [`node_modules/@fontsource/${pkg}/files/${pkg}-latin-${f}.woff2`]: `assets/fonts/${pkg}-latin-${f}.woff2`,
      });
    }
  }

  const byOrder = (a, b) => (a.data.order ?? 999) - (b.data.order ?? 999);
  eleventyConfig.addCollection("projects", (api) =>
    api.getFilteredByGlob("content/portfolio/*.md").filter((i) => i.data.view === "project").sort(byOrder),
  );
  eleventyConfig.addCollection("people", (api) =>
    api.getFilteredByGlob("content/people/*.md").filter((i) => i.data.view === "person").sort(byOrder),
  );

  // Lays out the lineage map: one row per habitat band, projects left to right in portfolio order.
  eleventyConfig.addFilter("lineage", (projects, home) => {
    const rows = BANDS.map(() => []);
    for (const p of projects) {
      const b = bandOf(p.data.habitat);
      if (b >= 0) rows[b].push({ kind: "project", url: p.url, ...p.data });
    }
    rows[0].push({ kind: "ghost", name: home.next_adaptation, short: "new environment" });
    for (const [name, short] of home.upstream || []) rows[3].push({ kind: "up", name, short });

    const cards = [];
    const branches = [];
    rows.forEach((row, b) => {
      const cy = b * BAND_H + BAND_H / 2;
      row.forEach((c, i) => cards.push({ ...c, x: COL_X(i), y: cy - 32, bandBg: BANDS[b].bg }));
      if (row.length) branches.push({ y: cy, width: COL_X(row.length - 1) + 110 - 220 });
    });
    const width = Math.max(1040, ...cards.map((c) => c.x + 240));
    return { bands: BANDS.map((b, i) => ({ ...b, top: i * BAND_H })), cards, branches, width };
  });

  eleventyConfig.addFilter("textColor", (data) => (data.text === "dark" ? "#161412" : "#F6F1E7"));
  eleventyConfig.addFilter("bandName", (habitat = "") => habitat.split("·")[0].trim().toLowerCase());
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));

  // NIP-05: name@leggy.fish resolves to that person's key. Only real hex keys are published.
  eleventyConfig.addFilter("nostrJson", (people, org) => {
    const names = {};
    const relays = {};
    if (HEX64.test(org.pubkey || "")) {
      names._ = org.pubkey;
      relays[org.pubkey] = org.shoal;
    }
    for (const p of people) {
      if (p.data.handle && HEX64.test(p.data.pubkey || "")) {
        names[p.data.handle] = p.data.pubkey;
        relays[p.data.pubkey] = org.shoal;
      }
    }
    return JSON.stringify({ names, relays }, null, 2);
  });

  eleventyConfig.addTemplate("virtual/nostr.json.njk", "{{ collections.people | nostrJson(org) | safe }}", {
    permalink: "/.well-known/nostr.json",
    layout: false,
    eleventyExcludeFromCollections: true,
  });
  eleventyConfig.addTemplate(
    "virtual/build.json.njk",
    '{{ { commit: build.commit, env: build.env, generator: eleventy.generator } | json | safe }}',
    { permalink: "/build.json", layout: false, eleventyExcludeFromCollections: true },
  );
  eleventyConfig.addTemplate(
    "virtual/robots.txt.njk",
    "User-agent: *\n{% if build.preview %}Disallow: /{% else %}Allow: /{% endif %}\n",
    { permalink: "/robots.txt", layout: false, eleventyExcludeFromCollections: true },
  );

  return {
    dir: { input: "content", includes: "../_includes", data: "../_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
}
