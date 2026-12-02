import { link } from "../lib/library";
import type { APIRoute } from "astro";
export const GET: APIRoute = ({ site }) =>
  new Response(
    process.env.PUBLICATION === "1"
      ? "User-agent: *\nAllow: /\nSitemap: " +
          new URL(link("sitemap.xml"), site).href +
          "\n"
      : "User-agent: *\nDisallow: /\n",
  );
