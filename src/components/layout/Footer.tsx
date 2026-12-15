import Link from "next/link";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Logo } from "./Logo";
import { CookieSettingsLink } from "@/components/analytics/CookieSettingsLink";
import { analyticsConfig } from "@/lib/analytics";

const groups: { title: string; items: { label: string; href: string }[] }[] = [
  { title: "Secciones", items: footerNav.temas },
  { title: "Sobre la web", items: footerNav.confianza },
  { title: "Legal", items: footerNav.legal },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.6fr_repeat(3,1fr)]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">{siteConfig.description}</p>
          <p className="mt-4 text-[0.95rem] text-muted">
            <a href={`mailto:${siteConfig.organization.email}`} className="font-semibold text-spot hover:underline">
              {siteConfig.organization.email}
            </a>
          </p>
        </div>
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="label text-ink">{g.title}</h2>
            <ul className="mt-3 space-y-2">
              {g.items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="text-[0.95rem] text-muted hover:text-spot hover:underline">
                    {i.label}
                  </Link>
                </li>
              ))}
              {g.title === "Legal" && analyticsConfig.adsenseClient && (
                <li>
                  <CookieSettingsLink className="text-left text-[0.95rem] text-muted hover:text-spot hover:underline" />
                </li>
              )}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <p className="container-page py-5 text-sm text-muted">
          © {new Date().getFullYear()} {siteConfig.name} · Berga (Barcelona). Guías escritas desde el trabajo diario con
          pequeños negocios.
        </p>
      </div>
    </footer>
  );
}
