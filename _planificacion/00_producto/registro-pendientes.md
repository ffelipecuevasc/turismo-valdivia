# Registro de pendientes

**Backlog y fuente única de verdad del trabajo pendiente.** Si discrepa con cualquier otro documento de planificación sobre el estado del trabajo, prevalece este archivo.

- **Última actualización:** 2026-12-21
- **Iteración activa:** 04-05, a la espera de que Google indexe `/` y `/en/` y de más datos de Web Analytics.
- **Próximo hito:** PageSpeed 100 y metadatos completos en los dos idiomas (cierre de la Épica 04).
- **Entrega comprometida:** sin fecha comprometida.
- **Flujo de ramas vigente:** una rama por iteración (`iteracion/XX-YY-descripcion-corta`); `main` es producción.

> Cada campo del encabezado ocupa una sola línea. El detalle va en las bitácoras y el historial, no aquí.

---

## 1. Estado de épicas e iteraciones

Solo las épicas abiertas. Al cerrar una épica, sus filas pasan a `registro-archivo.md` y la épica queda resumida en la sección 2.

| Iteración | Nombre | Épica | Estado | Depende de | Bitácoras |
| :-------- | :----- | :---- | :----- | :--------- | :-------- |
| 00 | Línea base | 00 | Terminada | — | — |
| 01-01 | Andamiaje seguro con Astro, Tailwind v4 y PNPM | 01 | En revisión | — | [bitacora-01-01](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-01.md) |
| 01-02 | Tokens de diseño, fuentes autoalojadas y layout base | 01 | En revisión | 01-01 | [bitacora-01-02](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-02.md) |
| 01-03 | Imágenes maestras y flujo con `astro:assets` | 01 | En revisión | 01-01 | [bitacora-01-03](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-03.md) |
| 01-04 | Navegación, hero, intro y pie de página | 01 | En revisión | 01-02, 01-03 | [bitacora-01-04](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-04.md) |
| 01-05 | Sección Turismo: sellos de lugares y ficha | 01 | En revisión | 01-04 | [bitacora-01-05](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-05.md) |
| 01-06 | Cultura, Gastronomía y postal de contacto | 01 | En revisión | 01-04 | [bitacora-01-06](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-06.md) |
| 01-07 | Paridad con `DESIGN.md` y retiro de la línea base | 01 | En revisión | 01-05, 01-06 | [bitacora-01-07](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-07.md) |
| 02-01 | Despliegue en Cloudflare Workers con vistas previas | 02 | En revisión | 01-07 | [bitacora-02-01](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-01.md), [produccion](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-01-produccion.md) |
| 02-02 | Dominio oficial y redirección de `www` | 02 | En revisión | 02-01 | [bitacora-02-02](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-02.md), [produccion](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-02-produccion.md) |
| 02-03 | Correo `contacto@` con Email Routing | 02 | En revisión | 02-02 | [bitacora-02-03](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-03.md) |
| 02-04 | Envío real del formulario de contacto | 02 | En revisión | 02-03 | [bitacora-02-04](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-04.md), [produccion](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-04-produccion.md) |
| 02-05 | Web Analytics, sitemap y Google Search Console | 02 | En revisión | 02-02 | [bitacora-02-05](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-05.md), [produccion](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-05-produccion.md), [cierre](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-cierre.md) |
| 03-01 | Infraestructura i18n y diccionario en inglés | 03 | En revisión | 02-05 | [bitacora-03-01](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-01.md) |
| 03-02 | Página de inicio en inglés y selector de idioma | 03 | En revisión | 03-01 | [bitacora-03-02](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-02.md) |
| 03-03 | Formulario de contacto en inglés | 03 | En revisión | 03-02 | [bitacora-03-03](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-03.md) |
| 03-04 | `hreflang`, sitemap bilingüe y control de paridad | 03 | En revisión | 03-03 | [bitacora-03-04](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-04.md), [cierre](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-cierre.md) |
| 04-01 | Medición de la línea base de producción | 04 | En revisión | 03-04 | [bitacora-04-01](../10_epicas/epica-04-seo-rendimiento/bitacoras/bitacora-04-01.md) |
| 04-02 | Open Graph y metadatos completos por idioma | 04 | En revisión | 03-04 | [bitacora-04-02](../10_epicas/epica-04-seo-rendimiento/bitacoras/bitacora-04-02.md) |
| 04-03 | Datos estructurados | 04 | En revisión | 03-04 | [bitacora-04-03](../10_epicas/epica-04-seo-rendimiento/bitacoras/bitacora-04-03.md) |
| 04-04 | Ajustes de rendimiento | 04 | En revisión | 03-04 | [bitacora-04-04](../10_epicas/epica-04-seo-rendimiento/bitacoras/bitacora-04-04.md) |
| 04-05 | Cobertura de Search Console y verificación final | 04 | Pendiente | 04-02, 04-03, 04-04 | — |

