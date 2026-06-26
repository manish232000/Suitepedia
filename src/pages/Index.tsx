import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Hash, TrendingUp, Sparkles } from "lucide-react";
import Layout from "@/components/Layout";
import BlogCard from "@/components/BlogCard";
import Seo from "@/components/Seo";
import { categories } from "@/data/articles";
import { useAllArticles } from "@/hooks/useAllArticles";

const TABS = ["latest", "trending", "featured"] as const;
type Tab = (typeof TABS)[number];

const Index = () => {
  const [tab, setTab] = useState<Tab>("latest");
  const [visible, setVisible] = useState(15);
  const articles = useAllArticles();

  const categoryCounts = categories.map((c) => ({
    ...c,
    count: articles.filter((a) => a.categorySlug === c.slug).length,
  }));

  const list =
    tab === "trending"
      ? articles.filter((a) => a.trending)
      : tab === "featured"
      ? articles.filter((a) => a.featured)
      : articles;

  const shown = list.slice(0, visible);
  const trending = articles.filter((a) => a.trending).slice(0, 5);

  return (
    <Layout>
      <Seo
        title="suitepedia.com — NetSuite technical blog by Sagar Gupta"
        description="Long-form, field-tested guides on NetSuite, ERP architecture, Suite Analytics, CRM, planning, procurement, and integrations."
        path="/"
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "suitepedia.com",
          url: "https://www.suitepedia.com/",
          author: { "@type": "Person", name: "Sagar Gupta" },
        }}
      />
      {/* Compact intro */}
      <section className="border-b border-border bg-background">
        <div className="container-blog py-10 md:py-14">
          <p className="mono-label">
            <span className="text-primary">~/</span>suitepedia · NetSuite knowledge base
          </p>
          <h1 className="mt-3 font-heading text-3xl md:text-[40px] font-bold leading-[1.1] tracking-tight text-foreground max-w-3xl">
            Practical writeups on NetSuite, ERP architecture &amp; the suite of modules that
            actually run businesses.
          </h1>
          <p className="mt-4 text-[15px] md:text-base text-muted-foreground max-w-2xl leading-relaxed">
            Long-form, field-tested guides on Suite Analytics, CRM, planning, procurement, and
            integrations — written by an ERP implementation lead.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.slice(0, 8).map((c) => (
              <Link key={c.slug} to={`/category/${c.slug}`} className="tag-chip">
                <Hash className="w-3 h-3" />
                {c.name.toLowerCase().replace(/\s+/g, "-")}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Feed layout */}
      <div className="container-blog grid grid-cols-1 lg:grid-cols-[200px_1fr_280px] gap-10 py-10">
        {/* Left sidebar: categories */}
        <aside className="hidden lg:block">
          <div className="sticky top-20">
            <h2 className="mono-label mb-3">// categories</h2>
            <nav className="space-y-0.5">
              <Link to="/" className="sidebar-link sidebar-link-active">
                <span>All posts</span>
                <span className="text-[11px] font-heading">{articles.length}</span>
              </Link>
              {categoryCounts.map((c) => (
                <Link key={c.slug} to={`/category/${c.slug}`} className="sidebar-link">
                  <span className="truncate">{c.name}</span>
                  <span className="text-[11px] font-heading">{c.count}</span>
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Center feed */}
        <main className="min-w-0" aria-labelledby="feed-heading">
          <h2 id="feed-heading" className="sr-only">Article feed</h2>
          {/* Tabs */}
          <div className="flex items-center justify-between border-b border-border pb-2">
            <div className="flex items-center gap-1">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setTab(t);
                    setVisible(15);
                  }}
                  className={`relative px-3 py-2 font-heading text-[13px] transition-colors ${
                    tab === t
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                  {tab === t && (
                    <span className="absolute left-2 right-2 -bottom-[9px] h-[2px] bg-primary rounded-full" />
                  )}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-muted-foreground font-heading">
              {list.length} posts
            </span>
          </div>

          <div>
            {shown.map((article, i) => (
              <BlogCard key={article.id} article={article} index={i} />
            ))}
          </div>

          {visible < list.length && (
            <div className="pt-8 flex justify-center">
              <button
                onClick={() => setVisible((v) => v + 15)}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-2.5 font-heading text-[13px] text-foreground hover:border-primary hover:text-primary transition-colors"
              >
                load more <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </main>

        {/* Right sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 space-y-8">
            <div className="rounded-lg border border-border bg-card p-5">
              <p className="mono-label mb-1">
                <Sparkles className="inline w-3 h-3 mr-1 text-primary" />
                about
              </p>
              <h3 className="font-heading text-base font-bold text-foreground mt-2">
                Sagar Gupta
              </h3>
              <p className="text-[13px] text-muted-foreground mt-1 leading-relaxed">
                ERP Implementation Leader · Forbes Tech Council · Speaker @ Oracle 2025.
              </p>
              <Link
                to="/about"
                className="mt-3 inline-flex items-center gap-1 text-[12px] font-heading font-semibold text-primary hover:underline"
              >
                read bio <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div>
              <h2 className="mono-label mb-3 inline-flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-primary" /> // trending
              </h2>
              <div>
                {trending.map((a, i) => (
                  <BlogCard key={a.id} article={a} variant="compact" index={i} />
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-dashed border-border p-5 bg-secondary/30">
              <p className="mono-label">// stay updated</p>
              <p className="mt-2 text-[13px] text-foreground font-body leading-relaxed">
                New deep-dives on NetSuite shipped regularly.
              </p>
              <a
                href="https://www.linkedin.com/in/108sagargupta/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-foreground text-background px-3 py-2 font-heading text-[12px] hover:bg-primary transition-colors"
              >
                follow on LinkedIn
              </a>
            </div>
          </div>
        </aside>
      </div>
    </Layout>
  );
};

export default Index;
