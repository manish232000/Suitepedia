// Runs before `vite dev` and `vite build`; writes public/sitemap.xml.
// Parses src/data/articles.ts as text to avoid importing image assets,
// and fetches AI-generated articles from Lovable Cloud (Supabase REST).
import { writeFileSync, readFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://my-blog-reimagined.lovable.app";

const src = readFileSync(resolve("src/data/articles.ts"), "utf-8");

const articleIds = Array.from(src.matchAll(/\{"id":"([^"]+)"/g)).map((m) => m[1]);
const categorySlugs = Array.from(src.matchAll(/slug:\s*"([^"]+)"/g)).map((m) => m[1]);
const uniqueCategorySlugs = Array.from(new Set(categorySlugs));

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

// Fetch dynamic articles from the database (best-effort; never fail the build).
async function fetchGeneratedArticles(): Promise<{ id: string; updated_at?: string }[]> {
  const envSrc = (() => {
    try {
      return readFileSync(resolve(".env"), "utf-8");
    } catch {
      return "";
    }
  })();
  const url = envSrc.match(/VITE_SUPABASE_URL="?([^"\n]+)"?/)?.[1];
  const key = envSrc.match(/VITE_SUPABASE_PUBLISHABLE_KEY="?([^"\n]+)"?/)?.[1];
  if (!url || !key) return [];
  try {
    const res = await fetch(
      `${url}/rest/v1/generated_articles?select=id,updated_at,created_at&order=created_at.desc`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } }
    );
    if (!res.ok) return [];
    const rows = (await res.json()) as { id: string; updated_at?: string; created_at?: string }[];
    return rows.map((r) => ({ id: r.id, updated_at: r.updated_at ?? r.created_at }));
  } catch {
    return [];
  }
}

const dynamicArticles = await fetchGeneratedArticles();
const dynamicIds = new Set(dynamicArticles.map((a) => a.id));
const staticOnlyIds = articleIds.filter((id) => !dynamicIds.has(id));

const today = new Date().toISOString().slice(0, 10);

const entries: SitemapEntry[] = [
  { path: "/", changefreq: "daily", priority: "1.0", lastmod: today },
  { path: "/featured", changefreq: "weekly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.6" },
  { path: "/press", changefreq: "monthly", priority: "0.5" },
  { path: "/auth", changefreq: "yearly", priority: "0.3" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  ...uniqueCategorySlugs.map((s) => ({
    path: `/category/${s}`,
    changefreq: "weekly",
    priority: "0.7",
  })),
  ...dynamicArticles.map((a) => ({
    path: `/article/${a.id}`,
    changefreq: "monthly",
    priority: "0.7",
    lastmod: a.updated_at ? a.updated_at.slice(0, 10) : today,
  })),
  ...staticOnlyIds.map((id) => ({
    path: `/article/${id}`,
    changefreq: "monthly",
    priority: "0.6",
  })),
];

const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n")
  ),
  `</urlset>`,
].join("\n");

writeFileSync(resolve("public/sitemap.xml"), xml);
console.log(`sitemap.xml written (${entries.length} entries, ${dynamicArticles.length} dynamic)`);
