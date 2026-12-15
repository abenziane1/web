export type CategorySlug =
  | "inteligencia-artificial"
  | "automatizaciones"
  | "kit-digital"
  | "software-de-gestion"
  | "oficina-digital"
  | "guias";

export interface Category {
  slug: CategorySlug;
  name: string;
  /** Título H1 de la landing */
  title: string;
  /** Meta description */
  description: string;
  /** Introducción visible de la landing */
  intro: string;
  icon: IconName;
}

export type IconName =
  | "user"
  | "percent"
  | "receipt"
  | "file"
  | "invoice"
  | "tag"
  | "book"
  | "calendar"
  | "calculator"
  | "guide"
  | "search"
  | "check"
  | "alert"
  | "arrow"
  | "menu"
  | "close"
  | "external";

export const categories: Category[] = [
  {
    slug: "inteligencia-artificial",
    name: "IA en el negocio",
    title: "Inteligencia artificial para pymes y autónomos",
    description:
      "Cómo usar ChatGPT, Copilot, Gemini y otras herramientas de IA en un pequeño negocio: casos reales, límites, costes y protección de datos.",
    intro:
      "Usos que funcionan de verdad en una oficina pequeña, qué herramienta elegir y qué datos no deberías darle nunca a una IA.",
    icon: "guide",
  },
  {
    slug: "automatizaciones",
    name: "Automatizaciones",
    title: "Automatizar tareas en una pyme",
    description:
      "Cómo automatizar tareas repetitivas con Power Automate, Make, n8n o Zapier: qué conviene automatizar, qué no, y ejemplos montados paso a paso.",
    intro: "Flujos que ahorran horas cada semana: correo, facturas, formularios, avisos y copias de datos entre programas.",
    icon: "check",
  },
  {
    slug: "kit-digital",
    name: "Kit Digital",
    title: "Kit Digital explicado desde dentro",
    description:
      "Cómo funciona el Kit Digital visto por un agente digitalizador: soluciones, justificación, plazos, problemas frecuentes y qué pasa al acabar el contrato.",
    intro: "Lo que hemos aprendido tramitando y ejecutando bonos del Kit Digital con negocios pequeños.",
    icon: "tag",
  },
  {
    slug: "software-de-gestion",
    name: "Software de gestión",
    title: "Programas de facturación y gestión para pequeños negocios",
    description:
      "Cómo elegir y migrar un programa de facturación, ERP o nómina, qué cambia con Verifactu y la factura electrónica, y errores típicos al cambiar de software.",
    intro: "Facturación, ERP, Verifactu y factura electrónica desde el punto de vista técnico: qué mirar antes de cambiar de programa.",
    icon: "invoice",
  },
  {
    slug: "oficina-digital",
    name: "Oficina digital",
    title: "Oficina digital: correo, nube, copias y seguridad",
    description:
      "Microsoft 365, Google Workspace, correo profesional, copias de seguridad y ciberseguridad básica para oficinas de 1 a 20 personas.",
    intro: "La base técnica de una oficina pequeña: correo, archivos en la nube, copias de seguridad y seguridad sin complicaciones.",
    icon: "file",
  },
  {
    slug: "guias",
    name: "Casos prácticos",
    title: "Casos prácticos de digitalización",
    description:
      "Proyectos reales de digitalización en pequeños negocios, contados paso a paso: qué había, qué se cambió, cuánto costó y qué salió mal.",
    intro: "Proyectos reales contados de principio a fin, con lo que salió bien y lo que no.",
    icon: "book",
  },
];

export const categoryMap = Object.fromEntries(categories.map((c) => [c.slug, c])) as Record<
  CategorySlug,
  Category
>;

export function isCategorySlug(value: string): value is CategorySlug {
  return value in categoryMap;
}

/** Categorías que se renderizan con la ruta genérica /[category]/ */
export const genericCategorySlugs = categories.map((c) => c.slug);
