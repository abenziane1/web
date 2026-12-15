import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categoryMap, genericCategorySlugs, isCategorySlug } from "@/config/categories";
import { getArticlesByCategory } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { CategoryListing, paginate } from "@/components/category/CategoryListing";
import { SectionText } from "@/components/ui/SectionText";

export const dynamicParams = false;

export function generateStaticParams() {
  return genericCategorySlugs.map((category) => ({ category }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!isCategorySlug(category)) return {};
  const c = categoryMap[category];
  return buildMetadata({ title: c.title, description: c.description, path: `/${c.slug}/` });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  if (!isCategorySlug(category)) notFound();
  const c = categoryMap[category];
  const { items, totalPages } = paginate(getArticlesByCategory(category), 1);

  return (
    <>
      <PageHeader tone="spot" title={c.title} intro={c.intro} crumbs={[{ name: c.name, href: `/${c.slug}/` }]} />
      <div className="container-page mt-12">
        <h2 className="sr-only">Artículos</h2>
        <CategoryListing category={c} articles={items} page={1} totalPages={totalPages} />
        <SectionText sectionKey={c.slug} className="mt-14" />
      </div>
    </>
  );
}
