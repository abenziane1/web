import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { ComponentProps, ReactNode } from "react";
import { slugify } from "@/lib/content/slugify";
import { isPublishedHref } from "@/lib/content/articles";
import { Pending } from "@/components/ui/Pending";
import { AdSlot } from "@/components/ads/AdSlot";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) return textOf((node as { props: { children?: ReactNode } }).props.children);
  return "";
}

function A({ href = "", children, ...rest }: ComponentProps<"a">) {
  // Enlaces a guías que aún son borrador: se muestran como texto para no dar 404
  if (href.startsWith("/") && !isPublishedHref(href.split("#")[0] ?? href)) {
    return <span>{children}</span>;
  }
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} rel="noopener" target="_blank" {...rest}>
      {children}
    </a>
  );
}

function Nota({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="not-prose my-7 rounded-md border border-spot/30 bg-spot-tint px-5 py-4 text-[1rem] leading-relaxed text-ink [&_p]:m-0">
      <p className="label mb-1.5 text-spot">Nota</p>
      {children}
    </div>
  );
}

function Atencion({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="not-prose my-7 rounded-md border border-[#D9AE1F] bg-[#FFF8E1] px-5 py-4 text-[1rem] leading-relaxed text-ink [&_p]:m-0">
      <p className="label mb-1.5 inline-block rounded-[2px] bg-caution px-1.5 py-0.5 text-ink">Atención</p>
      {children}
    </div>
  );
}

const components = {
  h2: ({ children }: { children?: ReactNode }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  h3: ({ children }: { children?: ReactNode }) => <h3 id={slugify(textOf(children))}>{children}</h3>,
  a: A,
  Pendiente: Pending,
  Pending,
  Nota,
  Atencion,
  AdSlot,
};

export function Mdx({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{ mdxOptions: { remarkPlugins: [remarkGfm] }, blockJS: true, blockDangerousJS: true }}
    />
  );
}
