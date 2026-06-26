import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import type { Article } from "@/data/articles";

type BlogCardProps = {
  article: Article;
  variant?: "default" | "featured" | "compact";
  index?: number;
};

const BlogCard = ({ article, variant = "default", index = 0 }: BlogCardProps) => {
  const to = `/article/${article.id}`;

  if (variant === "compact") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, delay: index * 0.04 }}
      >
        <Link to={to} className="group block py-3 border-b border-border last:border-0">
          <div className="flex items-baseline gap-3">
            <span className="font-heading text-[11px] text-muted-foreground tabular-nums shrink-0">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <h4 className="font-heading text-[13px] text-foreground leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                {article.title}
              </h4>
              <p className="mt-1 text-[11px] text-muted-foreground font-body">
                {article.category} · {article.readTime}
              </p>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  if (variant === "featured") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.08 }}
        className="group"
      >
        <Link to={to} className="block">
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="aspect-[16/9] overflow-hidden bg-secondary">
              <img
                src={article.image}
                alt={article.title}
                width={1280}
                height={720}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={index === 0 ? "high" : "auto"}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2">
                <span className="tag-chip-solid">{article.category.toLowerCase()}</span>
                <span className="text-[11px] text-muted-foreground font-heading">
                  {article.date}
                </span>
              </div>
              <h3 className="mt-3 font-heading text-lg md:text-xl font-bold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {article.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                {article.excerpt}
              </p>
              <div className="mt-4 flex items-center gap-2 text-[12px] font-heading text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  // default: horizontal feed-style entry (dev.to / Hashnode look)
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index, 8) * 0.04 }}
    >
      <Link to={to} className="feed-card group">
        <div className="hidden sm:block shrink-0 w-28 md:w-40">
          <div className="aspect-[4/3] overflow-hidden rounded-md border border-border bg-secondary">
            <img
              src={article.image}
              alt={article.title}
              width={640}
              height={480}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={index === 0 ? "high" : "auto"}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-heading text-muted-foreground">
            <span className="tag-chip-solid">{article.category.toLowerCase()}</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> {article.readTime}
            </span>
          </div>
          <h3 className="feed-title mt-2.5">{article.title}</h3>
          <p className="mt-2 text-sm md:text-[15px] text-muted-foreground line-clamp-2 leading-relaxed">
            {article.excerpt}
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-heading font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            read article <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default BlogCard;
