import type { FaqItem } from "@/lib/content/types";

/** Acordeón nativo con <details>: accesible y sin JavaScript. */
export function FAQ({ items, id = "preguntas-frecuentes", title = "Preguntas frecuentes" }: { items: FaqItem[]; id?: string; title?: string }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby={id} className="mt-14">
      <h2 id={id} className="text-[1.6rem] font-bold text-ink">
        {title}
      </h2>
      <div className="mt-4 divide-y divide-line border-y border-line">
        {items.map((f) => (
          <details key={f.q} className="group py-4">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-ink hover:text-spot [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-spot transition-transform group-open:rotate-45"><svg viewBox="0 0 12 12" className="h-3 w-3"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" /></svg></span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
