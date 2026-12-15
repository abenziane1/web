import Link from "next/link";
import { categoryMap } from "@/config/categories";
import type { Article } from "@/lib/content/types";
import { getRelatedArticles } from "@/lib/content/articles";
import { personMap } from "@data/authors";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema, faqSchema } from "@/lib/seo/schema";
import { AdSlot } from "@/components/ads/AdSlot";
import { Icon } from "@/components/ui/Icon";
import { PendingNotice } from "@/components/ui/Pending";
import { TrackOnMount } from "@/components/analytics/TrackOnMount";
import { formatDate } from "@/lib/format";
import { TableOfContents } from "./TableOfContents";
import { FAQ } from "./FAQ";
import { OfficialSources } from "./OfficialSources";
import { RelatedArticles } from "./RelatedArticles";
import { Mdx } from "./Mdx";

/**
 * Plantilla de guía «manual técnico»: ficha técnica bajo el título, índice
 * plegable y columna de lectura con apartados numerados. Las secciones
 * estructuradas del frontmatter (respuesta corta, pasos, errores, FAQ,
 * fuentes) son opcionales: úsalas solo cuando aporten.
 */
export function ArticleLayout({ article }: { article: Article }) {
  const category = categoryMap[article.category];
  const author = personMap[article.author];
  const reviewer = article.reviewer ? personMap[article.reviewer] : undefined;
  const related = getRelatedArticles(article);
  const hasPending = article.body.includes("<Pendiente");

  const toc = [
    ...(article.quickAnswer ? [{ id: "respuesta-corta", text: "Respuesta corta", level: 2 as const }] : []),
    ...article.headings,
    ...(article.steps.length ? [{ id: "pasos", text: "Paso a paso", level: 2 as const }] : []),
    ...(article.commonMistakes.length ? [{ id: "errores-habituales", text: "Errores habituales", level: 2 as const }] : []),
    ...(article.faq.length ? [{ id: "preguntas-frecuentes", text: "Preguntas frecuentes", level: 2 as const }] : []),
    ...(article.sources.length ? [{ id: "fuentes", text: "Fuentes", level: 2 as const }] : []),
  ];

  const ficha: { k: string; v: React.ReactNode }[] = [
    { k: "Sección", v: <Link href={`/${category.slug}/`} className="text-spot hover:underline">{category.name}</Link> },
    ...(article.level ? [{ k: "Nivel", v: article.level }] : []),
    ...(article.tools.length ? [{ k: "Necesitas", v: article.tools.join(", ") }] : []),
    { k: "Lectura", v: <span className="tabular">{article.readingMinutes} min</span> },
    {
      k: article.reviewedAt ? "Revisado" : "Actualizado",
      v: <time dateTime={article.reviewedAt ?? article.updated}>{formatDate(article.reviewedAt ?? article.updated)}</time>,
    },
    {
      k: "Autor",
      v: author?.url ? (
        <Link href={author.url} className="text-spot hover:underline">
          {author.name}
        </Link>
      ) : (
        (author?.name ?? article.author)
      ),
    },
  ];

  return (
    <>
      <TrackOnMount event="article_view" params={{ category: article.category, slug: article.slug }} />
      <JsonLd data={articleSchema(article, author, reviewer)} />
      <JsonLd data={faqSchema(article.faq)} />

      <div className="container-page pt-8 sm:pt-12">
        <Breadcrumbs items={[{ name: category.name, href: `/${category.slug}/` }, { name: article.title, href: article.href }]} />
      </div>

      <div className="container-page mt-6 grid gap-14 lg:grid-cols-[minmax(0,46rem)_1fr]">
        <article className="min-w-0">
          <header>
            <h1 className="display text-[2.15rem] leading-[1.06] text-ink sm:text-[3rem]">{article.title}</h1>
            <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted sm:text-xl">{article.description}</p>

            <section aria-label="Ficha de la guía" className="mt-8 rounded-md border border-line">
              <h2 className="label border-b border-line bg-surface px-4 py-2 text-ink">Ficha</h2>
              <dl className="grid grid-cols-2 sm:grid-cols-3">
                {ficha.map((f) => (
                  <div key={f.k} className="border-b border-line px-4 py-3 [&:nth-last-child(-n+2)]:border-b-0 sm:[&:nth-last-child(-n+3)]:border-b-0">
                    <dt className="text-[0.8rem] text-muted">{f.k}</dt>
                    <dd className="mt-0.5 text-[0.95rem] font-semibold text-ink">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </header>

          {hasPending && (
            <div className="mt-6">
              <PendingNotice title="Borrador: este artículo tiene huecos marcados que debe completar el autor con su experiencia (capturas, datos de casos reales). No se publica hasta quitar draft: true." />
            </div>
          )}

          {toc.length >= 3 && (
            <details className="group mt-6 rounded-md border border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                En esta guía
                <span className="text-sm font-normal text-muted">
                  {toc.length} apartados
                  <Icon name="arrow" className="ml-2 inline h-4 w-4 rotate-90 transition-transform group-open:-rotate-90" />
                </span>
              </summary>
              <div className="border-t border-line px-4 py-4">
                <TableOfContents headings={toc} />
              </div>
            </details>
          )}

          {article.quickAnswer && (
            <section aria-labelledby="respuesta-corta" className="mt-8 rounded-md border border-spot/30 bg-spot-tint px-5 py-4">
              <h2 id="respuesta-corta" className="label text-spot">
                Respuesta corta
              </h2>
              <p className="mt-2 text-[1.05rem] leading-relaxed text-ink">{article.quickAnswer}</p>
            </section>
          )}

          <AdSlot position="after-intro" />

          <div className="manual-prose prose prose-slate mt-10 max-w-none prose-headings:text-ink prose-h2:mt-14 prose-h2:mb-4 prose-h2:text-[1.6rem] prose-h2:leading-tight prose-h3:text-[1.2rem] prose-a:text-spot prose-strong:text-ink prose-li:my-1.5">
            <Mdx source={article.body} />
          </div>

          {article.steps.length > 0 && (
            <section aria-labelledby="pasos" className="mt-14 border-t border-line pt-5">
              <h2 id="pasos" className="text-[1.6rem] font-bold text-ink">
                Paso a paso
              </h2>
              <ol className="mt-5 space-y-5">
                {article.steps.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-2">
                    <span className="tabular grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-spot font-[family-name:var(--font-archivo)] text-sm font-bold text-spot">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{s.title}</p>
                      <p className="mt-1 leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {article.commonMistakes.length > 0 && (
            <section aria-labelledby="errores-habituales" className="mt-14 rounded-md border border-line">
              <h2 id="errores-habituales" className="flex items-center gap-2 border-b border-line bg-surface px-5 py-3 text-lg font-bold text-ink">
                <span className="grid h-6 w-6 place-items-center rounded-[3px] bg-caution text-ink">
                  <Icon name="alert" className="h-4 w-4" />
                </span>
                Errores habituales
              </h2>
              <ul className="divide-y divide-line">
                {article.commonMistakes.map((m) => (
                  <li key={m} className="px-5 py-3 leading-relaxed text-text">
                    {m}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <FAQ items={article.faq} />
          <OfficialSources sources={article.sources} />

          <AdSlot position="end-article" />

          {author && (
            <aside aria-label="Sobre el autor" className="mt-14 border-y border-line py-6">
              <p className="text-[0.98rem] leading-relaxed text-text">
                <strong className="font-semibold text-ink">Escrito por {author.name}.</strong> {author.bio}{" "}
                <Link href="/sobre-nosotros/" className="font-semibold text-spot hover:underline">
                  Más sobre el autor
                </Link>
              </p>
            </aside>
          )}

          <RelatedArticles articles={related} />
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <AdSlot position="sidebar" />
          </div>
        </aside>
      </div>
    </>
  );
}
