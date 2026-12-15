"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/config/navigation";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { Icon } from "@/components/ui/Icon";

export function Header() {
  const pathname = usePathname() ?? "/";
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 supports-[backdrop-filter]:bg-white/90 supports-[backdrop-filter]:backdrop-blur">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <div className="container-page flex h-[4.25rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Principal" className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch">
            {mainNav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href} className="flex">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center border-b-2 px-3 text-[0.95rem] font-semibold transition-colors ${
                      active ? "border-spot text-ink" : "border-transparent text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <Link
            href="/buscar/"
            aria-label="Buscar"
            className="flex h-10 items-center gap-2 rounded-md border border-line px-3 text-sm font-medium text-muted transition-colors hover:border-ink hover:text-ink"
          >
            <Icon name="search" className="h-4 w-4" />
            <span className="hidden sm:inline">Buscar</span>
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
