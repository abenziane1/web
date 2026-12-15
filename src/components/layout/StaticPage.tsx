import type { Metadata } from "next";
import { getStaticPage } from "@/lib/content/pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/ui/PageHeader";
import { Mdx } from "@/components/article/Mdx";
import { formatDate } from "@/lib/format";

export function staticPageMetadata(slug: string): Metadata {
  const p = getStaticPage(slug);
  return buildMetadata({ title: p.title, description: p.description, path: `/${slug}/`, noindex: p.noindex });
}

export function StaticPage({ slug }: { slug: string }) {
  const p = getStaticPage(slug);
  return (
    <>
      <PageHeader title={p.title} intro={p.description} crumbs={[{ name: p.title, href: `/${slug}/` }]} />
      <div className="container-page mt-12">
        <div className="max-w-[46rem]">
        <div className="prose prose-slate max-w-none text-[1.0625rem] leading-[1.7] prose-headings:text-ink prose-h2:text-[1.5rem] prose-a:text-spot prose-strong:text-ink">
          <Mdx source={p.body} />
        </div>
        {p.updated && <p className="mt-10 text-sm text-muted">Última actualización: {formatDate(p.updated)}</p>}
        </div>
      </div>
    </>
  );
}