## 2. Épicas cerradas

Una fila por épica cerrada, con enlace a su bitácora de cierre.

| Épica | Nombre | Cerrada | Bitácora de cierre |
| :---- | :----- | :------ | :----------------- |
| 00 | Línea base | 2026-12-14 | — (sin bitácora: ver [definicion-epica-00.md](../10_epicas/epica-00-linea-base/definicion-epica-00.md)) |

## 3. Backlog

Lo comprometido que falta construir, ordenado por prioridad. Un elemento asignado a una iteración muestra su número; al cerrar la iteración se actualizan su fila y las de este backlog. Los terminados se quedan al final hasta que su épica se cierra; entonces pasan a `registro-archivo.md`.

| Prioridad | Elemento | Tipo | Especificación | Iteración | Estado |
| :-------- | :------- | :--- | :------------- | :-------- | :----- |
| 1 | Proyecto Astro con PNPM endurecido y archivo de bloqueo versionado (AUD-01-001) | Técnico | — | 01-01 | En revisión |
| 2 | Tokens de `DESIGN.md` con el modo oscuro rojo (AUD-01-002) | Corrección | — | 01-02 | En revisión |
| 3 | Fuentes autoalojadas y layout con `<main>`, enlace de salto y metadatos básicos (AUD-01-003, AUD-01-006, AUD-01-007) | Técnico | — | 01-02 | En revisión |
| 4 | Imágenes maestras con `astro:assets` y original fuera del repositorio (AUD-01-003, AUD-01-004, AUD-01-011) | Técnico | — | 01-03 | En revisión |
| 5 | Componentes de navegación, hero, intro y pie (AUD-01-010) | Funcionalidad | — | 01-04 | En revisión |
| 6 | Sellos de lugares con contenido en el HTML (AUD-01-005) | Funcionalidad | spec-sellos-de-lugares | 01-05 | En revisión |
| 7 | Cultura, Gastronomía y postal sin textos de maqueta (AUD-01-005, AUD-01-009) | Funcionalidad | spec-formulario-contacto | 01-06 | En revisión |
| 8 | Paridad visual y retiro del `index.html` monolítico | Técnico | — | 01-07 | En revisión |
| 8b | Corrección: el encabezado de la postal y el timbre de la intro tomaban tokens de espaciado como ancho | Corrección | — | — | En revisión |
| 8c | Corrección: firma del autor del pie en una píldora roja y con espacio antes del enlace | Corrección | — | — | En revisión |
| 9 | Despliegue en Cloudflare Workers con vistas previas por rama | Técnico | — | 02-01 | En revisión |
| 10 | Dominio `turismovaldivia.cl` y redirección 301 desde `www` | Técnico | — | 02-02 | En revisión |
| 11 | Reenvío de `contacto@turismovaldivia.cl` | Técnico | — | 02-03 | En revisión |
| 12 | Envío real del formulario de contacto (AUD-01-008) | Funcionalidad | spec-formulario-contacto | 02-04 | En revisión |
| 13 | Cloudflare Web Analytics, sitemap, `robots.txt` y Search Console | Técnico | — | 02-05 | En revisión |
| 14 | Sitio bilingüe: inglés de Estados Unidos en todas las páginas publicadas | Funcionalidad | — | 03-01 a 03-04 | En revisión |
| 15 | SEO completo: Open Graph, datos estructurados, `hreflang` en el sitemap (AUD-01-006; `hreflang` en 03-04, Open Graph en 04-02, datos estructurados en 04-03) | Mejora | — | 03-04, 04-02, 04-03 | En revisión |
| 16 | PageSpeed 100 en móvil y escritorio, medido en producción (100 en las cuatro categorías en `/` y `/en/`, ver bitacora-04-01) | Mejora | — | 04-01, 04-05 | En revisión |
| 16b | Ajustar `sizes` de las fotos de los sellos: en móvil se descargan más grandes que su columna (ahorro estimado de 58 KiB) | Mejora | — | 04-04 | En revisión |
| 17 | Sección Turismo con una página y una galería por ámbito | Funcionalidad | spec-galeria (por escribir) | Épica 05 | Pendiente |
| 18 | Páginas de Cultura, Gastronomía y Contacto | Funcionalidad | — | Épica 06 | Pendiente |
| 19 | Islas interactivas con React, con presupuesto de rendimiento | Funcionalidad | — | Épica 07 | Pendiente |
| 20 | Planificador de viaje de pago con acceso privado | Funcionalidad | — | Épica 08 | Pendiente |

