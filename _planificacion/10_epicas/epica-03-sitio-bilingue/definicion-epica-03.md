# Épica 03 · Sitio bilingüe

- **Estado:** En revisión
- **Objetivo:** publicar todo el sitio existente también en inglés de Estados Unidos bajo `/en/`, con un selector de idioma y la misma calidad que la versión en español de Chile.

## Alcance

1. Enrutamiento i18n de Astro con `es` por defecto sin prefijo y `en` bajo `/en/` (RDA-005).
2. Diccionario `src/i18n/en.ts` y entradas en inglés de las colecciones `lugares` y `platos`.
3. Página de inicio, formulario de contacto (textos, errores, páginas de confirmación y de error) y metadatos básicos en inglés.
4. Selector de idioma accesible que lleva a la misma página en el otro idioma.
5. `hreflang` (`es-CL`, `en-US`, `x-default`) en cada página y sitemap con las dos versiones.
6. Una comprobación automática en la compilación de que cada página y cada entrada existen en los dos idiomas.

## Fuera de alcance

- Más idiomas.
- Detectar el idioma del navegador para redirigir (descartado en RDA-005).

## Iteraciones

| Iteración | Nombre |
| :-------- | :----- |
| 03-01 | [Infraestructura i18n y diccionario en inglés](iteracion-03-01-infraestructura-i18n.md) |
| 03-02 | [Página de inicio en inglés y selector de idioma](iteracion-03-02-inicio-ingles-selector.md) |
| 03-03 | [Formulario de contacto en inglés](iteracion-03-03-formulario-ingles.md) |
| 03-04 | [`hreflang`, sitemap bilingüe y control de paridad](iteracion-03-04-hreflang-sitemap-paridad.md) |

El selector pasó de 03-01 a 03-02 en la revisión al cierre de la Épica 02 (aprobada el 2026-12-21): antes de que exista `/en/` no tiene adónde llevar.

## Decisiones de la épica

- RDA-005 `Aceptada` el 2026-12-21: rutas `/en/`, `/en/contact/sent/` y `/en/contact/error/`; el agente redacta el inglés de Estados Unidos y el desarrollador lo revisa.
- Selector de idioma: enlace de texto «EN» / «ES» en la navegación y el menú móvil (P-004 sobre `DESIGN.md`).

## Criterio de término

- Cada página publicada en español tiene su par en inglés, y la compilación falla si falta una entrada en algún idioma.
- Playwright con `locale` en inglés y en español recorre la página de inicio y el formulario sin textos en el idioma equivocado.
- El sitemap lista las dos versiones de cada página con sus alternativas `hreflang`.

## Cierre

Al cerrar la épica se escribe `bitacoras/bitacora-03-cierre.md`, con la revisión al cierre. Aquí solo se enlaza.

- **Bitácora de cierre:** [bitacora-03-cierre](bitacoras/bitacora-03-cierre.md)
