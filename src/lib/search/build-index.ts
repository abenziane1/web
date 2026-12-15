import "server-only";
import { categories } from "@/config/categories";
import { getAllArticles } from "@/lib/content/articles";
import type { SearchItem } from "./types";

export function buildSearchIndex(): SearchItem[] {
  const articles = getAllArticles();
  return [
    ...articles.map<SearchItem>((a) => ({
      type: "articulo",
      title: a.title,
      description: a.description,
      href: a.href,
      keywords: a.keywords,
    })),
    ...categories.map<SearchItem>((c) => ({
      type: "categoria",
      title: c.title,
      description: c.description,
      href: `/${c.slug}/`,
      keywords: [c.name],
    })),
  ];
}
