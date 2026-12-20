# Bitácora 01-07 · Paridad con `DESIGN.md` y retiro de la línea base

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (entrega en ZIP). Rama sugerida: `iteracion/01-07-paridad-retiro-linea-base`
- **Estado final:** En revisión

## Resumen

Se revisó la página en Astro contra `DESIGN.md`, sección por sección, leyendo el código y el CSS compilado, y se corrigieron las diferencias que eran errores. Se midió el peso de lo que sirve la vista previa local y se eliminó `index.html`. La revisión con capturas de Playwright no se pudo hacer porque el entorno del agente no tiene navegador: queda como revisión del desarrollador, con la lista exacta de qué mirar.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `index.html` | Eliminado (línea base de 958 438 bytes) |
| `src/styles/global.css` | `papel` vuelve a declarar `color`; animación del timbre con `rotate` y `scale` |
| `src/components/Navegacion.astro` | El botón «Planifica tu viaje» se oculta con `max-menu:hidden` |
| `src/components/Hero.astro` | `aria-labelledby` hacia el `h1` |
| `src/components/turismo/SelloLugar.astro`, `SeccionCultura.astro`, `PostalContacto.astro` | Fotos con `<Picture>` en AVIF y WebP (antes `<Image>`, que solo genera WebP) y `fallbackFormat="webp"` |

## Verificación

- `pnpm build` desde cero (sin `dist/` ni `.astro/`): código 0 y ninguna advertencia. `pnpm astro check`: 22 archivos, 0 errores, 0 advertencias, 0 sugerencias.
- Pruebas de comportamiento con jsdom sobre el HTML final: 39 de 39 correctas (sellos, fechas, navegación, menú, modo, timbre y formulario). Los scripts de la página corrieron sin errores en esas pruebas.
- Todas las clases del HTML compilado tienen su regla en el CSS compilado (313 clases revisadas, 0 sin regla).
- Las fotos de los sellos, de Cultura y de la postal cargan en diferido y no forman parte del primer pantallazo.
- Peso servido por `pnpm preview --port 4331` (medido con `curl`, sin compresión y con gzip):

| Recurso | Sin compresión | Con gzip |
| :------ | -------------: | -------: |
| HTML de la página | 46 581 B | 10 435 B |
| CSS | 37 802 B | 8 514 B |
| Fuentes precargadas (Schibsted 400 y Big Shoulders 900) | 38 360 B | 38 360 B |
| Hero AVIF de 1600 px (el que corresponde a 360 × 800 px) | 81 180 B | 81 180 B |
| **Primer pantallazo en 360 px** | **203 923 B** | **138 489 B** |
| Hero AVIF de 1920 px (el que corresponde a 1440 × 900 px) | 103 605 B | 103 605 B |
| **Primer pantallazo en 1440 px** | **226 348 B** | **160 914 B** |

- Frente a la línea base: el HTML pasa de 958 438 a 46 581 bytes (95 % menos) y la página ya no descarga todas las imágenes y fuentes antes de mostrar algo.
- La elección de la variante del hero en cada ancho se calculó a partir de `srcset` y `sizes`; no se midió en un navegador.

## Paridad con `DESIGN.md`

