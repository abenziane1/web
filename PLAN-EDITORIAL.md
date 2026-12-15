# Plan editorial de Agency IA

Objetivo: tener **30-40 artículos originales** antes de volver a pedir AdSense, con experiencia propia visible (casos anonimizados, capturas, cifras reales).

## Cómo terminar un borrador

1. `npm run check:pending` lista los artículos en borrador y cada hueco `<Pendiente>`.
2. Sustituye cada `<Pendiente>…</Pendiente>` por tu texto (o una captura en `/public/img/…`).
3. Revisa el artículo entero con tu voz: cambia lo que no dirías tú.
4. Cambia `draft: true` por `draft: false`.
5. `npm run dev` y revisa en http://localhost:3000. Para ver los borradores en local: `NEXT_PUBLIC_SHOW_DRAFTS=true npm run dev`.

Norma: no publicar más de 2-3 artículos por semana. Mejor pocos y buenos.

## Ya escritos (borradores, falta tu parte)

| Sección | Artículo |
|---|---|
| IA | Qué datos de tu empresa no pegar nunca en ChatGPT |
| IA | Formar al equipo en IA: el artículo 4 para una pyme |
| IA | 8 usos de la IA que ahorran tiempo en una oficina pequeña |
| IA | ChatGPT, Copilot o Gemini: cuál elegir para una pyme |
| Automatizaciones | Qué automatizar primero en una pyme |
| Automatizaciones | Power Automate, Make, n8n o Zapier |
| Automatizaciones | Guardar las facturas del correo solas con Power Automate |
| Kit Digital | Kit Digital en 2026: qué sigue vivo y qué hacer ahora |
| Software | Cambiar de programa de facturación sin perder datos |
| Oficina digital | Migrar de Google Workspace a Microsoft 365 |
| Oficina digital | Copias de seguridad en una pyme: la regla 3-2-1 |

Publicados ya (revisados): Verifactu (actualizado a la fecha de 2028), Cómo elegir un programa de facturación, Cómo declarar el Kit Digital.

## Próximos artículos (por prioridad)

### Casos prácticos (lo que más valor da: solo los puedes escribir tú)
1. Caso: migración de una entidad de Google Workspace a Microsoft 365 + Intune (fases, problemas, tiempos).
2. Caso: unificar varios diseños de factura en una plantilla única en un programa de gestión.
3. Caso: adaptar una factura a versión internacional en inglés (qué campos cambian).
4. Caso: migrar un dominio y una web de un cliente a otro proveedor sin cortar el correo.
5. Caso: una incidencia con un servidor remoto (Citrix) y cómo se diagnosticó.
6. Caso: qué servicios mantuvo un cliente al terminar el Kit Digital.

### IA
7. Cómo escribir instrucciones (prompts) que funcionan: ejemplos buenos y malos de oficina.
8. Copilot en Excel: 5 tareas reales paso a paso.
9. Chatbot en la web de una pyme: cuándo vale la pena y qué obliga el Reglamento de IA.
10. Transcribir y resumir reuniones con IA: Teams, Meet y alternativas.
11. IA para responder correos de clientes: hasta dónde automatizar.
12. Errores típicos de la IA (datos inventados, cálculos) y cómo detectarlos.

### Automatizaciones
13. Microsoft Forms → Excel/SharePoint con aviso en Teams.
14. Recordatorios automáticos de facturas vencidas.
15. Pasar pedidos de WooCommerce a una hoja de cálculo o al programa de gestión.
16. Aprobaciones de gastos o vacaciones con Power Automate.
17. Primeros pasos con n8n autoalojado: qué necesitas y qué mantenimiento lleva.

### Oficina digital
18. Correo profesional con tu dominio: Microsoft 365 o Google Workspace.
19. SPF, DKIM y DMARC explicados para que tus correos no acaben en spam.
20. Intune para una oficina pequeña: qué es y cuándo compensa.
21. Contraseñas y doble factor en una pyme: plan mínimo.
22. Ransomware en una oficina pequeña: cómo entra y cómo prepararse.
23. Teams vs WhatsApp para el trabajo interno.
24. Ordenar carpetas y permisos en SharePoint antes de activar Copilot.

### Software de gestión
25. Programa de escritorio o en la nube: pros y contras reales.
26. Factura electrónica obligatoria entre empresas: qué cambia en el programa.
27. Cómo diseñar una plantilla de factura clara (y qué datos son obligatorios).
28. Nóminas en la nube para pequeñas empresas: qué mirar.
29. Impresoras y escáneres en red en una oficina pequeña: lo que da problemas.

### Kit Digital
30. Qué pasa con tu dominio y tu web al acabar el Kit Digital.
31. El bono de IA anunciado para 2027: qué se sabe (solo si hay fuentes oficiales).

## Antes de volver a solicitar AdSense

- [ ] Al menos 25-30 artículos publicados con experiencia propia.
- [ ] Foto real en «Sobre nosotros» y datos completos en el aviso legal (dirección completa con código postal y localidad).
- [ ] Sitio dado de alta en Google Search Console, sitemap enviado y la mayoría de páginas indexadas.
- [ ] Algo de tráfico orgánico durante 4-8 semanas.
- [ ] Ninguna página con huecos `<Pendiente>` publicada.
