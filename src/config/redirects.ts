/**
 * Redirecciones 301 permanentes. Añade aquí las URLs antiguas cuando cambies
 * un slug para no perder posicionamiento.
 */
export const redirects: { source: string; destination: string; permanent: boolean }[] = [
  { source: "/facturacion/verifactu-factura-electronica-autonomos/", destination: "/software-de-gestion/verifactu-que-cambia-en-tu-programa-de-facturacion/", permanent: true },
  { source: "/facturacion/elegir-programa-facturacion-autonomo/", destination: "/software-de-gestion/elegir-programa-facturacion/", permanent: true },
  { source: "/guias/kit-digital-como-declararlo/", destination: "/kit-digital/kit-digital-como-declararlo/", permanent: true },
  { source: "/facturacion/", destination: "/software-de-gestion/", permanent: true },
];
