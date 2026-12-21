# Bitácora 03-04 · hreflang, sitemap bilingüe y control de paridad

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/03-04-hreflang-sitemap-paridad`
- **Estado final:** En revisión

## Resumen

`/` y `/en/` declaran sus alternativas `hreflang` (`es-CL`, `en-US` y `x-default` hacia el español) con URL absolutas. El sitemap lista las dos páginas con sus `xhtml:link` alternativos, con la opción `i18n` de `@astrojs/sitemap` y sin dependencias nuevas. Una integración local en `astro.config.mjs` hace fallar la compilación si una página no está en la tabla de rutas o le falta su par. Las páginas de resultado del formulario declaran `noindex` desde el layout y no llevan `hreflang`.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/layouts/BaseLayout.astro` | `hreflang` en las páginas indexables y nueva propiedad `indexar` (`false`: `noindex` y sin `hreflang`) |
| `src/components/ResultadoEnviado.astro`, `ResultadoError.astro` | Usan `indexar={false}` en vez de su propio `<meta name="robots">` |
| `src/lib/paridad.ts` | `problemasDePaginas` |
| `astro.config.mjs` | Integración `paridad-de-idiomas` (hook `astro:build:done`) y opción `i18n` del sitemap |

## Verificación

- `dist/client/index.html` y `en/index.html`: los tres `link rel="alternate"` recíprocos.
- `sitemap-0.xml`: `/` y `/en/`, cada una con dos `xhtml:link`; ninguna página del formulario.
- Sin `src/pages/en/index.astro`, la compilación falla con «Páginas sin su par en el otro idioma: falta /en/ (inicio, en)»; se restituyó.
- Pruebas con `node --test`: 3 nuevas de paridad (colecciones y páginas). En total, 32 de 32 pruebas de Node y 13 de 13 de jsdom.
- `pnpm build` y `pnpm astro check` (44 archivos): sin errores.

## Criterios de aceptación

- [x] Tres `hreflang` recíprocos en `/` y `/en/`.
- [x] Sitemap con alternativas y sin páginas del formulario.
- [x] Quitar `/en/` hace fallar la compilación con la ruta faltante.
- [x] Compilación y `astro check` sin errores.
- [ ] PageSpeed de `/` y `/en/` (evidencia del desarrollador después del despliegue).

## Diferencias entre lo planificado y lo encontrado

- La integración cabe en `astro.config.mjs` (menos de 20 líneas) y la lógica vive en `src/lib/paridad.ts`, que se prueba aparte; no hizo falta `src/integraciones/`.
- `x-default` apunta al español, como dice RDA-005.

## Revisión

- **Resultado frente al objetivo:** cumplido en el código; faltan Search Console y PageSpeed después del despliegue.
- **Qué aprendimos:** el sitemap empareja las páginas por su ruta sin prefijo, así que las rutas traducidas del formulario no podrían emparejarse; como no se indexan, no importa.
- **Qué cambia para lo que sigue:** una página nueva debe entrar primero a la tabla de rutas, o la compilación falla.

## Commit sugerido

`Épica 3 - Iteración 03-04: hreflang recíproco, sitemap bilingüe y control de paridad de páginas en la compilación`
