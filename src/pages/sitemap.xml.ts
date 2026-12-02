import {
  articles,
  cycleArticles,
  cycleUrl,
  articleUrl,
  link,
  themeUrl,
  libraryTopics,
} from "../lib/library";
import type { APIRoute } from "astro";
export const GET: APIRoute = async ({ site }) => {
  const all = await articles();
  const paths = [
    link(),
    link("articles/"),
    ...libraryTopics(all).map(themeUrl),
    ...(cycleArticles(all).length ? [cycleUrl()] : []),
    ...all.map(articleUrl),
  ];
  const xml = paths
    .map(
      (p) =>
        "<url><loc>" +
        new URL(p, site).href.replaceAll("&", "&amp;") +
        "</loc></url>",
    )
    .join("");
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      xml +
      "</urlset>",
    { headers: { "Content-Type": "application/xml" } },
  );
};
