"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { mainNav } from "@/config/navigation";
import { Icon } from "@/components/ui/Icon";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="menu-movil"
        className="grid h-10 w-10 place-items-center rounded-md text-muted hover:bg-surface hover:text-ink"
      >
        <Icon name={open ? "close" : "menu"} />
        <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
      </button>
      {open && (
        <nav id="menu-movil" aria-label="Menú móvil" className="absolute inset-x-0 top-[4.25rem] border-b border-line bg-white shadow-[0_8px_16px_-8px_rgba(20,23,28,0.15)]">
          <ul className="container-page py-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block flex items-center justify-between border-b border-line px-1 py-3.5 text-base font-semibold text-ink last:border-0">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
