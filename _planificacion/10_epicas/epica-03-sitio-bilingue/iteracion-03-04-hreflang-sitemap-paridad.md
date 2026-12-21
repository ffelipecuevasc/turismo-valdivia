# Iteración 03-04 · `hreflang`, sitemap bilingüe y control de paridad

- **Épica:** 03 · Sitio bilingüe
- **Estado:** En revisión
- **Rama sugerida:** iteracion/03-04-hreflang-sitemap-paridad
- **Depende de:** 03-03
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-005
- **Hallazgos que cierra:** parte de AUD-01-006 (`hreflang`)

## Objetivo

Que los buscadores relacionen cada página con su par en el otro idioma, y que la compilación falle si una página publicada no tiene su par.

## Alcance y entregables

- En `BaseLayout.astro`: `<link rel="alternate" hreflang>` con `es-CL`, `en-US` y `x-default` (hacia español) en cada página indexable, con URL absolutas del ayudante de rutas.
- `@astrojs/sitemap` con su opción `i18n` (`es` → `es-CL`, `en` → `en-US`): cada URL del sitemap lista sus alternativas.
- Control de paridad en la compilación: una integración local de pocas líneas en el hook `astro:build:done` compara las páginas de cada idioma con la tabla de rutas y falla si falta un par.
- Paso para el desarrollador: reenviar el sitemap en Search Console si no se actualiza solo.

## Plan técnico

- No hace falta otra dependencia: la opción `i18n` ya está en `@astrojs/sitemap` 3.7.8.
- Las páginas con `noindex` (resultados del formulario) no llevan `hreflang` y siguen fuera del sitemap.
- La integración de paridad vive en `src/integraciones/` (o en el mismo `astro.config.mjs` si cabe en menos de 30 líneas).

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Agregar `hreflang` al layout.
3. Configurar la opción `i18n` del sitemap.
4. Escribir el control de paridad y probarlo quitando una página.
5. Compilar y revisar `sitemap-0.xml` y el `head` de las dos páginas.
6. Escribir la bitácora y el cierre de la Épica 03 con la propuesta de la siguiente.

## Tareas del desarrollador

1. Tras el despliegue, entregar `curl -s https://turismovaldivia.cl/sitemap-0.xml` y la captura de Search Console con el sitemap «Correcto».
2. Medir PageSpeed Insights de `/` y `/en/` en móvil y escritorio.

## Criterios de aceptación

- [x] `/` y `/en/` tienen tres `hreflang` (`es-CL`, `en-US`, `x-default`) con URL absolutas recíprocas.
- [x] `sitemap-0.xml` lista `/` y `/en/`, cada una con sus `xhtml:link` alternativos, y ninguna página del formulario.
- [x] Quitar `src/pages/en/index.astro` hace fallar la compilación con un mensaje que nombra la ruta faltante (se prueba y se revierte).
- [x] `pnpm build` y `pnpm astro check` sin errores.
- [ ] La bitácora de cierre registra PageSpeed de las dos páginas (evidencia del desarrollador).

## Fuera de alcance

- Open Graph y datos estructurados (Épica 04).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Evidencia de Search Console y PageSpeed después del despliegue.
