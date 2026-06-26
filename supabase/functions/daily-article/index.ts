import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";

const CATEGORIES = [
  { name: "Basics", slug: "basics" },
  { name: "CRM", slug: "crm" },
  { name: "Order Management", slug: "order-management" },
  { name: "Suite Analytics", slug: "suite-analytics" },
  { name: "Planning and Budgeting", slug: "planning-and-budgeting" },
  { name: "SuiteCommerce", slug: "suitecommerce" },
  { name: "SuitePeople", slug: "suitepeople-workforce-management" },
  { name: "Strategic Procurement", slug: "strategic-procurement" },
  { name: "AI in NetSuite", slug: "ai-in-netsuite" },
  { name: "SuiteWorld 2025", slug: "suiteworld-2025" },
  { name: "SuiteWorld 2024", slug: "suiteworld-2024" },
  { name: "Press Release", slug: "press-release" },
  { name: "SuiteScript", slug: "suitescript" },
];

// SEO keyword backlog: curated long-tail NetSuite searches with real demand and
// realistic difficulty for a young domain. Sourced from Semrush + recurring
// support questions in the SuitePedia inbox. The generator picks an unused
// keyword each run so we never publish two posts targeting the same query.
const KEYWORD_BACKLOG: Record<string, string[]> = {
  basics: [
    "netsuite implementation timeline",
    "netsuite vs sap business one",
    "netsuite roles and permissions best practices",
    "netsuite sandbox vs production",
    "netsuite saved search vs workbook",
    "how to enable suiteanalytics in netsuite",
    "netsuite custom record types tutorial",
    "netsuite bundle installation guide",
  ],
  crm: [
    "netsuite lead to opportunity workflow",
    "netsuite crm vs salesforce comparison",
    "netsuite campaign automation tutorial",
    "netsuite customer 360 view setup",
    "netsuite sales territory management",
    "netsuite case management best practices",
  ],
  "order-management": [
    "netsuite order to cash process flow",
    "netsuite drop ship purchase order setup",
    "netsuite back order management",
    "netsuite return authorization workflow",
    "netsuite advanced shipping setup",
    "netsuite fulfillment automation",
  ],
  "suite-analytics": [
    "netsuite saved search vs dataset",
    "netsuite workbook tutorial step by step",
    "netsuite pivot table example",
    "netsuite analytics connector odbc",
    "netsuite kpi scorecard setup",
    "netsuite dashboard portlet best practices",
  ],
  "planning-and-budgeting": [
    "netsuite planning and budgeting tutorial",
    "netsuite pbcs vs adaptive insights",
    "netsuite forecasting model setup",
    "netsuite multi book accounting setup",
    "netsuite financial close checklist",
    "netsuite revenue recognition asc 606",
  ],
  suitecommerce: [
    "suitecommerce advanced vs standard",
    "suitecommerce theme customization",
    "suitecommerce extension development",
    "suitecommerce inventory display",
    "suitecommerce checkout flow customization",
  ],
  "suitepeople-workforce-management": [
    "netsuite suitepeople payroll setup",
    "netsuite time tracking best practices",
    "netsuite employee onboarding workflow",
    "netsuite suitepeople performance review",
    "netsuite hr permissions setup",
  ],
  "strategic-procurement": [
    "netsuite vendor performance scorecard",
    "netsuite three way match setup",
    "netsuite purchase requisition workflow",
    "netsuite procurement contract management",
    "netsuite supplier portal setup",
  ],
  "ai-in-netsuite": [
    "netsuite ai bill capture setup",
    "netsuite suiteai assistant tutorial",
    "netsuite predictive forecasting setup",
    "netsuite generative ai use cases",
    "netsuite ai narrative reporting",
  ],
  "suiteworld-2025": [
    "suiteworld 2025 announcements summary",
    "suiteworld 2025 keynote highlights",
    "suiteworld 2025 ai roadmap",
  ],
  "suiteworld-2024": [
    "suiteworld 2024 product updates",
    "suiteworld 2024 partner announcements",
  ],
  "press-release": [
    "netsuite india expansion 2026",
    "netsuite oracle integration roadmap",
  ],
  suitescript: [
    "suitescript 2.1 map reduce example",
    "suitescript user event before submit",
    "suitescript restlet authentication",
    "suitescript scheduled script governance",
    "suitescript n/cache module example",
    "suitescript dynamic vs standard mode",
    "suitescript suitelet form example",
    "suitescript workflow action script",
  ],
};

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
}

function pickCategory() {
  const start = new Date(Date.UTC(2026, 0, 1)).getTime();
  const day = Math.floor((Date.now() - start) / 86400000);
  return CATEGORIES[((day % CATEGORIES.length) + CATEGORIES.length) % CATEGORIES.length];
}

