#!/usr/bin/env node
// Search every SmoothUI item: primitives, charts, components, blocks, templates.
// Their /api/v1/suggest endpoint leaves out primitives and charts, so read the registry itself.
// Usage: find-ui.mjs "file upload" [limit]
import { readFile, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const [query, limit = "8"] = process.argv.slice(2);
if (!query) {
  console.error('Usage: find-ui.mjs "<what the user needs to do>" [limit]');
  process.exit(1);
}

const DAY = 24 * 60 * 60 * 1000;
const cache = join(tmpdir(), "smoothui-catalog-v1.json");

async function get(path) {
  const res = await fetch(`https://smoothui.dev/${path}`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`${path} returned ${res.status}`);
  return res.json();
}

async function catalog() {
  const age = await stat(cache).then((s) => Date.now() - s.mtimeMs, () => Infinity);
  if (age < DAY) return JSON.parse(await readFile(cache, "utf8"));

  const [registry, meta] = await Promise.all([get("r/registry.json"), get("llms-components.json")]);
  const extra = new Map([...meta.components, ...meta.blocks].map((c) => [c.name, c]));
  const items = registry.items
    .filter((i) => ["registry:ui", "registry:block"].includes(i.type) && i.files?.length)
    .map((i) => {
      const source = i.files.map((f) => f.content ?? "").join("\n");
      const m = extra.get(i.name) ?? {};
      const deps = i.dependencies ?? [];
      return {
        name: i.name,
        description: i.description ?? "",
        tags: m.tags ?? [],
        uses: m.useCases ?? [],
        deps,
        heavy: deps.some((d) => /three|gsap|rapier/.test(d)) || /webgl/i.test(source),
        // SmoothUI's own primary is nearly white, so some items use it as a soft background.
        pale: source.split("\n").some((l) => /bg-primary\b(?!\/[12]\d\b)/.test(l) && !l.includes("primary-foreground")),
        demo: /smoothui-data/.test(source),
        still: !deps.includes("motion") || /reduced/i.test(source),
      };
    });
  await writeFile(cache, JSON.stringify(items));
  return items;
}

const SKIP = new Set("a an and the for of to in on with from that this animated component smoothui".split(" "));
const words = (s) =>
  s.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w && !SKIP.has(w)).map((w) => (w.length > 3 ? w.replace(/s$/, "") : w));

const terms = [...new Set(words(query))];
const score = (item) => {
  const fields = [[words(item.name), 5], [words(item.tags.join(" ")), 3], [words(item.uses.join(" ")), 2], [words(item.description), 2]];
  const hits = terms.map((t) => fields.reduce((sum, [ws, weight]) => sum + (ws.includes(t) ? weight : 0), 0));
  // Matching more of the request beats matching one word of it many times.
  return hits.reduce((a, b) => a + b, 0) * hits.filter(Boolean).length;
};

const found = (await catalog())
  .map((item) => ({ item, points: score(item) }))
  .filter((r) => r.points > 0)
  .sort((a, b) => b.points - a.points || a.item.name.length - b.item.name.length)
  .slice(0, Number(limit));

if (!found.length) console.log(`Nothing in SmoothUI matches "${query}". Try the plain name of the control.`);
for (const { item } of found) {
  const notes = [item.heavy && "heavy: WebGL, three or gsap", !item.still && "ignores reduced motion", item.pale && "fix bg-primary after installing", item.demo && "ships demo pictures or people"].filter(Boolean);
  console.log(`@smoothui/${item.name}  ${item.description}`);
  if (item.uses.length) console.log(`    for: ${item.uses.slice(0, 3).join("; ")}`);
  if (notes.length) console.log(`    note: ${notes.join("; ")}`);
}
