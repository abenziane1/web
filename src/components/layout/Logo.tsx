import Link from "next/link";
import { siteConfig } from "@/config/site";

/** Marca: una hoja de manual con la esquina doblada y dos líneas de texto. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M4 3h17l7 7v19H4z" fill="var(--brand-ink-soft)" />
      <path d="M21 3v7h7" fill="#7FAEE0" />
      <path d="M9 15h14M9 20h14M9 25h9" stroke="#fff" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5 text-ink" aria-label={`${siteConfig.name}, inicio`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="display text-[1.2rem]">{siteConfig.name}</span>
        <span className="mt-1 hidden text-[0.72rem] font-medium text-muted sm:block">Manual práctico para pymes</span>
      </span>
    </Link>
  );
}
