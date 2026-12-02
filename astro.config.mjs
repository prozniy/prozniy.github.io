import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";

const siteUrl = process.env.SITE_URL;
if (process.env.PUBLICATION === "1" && !siteUrl) {
  throw new Error("SITE_URL is required for a publication build.");
}
const origin = new URL(siteUrl || "http://127.0.0.1:4321/");
export default defineConfig({
  site: origin.origin,
  base: origin.pathname,
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
});
