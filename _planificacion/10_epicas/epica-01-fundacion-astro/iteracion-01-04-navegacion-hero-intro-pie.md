# Iteración 01-04 · Navegación, hero, intro y pie de página

- **Épica:** 01 · Fundación en Astro
- **Estado:** En revisión
- **Rama sugerida:** iteracion/01-04-navegacion-hero-intro-pie
- **Depende de:** 01-02, 01-03
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-002, RDA-010
- **Hallazgos que cierra:** AUD-01-010

## Objetivo

Reconstruir como componentes Astro la navegación, el hero, la intro y el pie de página de la línea base, con el diseño de `DESIGN.md` y sus textos desde el diccionario.

## Punto de partida

- `index.html`: `header.nav` (bandera en máscara SVG escrita dos veces en línea, enlaces, botón de modo, botón de menú, botón «Planifica tu viaje»), `section#inicio`, `section.intro` (matasellos SVG animado y tres datos) y `footer.foot`.
- El comportamiento de la navegación está en el `<script>` final: fondo sólido al pasar el 75 % del alto de la ventana, menú desplegable bajo 980 px, `aria-current` en la sección visible y cambio de modo.

## Alcance y entregables

- `src/components/Navegacion.astro`, `Hero.astro`, `Intro.astro`, `Matasellos.astro` y `PiePagina.astro`.
- Un `<script>` de Astro por componente interactivo (navegación y matasellos), sin dependencias.
- La bandera del menú desde `src/assets/marca/bandera-valdivia.svg`, una sola vez.
- Textos en `src/i18n/es.ts`.

## Contenido aprobado (copiar tal cual)

- Los textos visibles de estas cuatro secciones en `index.html` (titular, subtítulo, bajada, botones, coordenadas, datos de la intro, lema y créditos del pie), sin cambios.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Crear `Navegacion.astro` con el menú móvil, el botón de modo y la marca de sección activa.
3. Crear `Hero.astro` con `ImagenHero.astro`, el degradado, el borde dentado inferior y los botones.
4. Crear `Matasellos.astro` (SVG reutilizable) e `Intro.astro` con su animación de entrada y el respeto a `prefers-reduced-motion`.
5. Crear `PiePagina.astro`.
6. Pasar los textos a `src/i18n/es.ts` y armar `src/pages/index.astro` con las cuatro piezas.
7. Revisar con Playwright en 360 px y 1440 px, claro y oscuro: menú abierto y cerrado, navegación sólida tras desplazarse, foco con teclado.
8. Escribir la bitácora y actualizar el registro y el índice de auditoría.

## Criterios de aceptación

- [ ] `pnpm build` y `pnpm astro check` sin errores.
- [ ] Los colores, tamaños y estados de navegación, hero, intro y pie coinciden con `DESIGN.md` (secciones 3.3, 5 y 6), comprobado con capturas y `getComputedStyle` en los dos modos.
- [ ] Bajo 980 px el menú se abre y cierra con el botón, `aria-expanded` cambia y el foco es visible en cada enlace.
- [ ] Con `prefers-reduced-motion: reduce` (emulado en Playwright) el matasellos aparece sin animación.
- [ ] La ruta de la bandera aparece una sola vez en el HTML y el CSS compilados.
- [ ] `git grep` no encuentra texto visible fijo en `src/components/` fuera de los diccionarios.

## Fuera de alcance

- Turismo, Cultura, Gastronomía y Contacto (01-05 y 01-06).
- El selector de idioma (Épica 03).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Ninguno.
