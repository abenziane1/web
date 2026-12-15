/**
 * Lámina de la portada: una automatización real dibujada como el esquema
 * de un manual (correo → Power Automate → SharePoint), con llamadas
 * numeradas. Las líneas se dibujan al cargar y una factura recorre el flujo.
 */
export function FlowDiagram({ guideHref }: { guideHref?: string }) {
  return (
    <figure className="relative">
      <svg viewBox="0 0 480 440" role="img" aria-labelledby="lamina-titulo lamina-desc" className="h-auto w-full">
        <title id="lamina-titulo">Esquema de una automatización</title>
        <desc id="lamina-desc">
          Una factura llega por correo, Power Automate la detecta y la guarda sola en una carpeta de SharePoint.
        </desc>

        {/* Cuadrícula de lámina técnica */}
        <defs>
          <pattern id="cuadricula" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
          </pattern>
          <marker id="flecha" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="#fff" />
          </marker>
        </defs>
        <rect x="0" y="0" width="480" height="440" fill="url(#cuadricula)" />

        {/* Conectores */}
        <path className="flow-line" d="M150 112 H236 Q254 112 254 130 V180" fill="none" stroke="#fff" strokeWidth="2" markerEnd="url(#flecha)" />
        <path className="flow-line flow-line-2" d="M254 270 V310 Q254 328 272 328 H322" fill="none" stroke="#fff" strokeWidth="2" markerEnd="url(#flecha)" />
        <path id="ruta-factura" d="M150 112 H236 Q254 112 254 130 V300 Q254 328 282 328 H330" fill="none" stroke="none" />

        {/* 1 · Correo */}
        <g>
          <rect x="30" y="70" width="120" height="84" rx="6" fill="#fff" />
          <path d="M58 94h64v40H58z M58 94l32 22 32-22" fill="none" stroke="#0B5CAD" strokeWidth="3" strokeLinejoin="round" />
          <text x="30" y="182" className="lamina-texto">Llega una factura</text>
        </g>

        {/* 2 · Power Automate */}
        <g>
          <rect x="184" y="182" width="140" height="88" rx="6" fill="#fff" />
          <path d="M220 226h20l10-16 14 32 10-16h18" fill="none" stroke="#0B5CAD" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <text x="338" y="232" className="lamina-texto">Se detecta sola</text>

        {/* 3 · Carpeta */}
        <g>
          <rect x="330" y="286" width="120" height="84" rx="6" fill="#fff" />
          <path d="M358 314h22l6 7h36v32h-64z" fill="none" stroke="#0B5CAD" strokeWidth="3" strokeLinejoin="round" />
          <text x="390" y="400" textAnchor="middle" className="lamina-texto">Y se archiva</text>
        </g>

        {/* Llamadas numeradas */}
        {(
          [
            [30, 70],
            [184, 182],
            [330, 286],
          ] as const
        ).map(([x, y], i) => (
          <g key={i} transform={`translate(${x - 12} ${y - 12})`}>
            <circle cx="12" cy="12" r="13" fill="#0B5CAD" stroke="#fff" strokeWidth="2" />
            <text x="12" y="17" textAnchor="middle" className="lamina-num">
              {i + 1}
            </text>
          </g>
        ))}

        {/* La factura que viaja */}
        <g className="flow-doc">
          <rect x="-11" y="-14" width="22" height="28" rx="2" fill="#F2C230" stroke="#14171C" strokeWidth="1.5" />
          <path d="M-6 -6h12M-6 0h12M-6 6h7" stroke="#14171C" strokeWidth="1.5" />
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-[#CFE0F5]">
        Lámina 1. Guardar las facturas del correo sin tocarlas.
        {guideHref && (
          <>
            {" "}
            <a href={guideHref} className="font-semibold text-white underline decoration-white/40 hover:decoration-white">
              Ver la guía
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}
