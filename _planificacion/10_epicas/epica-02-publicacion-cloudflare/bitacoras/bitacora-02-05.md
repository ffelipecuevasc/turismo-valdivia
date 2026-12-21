# Bitácora 02-05 · Web Analytics, sitemap y Google Search Console

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/02-05-analytics-sitemap-search-console`
- **Estado final:** En revisión (a la espera del token de Web Analytics, Search Console y PageSpeed)

## Resumen

El layout común termina con el snippet de Cloudflare Web Analytics, que solo carga el beacon en `turismovaldivia.cl`; el token llega como variable de compilación y, sin él, no se emite nada. La compilación genera `sitemap-index.xml` y `sitemap-0.xml` con la página de inicio, sin la API ni las páginas de resultado del formulario, y `robots.txt` permite todo y declara el sitemap. Las visitas, Search Console y la primera medición de PageSpeed son evidencia del desarrollador.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/lib/analitica.ts` | Nuevo: validación del token (32 hexadecimales) y código en línea que inserta el beacon solo en el dominio oficial |
| `src/components/AnaliticaWeb.astro` | Nuevo: `<script is:inline data-token>` con ese código; sin token válido no emite nada |
| `src/layouts/BaseLayout.astro` | Incluye `AnaliticaWeb` al final del `body` |
| `src/env.d.ts` | Tipo de la variable pública `PUBLIC_CF_WEB_ANALYTICS_TOKEN` |
| `astro.config.mjs` | Integración `@astrojs/sitemap` con filtro de `/api/`, `/contacto/enviado/` y `/contacto/error/` |
| `package.json`, `pnpm-lock.yaml` | `@astrojs/sitemap` ^3.7.8 (`pnpm add`, la política de antigüedad de 7 días se cumplió) |
| `public/robots.txt` | Nuevo: `Allow: /` y `Sitemap: https://turismovaldivia.cl/sitemap-index.xml` |
| `AGENTS.md` | Vuelve al texto con P-003 que aplicó el desarrollador (c88427f); el ZIP de corrección de 02-04 lo había revertido por error |
| Planificación | Iteración 02-05 En revisión con las tareas del desarrollador, P-003 marcada como aplicada, registro e índice de auditoría |

## Verificación

- `pnpm build` sin token: `index.html` no tiene `data-token` ni la URL del beacon; `@astrojs/sitemap` crea `sitemap-index.xml` en `dist/client`.
- `pnpm build` con un token de prueba (`PUBLIC_CF_WEB_ANALYTICS_TOKEN=0123…cdef`): `index.html` y las páginas de resultado llevan `<script data-token="…">` con el código del cargador; `index.html` pesa 52 260 bytes (51 917 antes). Con un valor que no es un token (`noesvalido`) no se emite nada.
- `dist/client/sitemap-0.xml` lista solo `https://turismovaldivia.cl/`; `robots.txt` declara el índice.
- `pnpm astro check`: 0 errores, 0 advertencias, 0 sugerencias.
- Pruebas con `node --test` fuera del repositorio: 19 de 19 (las 16 anteriores y 3 nuevas de `analitica.ts`: token válido con espacios, siete valores inválidos y un cargador sin `</`).
- Pruebas del HTML compilado con jsdom: 6 de 6 nuevas (en `https://turismovaldivia.cl/` se inserta un único beacon con `defer` y el token; en producción y rama de workers.dev, `127.0.0.1:4331`, `localhost` y `www` no se inserta) y las 8 del formulario siguen pasando.
- Vista previa local (`pnpm preview --port 4331`): `/` 200, `/robots.txt` 200 `text/plain`, `/sitemap-index.xml` y `/sitemap-0.xml` 200 `application/xml`.

## Criterios de aceptación

- [x] La vista previa local no pide nada a `static.cloudflareinsights.com` (jsdom con el HTML compilado en `127.0.0.1:4331`).
- [ ] El HTML de producción incluye el snippet (evidencia del desarrollador).
- [x] El sitemap lista la página de inicio con URL absoluta y no lista `/api/` ni las páginas del formulario.
- [x] `robots.txt` declara el sitemap.
- [ ] Web Analytics con visitas y Search Console verificado con el sitemap procesado (evidencia del desarrollador).
- [ ] Puntuaciones de PageSpeed Insights en móvil y escritorio (evidencia del desarrollador; se registran en la bitácora de producción sin calificarlas).

## Diferencias entre lo planificado y lo encontrado

- **Forma del snippet.** El snippet oficial es una etiqueta `<script defer src>`. Como no puede decidirse en la compilación si la página terminará en el dominio oficial, se emite un script en línea que crea esa etiqueta solo en `turismovaldivia.cl`, con `defer` y `data-cf-beacon`. Un script insertado así no bloquea el análisis del HTML, y se agrega al final del `body`.
- **Rutas de `dist/`.** Con el adaptador, los archivos públicos quedan en `dist/client/`, no en `dist/`; los criterios se comprobaron ahí.
- **Playwright.** Sin navegador en el entorno del agente, la ausencia de solicitudes al beacon se comprobó con jsdom ejecutando los scripts del HTML compilado.

## No se pudo verificar

- El panel de Web Analytics, Search Console y PageSpeed Insights: requieren las cuentas del desarrollador y el sitio publicado.

## Revisión manual del desarrollador

- Tras el despliegue, abrir `https://turismovaldivia.cl/` con las herramientas del navegador (pestaña Red) y confirmar una solicitud a `static.cloudflareinsights.com/beacon.min.js`; en una vista previa de rama no debe aparecer.

## Decisiones tomadas

- Token por variable de compilación de Workers Builds en vez de escribirlo en el código: el código se entrega sin esperar el token y cambiarlo no requiere commit.
- El filtro del sitemap usa la ruta de la URL, así que también excluirá futuras subrutas de `/api/`.

## Pendientes y riesgos

- Si la variable no existe al compilar, producción queda sin analítica y sin error: el paso 6 de las tareas del desarrollador lo detecta.
- `hreflang` y las páginas en inglés en el sitemap quedan para las Épicas 03 y 04.
