# Bitácora 01-03 · Imágenes maestras y flujo con `astro:assets`

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (entrega en ZIP). Rama sugerida: `iteracion/01-03-imagenes-maestras`
- **Estado final:** En revisión

## Resumen

Se generaron las maestras WebP de la página de inicio: el hero desde el original de 5504 × 3072 px, las cinco fotos de los lugares de Turismo y la vista de Valdivia para la postal, todas con 2560 px en el lado largo, en sRGB y sin metadatos. El recorte de la bandera se extrajo de `index.html` y se pasó a WebP. `ImagenHero.astro` sirve el hero con `<Picture>` en AVIF y WebP, y `static/` salió del árbol de trabajo.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/assets/inicio/hero.webp` | Nuevo: 2560 × 1429 px, 402 332 bytes |
| `src/assets/lugares/costanera.webp` | Nuevo: 1920 × 2560 px, 647 376 bytes |
| `src/assets/lugares/mercado.webp` | Nuevo: 1920 × 2560 px, 694 650 bytes |
| `src/assets/lugares/niebla.webp` | Nuevo: 1920 × 2560 px, 774 500 bytes |
| `src/assets/lugares/kunstmann.webp` | Nuevo: 1920 × 2560 px, 1 077 338 bytes |
| `src/assets/lugares/cruces.webp` | Nuevo: 1920 × 2560 px, 926 850 bytes |
| `src/assets/inicio/valdivia.webp` | Nuevo: 1920 × 2560 px, 848 504 bytes (estampilla de la postal) |
| `src/assets/inicio/bandera.webp` | Nuevo: recorte de 560 × 684 px, 32 156 bytes (estampilla de Cultura) |
| `src/assets/marca/bandera-valdivia.svg` | Copia de `static/img/bandera_valdivia.svg` |
| `src/components/ImagenHero.astro` | Nuevo |
| `static/` | Eliminado del árbol de trabajo |

## Verificación

- Maestras generadas con Sharp (la librería que Astro usa), con un script de un solo uso no versionado: WebP calidad 85, `effort` 6 y submuestreo de color inteligente, convertidas a sRGB. `sharp().metadata()` no encuentra EXIF, ICC ni XMP en ninguna; los originales tampoco tenían datos GPS (revisado con Pillow).
- `pnpm build`: genera 5 variantes AVIF del hero (640 a 1920 px de ancho: 19 066, 36 722, 58 366, 81 180 y 103 605 bytes) y 5 WebP, y variantes AVIF y WebP de las otras siete fotos.
- `dist/_astro/` no contiene ningún JPEG ni PNG: el respaldo de cada `<img>` también es WebP (`fallbackFormat="webp"`).
- `<img>` del hero compilado: `width="2560"`, `height="1429"`, `sizes="max(100vw, 179svh)"`, `alt`, `loading="eager"`, `fetchpriority="high"` y `decoding="async"`.
- `grep -rn "static/" src`: sin referencias antes de eliminar la carpeta.

## Criterios de aceptación

- [x] `pnpm build` sin errores; `dist/` contiene variantes `.avif` y `.webp` del hero.
- [ ] Peso descargado en 360 px y en 1440 px medido con `browser_network_requests`: no se pudo medir en un navegador. Según `sizes` y `srcset`, una pantalla de 360 × 800 px (densidad 1) elige la variante AVIF de 1600 px (81 180 bytes, bajo 100 KB) y una de 1440 × 900 px la de 1920 px (103 605 bytes, bajo 250 KB). Es un cálculo, no una medición.
- [x] La etiqueta `<img>` del hero tiene `width`, `height`, `sizes`, `alt`, `loading="eager"` y `fetchpriority="high"`.
- [x] Las maestras miden 2560 px en el lado largo (salvo el recorte de la bandera, que conserva su tamaño) y no tienen metadatos GPS.
- [ ] `git ls-files static/` vacío: depende del commit del desarrollador (en el ZIP, `static/` ya no existe).

## Diferencias entre lo planificado y lo encontrado

- El hero cubre toda la ventana (`object-fit: cover`), así que en una pantalla vertical se muestra más ancho que la ventana: `sizes="max(100vw, 179svh)"` pide una variante que no se vea borrosa en el celular (179 es la proporción 2560 / 1429). Las variantes llegan hasta 1920 px para no descargar la maestra completa en escritorio.
- Con una maestra WebP, Astro usa PNG como respaldo de `<img>` si no se le indica otro formato. Se fijó `fallbackFormat="webp"` en las cuatro fotos de la página.
- La silueta de la bandera quedó con `fill="currentColor"` en vez de `#d52b1e`: se usa como máscara, así que el color no cambia nada y `src/` queda sin colores hexadecimales.

## No se pudo verificar

- Los pesos reales descargados por un navegador en 360 y 1440 px (sin navegador en el entorno del agente).

## Revisión manual del desarrollador

- Con Playwright MCP: `browser_network_requests` en 360 px y 1440 px, para confirmar qué variante del hero se descarga y su peso.

## Decisiones tomadas

- Maestras en WebP calidad 85 y 2560 px en el lado largo, como sugiere RDA-006: dejan margen para las galerías de la Épica 05 y suman 5,4 MB en `src/assets/`.
- Las fotos verticales de los lugares se guardan completas: el recorte a 4:5 (o 4:3 en el sello destacado en móvil) lo hace `object-fit: cover`.

## Pendientes y riesgos

- RDA-006 sigue `Propuesta`. Antes de hacer commit, el desarrollador debe guardar `Valdivia.jpg` y las seis fotos originales en su respaldo: el repositorio solo guarda las maestras y `Valdivia.jpg` queda únicamente en el historial de Git.
- Reescribir el historial para quitar el original sigue siendo decisión del desarrollador.

## Revisión

- **Resultado frente al objetivo:** cumplido; los pesos en navegador quedan por medir.
- **Qué aprendimos:** con una foto que cubre la pantalla, `sizes="100vw"` subestima lo que necesita un celular vertical.
- **Qué cambia para lo que sigue:** las demás fotos usan `<Picture>` en AVIF y WebP con respaldo WebP (no `<Image>`, que solo genera WebP).

## Commit sugerido

`Épica 1 - Iteración 01-03: agrega las maestras WebP de la página de inicio en src/assets con astro:assets y retira static/`
