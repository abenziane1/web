import Link from "next/link";
import { categoryMap } from "@/config/categories";
import type { Article } from "@/lib/content/types";

/** Entrada de índice: título, resumen y datos técnicos, separada por filetes. */
export function ArticleCard({ article, track, showCategory = true }: { article: Article; track?: "related_article_click"; showCategory?: boolean }) {
  return (
    <article className="group relative border-t border-line py-5">
      <h3 className="text-[1.15rem] font-bold leading-snug text-ink">
        <Link href={article.href} data-track={track} className="after:absolute after:inset-0 group-hover:text-spot group-hover:underline">
          {article.title}
        </Link>
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[0.98rem] leading-relaxed text-muted">{article.description}</p>
      <p className="mt-2.5 flex flex-wrap gap-x-3 text-sm text-muted">
        {showCategory && <span className="font-semibold text-spot">{categoryMap[article.category].name}</span>}
        <span className="tabular">{article.readingMinutes} min de lectura</span>
      </p>
    </article>
  );
}
