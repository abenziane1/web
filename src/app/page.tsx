import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { categories } from "@/config/categories";
import { getAllArticles, getArticlesByCategory, isPublishedHref } from "@/lib/content/articles";
import { FlowDiagram } from "@/components/home/FlowDiagram";

const flowGuide = "/automatizaciones/guardar-adjuntos-del-correo-automaticamente/";
import { buildMetadata } from "@/lib/seo/metadata";
import { SearchBox } from "@/components/search/SearchBox";
import { personMap } from "@data/authors";
import { formatDate } from "@/lib/format";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  ...buildMetadata({ title: `${siteConfig.name}: ${siteConfig.tagline}`, description: siteConfig.description, path: "/" }),
  title: { absolute: `${siteConfig.name}: ${siteConfig.tagline}` },
};

const checks = [
  { q: "¿Cuántas veces se repite?", a: "Si es cada día, se puede automatizar. Si es una vez al año, probablemente no compensa." },
  { q: "¿Qué pasa si falla?", a: "Cuanto más cuesta un error, más revisión humana necesita el proceso." },
  { q: "¿Quién lo mantendrá?", a: "Una herramienta que nadie sabe tocar en la oficina acaba abandonada." },
];

export default function HomePage() {
  const articles = getAllArticles();
  const latest = articles.slice(0, 5);
  const author = personMap["redaccion"];

  return (
    <>
      {/* PORTADA DEL MANUAL: tapa a todo color */}
      <section className="relative overflow-hidden bg-spot text-white">
        <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-12 lg:py-24">
          <div>
            <h1 className="display max-w-[16ch] text-[2.9rem] leading-[0.98] sm:text-[4rem] lg:text-[4.6rem]">
              La IA y el software de tu oficina, explicados como un manual.
            </h1>
            <p className="mt-7 max-w-[50ch] text-lg leading-relaxed text-[#DCE9F8] sm:text-xl">
              Guías paso a paso para autónomos y pymes: qué herramienta elegir, qué se puede automatizar y qué cambia
              con la normativa. Escritas por un técnico que lo implanta cada semana.
            </p>
            <div className="mt-9 max-w-xl">
              <SearchBox size="lg" tone="inverse" />
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {categories.slice(0, 5).map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${c.slug}/`}
                    className="inline-flex rounded-full border border-white/35 px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-spot"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <FlowDiagram guideHref={isPublishedHref(flowGuide) ? flowGuide : undefined} />
        </div>
      </section>

      {/* TRES PREGUNTAS */}
      <section aria-labelledby="antes-de-empezar" className="border-b border-line">
        <div className="container-page py-12 sm:py-14">
          <h2 id="antes-de-empezar" className="display text-2xl text-ink sm:text-[1.9rem]">
            Antes de digitalizar algo, tres preguntas
          </h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
            {checks.map((c, i) => (
              <li key={c.q} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="display grid h-12 w-12 place-items-center rounded-full bg-spot text-xl text-white tabular">{i + 1}</span>
                <p className="text-[1.02rem] leading-relaxed text-text">
                  <strong className="block text-[1.1rem] font-bold text-ink">{c.q}</strong>
                  {c.a}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ÍNDICE */}
      <section aria-labelledby="indice" className="container-page py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <h2 id="indice" className="display text-3xl text-ink sm:text-[2.5rem]">
            Índice
          </h2>
          <p className="text-sm text-muted">
            {articles.length} guías publicadas · actualizado el {latest[0] ? formatDate(latest[0].updated) : "—"}
          </p>
        </div>

        <div className="grid gap-x-14 md:grid-cols-2">
          {categories.map((c) => {
            const items = getArticlesByCategory(c.slug);
            return (
              <section key={c.slug} aria-labelledby={`cap-${c.slug}`} className="border-b border-line py-8">
                <h3 id={`cap-${c.slug}`} className="text-[1.35rem] font-bold leading-tight">
                  <Link href={`/${c.slug}/`} className="text-ink decoration-spot hover:underline">
                    {c.name}
                  </Link>
                </h3>
                <p className="mt-1.5 max-w-[48ch] text-[0.98rem] leading-relaxed text-muted">{c.intro}</p>
                {items.length > 0 ? (
                  <ul className="mt-4 space-y-1">
                    {items.slice(0, 5).map((a) => (
                      <li key={a.href}>
                        <Link href={a.href} className="group flex items-baseline justify-between gap-3 py-1 text-[1rem] text-text">
                          <span className="group-hover:text-spot group-hover:underline">{a.title}</span>
                          <span aria-hidden="true" className="leader hidden sm:block" />
                          <span className="shrink-0 text-sm text-muted tabular">{a.readingMinutes} min</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-[0.95rem] text-muted">Primeras guías en preparación.</p>
                )}
              </section>
            );
          })}
        </div>
      </section>

      {/* AUTOR */}
      {author && (
        <section aria-labelledby="quien" className="border-y border-line bg-surface">
          <div className="container-page grid gap-6 py-14 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 id="quien" className="display text-2xl text-ink sm:text-3xl">
              Quién escribe este manual
            </h2>
            <div className="max-w-[62ch] text-[1.05rem] leading-relaxed text-text">
              <p>
                <strong className="font-semibold text-ink">{author.name}.</strong> {author.bio}
              </p>
              <Link href="/sobre-nosotros/" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-spot hover:underline">
                Cómo trabajo y cómo se escriben las guías
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* NOVEDADES */}
      {latest.length > 0 && (
        <section aria-labelledby="novedades" className="container-page py-16 sm:py-20">
          <h2 id="novedades" className="display text-2xl text-ink sm:text-3xl">
            Últimas revisiones
          </h2>
          <ul className="mt-6 border-t border-line">
            {latest.map((a) => (
              <li key={a.href} className="border-b border-line">
                <Link href={a.href} className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                  <span>
                    <span className="block text-lg font-semibold text-ink group-hover:text-spot group-hover:underline">{a.title}</span>
                    <span className="mt-1 block max-w-[70ch] text-[0.98rem] text-muted">{a.description}</span>
                  </span>
                  <time dateTime={a.updated} className="text-sm text-muted tabular">
                    {formatDate(a.updated)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
