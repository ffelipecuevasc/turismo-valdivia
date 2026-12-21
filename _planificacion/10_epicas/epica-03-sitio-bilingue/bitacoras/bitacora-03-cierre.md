# Bitácora 03 (cierre) · Cierre de la Épica 03: Sitio bilingüe

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (entrega en ZIP)
- **Estado final:** En revisión

## Resumen

El sitio existe en español de Chile (`/`) y en inglés de Estados Unidos (`/en/`): página de inicio, colecciones, postal y páginas de resultado. Un selector «EN» / «ES» lleva a la misma página en el otro idioma, cada página indexable declara `hreflang`, el sitemap lista las dos versiones y la compilación falla si falta un texto, una entrada o una página en algún idioma. No se agregó ninguna dependencia.

## Iteraciones de la épica

| Iteración | Nombre | Estado | Bitácoras |
| :-------- | :----- | :----- | :-------- |
| 03-01 | Infraestructura i18n y diccionario en inglés | En revisión | [bitacora-03-01](bitacora-03-01.md) |
| 03-02 | Página de inicio en inglés y selector de idioma | En revisión | [bitacora-03-02](bitacora-03-02.md) |
| 03-03 | Formulario de contacto en inglés | En revisión | [bitacora-03-03](bitacora-03-03.md) |
| 03-04 | `hreflang`, sitemap bilingüe y control de paridad | En revisión | [bitacora-03-04](bitacora-03-04.md) |

## Criterio de término

| Criterio | Cómo se comprobó | Resultado |
| :------- | :--------------- | :-------- |
| Cada página en español tiene su par en inglés, y la compilación falla si falta una entrada en algún idioma | `astro check` sin una clave de `en.ts`, compilación sin `en/kuchen.yaml` y sin `src/pages/en/index.astro`: las tres fallan con un mensaje que nombra lo que falta | Cumple |
| Playwright con `locale` en inglés y en español recorre la página de inicio y el formulario sin textos en el idioma equivocado | Sin navegador en el entorno del agente: jsdom con textos testigo en las dos páginas, el formulario en los dos idiomas y la vista previa local con `curl` | Cumple con jsdom; la pasada con Playwright queda para el desarrollador |
| El sitemap lista las dos versiones de cada página con sus alternativas `hreflang` | `dist/client/sitemap-0.xml` | Cumple |

## Hallazgos abiertos

| Hallazgo | Severidad | Decisión |
| :------- | :-------- | :------- |
| AUD-01-006 | Media | `hreflang` resuelto en 03-04; Open Graph y datos estructurados siguen en la Épica 04 |
| AUD-01-012 | Baja | Sigue como decisión pendiente del desarrollador |

## Decisiones del desarrollador registradas

- 2026-12-21: RDA-005 aceptada (rutas `/en/`, `/en/contact/sent/` y `/en/contact/error/`; el agente redacta el inglés y el desarrollador lo revisa; selector «EN» / «ES», P-004 aplicada en `a5c4a46`).
- 2026-12-21: el desarrollador pidió implementar la épica completa sin marcar antes como `Terminada` las iteraciones de las Épicas 01 y 02.
- 2026-12-21: la firma del pie va en una píldora roja (corrección de 01-04, P-005 por aplicar).

## Revisión al cierre

- **Resultado frente al criterio de término:** cumplido en el código. Falta la revisión de los textos en inglés, la revisión visual en los dos idiomas y la evidencia de producción (postal desde `/en/`, sitemap en Search Console y PageSpeed de `/en/`).
- **Qué aprendimos:**
  - tipar el diccionario por su forma y tener una sola tabla de rutas da casi toda la paridad sin código extra;
  - el sitemap empareja las páginas por la ruta sin prefijo, así que las rutas traducidas solo funcionan para páginas que no se indexan;
  - las anclas de las secciones conservan su `id` en los dos idiomas.
- **Qué cambia en el backlog o en las épicas siguientes:**
  - toda página nueva (Épicas 05 y 06) entra primero a `src/i18n/rutas.ts` con sus dos rutas, o la compilación falla;
  - la Épica 04 mide y mantiene el 100 en `/` y en `/en/`.

## Propuesta de la épica siguiente

La Épica 04 tiene cinco iteraciones nombradas y sin archivos de detalle. Propuesta revisada, pendiente de la aprobación del desarrollador:

| Iteración | Nombre | Objetivo | Backlog | Necesita |
| :-------- | :----- | :------- | :------ | :------- |
| 04-01 | Medición de la línea base de producción | Registrar PageSpeed y Core Web Vitals de `/` y `/en/` en móvil y escritorio, y la cobertura de Search Console | 16 | Mediciones del desarrollador; decidir dónde se registran |
| 04-02 | Open Graph y metadatos por idioma | `og:*`, `twitter:card`, `og:locale` y su alternativa, e imagen de 1200×630 por idioma generada con `astro:assets` | 15 | Qué foto usar para compartir |
| 04-03 | Datos estructurados | JSON-LD `WebSite` y `TouristDestination` por idioma, sin presentarse como organismo oficial | 15 | Ninguno |
| 04-04 | Ajustes de rendimiento | Corregir `sizes` de las fotos de los sellos y los platos (58 KiB en móvil) y revisar el CSS que bloquea el primer pintado | 16, 16b | Ninguno |
| 04-05 | Cobertura de Search Console y verificación final | Revisar páginas indexadas, `hreflang` y sitemap en Search Console, y medir de nuevo las dos páginas | 15, 16 | Evidencia del desarrollador |

**Revisión técnica del experto:**

- **La meta ya se cumple en español.** La primera medición dio 100 en las cuatro categorías, así que 04-04 deja de ser «optimizar hasta 100» y pasa a corregir lo que el informe señaló, sin tocar lo que ya funciona.
- **Sin documento nuevo, salvo que lo pidas.** La definición pide `00_producto/linea-base-produccion.md`, que no está entre los documentos permitidos y obliga a regenerar `.claude/`. Propongo registrar la línea base en la bitácora de 04-01 y en el registro, como se hizo con PageSpeed en la Épica 02; si prefieres el documento aparte, queda como propuesta sobre `AGENTS.md`.
- **Imagen para compartir sin dependencias.** `astro:assets` ya recorta y comprime la foto del hero; no hace falta una biblioteca para generar imágenes con texto.
- **Datos estructurados sobrios.** `TouristDestination` describe la ciudad, y `WebSite` el sitio. Nada de `GovernmentOrganization` ni de valoraciones.
- **Mediciones.** Siguen siendo evidencia del desarrollador; un script que consulte la API de PageSpeed exigiría una RDA y no hace falta con dos páginas.

Estado de la aprobación: aprobada por el desarrollador el 2026-12-21, con la línea base en la bitácora de 04-01. Las iteraciones 04-01 a 04-05 están generadas.

## Pendientes y riesgos

- Revisar los textos en inglés (`src/i18n/en.ts` y las diez entradas de `en/`), marcados como `PENDIENTE_DESARROLLADOR`.
- Revisión visual de `/en/` en 360 px y escritorio, claro y oscuro: los textos en inglés tienen otro largo.
- Aplicar P-005 en `DESIGN.md` (píldora de la firma del pie).
- Tras el despliegue: una postal desde `/en/`, el sitemap en Search Console y PageSpeed de `/en/`.

## Commit sugerido

`Épica 3 - Cierre: sitio bilingüe con /en/, selector EN/ES, postal en inglés, hreflang, sitemap bilingüe y paridad en la compilación`
