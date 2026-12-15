import type { Heading } from "@/lib/content/types";

export function TableOfContents({ headings }: { headings: Heading[] }) {
  if (headings.length < 2) return null;
  return (
    <nav aria-labelledby="indice-titulo" className="text-sm">
      <h2 id="indice-titulo" className="sr-only">
        En esta guía
      </h2>
      <ol className="space-y-2">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? "pl-5" : ""}>
            <a href={`#${h.id}`} className="block text-[0.98rem] text-text hover:text-spot hover:underline">
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
