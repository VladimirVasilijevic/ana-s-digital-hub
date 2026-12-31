import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const BASE_URL = "https://www.ana-vaspitac.com";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/godisnji-plan-aktivnosti", changefreq: "monthly", priority: "0.8" },
          { path: "/paketi", changefreq: "weekly", priority: "0.8" },
          { path: "/proizvodi", changefreq: "weekly", priority: "0.8" },
          { path: "/besplatno", changefreq: "weekly", priority: "0.8" },
          { path: "/iskustva", changefreq: "weekly", priority: "0.8" },
          { path: "/mediji", changefreq: "weekly", priority: "0.8" },
          { path: "/konsultacije", changefreq: "monthly", priority: "0.8" },
          { path: "/saradnja-vrtici", changefreq: "monthly", priority: "0.7" },
          { path: "/politika-privatnosti", changefreq: "yearly", priority: "0.3" },
          { path: "/uslovi-koriscenja", changefreq: "yearly", priority: "0.3" },
        ];

        try {
          const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
          const supabase = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
            auth: { persistSession: false, autoRefreshToken: false },
            global: {
              fetch: (input, init) => {
                const h = new Headers(init?.headers);
                if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) {
                  h.delete("Authorization");
                }
                h.set("apikey", key);
                return fetch(input, { ...init, headers: h });
              },
            },
          });
          const { data } = await supabase.from("products").select("slug").eq("is_active", true);
          for (const row of data ?? []) {
            entries.push({
              path: `/prirucnik/${row.slug}`,
              changefreq: "monthly",
              priority: "0.9",
            });
          }
          const { data: bundles } = await supabase
            .from("bundles")
            .select("slug")
            .eq("is_active", true);
          for (const row of bundles ?? []) {
            entries.push({ path: `/paket/${row.slug}`, changefreq: "monthly", priority: "0.9" });
          }
        } catch {
          // Sitemap still serves the static routes if the database is unreachable.
        }

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
