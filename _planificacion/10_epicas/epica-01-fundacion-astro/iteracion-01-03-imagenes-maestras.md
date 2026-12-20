# Iteración 01-03 · Imágenes maestras y flujo con `astro:assets`

- **Épica:** 01 · Fundación en Astro
- **Estado:** En revisión
- **Rama sugerida:** iteracion/01-03-imagenes-maestras
- **Depende de:** 01-01
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-006
- **Hallazgos que cierra:** AUD-01-004, AUD-01-011; parte de AUD-01-003 (imágenes)

## Objetivo

Dejar las fotografías de la página de inicio como maestras WebP livianas en `src/assets/`, servidas por `astro:assets` en AVIF y WebP con dimensiones explícitas, y sacar el original de 8,9 MB del árbol de trabajo.

## Punto de partida

- `static/img/principal/Valdivia.jpg`: original de 5504 × 3072 px y 8,9 MB.
- `index.html` embebe cinco JPEG: hero de 2200 × 1228 (el original completo, reducido), hero móvil de 1100 × 614 y tres recortes del mismo original: bandera (560 × 684), árbol a contraluz (600 × 720) y muelle (640 × 800).
- Fotografías originales del desarrollador para la página de inicio, en JPEG vertical (3468 × 4624 a 4330 × 5773 px): una por cada lugar de Turismo (`costanera.jpg`, `mercado-fluvial.jpg`, `fuerte-niebla.jpeg`, `kunstmann.jpg` y `santuario.jpg`) y una vista de Valdivia desde lo alto para la estampilla de la postal (`valdivia.jpeg`). Viven fuera del repositorio, como pide RDA-006.
- `static/img/bandera_valdivia.svg`: silueta de la bandera, usada en 01-02 para el ícono y en 01-04 para el menú.

## Alcance y entregables

- Maestras WebP de 2560 px en el lado largo, en sRGB y sin metadatos EXIF ni GPS:
  - `src/assets/inicio/hero.webp`, desde `Valdivia.jpg`;
  - `src/assets/lugares/costanera.webp`, `mercado.webp`, `niebla.webp`, `kunstmann.webp` y `cruces.webp`, desde las fotos de cada lugar;
  - `src/assets/inicio/valdivia.webp`, para la estampilla de la postal.
- `src/assets/inicio/bandera.webp`: el recorte de la bandera extraído de `index.html` (no hay otra foto para la estampilla de Cultura), en WebP sin cambiar su tamaño.
- `src/assets/marca/bandera-valdivia.svg`: la silueta, movida desde `static/img/`.
- Un componente de prueba que muestra el hero con `<Picture>` (AVIF y WebP, anchos para móvil y escritorio, `sizes`, `width` y `height`) y verifica el resultado.
- `static/` eliminado del árbol de trabajo una vez copiados sus archivos.

## Decisiones del desarrollador

- 2026-12-14: todas las fotografías son del desarrollador; los originales no se versionan (RDA-006, en estado Propuesta: esta iteración necesita que se acepte).
- 2026-12-20: las maestras se guardan en WebP, optimizadas para la web.

## Plan técnico

- Las maestras se generan con un script de un solo uso (con Sharp, la librería que Astro usa para optimizar imágenes), en WebP de calidad alta, convertidas a sRGB y sin metadatos; el script no queda en el repositorio.
- El recorte de la bandera no se regenera desde el original porque sus coordenadas no están documentadas: se usa el JPEG de `index.html`. Los recortes del muelle y del árbol ya no hacen falta, porque los reemplazan las fotos del desarrollador.
- Todas las imágenes se sirven en AVIF y WebP, también el respaldo de la etiqueta `<img>` (`fallbackFormat`), para no publicar JPEG ni PNG.
- `astro:assets` genera las variantes en la compilación; el hero móvil de la línea base ya no hace falta como archivo aparte.
- Riesgo de rendimiento: el hero es el LCP de la página. Se le da `loading="eager"` y `fetchpriority="high"`, y un ancho máximo de variante que no supere lo que necesita una pantalla de escritorio.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Generar las maestras WebP del hero y de las seis fotos (2560 px, sin EXIF) y anotar en la bitácora su peso.
3. Extraer el recorte de la bandera de `index.html` a `src/assets/inicio/`.
4. Mover `bandera_valdivia.svg` a `src/assets/marca/bandera-valdivia.svg` (consulta previa).
5. Crear `src/components/ImagenHero.astro` con `<Picture>` en AVIF y WebP, y usarlo en la página provisoria.
6. Compilar y comprobar en Playwright, en 360 px y en 1440 px, qué variante descarga cada ancho y su peso (`browser_network_requests`).
7. Eliminar `static/` del árbol de trabajo (consulta previa), después de confirmar que nada lo referencia.
8. Escribir la bitácora y actualizar el registro y el índice de auditoría.

## Tareas del desarrollador

1. Aceptar RDA-006 y guardar `Valdivia.jpg` y las seis fotos originales en su respaldo de originales.
2. Decidir si reescribe el historial de Git para quitar el original (opcional; RDA-006).

## Criterios de aceptación

- [ ] `pnpm build` sin errores; `dist/` contiene variantes `.avif` y `.webp` del hero.
- [ ] En 360 px, la imagen del hero que descarga el navegador pesa menos de 100 KB; en 1440 px, menos de 250 KB (medido con `browser_network_requests`).
- [ ] La etiqueta `<img>` del hero compilado tiene `width`, `height`, `sizes`, `alt`, `loading="eager"` y `fetchpriority="high"`.
- [ ] Las maestras de `src/assets/inicio/` y `src/assets/lugares/` miden 2560 px en el lado largo (salvo el recorte de la bandera) y no tienen metadatos GPS.
- [ ] `git ls-files static/` no devuelve nada después de la eliminación (pendiente de commit del desarrollador).

## Fuera de alcance

- Las galerías y las fotos de cada ámbito (Épica 05).
- Reescribir el historial de Git.

## Datos requeridos

### Del cliente

- Las fotografías originales de la página de inicio (ver «Punto de partida»).

### Del desarrollador

- Aceptación de RDA-006 y respaldo del original.
