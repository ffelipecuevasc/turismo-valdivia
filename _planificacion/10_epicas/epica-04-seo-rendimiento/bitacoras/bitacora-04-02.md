# Bitácora 04-02 · Open Graph y metadatos completos por idioma

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/04-02-open-graph`
- **Estado final:** En revisión

## Resumen

`/` y `/en/` llevan Open Graph y `twitter:card` en su idioma, con la foto del atardecer del hero que eligió el desarrollador, recortada en la compilación a 1200×630 en JPEG. Las páginas de resultado del formulario no llevan estas etiquetas.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/layouts/BaseLayout.astro` | `getImage` de la foto del hero (1200×630, `fit: 'cover'`, JPEG calidad 80) y las etiquetas `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:locale`, `og:locale:alternate`, `og:image` con tipo, ancho, alto y texto alternativo, y `twitter:card` |

## Verificación

- `/`: `og:locale` `es_CL` con alternativa `en_US`, título y descripción en español, `og:url` `https://turismovaldivia.cl/`.
- `/en/`: `og:locale` `en_US` con alternativa `es_CL`, textos en inglés, `og:url` `https://turismovaldivia.cl/en/`.
- `og:image` apunta a `https://turismovaldivia.cl/_astro/hero.….jpeg`: el archivo mide 1200×630 (cabecera JPEG leída) y pesa 122 990 bytes.
- Las cuatro páginas del formulario no tienen etiquetas `og:` ni `twitter:`.
- `pnpm build` y `pnpm astro check`: sin errores; las 32 pruebas de Node y las 13 de jsdom siguen pasando.

## Diferencias entre lo planificado y lo encontrado

- El texto alternativo no necesitó claves nuevas: `hero.imagenAlt` ya existe en los dos idiomas y describe la misma foto.

## No se pudo verificar

- La tarjeta en un depurador de redes (Facebook, LinkedIn o similar): necesita la página publicada.

## Revisión

- **Resultado frente al objetivo:** cumplido en el código.
- **Qué aprendimos:** `getImage` con `fit: 'cover'` genera la tarjeta sin dependencias.
- **Qué cambia para lo que sigue:** las páginas de las Épicas 05 y 06 pueden pasar su propia foto al layout si se agrega una propiedad.

## Commit sugerido

`Épica 4 - Iteración 04-02: Open Graph y twitter:card por idioma con la foto del hero a 1200×630`
