import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { categories } from "@/config/categories";
import { getAllArticles, getArticlesByCategory, getFeaturedArticles } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo/metadata";
import { SearchBox } from "@/components/search/SearchBox";
import { ArticleCard } from "@/components/article/ArticleCard";
import { CategoryCard } from "@/components/ui/CategoryCard";
import { personMap } from "@data/authors";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  ...buildMetadata({ title: `${siteConfig.name}: ${siteConfig.tagline}`, description: siteConfig.description, path: "/" }),
  title: { absolute: `${siteConfig.name}: ${siteConfig.tagline}` },
};

function SectionTitle({ id, children, action }: { id: string; children: React.ReactNode; action?: { label: string; href: string } }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 id={id} className="text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">
        {children}
      </h2>
      {action && (
        <Link href={action.href} className="shrink-0 text-sm font-medium text-ink-soft underline underline-offset-4">
          {action.label}
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const featured = getFeaturedArticles(6);
  const latest = getAllArticles().slice(0, 6);
  const author = personMap["redaccion"];

  return (
    <>
      {/* HERO */}
      <section className="border-b border-line bg-surface">
        <div className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div>
            <h1 className="max-w-xl text-[2.25rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
              IA y digitalización para negocios pequeños, sin humo
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Lo que funciona (y lo que no) al llevar la inteligencia artificial, las automatizaciones y el software de
              gestión a autónomos y pymes. Contado desde el trabajo diario con clientes reales.
            </p>
            <div className="mt-8 max-w-xl">
              <SearchBox size="lg" />
            </div>
          </div>

          <figure className="rounded-xl border border-line bg-white p-6 shadow-[0_1px_0_rgba(21,49,91,0.06)]">
            <figcaption className="text-sm font-semibold text-muted">Antes de digitalizar algo, tres preguntas</figcaption>
            <ol className="mt-4 space-y-4 text-[15px] leading-relaxed text-text">
              <li>
                <span className="font-semibold text-ink">1. ¿Cuántas veces se repite?</span> Si es cada día, se puede
                automatizar. Si es una vez al año, probablemente no compensa.
              </li>
              <li>
                <span className="font-semibold text-ink">2. ¿Qué pasa si falla?</span> Cuanto más cuesta un error, más
                revisión humana necesita el proceso.
              </li>
              <li>
                <span className="font-semibold text-ink">3. ¿Quién lo mantendrá?</span> Una herramienta que nadie sabe
                tocar en la oficina acaba abandonada.
              </li>
            </ol>
          </figure>
        </div>
      </section>

      {/* TEMAS */}
      <section aria-labelledby="temas" className="container-page mt-16">
        <SectionTitle id="temas">Temas</SectionTitle>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <CategoryCard key={c.slug} category={c} count={getArticlesByCategory(c.slug).length} />
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section aria-labelledby="destacados" className="container-page mt-20">
          <SectionTitle id="destacados">Para empezar</SectionTitle>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((a) => (
              <ArticleCard key={a.href} article={a} />
            ))}
          </div>
        </section>
      )}

      {/* QUIÉN ESCRIBE */}
      {author && (
        <section aria-labelledby="quien" className="container-page mt-20">
          <div className="grid gap-6 rounded-xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[1fr_2fr]">
            <h2 id="quien" className="text-2xl font-bold tracking-tight text-ink">
              Quién escribe
            </h2>
            <div className="text-[16px] leading-relaxed text-text">
              <p>
                <span className="font-semibold text-ink">{author.name}</span>. {author.bio}
              </p>
              <Link href="/sobre-nosotros/" className="mt-3 inline-block text-sm font-medium text-ink-soft underline underline-offset-4">
                Más sobre mí y cómo trabajo
              </Link>
            </div>
          </div>
        </section>
      )}

      {latest.length > 0 && (
        <section aria-labelledby="ultimos" className="container-page mt-20">
          <SectionTitle id="ultimos">Últimos artículos</SectionTitle>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {latest.map((a) => (
              <li key={a.href}>
                <Link href={a.href} className="flex flex-col gap-1 py-4 hover:text-ink sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="font-medium text-text">{a.title}</span>
                  <span className="shrink-0 text-sm text-muted">
                    <time dateTime={a.updated}>{formatDate(a.updated)}</time>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
