/**
 * CONFIGURACIÓN DE MARCA
 * Cambia aquí el nombre, dominio, logo y colores. Ningún componente
 * tiene la marca escrita a mano: todos leen de este archivo.
 */
export const siteConfig = {
  name: "Agency IA",
  shortName: "Agency IA",
  /** Letras que se muestran en el logotipo tipográfico si no hay logo SVG */
  logoMark: "IA",
  /** Ruta a un logo en /public (opcional). Si es null se usa el logotipo tipográfico. */
  logoSrc: null as string | null,
  tagline: "Manual práctico de IA y digitalización para pymes",
  description:
    "Guías prácticas, escritas desde el trabajo de campo, para usar la inteligencia artificial, automatizar tareas y elegir bien el software de un pequeño negocio.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "es_ES",
  language: "es",
  country: "ES",
  /** Datos del titular del sitio web. */
  organization: {
    legalName: "Amin Benziane",
    email: "info@agency-ia.es",
    sameAs: [] as string[],
  },
  social: {
    twitterHandle: "" as string,
  },
  /**
   * Colores principales. Se inyectan como variables CSS en <html>,
   * así que cambiarlos aquí recolorea toda la web.
   */
  colors: {
    ink: "#14171C", // texto y titulares
    inkSoft: "#0B5CAD", // azul de manual: números de paso, enlaces, marca
    accent: "#0B5CAD",
    pending: "#A35A00", // SOLO para marcar huecos pendientes del autor
    surface: "#F3F5F8", // fondo de fichas y tablas
    line: "#D7DCE3",
  },
  /**
   * Si es false, los contenidos marcados como draft (con datos pendientes de
   * verificación) se sirven con noindex y no aparecen en el sitemap.
   */
  indexDrafts: false,
  /**
   * Si es false, los borradores (draft: true) NO se publican: no generan
   * página ni aparecen en listados ni enlaces. Ponlo a true solo en local
   * para revisarlos (o usa NEXT_PUBLIC_SHOW_DRAFTS=true).
   */
  publishDrafts: process.env.NEXT_PUBLIC_SHOW_DRAFTS === "true",
} as const;

export type SiteConfig = typeof siteConfig;
