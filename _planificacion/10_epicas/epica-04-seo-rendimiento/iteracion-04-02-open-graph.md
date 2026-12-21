# Iteración 04-02 · Open Graph y metadatos completos por idioma

- **Épica:** 04 · SEO y rendimiento 100
- **Estado:** En revisión
- **Rama sugerida:** iteracion/04-02-open-graph
- **Depende de:** 03-04
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-005, RDA-006
- **Hallazgos que cierra:** parte de AUD-01-006 (Open Graph)

## Objetivo

Que al compartir `/` o `/en/` en redes y mensajería se vea una tarjeta con título, descripción e imagen en el idioma de la página.

## Alcance y entregables

- En `BaseLayout.astro`: `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:locale` y `og:locale:alternate`, `og:image` con `og:image:width`, `og:image:height` y `og:image:alt`, y `twitter:card` `summary_large_image`.
- Imagen de 1200×630 en JPEG generada en la compilación con `astro:assets` a partir de la foto que elija el desarrollador, con URL absoluta.
- Texto alternativo de la imagen en los dos diccionarios (se reutiliza `hero.imagenAlt`, que ya existe en los dos).
- Las páginas con `noindex` no llevan Open Graph.

## Decisiones del desarrollador

- 2026-12-21: la foto para compartir es el atardecer del hero (`src/assets/inicio/hero.webp`).

## Plan técnico

- `getImage` de `astro:assets` con `width: 1200`, `height: 630`, `fit: 'cover'` y `format: 'jpeg'`: sin dependencias nuevas.
- Los textos salen de `meta.titulo` y `meta.descripcion` de cada idioma.

## Tareas

1. Confirmar con el desarrollador la foto para compartir.
2. Agregar el texto alternativo a `es.ts` y `en.ts`.
3. Generar la imagen y agregar las etiquetas al layout.
4. Compilar y comprobar las etiquetas y la imagen de 1200×630 en `dist/`.
5. Escribir la bitácora.

## Tareas del desarrollador

1. Elegir la foto para compartir.
2. Tras el despliegue, comprobar la tarjeta con el depurador de una red (por ejemplo, el de Facebook o LinkedIn) en `/` y `/en/` y entregar las capturas.

## Criterios de aceptación

- [x] `/` y `/en/` tienen las etiquetas `og:*` y `twitter:card`, con `og:locale` `es_CL` y `en_US` y su alternativa.
- [x] `og:image` apunta a una URL absoluta de `https://turismovaldivia.cl` y el archivo mide 1200×630.
- [x] Las páginas del formulario no tienen `og:*`.
- [x] `pnpm build` y `pnpm astro check` sin errores.

## Fuera de alcance

- Imágenes distintas por sección.

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- La foto para compartir.
