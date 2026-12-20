# Bitácora 01-04 · Navegación, hero, intro y pie de página

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (entrega en ZIP). Rama sugerida: `iteracion/01-04-navegacion-hero-intro-pie`
- **Estado final:** En revisión

## Resumen

La navegación, el hero, la intro (con su timbre) y el pie de página son ahora componentes Astro con utilidades de Tailwind y los textos en `src/i18n/es.ts`. La navegación tiene un `<script>` sin dependencias (fondo sólido, menú móvil, `aria-current` y cambio de modo) y el timbre otro (entrada al ser visible). La bandera sale de un único archivo SVG usado como máscara.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/components/Navegacion.astro` | Nuevo |
| `src/components/Hero.astro` | Nuevo, con `ImagenHero.astro`, el degradado y el borde dentado |
| `src/components/Matasellos.astro` | Nuevo: SVG reutilizable con tres variantes (timbre de la intro, matasellos de la postal y marca de timbrado) y el script que escribe la fecha del visitante |
| `src/components/Intro.astro` | Nuevo |
| `src/components/PiePagina.astro` | Nuevo |
| `src/i18n/es.ts` | Textos de navegación, hero, intro y pie |
| `src/styles/global.css` | Utilidades `dentado-abajo`, `dentado-ambos` y `boton-icono`; tokens de espaciado del hero |
| `src/pages/index.astro` | Arma la página con los componentes |

## Verificación

- `pnpm build` sin errores ni advertencias; `pnpm astro check`: 0 errores, 0 advertencias, 0 sugerencias.
- Pruebas de comportamiento sobre el HTML compilado con jsdom (script del agente, fuera del repositorio, que ejecuta los scripts de la página y simula `IntersectionObserver` y `matchMedia`):
  - la navegación empieza transparente y pasa a sólida al superar el 75 % del alto de la ventana;
  - el botón de menú abre y cierra el menú y cambia `aria-expanded`; elegir un enlace lo cierra;
  - `aria-current` marca el enlace de la sección visible (probado con Gastronomía) y el espía observa las cinco secciones;
  - el botón de modo cambia `data-theme`, el ícono y su `aria-label`, partiendo de un sistema claro y de uno oscuro;
  - el timbre recibe la clase `visible` al cruzar el 40 % y deja de observarse.
- Búsqueda de texto fijo en los `.astro` (texto fuera de expresiones, `<script>`, `<style>` y comentarios): ninguno.
- Trazado de la bandera (`M2720 10683…`): 0 veces en el HTML y 0 en el CSS compilados; 1 vez en `dist/_astro/bandera-valdivia.*.svg`, que la barra usa como máscara.
- Revisión del código contra `DESIGN.md` (secciones 2, 3, 4, 5 y 8): barra de 72 px, máscara de 26 × 21 px, botones de ícono de 44 px, subrayado de 2 px en el enlace activo, transición de 0,35 s, degradado del hero, dentado de 9 px cada 26 px, timbre rotado −8° y escalas tipográficas desde los tokens.

## Criterios de aceptación

- [x] `pnpm build` y `pnpm astro check` sin errores.
- [ ] Colores, tamaños y estados coinciden con `DESIGN.md`, comprobado con capturas y `getComputedStyle` en los dos modos: revisado en el código; las capturas quedan pendientes (sin navegador).
- [x] Bajo 980 px el menú se abre y cierra con el botón y `aria-expanded` cambia (jsdom). El foco visible depende de la regla global `:focus-visible` con `--acc`; su revisión visual queda pendiente.
- [ ] Con `prefers-reduced-motion: reduce` el matasellos aparece sin animación: la regla está en el CSS (el timbre solo se oculta y anima con `scripting: enabled` y `prefers-reduced-motion: no-preference`); falta emularlo en Playwright.
- [x] La ruta de la bandera aparece una sola vez en lo compilado (en el SVG de la máscara; 0 en HTML y CSS).
- [x] No hay texto visible fijo en `src/components/`.

## Diferencias entre lo planificado y lo encontrado

- La iteración cita «`DESIGN.md`, secciones 3.3, 5 y 6»; en el `DESIGN.md` actual el color es la sección 2, la tipografía la 3 y los componentes la 5.
- Donde `index.html` difiere, manda `DESIGN.md`: el timbre y «en bote» usan `--redt` (rojo `#ff2a1a` en oscuro); la bandera de la barra fija usa `--redt`; los enlaces del pie hacen hover con `--acc`; el anillo de foco usa `--acc`.
- Sin JavaScript, la línea base dejaba el timbre invisible (opacidad 0 hasta que corría el script). Ahora solo se oculta cuando el navegador ejecuta scripts (`@media (scripting: enabled)`).
- El año del pie se calcula al compilar (la línea base lo tenía escrito como 2026).
- Algunos márgenes de la línea base en `rem` no caen en la escala de espaciado de Tailwind (0,25 rem): se usó el valor más cercano, con diferencias de menos de 1 px (por ejemplo, 0,9 rem → 0,875 rem).
- La rotación del timbre animaba `transform` mientras Tailwind rota con la propiedad `rotate`, lo que habría sumado −16°. La animación usa ahora `rotate` y `scale`.

## No se pudo verificar

- Capturas en 360 px y 1440 px, claro y oscuro, y la navegación con teclado en un navegador real.

## Revisión manual del desarrollador

- Con Playwright MCP en 360 px y 1440 px, claro y oscuro: menú abierto y cerrado, barra sólida tras desplazarse, foco con Tab en cada enlace, y el timbre con `prefers-reduced-motion: reduce`.

## Decisiones tomadas

- `Matasellos.astro` reúne los tres SVG de matasellos con una variante por uso, para no repetir el script de la fecha.
- La etiqueta del botón de modo también se actualiza si cambia la preferencia del sistema mientras la página está abierta.

## Pendientes y riesgos

- Ninguno nuevo.

## Revisión

- **Resultado frente al objetivo:** cumplido en código y en comportamiento (jsdom); la revisión visual queda para el desarrollador.
- **Qué aprendimos:** las utilidades de rotación de Tailwind v4 no usan `transform`, así que una animación con `transform` se suma a ellas.
- **Qué cambia para lo que sigue:** nada.

## Commit sugerido

`Épica 1 - Iteración 01-04: reconstruye la navegación, el hero, la intro con su timbre y el pie como componentes Astro con textos del diccionario`
