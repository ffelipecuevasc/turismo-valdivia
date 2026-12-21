# Bitácora 02-05 (producción) · Web Analytics, Search Console y primera medición de PageSpeed

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** `main` (commit `b418acb`)
- **Estado final:** En revisión (falta que Search Console lea el sitemap)

## Resumen

Con el token como variable de compilación, producción publica el snippet y Web Analytics ya registra visitas solo de `turismovaldivia.cl`. `robots.txt` y el sitemap responden en el dominio oficial. Search Console verificó la propiedad de dominio, pero a minutos del envío mostraba el sitemap como «No se ha podido obtener». La primera medición de PageSpeed Insights da 100 en las cuatro categorías, en móvil y en escritorio, con el beacon de analítica cargado.

## Evidencia recibida

- **`curl` del desarrollador (2026-12-21 00:19 UTC):** la página de inicio lleva `data-token` con un token de 32 caracteres hexadecimales; `robots.txt` y `sitemap-0.xml` responden con el contenido compilado (`https://turismovaldivia.cl/` como única URL).
- **Web Analytics (captura y PDF, 19 a 20 de diciembre):** 10 visitas y 10 vistas de página, todas en el host `turismovaldivia.cl` y la ruta `/`; Core Web Vitals P75: LCP 772 ms, INP 40 ms, CLS 0; carga de página 747 ms y FCP 248 ms.
- **Search Console (capturas):** propiedad de dominio `turismovaldivia.cl` verificada (la descripción general dice que procesa los datos); sitemap `https://turismovaldivia.cl/sitemap-index.xml` enviado el 20 de diciembre con estado «No se ha podido obtener» y 0 páginas descubiertas.

## Primera medición de PageSpeed Insights

Informe del 20 de diciembre de 2026, 21:18 (GMT-3), Lighthouse 13.8.0, sobre `https://turismovaldivia.cl/`. Se anota sin calificarla: la meta es de la Épica 04.

| Dispositivo | Rendimiento | Accesibilidad | Recomendaciones | SEO | FCP | LCP | TBT | CLS | Speed Index |
| :---------- | :---------- | :------------ | :-------------- | :-- | :-- | :-- | :-- | :-- | :---------- |
| Móvil (Moto G Power, 4G lenta) | 100 | 100 | 100 | 100 | 0,9 s | 0,9 s | 0 ms | 0 | 0,9 s |
| Escritorio | 100 | 100 | 100 | 100 | 0,2 s | 0,2 s | 0 ms | 0 | 0,4 s |

Observaciones del informe, sin efecto en la puntuación:

- El beacon de Cloudflare (10 KiB) tiene caché de 1 día y trae JavaScript para navegadores antiguos (~10 KiB). Es de Cloudflare y no se controla desde el proyecto.
- El CSS del layout (8,7 KiB) bloquea el primer pintado: 10 ms en escritorio y 80 ms en móvil, estimados.
- En móvil, las fotos de los sellos y los platos se descargan en 480×640 para mostrarse en 252×336 (ahorro estimado de 58 KiB): el atributo `sizes` (`46vw`) es más ancho que la columna real. Queda para la Épica 04.
- «Navegación con agentes»: 2 de 2.

## Criterios de aceptación

- [x] El HTML de producción incluye el snippet (`data-token` en la página publicada).
- [x] Web Analytics registra visitas.
- [x] Search Console muestra la propiedad verificada y el sitemap enviado.
- [ ] Search Console procesa el sitemap («Correcto»): a minutos del envío decía «No se ha podido obtener».
- [x] Esta bitácora registra las puntuaciones de PageSpeed en móvil y escritorio.

## Diferencias entre lo planificado y lo encontrado

- El estado «No se ha podido obtener» suele aparecer en propiedades nuevas mientras Google programa la primera lectura, aunque el archivo responda bien. El `curl` del desarrollador muestra que el sitemap existe. Si sigue igual después de 48 horas, se revisa con la inspección de URL de Search Console y los eventos de seguridad de Cloudflare.
- El agente no pudo consultar `turismovaldivia.cl` desde su entorno (el proxy no permite el dominio); toda la evidencia de producción es del desarrollador.

## Revisión

- **Resultado frente al objetivo:** cumplido salvo la primera lectura del sitemap por Google.
- **Qué aprendimos:** el beacon de analítica, insertado después del contenido, no movió la puntuación; la condición de host evita contaminar las estadísticas con las vistas previas.
- **Qué cambia para lo que sigue:** la Épica 04 parte de 100/100/100/100 y debe mantenerla con dos idiomas; el ajuste de `sizes` en las fotos pasa a su backlog.

## Commit sugerido

`Épica 2 - Iteración 02-05: registra la evidencia de producción de Web Analytics, Search Console y PageSpeed`
