import { Star } from "lucide-react";
import Layout from "@/components/Layout";
import BlogCard from "@/components/BlogCard";
import Seo from "@/components/Seo";
import { useAllArticles } from "@/hooks/useAllArticles";

const FeaturedPage = () => {
  const articles = useAllArticles();
  const featured = articles.filter((a) => a.featured);
  const list = featured.length > 0 ? featured : articles.slice(0, 12);

  return (
    <Layout>
      <Seo
        title="Featured NetSuite articles — suitepedia.com"
        description="Hand-picked deep-dives covering the most important NetSuite and ERP topics by Sagar Gupta."
        path="/featured"
      />
      <section className="border-b border-border bg-background">
        <div className="container-blog py-10">
          <p className="mono-label inline-flex items-center gap-1">
            <Star className="w-3 h-3 text-primary" /> editor's pick
          </p>
          <h1 className="mt-2 font-heading text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Featured articles
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground max-w-2xl">
            Hand-picked deep-dives covering the most important NetSuite and ERP topics.
          </p>
        </div>
      </section>

      <div className="container-blog py-10 max-w-4xl">
        {list.map((a, i) => (
          <BlogCard key={a.id} article={a} index={i} />
        ))}
      </div>
    </Layout>
  );
};

export default FeaturedPage;
