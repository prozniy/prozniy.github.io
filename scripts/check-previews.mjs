// Check the HTML and assets that will actually ship, including GitHub Pages subpaths.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { globSync, readFileSync } from "node:fs";
import sharp from "sharp";

const pages = ["index.html", ...globSync("articles/*/**/index.html", { cwd: "dist" })];
const seen = new Map();
for (const page of pages) {
  const html = readFileSync("dist/" + page, "utf8").split("</head>")[0];
  const tags = [...html.matchAll(/<meta\s+property="og:([^"]+)"\s+content="([^"]*)"[^>]*>/g)];
  const og = Object.fromEntries(tags.map(([, key, value]) => [key, value.trim()]));
  assert.equal(tags.length, Object.keys(og).length, page + ": повтор метатегов");
  for (const key of ["title", "description", "image", "image:alt"]) {
    assert.ok(og[key], page + ": отсутствует og:" + key);
  }
  const slug = page === "index.html" ? "home" : page.slice("articles/".length, -"/index.html".length);
  const path = "share/" + slug + ".jpg";
  const base = new URL(process.env.SITE_URL || "http://127.0.0.1:4321/");
  base.pathname = base.pathname.replace(/\/?$/, "/");
  assert.equal(og.image, new URL(path, base).href, page + ": неверный адрес обложки");
  assert.equal(og["image:type"], "image/jpeg", page);
  const data = readFileSync("dist/" + path);
  const { width, height, format } = await sharp(data).metadata();
  assert.equal(format, "jpeg", path);
  assert.deepEqual([width, height], [1200, 630], path);
  assert.deepEqual([og["image:width"], og["image:height"]], ["1200", "630"], page);
  const hash = createHash("sha256").update(data).digest("hex");
  assert.ok(!seen.has(hash), path + ": повтор обложки " + seen.get(hash));
  seen.set(hash, path);
}
assert.ok(pages.length > 1, "Не найдены страницы статей");
console.log("Проверены превью главной и статей: " + pages.length);
