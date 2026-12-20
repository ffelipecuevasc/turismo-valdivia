# Bitácora 01-06 (corrección) · Ancho del encabezado de la postal y del timbre de la intro

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `correccion/ancho-encabezado-postal`
- **Estado final:** En revisión

## Resumen

El desarrollador vio en producción (`workers.dev`) el encabezado «Escríbenos tu postal» con una palabra por línea. La causa es un choque de nombres en los tokens de Tailwind v4: `max-w-encabezado` tomó `--spacing-encabezado` (56 px como máximo) en vez de `--container-encabezado` (720 px). El mismo choque achicaba el timbre de la intro: `w-timbre` tomó `--spacing-timbre` (44 px como máximo) en vez de `--container-timbre` (hasta 300 px). Los dos componentes ahora nombran su token de forma explícita.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/components/PostalContacto.astro` | `max-w-encabezado` → `max-w-(--container-encabezado)` |
| `src/components/Intro.astro` | `w-timbre` → `w-(--container-timbre)` |

## Verificación

- Reproducción en el CSS compilado antes del cambio: `.max-w-encabezado{max-width:var(--spacing-encabezado)}` y `.w-timbre{width:var(--spacing-timbre)}`.
- Después: `.max-w-\(--container-encabezado\){max-width:var(--container-encabezado)}` (720px) y `.w-\(--container-timbre\){width:var(--container-timbre)}` (`clamp(210px, 22vw, 300px)`).
- Búsqueda de choques en `src/styles/global.css` (un mismo nombre en dos tipos de token): solo `encabezado` y `timbre` mezclan `--spacing-*` con `--container-*`, que son los dos que comparten utilidades de ancho. Los demás nombres repetidos (`bajada`, `estampilla`, `plato`, `pie`, `postal`, `menu`, etc.) mezclan tipos que usan utilidades distintas (`text-*`, `shadow-*`, `ease-*` o variantes de pantalla), así que no chocan.
- Revisión de las clases de `dist/client/index.html`: 313 clases, todas con su regla en el CSS compilado.
- `pnpm build` y `pnpm astro check`: sin errores (24 archivos, 0 errores, 0 advertencias, 0 sugerencias).

## No se pudo verificar

- La captura en 360 px y en escritorio: el entorno del agente sigue sin navegador (intentó instalar Chromium para Playwright y la descarga falló).

## Revisión manual del desarrollador

- En la vista previa o en producción: el encabezado de la postal en dos o tres líneas anchas y el timbre de la intro a su tamaño (entre 210 y 300 px de ancho).

## Decisiones tomadas

- Se usó la sintaxis de variable de Tailwind v4 (`max-w-(--container-…)`) en vez de renombrar los tokens, para no cambiar los nombres que fijó P-001 en `DESIGN.md`.

## Revisión

- **Resultado frente al objetivo:** corregido en el código; falta la comprobación visual.
- **Qué aprendimos:** en Tailwind v4, `max-w-*` y `w-*` buscan primero en `--spacing-*` y después en `--container-*`; un nombre repetido en los dos toma el de espaciado sin avisar. Revisar el CSS compilado no basta si no se compara el valor con lo que pide `DESIGN.md`.
- **Qué cambia para lo que sigue:** antes de crear un token con un nombre que ya existe en otro tipo, comprobar qué utilidades comparten.

## Commit sugerido

`Corrección: el encabezado de la postal y el timbre de la intro usan sus tokens de ancho y no los de espaciado`
