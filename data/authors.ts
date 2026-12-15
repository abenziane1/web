/**
 * Autores y revisores. NO inventar personas ni credenciales: sustituir los
 * placeholders por datos reales y verificables antes de publicar.
 */
export interface Person {
  id: string;
  name: string;
  role: string;
  credentials: string | null;
  bio: string;
  url: string | null;
  placeholder: boolean;
}

export const people: Person[] = [
  {
    id: "redaccion",
    name: "Amin Benziane",
    role: "Autor y editor",
    credentials: null,
    bio: "Técnico informático y agente digitalizador del Kit Digital en Berga (Barcelona). Trabaja cada semana con autónomos y pymes en su paso al software de gestión en la nube, Microsoft 365, la facturación electrónica y las primeras automatizaciones con IA. Aquí cuenta lo que funciona y lo que no.",
    url: "/sobre-nosotros/",
    placeholder: false,
  },
];

export const personMap = Object.fromEntries(people.map((p) => [p.id, p])) as Record<string, Person>;
