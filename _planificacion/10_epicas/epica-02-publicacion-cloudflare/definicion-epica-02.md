# Épica 02 · Publicación en Cloudflare

- **Estado:** En revisión
- **Objetivo:** publicar el sitio en `turismovaldivia.cl` desde GitHub con vistas previas por rama, con el correo del dominio, el formulario enviando de verdad, la analítica activa y el sitio registrado en Google Search Console.

## Alcance

1. Despliegue del Worker desde GitHub: `main` a producción y las demás ramas como vistas previas, sin indexar (RDA-003).
2. Dominio oficial `turismovaldivia.cl` y redirección 301 de `www.turismovaldivia.cl` (RDA-003).
3. `contacto@turismovaldivia.cl` con Cloudflare Email Routing, como en `felipecuevas.dev`.
4. Envío real del formulario con `/api/contacto` (RDA-007, `spec-formulario-contacto.md`).
5. Cloudflare Web Analytics con snippet manual (RDA-008), sitemap, `robots.txt` y Google Search Console.

## Fuera de alcance

- Páginas en inglés (Épica 03) y SEO avanzado: Open Graph completo, datos estructurados y `hreflang` (Épica 04).
- Optimizar hasta 100 en PageSpeed: aquí solo se registra la primera medición (Épica 04).

## Iteraciones

| Iteración | Nombre |
| :-------- | :----- |
| 02-01 | Despliegue en Cloudflare Workers con vistas previas |
| 02-02 | Dominio oficial y redirección de `www` |
| 02-03 | Correo `contacto@` con Email Routing |
| 02-04 | Envío real del formulario de contacto |
| 02-05 | Web Analytics, sitemap y Google Search Console |

## Decisiones de la épica

- RDA-003: toda la configuración de Cloudflare y de Google la hace el desarrollador en los paneles; el agente prepara los archivos del repositorio y la lista de pasos de cada iteración, y revisa la evidencia que recibe.
- RDA-007 y RDA-008: el formulario y la analítica no suman scripts de terceros salvo el de Web Analytics.

## Reglas comunes de la épica

- El agente no ejecuta `wrangler`, no visita producción ni las vistas previas con Playwright y no consulta los paneles: lo que pasa ahí es evidencia del desarrollador.
- Ninguna dirección de correo, token o identificador de cuenta se escribe en el repositorio, salvo el token público de Web Analytics si el desarrollador lo decide (RDA-008).
- Los registros DNS de correo (MX, SPF, DKIM, DMARC) que cree Email Routing no se tocan al configurar el dominio del Worker.

## Criterio de término

- `https://turismovaldivia.cl` responde 200 con el sitio y `https://www.turismovaldivia.cl/turismo/?x=1` responde 301 a `https://turismovaldivia.cl/turismo/?x=1` (evidencia del desarrollador).
- Una rama de prueba genera su vista previa con cabecera `X-Robots-Tag: noindex`.
- Un correo a `contacto@turismovaldivia.cl` y un envío del formulario llegan a la bandeja del desarrollador.
- Web Analytics registra visitas y Search Console muestra la propiedad verificada con el sitemap enviado.
- Primera medición de PageSpeed Insights sobre producción anotada en la bitácora de cierre.

## Cierre

Al cerrar la épica se escribe `bitacoras/bitacora-02-cierre.md`, con la revisión al cierre. Aquí solo se enlaza.

- **Bitácora de cierre:** [bitacora-02-cierre](bitacoras/bitacora-02-cierre.md)
