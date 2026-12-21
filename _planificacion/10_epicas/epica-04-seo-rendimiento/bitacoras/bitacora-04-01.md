# Bitácora 04-01 · Línea base de producción

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (solo documentación)
- **Estado final:** En revisión

## Resumen

Con las Épicas 03 y 04 desplegadas (código de 04-02, 04-03 y 04-04), `/` y `/en/` obtienen 100 en las cuatro categorías de PageSpeed Insights, en móvil y en escritorio. Web Analytics muestra LCP e INP «Good» en el 100 % de las visitas, y CLS «Good» en el 96 %: una visita tuvo un desplazamiento de 0,156 en `#cultura`. Search Console leyó el índice de sitemaps («Correcto») y todavía procesa la indexación.

## PageSpeed Insights

Informes del 20 de diciembre de 2026, 22:15 y 22:18 (GMT-3), Lighthouse 13.8.0. Móvil: Moto G Power emulado con 4G lenta.

| Página | Dispositivo | Rend. | Acces. | Recom. | SEO | FCP | LCP | TBT | CLS | Speed Index |
| :----- | :---------- | :---- | :----- | :----- | :-- | :-- | :-- | :-- | :-- | :---------- |
| `/` | Móvil | 100 | 100 | 100 | 100 | 0,9 s | 0,9 s | 0 ms | 0 | 1,2 s |
| `/` | Escritorio | 100 | 100 | 100 | 100 | 0,2 s | 0,2 s | 0 ms | 0 | 0,5 s |
| `/en/` | Móvil | 100 | 100 | 100 | 100 | 0,9 s | 0,9 s | 0 ms | 0 | 0,9 s |
| `/en/` | Escritorio | 100 | 100 | 100 | 100 | 0,3 s | 0,3 s | 0 ms | 0 | 0,5 s |

Observaciones de los informes, sin efecto en la puntuación:

- **Imágenes en móvil:** el ahorro estimado bajó de 58 KiB (primera medición) a 8 KiB con el `sizes` de 04-04.
- **CSS que bloquea el primer pintado:** 140 ms estimados en móvil (80 ms en la primera medición; el valor varía entre corridas con la red simulada) y 10 ms o menos en escritorio. Se mantiene la decisión de 04-04.
- **Beacon de Web Analytics:** caché de 1 día (4 KiB) y JavaScript para navegadores antiguos (10 KiB); es de Cloudflare.
- **Diagnósticos:** una animación no compuesta y, en `/en/` escritorio, «reprocesamiento forzado»; los dos son informativos.
- **Confianza y seguridad** (sin puntaje): sugiere CSP contra XSS, HSTS, COOP, protección contra clickjacking (XFO o CSP) y Trusted Types. Queda como propuesta fuera de alcance.
- «Navegación con agentes»: 2 de 2. Sin datos de usuarios reales en el informe (sitio nuevo).

## Web Analytics (Core Web Vitals, 19 y 20 de diciembre)

| Métrica | Good | Needs improvement | Poor | Detalle |
| :------ | :--- | :---------------- | :--- | :------ |
| LCP | 100 % (23) | 0 | 0 | P50 468 ms, P75 844 ms, P90 1 480 ms, P99 2 040 ms; en P75, TTFB 418 ms y retraso de renderizado 384 ms |
| INP | 100 % (10) | 0 | 0 | En P75: retraso de entrada 15 ms, procesamiento 1 ms, presentación 39 ms |
| CLS | 96 % (22) | 4 % (1) | 0 | Una visita con 0,156 atribuido a `#cultura` |

**Hipótesis del CLS:** las fuentes usan `font-display: swap` y solo se precargan dos pesos. En una conexión lenta, los pesos 500, 600, 700 y 800 llegan tarde, el texto de las secciones de arriba cambia de alto al reemplazar la fuente de respaldo y `#cultura` se desplaza. Con una sola visita no se puede confirmar: se vigila en 04-05 y, si se repite, se corrige con métricas ajustadas para la fuente de respaldo (`size-adjust`).

## Search Console

- **Sitemaps:** `sitemap-index.xml` como «Índice de sitemaps», enviado y leído el 20 de diciembre, estado «Correcto», 1 página descubierta. La lectura parece anterior al despliegue de `/en/`; la siguiente debería mostrar 2.
- **Páginas:** «Se están procesando los datos»; sin motivos de no indexación todavía.

## Otras comprobaciones del desarrollador

- **Postal desde `/en/`** (22:14): llegó con «Idioma: inglés» y el mensaje en inglés (evidencia de 03-03).
- **Tarjeta al compartir** `https://turismovaldivia.cl` en WhatsApp: foto del atardecer, «Valdivia, La Perla del Sur» y la descripción en español (evidencia de 04-02).
- **Prueba de resultados enriquecidos** de `/` y `/en/`: rastreo e indexación permitidos, «No se ha detectado ningún elemento». Es lo esperado: Google no ofrece resultados enriquecidos para `WebSite` ni `TouristDestination`, así que esa prueba no los lista aunque estén bien. Para comprobar el JSON-LD se usa el validador de schema.org (evidencia pendiente de 04-03).

## Criterios de aceptación

- [x] Tabla con las cuatro puntuaciones y las cinco métricas para `/` y `/en/`, en móvil y escritorio, con fecha y versión de Lighthouse.
- [x] Estado del sitemap y de la cobertura en Search Console.

## Revisión

- **Resultado frente al objetivo:** cumplido. La meta de la épica ya se cumple en las dos páginas.
- **Qué aprendimos:** Web Analytics muestra lo que el laboratorio no ve (el CLS de una visita real).
- **Qué cambia para lo que sigue:** 04-05 vigila el CLS de `#cultura` y espera la indexación de las dos páginas.

## Commit sugerido

`Épica 4 - Iteración 04-01: línea base de producción con PageSpeed 100 en / y /en/, Core Web Vitals y estado de Search Console`
