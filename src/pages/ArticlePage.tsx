import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft, Clock, Calendar, ExternalLink, Hash } from "lucide-react";
import Layout from "@/components/Layout";
import BlogCard from "@/components/BlogCard";
import Comments from "@/components/Comments";
import Seo from "@/components/Seo";
import { categories } from "@/data/articles";
import { useAllArticles } from "@/hooks/useAllArticles";


const ArticlePage = () => {
  const { id } = useParams<{ id: string }>();
  const articles = useAllArticles();
  const article = articles.find((a) => a.id === id);
  const related = articles
    .filter((a) => a.id !== id && a.categorySlug === article?.categorySlug)
    .slice(0, 4);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <Layout>
        <Seo
          title="Article not found — suitepedia.com"
          description="The article you’re looking for doesn’t exist on suitepedia.com."
          path={`/article/${id ?? ""}`}
        />
        <div className="container-reading py-32 text-center">
          <p className="mono-label">// 404</p>
          <h1 className="mt-2 font-heading text-2xl font-bold">Article not found</h1>
          <Link to="/" className="text-primary mt-4 inline-block hover:underline font-heading text-sm">
            ← back to all posts
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Seo
        title={`${article.title} — suitepedia.com`}
        description={article.excerpt}
        path={`/article/${article.id}`}
        type="article"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            datePublished: article.date,
            articleSection: article.category,
            author: { "@type": "Person", name: "Sagar Gupta" },
            publisher: { "@type": "Organization", name: "suitepedia.com" },
            mainEntityOfPage: `https://www.suitepedia.com/article/${article.id}`,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.suitepedia.com/" },
              { "@type": "ListItem", position: 2, name: article.category, item: `https://www.suitepedia.com/category/${article.categorySlug}` },
              { "@type": "ListItem", position: 3, name: article.title, item: `https://www.suitepedia.com/article/${article.id}` },
            ],
          },
          ...(article.faqJsonLd ? [article.faqJsonLd] : []),
        ]}
      />

      {/* Slim header */}
      <article className="container-blog grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-12 py-12">

        {/* Main content */}
        <div className="min-w-0 max-w-3xl">
          <Link
            to={`/category/${article.categorySlug}`}
            className="inline-flex items-center gap-1.5 text-[12px] font-heading text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> {article.category.toLowerCase()}
          </Link>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="tag-chip-solid">
              <Hash className="w-3 h-3" />
              {article.category.toLowerCase()}
            </span>
            <span className="text-[12px] font-heading text-muted-foreground inline-flex items-center gap-1">
              <Calendar className="w-3 h-3" /> {article.date}
            </span>
            <span className="text-[12px] font-heading text-muted-foreground inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> {article.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl md:text-[40px] font-bold tracking-tight leading-[1.15] text-foreground">
            {article.title}
          </h1>

          <p className="mt-5 text-[17px] text-muted-foreground leading-relaxed border-l-2 border-primary pl-4">
            {article.excerpt}
          </p>

          {/* Author strip */}
          <div className="mt-6 flex items-center gap-3 py-4 border-y border-border">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center font-heading font-bold text-primary text-sm">
              SG
            </div>
            <div>
              <p className="font-heading text-[13px] font-semibold text-foreground">Sagar Gupta</p>
              <p className="text-[11px] text-muted-foreground font-body">
                ERP Implementation Leader · Forbes Council
              </p>
            </div>
          </div>

          {/* Cover image (smaller, in-flow) */}
          <div className="mt-8 overflow-hidden rounded-md border border-border bg-secondary">
            <img
              src={article.image}
              alt={article.title}
              width={1200}
              height={675}
              fetchPriority="high"
              className="w-full h-auto"
            />
          </div>

          {/* Body */}
          {article.content ? (
            <div
              className="article-content mt-10"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          ) : (
            <p className="mt-10 text-muted-foreground">
              Full content unavailable for this article.
            </p>
          )}

          <div className="mt-12 pt-6 border-t border-border flex flex-wrap items-center gap-3">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 font-heading text-[12px] text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
            >
              view original on suitepedia.com <ExternalLink className="w-3 h-3" />
            </a>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-4 py-2 font-heading text-[12px] hover:opacity-90 transition-opacity"
            >
              ← back to all posts
            </Link>
          </div>

          <Comments articleId={article.id} />
        </div>

        {/* Right sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 space-y-8">
            <div>
              <h2 className="mono-label mb-3">// in this category</h2>
              <div>
                {related.map((a, i) => (
                  <BlogCard key={a.id} article={a} variant="compact" index={i} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="mono-label mb-3">// browse</h2>
              <nav className="space-y-0.5">
                {categories.slice(0, 8).map((c) => (
                  <Link
                    key={c.slug}
                    to={`/category/${c.slug}`}
                    className={`sidebar-link ${c.slug === article.categorySlug ? "sidebar-link-active" : ""}`}
                  >
                    <span className="truncate">{c.name}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </aside>
      </article>
    </Layout>
  );
};

export default ArticlePage;
