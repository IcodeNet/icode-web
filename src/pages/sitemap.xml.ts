// The sitemap: every public page, built from the same content the pages use.
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { services, work } from "../lib/content";
import { sectors } from "../lib/sectors";
import { url } from "../lib/url";

const STATIC = ["/", "/services/", "/ai-assurance/", "/ai-assurance/sample-report/", "/ai-readiness/", "/sectors/", "/work/", "/work/automations/", "/explore/", "/training/", "/about/", "/insights/", "/open-source/", "/contact/", "/trust/", "/privacy/", "/accessibility/"];

export const GET: APIRoute = async ({ site }) => {
  const insights = await getCollection("insights");
  const paths = [
    ...STATIC,
    ...services.map((s) => `/services/${s.slug}/`),
    ...sectors.map((s) => `/sectors/${s.slug}/`),
    ...work.map((w) => `/work/${w.slug}/`),
    ...insights.map((i) => `/insights/${i.id}/`),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${new URL(url(p), site)}</loc></url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