## 4. Datos pendientes del cliente

Mientras falten, se usa `PENDIENTE_CLIENTE` donde corresponda. Una regla de negocio sin confirmar vive aquí como «Regla de negocio candidata: …» hasta que el desarrollador la incorpore a `reglas-de-negocio.md`; ninguna regla sin confirmar entra a ese archivo.

| Dato | Hallazgo | Necesario para | Estado |
| :--- | :------- | :------------- | :----- |
| Dirección, horario, teléfono y correo de la oficina de turismo de Valdivia que el sitio recomendará | AUD-01-009 | 01-06 | Pendiente |
| Confirmar los datos de la línea base: tiempos de vuelo y bus, «capital cervecera de Chile», recorridos de Kunstmann, especies del Santuario Río Cruces | — | 01-05, 01-06 | Pendiente |
| Lista definitiva de ámbitos de Turismo y lugares de cada uno | — | Épica 05 | Pendiente |
| Selección de fotografías para cada ámbito de Turismo (las de la página de inicio ya están en `src/assets/`) | — | Épica 05 | Pendiente |
| Regla de negocio candidata: el planificador de viaje cuesta alrededor de $5.000 CLP | — | Épica 08 | Pendiente |
| Regla de negocio candidata: el planificador se entrega en una sección privada del sitio, con acceso por token o clave | — | Épica 08 | Pendiente |

## 5. Decisiones por tomar

Decisiones del desarrollador que bloquean o condicionan trabajo. Mientras falten, se usa `PENDIENTE_DESARROLLADOR`.

