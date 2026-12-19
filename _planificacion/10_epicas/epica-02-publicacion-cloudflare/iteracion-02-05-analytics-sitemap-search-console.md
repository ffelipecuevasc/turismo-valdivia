# Iteración 02-05 · Web Analytics, sitemap y Google Search Console

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** Pendiente
- **Rama sugerida:** iteracion/02-05-analytics-sitemap-search-console
- **Depende de:** 02-02
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-003, RDA-008
- **Hallazgos que cierra:** parte de AUD-01-006 (sitemap y `robots.txt`)

## Objetivo

Medir las visitas con Cloudflare Web Analytics sin afectar el rendimiento, y dejar el sitio verificado en Google Search Console con su sitemap enviado.

## Alcance y entregables

- Snippet de Web Analytics en `BaseLayout.astro`, con `defer` al final del `body`, que solo se emite cuando la compilación es de producción y el host final es `turismovaldivia.cl` (nunca en desarrollo, en la vista previa local ni en las vistas previas de rama).
- Integración oficial de sitemap de Astro (consulta previa), con `site` ya configurado; el sitemap excluye `/api/`, `/contacto/enviado/` y `/contacto/error/`.
- `public/robots.txt` que permite todo y declara `https://turismovaldivia.cl/sitemap-index.xml`.
- Lista de pasos para el desarrollador (abajo).
- Primera medición de PageSpeed Insights sobre producción en la bitácora, como referencia para la Épica 04.

## Plan técnico

- Como las vistas previas se compilan con el mismo comando que producción, el snippet no puede decidirse solo en la compilación: se emite con el token, pero el script se inserta en el navegador únicamente si el host es `turismovaldivia.cl` (unas pocas líneas en línea), o la compilación recibe una variable que solo tiene producción. Se elige la que deje menos JavaScript y se registra en la bitácora.
- El token de Web Analytics es público (va en el HTML), así que puede vivir en el código si el desarrollador lo prefiere (RDA-008).
- Search Console se verifica con una propiedad de dominio (registro TXT en Cloudflare), que cubre `www` y todas las rutas sin tocar el código.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Agregar el snippet de Web Analytics al layout con la condición de host.
3. Instalar y configurar la integración de sitemap con `pnpm add` (consulta previa) y sus exclusiones.
4. Crear `public/robots.txt`.
5. Compilar y comprobar con Playwright que la vista previa local no pide nada a `static.cloudflareinsights.com` y que el sitemap y `robots.txt` existen en `dist/`.
6. Completar la lista de «Tareas del desarrollador» con los valores exactos.
7. Escribir la bitácora con la evidencia y la primera medición de PageSpeed, y actualizar el registro y el índice de auditoría.

## Tareas del desarrollador

1. En Cloudflare, activar Web Analytics para `turismovaldivia.cl` con «Enable with JS Snippet installation» y entregar el token del snippet.
2. En Google Search Console, crear una propiedad de dominio `turismovaldivia.cl`, verificarla con el registro TXT en Cloudflare y enviar `https://turismovaldivia.cl/sitemap-index.xml`.
3. Tras el despliegue, entregar: captura del panel de Web Analytics con al menos una visita, captura de Search Console con la propiedad verificada y el sitemap «Correcto», y el informe de PageSpeed Insights de la página de inicio en móvil y escritorio.

## Criterios de aceptación

- [ ] En la vista previa local, `browser_network_requests` no muestra solicitudes a `static.cloudflareinsights.com`.
- [ ] El HTML de producción incluye el snippet con `defer` (evidencia del desarrollador: código fuente de la página publicada).
- [ ] `dist/sitemap-index.xml` lista la página de inicio con URL absoluta en `https://turismovaldivia.cl` y no lista `/api/` ni las páginas del formulario.
- [ ] `dist/robots.txt` declara el sitemap.
- [ ] Web Analytics registra visitas y Search Console muestra la propiedad verificada con el sitemap procesado (evidencia del desarrollador).
- [ ] La bitácora registra las puntuaciones de PageSpeed Insights de producción en móvil y escritorio, sin calificarlas como cumplidas o no (eso es de la Épica 04).

## Riesgos

- El script de analítica puede costar puntos de rendimiento en móvil: se compara la medición con y sin él si la puntuación no llega a 100, y se lleva el dato a la Épica 04.

## Fuera de alcance

- `hreflang` y páginas en inglés en el sitemap (Épicas 03 y 04).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Token del snippet de Web Analytics y la evidencia de los paneles.
