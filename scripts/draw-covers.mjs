// Rebuild the six original line drawings with: node scripts/draw-covers.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const series = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");
const path = (d, w = 5) => `<path d="${d}" stroke-width="${w}"/>`;
const dot = (x, y, r = 51, fill = "#ec582e") =>
  `<circle cx="${x}" cy="${y}" r="${r}" stroke="none" fill="${fill}"/>`;
const line = (n, point) => series(n + 1, i => {
  const [x, y] = point(i / n);
  return (i ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2);
});

await mkdir("public/share", { recursive: true });
async function cover(slug, paper, ink, drawing) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1260" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${paper}"/>
    <g fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${drawing}</g>
  </svg>`;
  await sharp(Buffer.from(svg)).resize(1200, 630)
    .jpeg({ quality: 92, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(`public/share/${slug}.jpg`);
}

// The three orbits of the site's mark.
await cover("home", "#163736", "#f0e9ce", series(3, k => series(7, i =>
  `<ellipse cx="600" cy="315" rx="${286 - i * 10}" ry="${106 + i * 9}"
   transform="rotate(${k * 60 - 9} 600 315)" stroke-width="3.8"/>`
)) + dot(600, 315, 57, "#ff8551"));

// A route whose openings alternate on opposite sides.
await cover("tsel-i-labirint", "#f4e9cf", "#254743", series(10, i => {
  const a = 84 + 20 * i, gap = 31 + 2 * i;
  return `<g transform="translate(600 315) rotate(${90 * i})">` +
    path(`M${gap} ${-a}H${a}V${a}H${-a}V${-a}H${-gap}`, 8) + "</g>";
}) + dot(600, 315, 48, "#d94c27"));

// Many signals passing through one narrow opening.
await cover("soznanie-i-vybor", "#172f49", "#b9deeb", series(25, i => {
  const y = (i - 12) * 21;
  return path(`M-8 ${315 + y} C365 ${315 + y} 366 ${315 + y * .034} 600 ${315 + y * .034} S925 ${315 + y * .62} 1208 ${315 + y * .62}`, 5.4);
}) + dot(600, 315, 79, "#172f49") + dot(600, 315, 55, "#ff905b"));

// A vault that closes in around the reader.
await cover("intellekt-i-zashchita", "#3e2635", "#f0d7b6", series(17, i => {
  const r = 90 + 11 * i;
  return path(`M${600-r} 640V315a${r} ${r} 0 0 1 ${2*r} 0V640`, 5);
}) + dot(600, 373, 55, "#ff7647"));

// A detour above a straight path.
await cover("smeshchennaya-aktivnost", "#d9e8e5", "#235261", series(22, i => {
  const y = 273 + 12 * i, h = 212 * (1 - i / 21) ** 1.5;
  return path(`M-10 ${y}H315 C445 ${y} 458 ${y-h} 600 ${y-h} S755 ${y} 885 ${y}H1210`, 5.2);
}) + dot(600, 423, 66, "#d9e8e5") + dot(600, 423, 48, "#dc542a"));

// Two loops sharing a single crossing.
await cover("popytka-resheniya", "#e7e5cd", "#414e30", series(12, i => {
  const r = 236 + 18 * i;
  return path(line(600, t => {
    const a = t * 2 * Math.PI;
    return [600 + .68 * r * Math.cos(a), 315 + r * .42 * Math.sin(2 * a)];
  }), 5.4);
}) + dot(600, 315, 69, "#e7e5cd") + dot(600, 315, 51, "#d14a21"));
