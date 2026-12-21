# Iteración 02-05 · Web Analytics, sitemap y Google Search Console

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** En revisión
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

## Decisiones de implementación

- **Token por variable de compilación.** El token llega como `PUBLIC_CF_WEB_ANALYTICS_TOKEN`, una variable de Workers Builds (RDA-008 lo permite). Así el código se publica antes de tener el token, y sin token válido (32 caracteres hexadecimales) no se emite nada.
- **Condición de host en el navegador.** Como producción y las vistas previas de rama se compilan con el mismo comando y las mismas variables, el layout emite un script en línea de una línea (unos 300 bytes) que inserta el beacon solo si `location.hostname` es `turismovaldivia.cl`. Es la opción con menos JavaScript: no hay script externo fuera del dominio oficial.
- **Sitemap.** `@astrojs/sitemap` 3.7.8 (publicada el 2026-12-11, sin dependencias de pares) con un filtro que deja fuera `/api/`, `/contacto/enviado/` y `/contacto/error/`.

## Tareas del desarrollador

Valores exactos (completados por el agente). El token de Web Analytics es público, pero no hace falta pegarlo en el chat.

1. En Cloudflare, **Analytics & Logs › Web Analytics › Add a site**, escribir `turismovaldivia.cl` y elegir **Enable with JS Snippet installation** (no la activación automática, descartada en RDA-008). Del snippet que muestra, copiar solo el valor de `"token"` (32 caracteres).
2. En **Workers & Pages › turismo-valdivia › Settings › Build › Variables and secrets** (la sección de compilación, esta vez sí), presionar **Add** y crear la variable de tipo **Text** `PUBLIC_CF_WEB_ANALYTICS_TOKEN` con ese valor.
3. Hacer commit y push de esta iteración a `main` (la variable se lee al compilar, así que debe existir antes de este despliegue).
4. En Google Search Console, **Agregar propiedad › Dominio**, escribir `turismovaldivia.cl` y copiar el registro TXT (`google-site-verification=…`). En Cloudflare, **turismovaldivia.cl › DNS › Records › Add record**: tipo `TXT`, nombre `@`, contenido el valor copiado, TTL Auto. Volver a Search Console y presionar **Verificar**.
5. En Search Console, **Sitemaps**, escribir `sitemap-index.xml` y presionar **Enviar**.
6. Comprobar lo publicado y pegar la salida:
   - `curl -s https://turismovaldivia.cl/ | grep -o '<script data-token[^>]*>'` debe mostrar una etiqueta con el token.
   - `curl -s https://turismovaldivia.cl/robots.txt` y `curl -s https://turismovaldivia.cl/sitemap-0.xml` deben mostrar el archivo y la URL de inicio.
7. Entregar capturas del panel de Web Analytics con al menos una visita y de Search Console con la propiedad verificada y el sitemap «Correcto», y el informe de PageSpeed Insights (`https://pagespeed.web.dev/`) de `https://turismovaldivia.cl/` en móvil y escritorio.

## Criterios de aceptación

- [x] En la vista previa local no se pide nada a `static.cloudflareinsights.com` (jsdom con el HTML compilado; sin navegador no hubo `browser_network_requests`).
- [x] El HTML de producción incluye el snippet: `data-token` en la página publicada (`curl` del desarrollador); el script que inserta lleva `defer`.
- [x] `dist/client/sitemap-index.xml` (con `sitemap-0.xml`) lista la página de inicio con URL absoluta en `https://turismovaldivia.cl` y no lista `/api/` ni las páginas del formulario.
- [x] `dist/client/robots.txt` declara el sitemap.
- [ ] Web Analytics registra visitas y Search Console muestra la propiedad verificada con el sitemap procesado (visitas y propiedad verificada, sí; el sitemap decía «No se ha podido obtener» a minutos del envío).
- [x] La bitácora registra las puntuaciones de PageSpeed Insights de producción en móvil y escritorio, sin calificarlas como cumplidas o no (eso es de la Épica 04).

## Riesgos

- El script de analítica puede costar puntos de rendimiento en móvil: se compara la medición con y sin él si la puntuación no llega a 100, y se lleva el dato a la Épica 04.

## Fuera de alcance

- `hreflang` y páginas en inglés en el sitemap (Épicas 03 y 04).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Token del snippet de Web Analytics y la evidencia de los paneles.

## Evidencia del desarrollador

- **Fecha:** 2026-12-21 00:19 UTC. **Commit desplegado:** `b418acb`.
- **Pasos 1 a 3:** el `curl` de la página publicada muestra `data-token` con el token; Web Analytics registra 10 visitas en `turismovaldivia.cl`.
- **Pasos 4 y 5:** propiedad de dominio verificada; sitemap enviado, con estado «No se ha podido obtener» a minutos del envío.
- **Paso 6:** `robots.txt` y `sitemap-0.xml` responden con el contenido compilado.
- **Paso 7:** PageSpeed Insights 100/100/100/100 en móvil y escritorio. Detalle en [bitacora-02-05-produccion](bitacoras/bitacora-02-05-produccion.md).
