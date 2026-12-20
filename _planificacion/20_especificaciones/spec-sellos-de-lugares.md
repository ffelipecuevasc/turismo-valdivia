# Especificación · Sellos de lugares

- **Estado:** Borrador
- **Última revisión:** 2026-12-14
- **Iteraciones:** 01-05

## Problema o necesidad

La sección «Lugares para timbrar» presenta los lugares imprescindibles como una hoja de sellos: al elegir uno, la ficha muestra su descripción y un consejo. En la línea base todo ese contenido se arma con JavaScript, así que Google no lo ve y sin JavaScript la sección queda vacía.

## Comportamiento esperado

Quien visita la página ve una hoja de sellos y, al lado (debajo en móvil), la ficha del primer lugar. Al tocar o activar con el teclado otro sello, ese sello se marca con un matasellos y la ficha cambia a la de ese lugar con una animación breve. Si JavaScript no carga, la persona ve igual los sellos y todas las fichas, una debajo de la otra.

## Requisitos funcionales

1. Los lugares salen de la colección `lugares`, en el orden que define su campo `orden`; uno de ellos puede ser el destacado (sello grande, que ocupa dos filas en escritorio).
2. Cada sello es un `button` con `aria-pressed` y `aria-controls` que apunta a su ficha.
3. Al cargar, el primer lugar está seleccionado.
4. Solo un sello está seleccionado a la vez.
5. La ficha anuncia el cambio a los lectores de pantalla (`aria-live="polite"`) sin mover el foco.
6. El matasellos de timbrado muestra la fecha del día del visitante, en el formato de la línea base (`14 DIC 2026`).

## Escenarios

- **Dado** que la página cargó, **cuando** la persona no ha tocado nada, **entonces** el primer sello está seleccionado y su ficha visible.
- **Dado** el sello «Fuerte de Niebla», **cuando** la persona lo activa con clic, Enter o Espacio, **entonces** queda `aria-pressed="true"`, los demás `false`, y la ficha muestra la etiqueta, el nombre, la descripción y el consejo del fuerte.
- **Dado** que JavaScript no se ejecuta, **cuando** la persona llega a la sección, **entonces** ve los cinco sellos y las cinco fichas completas.
- **Dado** `prefers-reduced-motion: reduce`, **cuando** cambia la ficha, **entonces** el cambio es inmediato, sin animación.

## Criterios de aceptación

- **CA-01:** El HTML compilado contiene, para cada lugar, su sello y su ficha completa (nombre, etiqueta, descripción y consejo).
- **CA-02:** Con JavaScript, al cargar solo es visible la ficha del primer lugar y su sello tiene `aria-pressed="true"`.
- **CA-03:** Activar cualquier sello con clic, Enter o Espacio muestra su ficha y deja exactamente un sello con `aria-pressed="true"`.
- **CA-04:** La ficha visible está dentro de una región con `aria-live="polite"` y el foco se queda en el sello activado.
- **CA-05:** El matasellos del sello seleccionado muestra la fecha del día en el formato `D MMM AAAA` con el mes en mayúsculas y en español.
- **CA-06:** Con `prefers-reduced-motion: reduce` no hay transiciones ni animaciones en los sellos ni en la ficha.
- **CA-07:** En 360 px la hoja tiene dos columnas, el sello destacado ocupa el ancho completo y la ficha queda debajo; en escritorio, tres columnas y ficha fija al costado (`DESIGN.md`, sección 4).

## Restricciones técnicas

- Un `<script>` de Astro sin dependencias; nada de React.
- Cada sello lleva la fotografía de su lugar, con texto alternativo desde la colección. Un lugar sin fotografía usa una ilustración SVG decorativa (`aria-hidden="true"`).
- Los textos de los lugares no se escriben en los componentes: vienen de la colección.

## Fuera de alcance

- La galería de fotos de cada lugar (Épica 05) y la versión en inglés (Épica 03).
- Enlazar cada sello a la página de su ámbito (se define al crear las páginas de Turismo).

## Preguntas abiertas

- ¿Al elegir un sello en móvil la página debería desplazarse hasta la ficha? La línea base no lo hace. PENDIENTE_DESARROLLADOR.