| Tema | RDA o hallazgo | Responsable |
| :--- | :------------- | :---------- |
| Aceptar la protección de PNPM y fijar la antigüedad mínima de las versiones (aplicada la sugerencia de 7 días en 01-01) | RDA-004 | Desarrollador |
| Versión de Node LTS para `.nvmrc` (aplicada la 26, LTS activa, en 01-01) | RDA-004 | Desarrollador |
| Aplicar en `DESIGN.md` la propuesta P-005 (píldora de la firma del pie), pedida el 2026-12-21 | Corrección de 01-04 | Desarrollador |
| Revisar los textos en inglés (`src/i18n/en.ts` y las diez entradas de `src/content/*/en/`) | RDA-005 | Desarrollador |
| Marcar como `Terminada` las iteraciones de las Épicas 01, 02 y 03 que acepta (pidió avanzar con la Épica 03 sin hacerlo) | Épicas 01 a 03 | Desarrollador |
| Confirmar que Search Console marque el sitemap como «Correcto» y que «Responder» en la postal proponga el correo de la persona | 02-05, 02-04 | Desarrollador |
| Dónde se respaldan los originales de las fotografías y tamaño de las maestras (las maestras quedaron en WebP de 2560 px; respaldar `Valdivia.jpg` y las seis fotos antes del commit de 01-03) | RDA-006 | Desarrollador |
| Reescribir o no el historial de Git para quitar `Valdivia.jpg` | RDA-006 | Desarrollador |
| Token del snippet de Web Analytics (se define como variable de compilación `PUBLIC_CF_WEB_ANALYTICS_TOKEN` en Workers Builds; no hace falta compartirlo) | RDA-008 | Desarrollador |
| Recordar o no la elección de modo claro u oscuro entre páginas | AUD-01-012 | Desarrollador |
| Aprobar la meta descripción de la página de inicio (texto en `src/i18n/es.ts`) | 01-02 | Desarrollador |
| Aprobar los textos alternativos de las fotos de los cinco sellos de Turismo | 01-05, spec-sellos-de-lugares | Desarrollador |
| ¿Otra foto para la estampilla de Cultura? Hoy usa el recorte de la bandera de la foto principal | 01-03, 01-06 | Desarrollador |
| ¿El sello de Cultura muestra «UACh» con la «h» minúscula? Hoy se ve «UACH» por la transformación a mayúsculas | 01-07, `DESIGN.md` | Desarrollador |
| Revisión visual con Playwright MCP de la Épica 01 (lista en la bitácora 01-07) | Épica 01 | Desarrollador |
| Licencia del código y condiciones de uso de fotos y marca | — | Desarrollador |
| Metas numéricas de visitas y mensajes | — | Desarrollador |
| Adoptar o no Prettier como formato obligatorio | — | Desarrollador |
| Cómo se lanza Playwright MCP en `.mcp.json` (propuesto: `pnpm dlx @playwright/mcp@0.0.86`; en Windows puede requerir `cmd /c`) | RDA-009 | Desarrollador |
| Diseño de la galería de fotos | `DESIGN.md`, Épica 05 | Desarrollador |
| Guía de estilo de los textos (largo, cifras, mención de negocios) | `DESIGN.md` | Desarrollador |
| ¿Al elegir un sello en móvil, la página se desplaza hasta la ficha? | spec-sellos-de-lugares | Desarrollador |

## 6. Propuestas fuera de alcance

Ideas detectadas durante el trabajo que no forman parte de lo comprometido, incluidos los documentos nuevos que un agente crea necesarios (nunca se crean sin aprobación). El agente las anota y sigue con su iteración; no las implementa. Si se aprueba una, pasa al backlog con una fila de historial.

| Propuesta | Origen | Fecha |
| :-------- | :----- | :---- |
| Pruebas automatizadas de los scripts de la página (sellos, menú, modo y formulario). En 01-07 se probaron con jsdom fuera del repositorio; versionarlas exige una dependencia de desarrollo (RDA-001) | 01-07 | 2026-12-20 |
| Cerrar el menú móvil con la tecla Escape y devolver el foco al botón | 01-04 | 2026-12-20 |
| Migrar a `@astrojs/cloudflare` 15, que reemplaza `wrangler.jsonc` por `cloudflare.config.ts` y la CLI `cf`. Exige una RDA y cambiar `AGENTS.md` (documento protegido) | 02-01 | 2026-12-20 |
| Cabeceras de seguridad en `public/_headers` (HSTS, protección contra clickjacking, COOP y una CSP que permita Web Analytics y Turnstile), que PageSpeed sugiere en «Confianza y seguridad» sin restar puntos | 04-01 | 2026-12-21 |

## 7. Historial

Una fila por cambio, en una sola línea, con enlace a la bitácora que tiene el detalle. Nada se borra: si un cambio queda sin efecto, se agrega una fila que lo dice. Cuando el historial pasa de 50 filas, las más antiguas se mueven a `registro-archivo.md`.

