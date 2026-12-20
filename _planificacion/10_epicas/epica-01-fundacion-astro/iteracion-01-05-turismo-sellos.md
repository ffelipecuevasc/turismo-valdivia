# Iteración 01-05 · Sección Turismo: sellos de lugares y ficha

- **Épica:** 01 · Fundación en Astro
- **Estado:** En revisión
- **Rama sugerida:** iteracion/01-05-turismo-sellos
- **Depende de:** 01-04
- **Especificación:** spec-sellos-de-lugares.md (CA-01 a CA-07)
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-002, RDA-005
- **Hallazgos que cierra:** AUD-01-005 (parte de Turismo)

## Objetivo

Que la sección «Lugares para timbrar» muestre sus cinco lugares y todas sus fichas en el HTML compilado, y que elegir un sello cambie la ficha visible con un script mínimo y accesible.

## Punto de partida

- En `index.html`, el arreglo `places` del `<script>` contiene los cinco lugares (nombre, valor facial, etiqueta, texto, consejo e imagen o ilustración) y se inserta con `innerHTML`. Las ilustraciones SVG (pez, cañón, jarra, cisne) están en el objeto `art`.
- El texto «Ilustraciones de esta vista previa: provisionales…» es de maqueta (AUD-01-009).

## Alcance y entregables

- Colección `lugares` en `src/content/lugares/es/` con un archivo por lugar y su esquema en `src/content.config.ts` (nombre, valor facial, etiqueta, descripción, consejo, imagen o ilustración, destacado, orden).
- `src/components/turismo/SelloLugar.astro`, `FichaLugar.astro`, `IlustracionLugar.astro` (para un lugar futuro que no tenga foto) y `SeccionTurismo.astro`.
- Un `<script>` de Astro que implementa la selección según la especificación.

## Contenido aprobado (copiar tal cual)

- Nombre, valor facial, etiqueta, descripción y consejo de los cinco lugares del arreglo `places` de `index.html`, y el encabezado de la sección («Lugares para timbrar» y su bajada). Se quita la nota de ilustraciones provisorias.

## Plan técnico

- Todas las fichas se renderizan en el HTML. Sin JavaScript se ven todas, una debajo de la otra; con JavaScript, solo la del sello elegido (patrón de mejora progresiva de la especificación).
- La fecha del matasellos de timbrado se calcula en el navegador, como en la línea base; mientras no carga el script, el matasellos no muestra fecha.
- Cada sello lleva la foto de su lugar (01-03) con `<Picture>` en AVIF y WebP, texto alternativo desde la colección y carga diferida. Las ilustraciones SVG de la línea base quedan solo para un lugar sin foto.
- Estándares: colección con esquema validado en la compilación; script sin dependencias; `aria-pressed`, `aria-controls` y `aria-live` según la especificación.

## Tareas

1. Proponer la rama y esperar la aprobación, y confirmar que `spec-sellos-de-lugares.md` está `Aprobada`.
2. Definir el esquema de la colección `lugares` y crear los cinco archivos con el contenido aprobado.
3. Crear `IlustracionLugar.astro` con los cuatro SVG de la línea base, para los lugares que no tengan foto.
4. Crear `SelloLugar.astro` y `FichaLugar.astro` con el diseño de `DESIGN.md` (sección 6).
5. Crear `SeccionTurismo.astro` con la hoja de sellos y las fichas, y el script de selección.
6. Revisar con Playwright: clic y teclado en cada sello, lector de cambios (`aria-live`), 360 px y 1440 px, claro y oscuro; y revisar en `dist/` que el HTML compilado ya trae los cinco sellos y las cinco fichas sin depender del script.
7. Escribir la bitácora, actualizar el registro y pasar la especificación a `Vigente` si se cumplen todos sus criterios.

## Criterios de aceptación

- [ ] CA-01 a CA-07 de `spec-sellos-de-lugares.md`.
- [ ] `pnpm build` y `pnpm astro check` sin errores; un lugar con un campo faltante hace fallar la compilación (probado y revertido).
- [ ] El script de la sección pesa menos de 2 KB comprimido en `dist/`.

## Fuera de alcance

- La galería de fotos de cada lugar (Épica 05).
- La versión en inglés de los lugares (Épica 03).

## Datos requeridos

### Del cliente

- Confirmar que los textos de los cinco lugares siguen siendo correctos (registro, sección 4). Mientras tanto se publican tal cual.

### Del desarrollador

- Aprobar `spec-sellos-de-lugares.md`.
