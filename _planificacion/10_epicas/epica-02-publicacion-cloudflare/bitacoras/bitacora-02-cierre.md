# Bitácora 02 (cierre) · Cierre de la Épica 02: Publicación en Cloudflare

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (entrega en ZIP)
- **Estado final:** En revisión

## Resumen

El sitio está publicado en `https://turismovaldivia.cl` desde GitHub con Cloudflare Workers Builds: `main` despliega a producción y cada rama genera una vista previa sin indexar. `www` y HTTP redirigen con un único 301. `contacto@` reenvía a la bandeja del desarrollador, y la postal del sitio envía de verdad, protegida con Turnstile. Web Analytics mide solo el dominio oficial, Search Console tiene la propiedad verificada, y la primera medición de PageSpeed da 100 en las cuatro categorías en móvil y escritorio.

## Iteraciones de la épica

| Iteración | Nombre | Estado | Bitácoras |
| :-------- | :----- | :----- | :-------- |
| 02-01 | Despliegue en Cloudflare Workers con vistas previas | En revisión | [bitacora-02-01](bitacora-02-01.md), [produccion](bitacora-02-01-produccion.md) |
| 02-02 | Dominio oficial y redirección de `www` | En revisión | [bitacora-02-02](bitacora-02-02.md), [produccion](bitacora-02-02-produccion.md) |
| 02-03 | Correo `contacto@` con Email Routing | En revisión | [bitacora-02-03](bitacora-02-03.md) |
| 02-04 | Envío real del formulario de contacto | En revisión | [bitacora-02-04](bitacora-02-04.md), [produccion](bitacora-02-04-produccion.md) |
| 02-05 | Web Analytics, sitemap y Google Search Console | En revisión | [bitacora-02-05](bitacora-02-05.md), [produccion](bitacora-02-05-produccion.md) |

## Criterio de término

| Criterio | Cómo se comprobó | Resultado |
| :------- | :--------------- | :-------- |
| `https://turismovaldivia.cl` responde 200 y `https://www.turismovaldivia.cl/turismo/?x=1` responde 301 a `https://turismovaldivia.cl/turismo/?x=1` | `curl` del desarrollador (bitácora 02-02 de producción) | Cumple |
| Una rama de prueba genera su vista previa con `X-Robots-Tag: noindex` | `curl` de `prueba-vista-previa-turismo-valdivia…workers.dev` (bitácora 02-01 de producción) | Cumple |
| Un correo a `contacto@` y un envío del formulario llegan a la bandeja del desarrollador | Captura de la regla activa y confirmación del desarrollador (02-03); postal recibida de «Turismo Valdivia» (02-04) | Cumple |
| Web Analytics registra visitas y Search Console muestra la propiedad verificada con el sitemap enviado | 10 visitas en `turismovaldivia.cl`; propiedad verificada y sitemap enviado (02-05). Google aún no lee el sitemap | Cumple; la lectura del sitemap queda en seguimiento |
| Primera medición de PageSpeed Insights sobre producción | Informe del 2026-12-20 21:18 (GMT-3): ver abajo | Cumple |

**Primera medición de PageSpeed Insights** (Lighthouse 13.8.0, `https://turismovaldivia.cl/`):

| Dispositivo | Rendimiento | Accesibilidad | Recomendaciones | SEO | LCP | TBT | CLS |
| :---------- | :---------- | :------------ | :-------------- | :-- | :-- | :-- | :-- |
| Móvil | 100 | 100 | 100 | 100 | 0,9 s | 0 ms | 0 |
| Escritorio | 100 | 100 | 100 | 100 | 0,2 s | 0 ms | 0 |

## Hallazgos abiertos

| Hallazgo | Severidad | Decisión |
| :------- | :-------- | :------- |
| AUD-01-006 | Media | Resueltos en esta épica `robots.txt` y el sitemap; Open Graph, datos estructurados y `hreflang` siguen en las Épicas 03 y 04 |
| AUD-01-012 | Baja | Sigue como decisión pendiente del desarrollador |

## Decisiones del desarrollador registradas

- 2026-12-20: cada paso en Cloudflare lo hace el desarrollador y trae la evidencia; el agente no cambia `AGENTS.md`, `.claude/` ni la configuración del MCP sin una propuesta aceptada.
- 2026-12-20: sin catch-all en `contacto@`; límites del formulario de 100, 254 y 2000 caracteres.
- 2026-12-20: Cloudflare Turnstile en el formulario (RDA-011), con la excepción de `AGENTS.md` aplicada por el desarrollador (P-003, `c88427f`).
- 2026-12-20: token de Web Analytics como variable de compilación de Workers Builds.

## Revisión al cierre

- **Resultado frente al criterio de término:** cumplido. Quedan en seguimiento la primera lectura del sitemap por Google y la confirmación de que «Responder» en la postal propone el correo de la persona.
- **Qué aprendimos:**
  - `@astrojs/cloudflare` 15 cambió a `cloudflare.config.ts` y la CLI `cf`; se fijó la 14.4.11 para respetar el plan, y la migración queda como propuesta;
  - el plugin de Cloudflare bajaba el CSS a `es2024` y reemplazaba `light-dark()`: hay que fijar `cssTarget`;
  - en Tailwind v4, `max-w-*` y `w-*` toman primero `--spacing-*`, así que los anchos con nombre propio se escriben con la variable explícita;
  - el panel de Cloudflare tiene dos «Variables and secrets»: los secretos del Worker van en la de ejecución, y el token de analítica en la de **Build**;
  - registrar la causa de un error que falla cerrado (sin datos personales) acortó el diagnóstico de 02-04.
