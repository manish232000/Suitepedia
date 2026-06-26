import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Hash } from "lucide-react";
import Layout from "@/components/Layout";
import BlogCard from "@/components/BlogCard";
import Seo from "@/components/Seo";
import { categories } from "@/data/articles";
import { useAllArticles } from "@/hooks/useAllArticles";

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const articles = useAllArticles();
  const category = categories.find((c) => c.slug === slug);
  const categoryArticles = slug ? articles.filter((a) => a.categorySlug === slug) : [];
  const displayArticles =
    categoryArticles.length > 0 ? categoryArticles : articles.slice(0, 9);
  const categoryName =
    category?.name ||
    slug?.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) ||
    "Articles";
  const categoryCounts = categories.map((c) => ({
    ...c,
    count: articles.filter((a) => a.categorySlug === c.slug).length,
  }));

  return (
    <Layout>
      <Seo
        title={`${categoryName} — NetSuite articles | suitepedia.com`}
        description={
          category?.description ||
          `${displayArticles.length} technical NetSuite articles in ${categoryName} on suitepedia.com.`
        }
        path={`/category/${slug ?? ""}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${categoryName} — suitepedia.com`,
          url: `https://www.suitepedia.com/category/${slug ?? ""}`,
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: displayArticles.length,
            itemListElement: displayArticles.slice(0, 20).map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `https://www.suitepedia.com/article/${a.id}`,
              name: a.title,
            })),
          },
        }}
      />
      <section className="border-b border-border bg-background">
        <div className="container-blog py-10">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[12px] font-heading text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> back to all posts
          </Link>
          <p className="mono-label inline-flex items-center gap-1">
            <Hash className="w-3 h-3 text-primary" /> category
          </p>
          <h1 className="mt-2 font-heading text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            {categoryName}
          </h1>
          {category?.description && (
            <p className="mt-3 text-[15px] text-muted-foreground max-w-2xl">
              {category.description}
            </p>
          )}
          <p className="mt-3 text-[12px] font-heading text-muted-foreground">
            {displayArticles.length} {displayArticles.length === 1 ? "post" : "posts"}
          </p>
        </div>
      </section>

      <div className="container-blog grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-10 py-10">
        <main className="min-w-0" aria-labelledby="cat-feed">
          <h2 id="cat-feed" className="sr-only">{categoryName} articles</h2>
          {displayArticles.map((a, i) => (
            <BlogCard key={a.id} article={a} index={i} />
          ))}
        </main>

        <aside className="hidden lg:block">
          <div className="sticky top-20">
            <h2 className="mono-label mb-3">// other categories</h2>
            <nav className="space-y-0.5">
              {categoryCounts
                .filter((c) => c.slug !== slug)
                .map((c) => (
                  <Link key={c.slug} to={`/category/${c.slug}`} className="sidebar-link">
                    <span className="truncate">{c.name}</span>
                    <span className="text-[11px] font-heading">{c.count}</span>
                  </Link>
                ))}
            </nav>
          </div>
        </aside>
      </div>
    </Layout>
  );
};

export default CategoryPage;