async function pickKeyword(
  supabase: ReturnType<typeof createClient>,
  categorySlug: string,
): Promise<string> {
  const pool = KEYWORD_BACKLOG[categorySlug] ?? [];
  if (!pool.length) return "";
  // Avoid keywords we've already published.
  const { data } = await supabase
    .from("generated_articles")
    .select("primary_keyword")
    .eq("category_slug", categorySlug)
    .not("primary_keyword", "is", null);
  const used = new Set((data ?? []).map((r: any) => r.primary_keyword));
  const fresh = pool.filter((k) => !used.has(k));
  const candidates = fresh.length ? fresh : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

async function generateAndInsert(override: {
  categorySlug?: string;
  codeHeavy?: boolean;
  featured?: boolean;
  keyword?: string;
}) {
  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
  const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  if (!LOVABLE_API_KEY) throw new Error("Missing LOVABLE_API_KEY");

  const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

  const category = override.categorySlug
    ? (CATEGORIES.find((c) => c.slug === override.categorySlug) ?? pickCategory())
    : pickCategory();

  const codeHeavy = override.codeHeavy || category.slug === "suitescript";
  const keyword = override.keyword ?? (await pickKeyword(supabase, category.slug));

  const sys = codeHeavy
    ? `You are Sagar Gupta, senior NetSuite developer. Write a long-form (1500+ words) hands-on SuiteScript 2.1 deep-dive for the SuitePedia blog. Include MANY working SuiteScript 2.1 code snippets in <pre><code class="language-javascript">...</code></pre> blocks. Cover real patterns: governance, error handling, search.create with filters/columns, record.load/setValue, dynamic vs standard mode, N/https, N/cache, N/task. Use <h2> for 7-10 sections, plus <p>, <ul>/<li>, <strong>, inline <code>. Always include an <h2 id="faq">Frequently asked questions</h2> section near the end with 5-7 <h3> question + <p> answer pairs. No <h1>, <html>, <head>, <body>, markdown, or stray backticks.`
    : `You are Sagar Gupta, a senior NetSuite consultant writing a long-form deep-dive for SuitePedia. Write authoritative, hands-on content (1200+ words) with concrete examples, configuration steps, and field-level guidance. Use <h2> for 6-9 sections, plus <p>, <ul>/<li>, <strong>, <code>, and <pre><code> blocks for code. Always include an <h2 id="faq">Frequently asked questions</h2> section near the end with 5-7 <h3> question + <p> answer pairs. No <html>, <head>, <body>, or <h1> tags. No markdown.`;

  const seoBrief = keyword
    ? `\n\nPRIMARY KEYWORD (must rank for): "${keyword}"
- The keyword MUST appear verbatim in the title, in the first 100 words, and in at least one <h2>.
- Use 3-5 natural LSI variations throughout the body.
- Title: <=60 characters, compelling, includes the primary keyword.
- Excerpt: 140-155 characters, includes the primary keyword, ends as a meta description should (no ellipsis).
- Open with a one-paragraph direct answer to the keyword (helps featured snippets).
- Include at least one comparison table or scannable list.`
    : "";

  const user = `Write today's deep-dive article for the "${category.name}" category.${seoBrief}${codeHeavy ? "\nPack the article with real, runnable SuiteScript 2.1 snippets." : ""}

Return JSON only with this exact shape:
{
  "title": "string (<=60 chars)",
  "excerpt": "string (140-155 chars, meta-description grade)",
  "content": "string (long-form HTML wrapped in <div><section>...</section></div>, includes an FAQ section)",
  "faq": [{"q":"question","a":"answer"}, ... 5-7 items extracted from the FAQ section]
}`;

  const aiResp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${LOVABLE_API_KEY}`,
    },
    body: JSON.stringify({
      model: "google/gemini-2.5-pro",
      messages: [
        { role: "system", content: sys },
        { role: "user", content: user },
      ],
      response_format: { type: "json_object" },
    }),
  });

  if (!aiResp.ok) {
    const txt = await aiResp.text();
    console.error("AI gateway error", aiResp.status, txt);
    throw new Error(`AI gateway error ${aiResp.status}`);
  }

  const aiJson = await aiResp.json();
  const raw = aiJson.choices?.[0]?.message?.content ?? "{}";
  const parsed = JSON.parse(raw);
  const title: string = parsed.title;
  const excerpt: string = parsed.excerpt;
  const content: string = parsed.content;
  const faq: { q: string; a: string }[] = Array.isArray(parsed.faq) ? parsed.faq : [];

  if (!title || !content) throw new Error("AI returned invalid article");

  const faqJsonLd = faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  const words = content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const readTime = `${Math.max(3, Math.round(words / 220))} min read`;
  const dateLabel = new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" });

  const baseId = slugify(keyword || title);
  const id = `${baseId}-${Date.now().toString(36)}`;

  const { error } = await supabase.from("generated_articles").insert({
    id,
    title,
    excerpt,
    category: category.name,
    category_slug: category.slug,
    content: content.startsWith("<div>") ? content : `<div><section>${content}</section></div>`,
    read_time: readTime,
    date_label: dateLabel,
    featured: override.featured ?? false,
    trending: true,
    primary_keyword: keyword || null,
    faq_jsonld: faqJsonLd,
  });
  if (error) throw error;
  console.log("daily-article inserted", id, title);
  return { id, title, category: category.name, keyword };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  let override: {
    categorySlug?: string;
    codeHeavy?: boolean;
    featured?: boolean;
    keyword?: string;
  } = {};
  if (req.method === "POST") {
    try { override = await req.json(); } catch { /* ignore */ }
  }

  // Run generation in the background so pg_net / cron timeouts can't kill it.
  // @ts-ignore - EdgeRuntime is provided by the Supabase Edge Runtime.
  EdgeRuntime.waitUntil(
    generateAndInsert(override).catch((e) => console.error("daily-article failed", e)),
  );

  return new Response(JSON.stringify({ ok: true, queued: true }), {
    status: 202,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});