| Fecha | Cambio |
| :---- | :----- |
| 2026-12-14 | Creación de la documentación del proyecto: nivel mediano, línea base (Épica 00) y 8 épicas previstas; 12 iteraciones detalladas en las Épicas 01 y 02. |
| 2026-12-14 | Auditoría 01 de la línea base: 12 hallazgos (3 Altos, 6 Medios, 3 Bajos), en [auditoria-01.md](auditorias/auditoria-01.md). |
| 2026-12-20 | 01-01 en revisión: proyecto Astro 7 con Tailwind v4 y PNPM 12, lockfile versionado; ver [bitacora-01-01](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-01.md). |
| 2026-12-20 | 01-02 en revisión: tokens de `DESIGN.md`, fuentes autoalojadas y layout base; ver [bitacora-01-02](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-02.md). |
| 2026-12-20 | 01-03 en revisión: maestras WebP de la página de inicio en `src/assets/` y `static/` retirado; ver [bitacora-01-03](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-03.md). |
| 2026-12-20 | 01-04 en revisión: navegación, hero, intro y pie como componentes; ver [bitacora-01-04](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-04.md). |
| 2026-12-20 | 01-05 en revisión: colección `lugares` y sección Turismo en el HTML; ver [bitacora-01-05](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-05.md). |
| 2026-12-20 | 01-06 en revisión: Cultura, Gastronomía y postal con validación; ver [bitacora-01-06](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-06.md). |
| 2026-12-20 | 01-07 en revisión: paridad revisada en el código, peso medido e `index.html` retirado; ver [bitacora-01-07](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-07.md). |
| 2026-12-20 | Cierre de la Épica 01 en revisión y revisión de la Épica 02 sin cambios de alcance; ver [bitacora-01-cierre](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-cierre.md). |
| 2026-12-20 | Propuestas P-001 (nombres de los tokens) y P-002 (fotos en los sellos) sobre `DESIGN.md`, en [propuestas-documentos-protegidos.md](propuestas-documentos-protegidos.md). |
| 2026-12-20 | Índice de auditoría: hallazgos de la Auditoría 01 cerrados en la Épica 01 y su iteración corregida donde no coincidía con las iteraciones. |
| 2026-12-20 | 02-01 en revisión: adaptador de Cloudflare 14.4.11, `wrangler.jsonc` y `noindex` fuera del dominio oficial; falta la evidencia de Cloudflare; ver [bitacora-02-01](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-01.md). |
| 2026-12-20 | 02-01: el desarrollador desplegó `main` en `workers.dev` y la rama `prueba/vista-previa`; registro con Node 26.15.1, PNPM 12.29.0 e instalación congelada; faltan los `curl`. |
| 2026-12-20 | 02-02 en revisión: `turismovaldivia.cl` declarado como dominio del Worker en `wrangler.jsonc` y pasos de NIC Chile y Cloudflare; ver [bitacora-02-02](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-02.md). |
| 2026-12-20 | 02-01: evidencia de producción completa (`workers.dev` y vista previa con 200 y `noindex`); ver [bitacora-02-01-produccion](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-01-produccion.md). |
| 2026-12-20 | Corrección de la Épica 01: `max-w-encabezado` y `w-timbre` tomaban `--spacing-*`; ahora usan `--container-*`; ver [bitacora-01-06-correccion](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-06-correccion.md). |
| 2026-12-20 | 02-02: evidencia de producción completa (`turismovaldivia.cl` 200 sin `noindex`, HTTP y `www` en un 301); ver [bitacora-02-02-produccion](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-02-produccion.md). |
| 2026-12-20 | Decisiones del desarrollador: sin catch-all en `contacto@`, límites de 100, 254 y 2000 caracteres y Turnstile en el formulario (RDA-011, P-003); `spec-formulario-contacto.md` pasa a Aprobada. |
| 2026-12-20 | 02-04 en revisión: `/api/contacto` con validación compartida, campo trampa, Turnstile y envío por `send_email`; páginas sin JavaScript; ver [bitacora-02-04](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-04.md). |
| 2026-12-20 | 02-04 en producción: el formulario rechazaba la verificación porque los secretos se crearon como variables de compilación; se indicó moverlos al Worker y se agregó el registro de la causa en `src/lib/turnstile.ts`. |
| 2026-12-20 | 02-04: la postal llega a la bandeja del desarrollador con los secretos en el Worker; ver [bitacora-02-04-produccion](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-04-produccion.md). |
| 2026-12-20 | P-003 aplicada por el desarrollador en `AGENTS.md` (c88427f); el ZIP de corrección de 02-04 la había revertido y el ZIP de 02-05 la restituye. |
| 2026-12-20 | 02-05 en revisión: snippet de Web Analytics solo en `turismovaldivia.cl` con token por variable de compilación, `@astrojs/sitemap` y `robots.txt`; ver [bitacora-02-05](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-05.md). |
| 2026-12-21 | 02-03 en revisión: regla de `contacto@` activa, sin catch-all, y correo de prueba recibido según el desarrollador; ver [bitacora-02-03](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-03.md). |
| 2026-12-21 | 02-05 en producción: snippet publicado, 10 visitas en Web Analytics, Search Console verificado y PageSpeed 100 en móvil y escritorio; ver [bitacora-02-05-produccion](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-05-produccion.md). |
| 2026-12-21 | Cierre de la Épica 02 en revisión y propuesta de las iteraciones de la Épica 03, a la espera de aprobación; ver [bitacora-02-cierre](../10_epicas/epica-02-publicacion-cloudflare/bitacoras/bitacora-02-cierre.md). |
| 2026-12-21 | El desarrollador aprobó la propuesta de la Épica 03 y RDA-005 (rutas en inglés, redacción del agente con su revisión, selector «EN» / «ES»): iteraciones 03-01 a 03-04 generadas y propuesta P-004 sobre `DESIGN.md`. |
| 2026-12-21 | Corrección de 01-04: la firma «Felipe Cuevas Dev» del pie va en una píldora roja (`--red`) y con espacio antes del enlace; P-005 sobre `DESIGN.md`; ver [bitacora-01-04-correccion](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-04-correccion.md). |
| 2026-12-21 | 03-01 en revisión: idioma `en` en Astro, diccionario en inglés con el tipo de `es.ts` y tabla de rutas traducidas; ver [bitacora-03-01](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-01.md). |
| 2026-12-21 | 03-02 en revisión: `/en/` con colecciones en inglés, selector «EN» / «ES» y paridad de colecciones; ver [bitacora-03-02](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-02.md). |
| 2026-12-21 | 03-03 en revisión: postal en inglés, páginas `/en/contact/` y campo `idioma` validado en `/api/contacto`; ver [bitacora-03-03](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-03.md). |
| 2026-12-21 | 03-04 en revisión: `hreflang`, sitemap bilingüe y control de paridad de páginas; ver [bitacora-03-04](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-04.md). |
| 2026-12-21 | Cierre de la Épica 03 en revisión y propuesta de las iteraciones de la Épica 04, a la espera de aprobación; ver [bitacora-03-cierre](../10_epicas/epica-03-sitio-bilingue/bitacoras/bitacora-03-cierre.md). |
| 2026-12-21 | El desarrollador aprobó la propuesta de la Épica 04 con la línea base en la bitácora (sin `linea-base-produccion.md`): iteraciones 04-01 a 04-05 generadas. |
| 2026-12-21 | 04-03 en revisión: JSON-LD `WebSite` y `TouristDestination` por idioma; ver [bitacora-04-03](../10_epicas/epica-04-seo-rendimiento/bitacoras/bitacora-04-03.md). |
| 2026-12-21 | 04-04 en revisión: `sizes` de los sellos según su columna en móvil; el CSS sigue en archivo; ver [bitacora-04-04](../10_epicas/epica-04-seo-rendimiento/bitacoras/bitacora-04-04.md). |
| 2026-12-21 | 04-02 en revisión: Open Graph y `twitter:card` por idioma con la foto del hero (elegida por el desarrollador) a 1200×630; ver [bitacora-04-02](../10_epicas/epica-04-seo-rendimiento/bitacoras/bitacora-04-02.md). |
| 2026-12-21 | 04-01 en revisión: PageSpeed 100 en las cuatro categorías en `/` y `/en/`, Core Web Vitals «Good» salvo una visita con CLS 0,156 en `#cultura`, sitemap «Correcto»; ver [bitacora-04-01](../10_epicas/epica-04-seo-rendimiento/bitacoras/bitacora-04-01.md). |
