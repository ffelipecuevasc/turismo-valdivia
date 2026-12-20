# Bitácora 01-05 · Sección Turismo: sellos de lugares y ficha

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (entrega en ZIP). Rama sugerida: `iteracion/01-05-turismo-sellos`
- **Estado final:** En revisión

## Resumen

Los cinco lugares viven en la colección `lugares` (`src/content/lugares/es/`, un YAML por lugar) con su esquema validado en la compilación. Cada sello lleva la fotografía de su lugar (maestras de 01-03). La sección «Lugares para timbrar» renderiza los cinco sellos y las cinco fichas en el HTML; con JavaScript solo se ve la ficha del sello elegido. Se quitó la nota de ilustraciones provisorias (AUD-01-009).

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/content.config.ts` | Nuevo: colección `lugares` (nombre, valor facial, etiqueta, descripción, consejo, orden, destacado e imagen con texto alternativo, o ilustración si no hay foto) |
| `src/content/lugares/es/*.yaml` | Nuevos: costanera, mercado, niebla, kunstmann y cruces, con el texto de `index.html` y su foto |
| `src/components/turismo/IlustracionLugar.astro` | Nuevo: pez, cañón, jarra y cisne, para un lugar que no tenga foto |
| `src/components/turismo/SelloLugar.astro` | Nuevo |
| `src/components/turismo/FichaLugar.astro` | Nuevo |
| `src/components/turismo/SeccionTurismo.astro` | Nuevo, con el script de selección |
| `src/i18n/es.ts` | Encabezado de la sección, etiqueta del grupo, «Consejo:» y texto de la marca |

## Verificación

- `pnpm build` y `pnpm astro check`: sin errores, advertencias ni sugerencias.
- HTML compilado: los cinco lugares con nombre, valor, etiqueta, descripción y consejo completos (comparación de cada campo de los YAML con el texto de `dist/index.html`).
- Pruebas con jsdom sobre el HTML compilado (ver bitácora 01-04): 5 sellos y 5 fichas; al cargar, solo el primero con `aria-pressed="true"` y su ficha activa; clic en cada uno de los cinco sellos deja exactamente uno presionado y su ficha activa; el foco se queda en el sello; las cinco fichas están dentro de la región `aria-live="polite"`; la marca muestra «20 DIC 2026» el día de la prueba.
- Campo faltante: al quitar `consejo` de `niebla.yaml`, `pnpm build` falló con `InvalidContentEntryDataError … consejo: Required`; un lugar con imagen e ilustración a la vez falló con «Cada lugar lleva una imagen o una ilustración, y no las dos». Ambos cambios se revirtieron y la compilación volvió a pasar.
- Script de la sección en `dist/index.html`: 423 bytes, 275 bytes con gzip.
- Fotos de los sellos: AVIF y WebP en 320, 480, 640 y 960 px, con carga diferida. Con el `sizes` de cada sello, una pantalla de 360 px elige la de 480 px para el destacado (15 157 bytes en AVIF) y la de 320 px para los demás (7 281 a 12 284 bytes).

## Criterios de aceptación

- [x] CA-01: el HTML compilado contiene, para cada lugar, su sello y su ficha completa.
- [x] CA-02: con JavaScript, al cargar solo la ficha del primer lugar está activa y su sello tiene `aria-pressed="true"` (jsdom). La ocultación de las demás la hace CSS con `@media (scripting: enabled)`.
- [x] CA-03: clic en cualquier sello deja uno solo con `aria-pressed="true"` y muestra su ficha (jsdom). Enter y Espacio activan el `button` de forma nativa; no se probaron con teclado real.
- [x] CA-04: la ficha está en una región `aria-live="polite"` y el foco se queda en el sello (jsdom).
- [x] CA-05: la marca muestra la fecha en formato `D MMM AAAA`, mes en mayúsculas y en español (jsdom).
- [ ] CA-06: con `prefers-reduced-motion: reduce` no hay animaciones: lo cubre la regla global de `global.css`; falta emularlo en Playwright.
- [ ] CA-07: dos columnas con el destacado a lo ancho y la ficha debajo en 360 px; tres columnas y ficha fija en escritorio: está en las clases (`grid-cols-2`, `col-span-2`, `turismo:grid-cols-3`, `turismo:sticky`); falta la captura.
- [x] `pnpm build` y `pnpm astro check` sin errores; un campo faltante hace fallar la compilación.
- [x] El script de la sección pesa menos de 2 KB comprimido (275 bytes).

## Diferencias entre lo planificado y lo encontrado

- `spec-sellos-de-lugares.md` sigue en `Borrador`: el desarrollador no la ha aprobado. Se implementó a su pedido y no pasa a `Vigente` hasta que la apruebe y se completen CA-06 y CA-07. Se corrigió en la especificación la referencia de CA-07 a «`DESIGN.md`, sección 10», que en realidad es la sección 4.
- Los cinco sellos llevan foto, no solo el destacado: el esquema acepta una imagen con su texto alternativo o, si un lugar no tiene foto, una ilustración (nunca las dos). Se actualizó la restricción de la especificación que hablaba solo de la foto del destacado. `DESIGN.md` todavía describe los sellos con ilustración: ver la propuesta P-002.
- Los textos alternativos de las cinco fotos describen lo que se ve y quedan para aprobación del desarrollador. En móvil el sello destacado se ve en 4:3 y en escritorio ocupa dos filas, así que su `sizes` es distinto al de los demás.
- En la línea base la sombra de los sellos no se veía: estaba en el mismo elemento que la máscara de perforación, que la recortaba. Ahora la sombra va en el botón y la máscara en el papel, como pide `DESIGN.md`.
- La fecha de la marca la escribe `Matasellos.astro` (01-04), compartido con la postal.

## No se pudo verificar

- CA-06 y CA-07 en un navegador, y Enter y Espacio con teclado real.

## Revisión manual del desarrollador

- Con Playwright MCP: Tab hasta los sellos y Enter o Espacio en cada uno; `browser_emulate_media` con movimiento reducido; capturas en 360 px y 1440 px, claro y oscuro (sellos y ficha siguen en papel blanco).

## Decisiones tomadas

- Contenido en YAML (un archivo por lugar): son datos estructurados sin cuerpo de texto. La descripción va en el esquema para que su falta haga fallar la compilación.
- Al elegir un sello en móvil la página no se desplaza hasta la ficha, como en la línea base (la pregunta abierta de la especificación sigue en el registro).

## Pendientes y riesgos

- Aprobar `spec-sellos-de-lugares.md` y los textos alternativos de las cinco fotos.
- Confirmar los textos de los lugares (registro, sección 4).

## Revisión

- **Resultado frente al objetivo:** cumplido; el contenido de Turismo está en el HTML y la selección funciona en las pruebas.
- **Qué aprendimos:** con `@media (scripting: enabled)` la mejora progresiva no necesita esconder contenido con JavaScript ni muestra un parpadeo al cargar.
- **Qué cambia para lo que sigue:** nada.

## Commit sugerido

`Épica 1 - Iteración 01-05: agrega la colección lugares y la sección Turismo con sellos fotográficos y fichas en el HTML compilado`
