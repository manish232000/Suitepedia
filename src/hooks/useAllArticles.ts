import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { articles as staticArticles, type Article } from "@/data/articles";
import cat_basics from "@/assets/cat-basics.jpg";
import cat_crm from "@/assets/cat-crm.jpg";
import cat_order from "@/assets/cat-order.jpg";
import cat_analytics from "@/assets/cat-analytics.jpg";
import cat_planning from "@/assets/cat-planning.jpg";
import cat_commerce from "@/assets/cat-commerce.jpg";
import cat_people from "@/assets/cat-people.jpg";
import cat_procurement from "@/assets/cat-procurement.jpg";
import cat_ai from "@/assets/cat-ai.jpg";
import cat_conference from "@/assets/cat-conference.jpg";
import cat_press from "@/assets/cat-press.jpg";
import cat_knowledge from "@/assets/cat-knowledge.jpg";

const imageBySlug: Record<string, string> = {
  basics: cat_basics,
  crm: cat_crm,
  "order-management": cat_order,
  "suite-analytics": cat_analytics,
  "planning-and-budgeting": cat_planning,
  suitecommerce: cat_commerce,
  "suitepeople-workforce-management": cat_people,
  "strategic-procurement": cat_procurement,
  "ai-in-netsuite": cat_ai,
  "suiteworld-2025": cat_conference,
  "suiteworld-2024": cat_conference,
  "press-release": cat_press,
  suitescript: cat_knowledge,
};

let cache: Article[] | null = null;

export function useAllArticles(): Article[] {
  const [list, setList] = useState<Article[]>(cache ?? staticArticles);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("generated_articles")
        .select("*")
        .order("created_at", { ascending: false });
      if (error || !data || cancelled) return;
      const dynamic: Article[] = data.map((r: any) => ({
        id: r.id,
        title: r.title,
        excerpt: r.excerpt,
        category: r.category,
        categorySlug: r.category_slug,
        date: r.date_label,
        readTime: r.read_time,
        url: `https://suitepedia.com/${r.category_slug}/${r.id}/`,
        featured: r.featured,
        trending: r.trending,
        image: imageBySlug[r.category_slug] ?? cat_knowledge,
        content: r.content,
        faqJsonLd: r.faq_jsonld ?? undefined,
      }));
      const seen = new Set(dynamic.map((a) => a.id));
      const merged = [...dynamic, ...staticArticles.filter((a) => !seen.has(a.id))];
      cache = merged;
      setList(merged);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return list;
}
