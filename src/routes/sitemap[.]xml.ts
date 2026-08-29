import { createFileRoute } from "@tanstack/react-router";
import { getSitemapDataFn } from "@/lib/server/fns";

const STATIC = [
  "/",
  "/shop",
  "/rudraksha",
  "/collections",
  "/malas",
  "/bracelets",
  "/premium-rudraksha",
  "/rare-rudraksha",
  "/about",
  "/our-story",
  "/authenticity",
  "/guide",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/shipping",
  "/returns",
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const data = await getSitemapDataFn();
        const urls = [
          ...STATIC,
          ...data.mukhi.map((s) => `/rudraksha/${s}`),
          ...data.categories.map((s) => `/collections/${s}`),
          ...data.products.map((s) => `/products/${s}`),
        ];
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
