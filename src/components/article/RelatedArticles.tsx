import type { Article } from "@/lib/content/types";
import { ArticleCard } from "./ArticleCard";

export function RelatedArticles({ articles }: { articles: Article[] }) {
  if (!articles.length) return null;
  return (
    <section aria-labelledby="relacionados" className="mt-16">
      <h2 id="relacionados" className="text-xl font-bold text-ink">
        Sigue leyendo
      </h2>
      <div className="mt-3 grid gap-x-10 border-b border-line sm:grid-cols-2">
        {articles.map((a) => (
          <ArticleCard key={a.href} article={a} track="related_article_click" />
        ))}
      </div>
    </section>
  );
}