| Sección | Resultado |
| :------ | :-------- |
| 1. Concepto visual | Cumple en código: objetos de papel con la utilidad `papel` (blancos en ambos modos), perforación, matasellos y postal. |
| 2. Color | Corregido: tokens de `DESIGN.md` con el modo oscuro rojo (la línea base usaba gris). Anillo de foco, sellos circulares de Cultura y hover del pie con `--acc`; timbre, «en bote» y bandera de la barra fija con `--redt`. Corregido también el texto heredado dentro de los objetos de papel, que en modo oscuro habría quedado blanco sobre blanco. |
| 3. Tipografía | Cumple en código: dos familias autoalojadas, solo dos precargadas, escala tipográfica completa como tokens, cifras tabulares en coordenadas, numeración y pie. |
| 4. Espaciado, retícula y forma | Cumple en código, con una diferencia registrada: márgenes de la línea base fuera de la escala de 0,25 rem se redondearon (menos de 1 px). Puntos de quiebre de 761, 821, 861, 901, 981 y 1001 px, que equivalen a los «≤ N px» del documento. |
| 5. Componentes | Corregido: la sombra de los sellos de lugar y de Gastronomía ahora se ve (en la línea base la recortaba la máscara de perforación). Diferencia registrada: «UACh» se muestra «UACH» porque el sello pasa el texto a mayúsculas con CSS, como la línea base. Selector de idioma y galería siguen `PENDIENTE_DESARROLLADOR` (fuera de esta épica). |
| 6. Iconografía | Cumple: SVG de trazo con `currentColor`, decorativos con `aria-hidden` y botones de ícono con `aria-label` desde el diccionario. |
| 7. Imágenes | Cumple: hero `100svh` con mínimo de 620 px y encuadre 50 % 42 %; sellos y estampillas en 4:5 (4:3 el destacado en móvil); AVIF y WebP con dimensiones y respaldo WebP; solo el hero con carga inmediata (1 `eager`, 7 `lazy`). Diferencia registrada: los cinco sellos llevan foto y la postal usa la vista de Valdivia desde lo alto, mientras el documento describe ilustraciones y recortes de la foto principal (propuesta P-002). |
| 8. Movimiento | Corregido: la animación del timbre se sumaba a su rotación fija (−16° en vez de −8°). Resto en código con las duraciones y la curva del documento; `prefers-reduced-motion` desactiva animaciones, transiciones y desplazamiento suave. |
| 9. Implementación de los tokens | Diferencia registrada: Tailwind v4 exige prefijos (`--color-paper`); propuesta P-001 en `propuestas-documentos-protegidos.md`. |
| 10. Voz y accesibilidad | Cumple en código: HTML semántico, `section` con `aria-labelledby` (también el hero), `nav` con `aria-label`, `aria-pressed`, `aria-controls`, `aria-live`, `aria-expanded`, `role="alert"` y `aria-invalid`. |

## Criterios de aceptación

- [x] Cada sección de `DESIGN.md` tiene su resultado en esta bitácora (revisión de código; las capturas quedan pendientes).
- [x] En 360 px, la página transfiere menos de 400 KB hasta el primer pantallazo: 203 923 bytes sin compresión (138 489 con gzip), medido recurso por recurso en la vista previa local.
- [ ] La consola de Playwright no muestra errores ni advertencias: no se pudo abrir un navegador. En jsdom los cinco scripts corrieron sin errores al usar los sellos, el menú y el formulario.
- [x] `index.html` ya no está en el árbol de trabajo y `pnpm build` sigue sin errores.

## No se pudo verificar

- Capturas de Playwright en 360, 820, 1000 y 1440 px, en claro y oscuro; navegación completa con teclado; ausencia de desbordes horizontales en 360 px (`scrollWidth`); consola del navegador. El entorno del agente no tiene navegador y no permite descargar uno.

## Revisión manual del desarrollador

Con `pnpm preview --port 4331` y Playwright MCP:

- Capturas en 360, 820, 1000 y 1440 px, claro y oscuro, comparadas con `DESIGN.md`.
- `document.documentElement.scrollWidth === innerWidth` en 360 px.
- Recorrido con Tab de toda la página: enlace de salto, menú, botones, sellos y formulario, con el foco visible.
- `browser_console_messages` vacío al cargar y al usar los sellos, el menú y el formulario.
- `browser_network_requests` en 360 y 1440 px para confirmar la variante del hero.
- Decidir si «UACh» debe verse con la «h» minúscula.

## Decisiones tomadas

- Diferencias corregidas por ser errores de implementación: las listadas como «Corregido» en la tabla.
- Diferencias registradas para que decida el desarrollador: «UACh» en mayúsculas, nombres de los tokens con prefijo (P-001), fotos en todos los sellos (P-002) y redondeo de márgenes.

## Pendientes y riesgos

- Si la revisión visual encuentra diferencias, se corrigen como `Corrección` en el backlog.

## Revisión

- **Resultado frente al objetivo:** cumplido en peso y retiro de la línea base; la paridad visual está revisada en el código y espera las capturas.
- **Qué aprendimos:** varias diferencias con la línea base eran errores escondidos de la propia maqueta (la sombra recortada, el timbre invisible sin JavaScript).
- **Qué cambia para lo que sigue:** conviene que la revisión con Playwright se haga antes de 02-01, para publicar sobre una base revisada.

## Commit sugerido

`Épica 1 - Iteración 01-07: revisa la paridad con DESIGN.md, corrige diferencias, mide el peso y retira el index.html de la línea base`
