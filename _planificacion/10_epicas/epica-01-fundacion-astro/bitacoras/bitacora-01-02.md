# Bitácora 01-02 · Tokens de diseño, fuentes autoalojadas y layout base

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (entrega en ZIP). Rama sugerida: `iteracion/01-02-tokens-fuentes-layout`
- **Estado final:** En revisión

## Resumen

Se extrajeron las siete fuentes WOFF2 de `index.html` a `public/fonts/`, se escribieron los tokens de `DESIGN.md` en `@theme` (con el modo oscuro rojo de RDA-010 mediante `light-dark()`), los valores fijos de los objetos de papel, la escala tipográfica, el espaciado, los puntos de quiebre y el movimiento. Se creó `BaseLayout.astro` con los metadatos básicos, el enlace de salto y `<main>`, el diccionario `src/i18n/es.ts` con su función de lectura y el ícono SVG de la bandera.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `public/fonts/*.woff2` | Nuevos: 7 archivos (Big Shoulders Display 600, 800 y 900; Schibsted Grotesk 400, 500, 600 y 700) |
| `src/styles/global.css` | `@font-face`, tokens en `@theme`, reglas globales y utilidades propias (`contenedor`, `papel`, `perforado`, botones) |
| `src/i18n/es.ts` | Nuevo: textos de interfaz en español de Chile |
| `src/i18n/index.ts` | Nuevo: `textos()`, `codigoIdioma()`, `idiomaDe()` y `completar()` |
| `src/layouts/BaseLayout.astro` | Nuevo |
| `public/favicon.svg` | Nuevo: la silueta de la bandera en `#dc0000` |
| `src/pages/index.astro` | Usa el layout con un texto de prueba |

## Verificación

- Extracción de fuentes con un script de un solo uso (no versionado): los siete archivos empiezan con la firma `wOF2`. Pesos: 14 016 a 14 596 bytes (Big Shoulders) y 24 344 a 25 220 bytes (Schibsted).
- `pnpm build` sin errores ni advertencias; `pnpm astro check`: 0 errores, 0 advertencias, 0 sugerencias.
- HTML compilado: `lang="es-CL"`, `<link rel="canonical" href="https://turismovaldivia.cl/">`, meta descripción, un solo `<main id="contenido">` y el enlace «Saltar al contenido» como primer elemento enfocable del `body`.
- CSS compilado: `--color-paper:light-dark(#fff,#450000)` y `body{background-color:var(--color-paper)}`; en modo claro resuelve a blanco y en oscuro a `#450000`, según el `color-scheme` de `:root` y `data-theme`.
- Recursos externos: el HTML solo tiene dos URL absolutas, la canónica y el enlace del pie a felipecuevas.dev (navegación, no un recurso); el CSS no tiene `url()` externas. Las fuentes salen de `/fonts/`.
- `grep -rnE '#[0-9a-fA-F]{3,8}\b' src` fuera de `global.css`: sin coincidencias en código (la silueta de la bandera se dejó con `fill="currentColor"` en 01-03).

## Criterios de aceptación

- [x] `pnpm build` y `pnpm astro check` sin errores.
- [ ] `getComputedStyle(document.body).backgroundColor` en claro y oscuro: no se pudo medir en un navegador. El CSS compilado lleva los valores correctos (ver «Verificación»).
- [ ] La pestaña de red de Playwright no muestra dominios externos: no se pudo medir en un navegador. El análisis del HTML y el CSS compilados no encuentra recursos externos.
- [x] Un solo `<main>`, enlace de salto como primer enfocable, `lang="es-CL"`, canonical `https://turismovaldivia.cl/` y meta descripción (lectura de `dist/index.html`).
- [x] Ningún color hexadecimal en `src/` fuera de `src/styles/global.css`.

## Diferencias entre lo planificado y lo encontrado

- La iteración cita «`DESIGN.md`, sección 3.1 y 3.2» para los tokens; en el `DESIGN.md` actual los tokens están en las secciones 2.1 y 2.2.
- Tailwind CSS v4 exige un prefijo por tipo de token: `--paper` se escribe `--color-paper` (utilidad `bg-paper`), la curva `--ease` es `--ease-postal` y las familias son `--font-disp` y `--font-sans`. Se propuso ajustar el texto de `DESIGN.md` en P-001 de `propuestas-documentos-protegidos.md`.
- Los tokens predeterminados de color y de puntos de quiebre de Tailwind se anularon (`--color-*: initial`, `--breakpoint-*: initial`), para que solo existan los del diseño.
- Los puntos de quiebre de `DESIGN.md` son «≤ N px» y Tailwind trabaja con anchos mínimos: se definieron con el primer ancho que ya no cumple la condición (761, 821, 861, 901, 981 y 1001 px).
- El texto de las clases se analiza solo dentro de `src/` (`source("../")`): sin esa línea, Tailwind generaba reglas para palabras de `index.html` y de la documentación.

## No se pudo verificar

- La revisión con Playwright en claro y oscuro (`browser_emulate_media`): el entorno del agente no tiene navegador. Ver la bitácora 01-07.

## Revisión manual del desarrollador

- Con Playwright MCP: `getComputedStyle(document.body).backgroundColor` debe dar `rgb(255, 255, 255)` en claro y `rgb(69, 0, 0)` en oscuro, y `browser_network_requests` no debe mostrar dominios externos.

## Decisiones tomadas

- Meta descripción propuesta a partir de la bajada del hero: «Valdivia, la Perla del Sur: ríos que se cruzan en bote, fuertes coloniales frente al Pacífico, cerveza con herencia alemana y selva valdiviana.» (143 caracteres). Queda para aprobación del desarrollador (registro, sección 5).
- El modo elegido no se recuerda entre páginas (AUD-01-012 sigue pendiente). La página no fija `data-theme` al cargar: manda la preferencia del sistema hasta que la persona usa el botón.
- Las fuentes se precargan con rutas fijas (`/fonts/...`) y no con importaciones de Vite, para que no se dupliquen con un nombre con hash.

## Pendientes y riesgos

- Aprobar la meta descripción.

## Revisión

- **Resultado frente al objetivo:** cumplido en código; la medición en navegador queda pendiente.
- **Qué aprendimos:** con `light-dark()` y `color-scheme` un objeto de papel puede fijar sus colores en ambos modos solo redefiniendo sus variables.
- **Qué cambia para lo que sigue:** nada.

## Commit sugerido

`Épica 1 - Iteración 01-02: agrega los tokens de DESIGN.md en @theme con el modo oscuro rojo, las fuentes autoalojadas y el layout base`