- **Qué cambia en el backlog o en las épicas siguientes:**
  - Épica 04: el atributo `sizes` de las fotos de los sellos y los platos (`46vw`) descarga imágenes más grandes que la columna en móvil (ahorro estimado de 58 KiB);
  - Épica 04: la meta de PageSpeed 100 ya se cumple con un idioma; el reto es mantenerla con dos;
  - DMARC pasa a `p=quarantine` hacia fines de enero de 2027 si no hay fallos de alineación.

## Propuesta de la épica siguiente

La Épica 03 tiene sus cuatro iteraciones nombradas, pero sin archivos de detalle. Propuesta revisada (pendiente de la aprobación del desarrollador):

| Iteración | Nombre | Objetivo | Backlog | Necesita |
| :-------- | :----- | :------- | :------ | :------- |
| 03-01 | Infraestructura i18n y diccionario en inglés | Agregar `en` al enrutamiento de Astro, el diccionario `en.ts` con el mismo tipo que `es.ts` y un ayudante de rutas traducidas, sin publicar páginas nuevas | 14 | RDA-005 aceptada; textos en inglés del diccionario revisados |
| 03-02 | Página de inicio en inglés y selector de idioma | Publicar `/en/` con las colecciones `lugares` y `platos` en inglés y el selector visible en la navegación | 14 | Diseño del selector; textos y textos alternativos en inglés revisados |
| 03-03 | Formulario de contacto en inglés | Postal, errores y páginas `/en/contact/sent/` y `/en/contact/error/` en inglés, con Turnstile en inglés y la redirección sin JavaScript al idioma correcto | 14 | Ninguno nuevo |
| 03-04 | `hreflang`, sitemap bilingüe y control de paridad | `hreflang` `es-CL`, `en-US` y `x-default` en cada página, sitemap con alternativas y una comprobación en la compilación de que cada página tiene su par | 14, parte de 15 | Ninguno nuevo |

**Revisión técnica del experto:**

- **Sin bibliotecas nuevas.** El enrutamiento i18n de Astro y diccionarios con tipos bastan. Si `en.ts` se declara con el tipo de `es.ts`, `astro check` falla cuando falta una clave, y eso cubre la paridad de los textos de interfaz sin código extra.
- **03-01 y 03-02 se reparten distinto.** En la definición, 03-01 traía el selector, pero el selector no tiene adónde llevar hasta que existe `/en/`. Por eso 03-01 deja la base lista sin cambios visibles, y 03-02 publica la página y el selector juntos.
- **Colecciones.** Una entrada por idioma con el mismo identificador (`es/` y `en/` dentro de cada colección) y una comprobación al cargarlas que falle si una entrada no tiene su par.
- **Formulario.** `/api/contacto` recibe el idioma en un campo oculto validado contra la lista de idiomas y redirige a la página del idioma correcto. El correo al desarrollador sigue en español e indica el idioma de la persona.
- **Sitemap.** `@astrojs/sitemap` ya tiene la opción `i18n` para las alternativas: no hace falta otra dependencia. La paridad de páginas se comprueba con unas líneas en el hook `astro:build:done`.
- **Playwright.** El criterio de término pide recorrer la página con `locale` en inglés y español. El entorno del agente no tiene navegador: el agente lo cubre con jsdom, y la pasada con Playwright queda en la revisión del desarrollador.

**Antes de empezar (RDA-005):**

- Rutas en inglés propuestas: `/en/`, `/en/contact/sent/` y `/en/contact/error/`. Las secciones son anclas de la misma página, así que no hay más rutas por ahora.
- Quién redacta el inglés: el agente propone redactar en inglés de Estados Unidos, y el desarrollador (o quien él elija) lo revisa.
- Diseño del selector: un enlace de texto «EN» / «ES» en la navegación de escritorio y en el menú móvil, con los tokens de `DESIGN.md`. Si lo aprueba, se registra como propuesta sobre `DESIGN.md`.

Estado de la aprobación: aprobada por el desarrollador el 2026-12-21, con los tres puntos de RDA-005. Las iteraciones 03-01 a 03-04 están generadas y el selector quedó como propuesta P-004 sobre `DESIGN.md`.

## Pendientes y riesgos

- Confirmar en unos días que Search Console marque el sitemap como «Correcto».
- Confirmar que «Responder» en la postal propone el correo de la persona (CA-04).
- `static/img/principal/Valdivia.jpg` (8,6 MB) sigue versionado en `main`, aunque 01-03 lo sacó del árbol de trabajo y el sitio no lo usa. Respaldarlo y borrarlo es decisión del desarrollador (RDA-006).
- La migración a `@astrojs/cloudflare` 15 sigue como propuesta fuera de alcance.

## Commit sugerido

`Épica 2 - Cierre: sitio publicado en turismovaldivia.cl con correo, formulario, analítica, Search Console y PageSpeed 100`
