# Bitácora 01-04 (corrección) · Firma del autor en el pie de página

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `correccion/firma-pie`
- **Estado final:** En revisión

## Resumen

El desarrollador vio en producción «Desarrollado porFelipe Cuevas Dev»: Astro elimina el salto de línea entre el texto y el enlace, así que no quedaba espacio, y la firma tenía poca presencia. Pidió que «Felipe Cuevas Dev» vaya dentro de una píldora con relleno rojo de la paleta. Ahora el texto y la píldora están separados por un espacio fijo de 8 px, y la píldora usa `--red` (`#dc0000` en ambos modos) con texto blanco.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/components/PiePagina.astro` | Firma en un contenedor `inline-flex` con `gap-2` y enlace en píldora: `rounded-full bg-red text-white`, `min-h-7`, `px-3.5`, sombra `shadow-pildora` y `hover:bg-red-hover` con transición de 0,25 s |
| `src/styles/global.css` | Token `--shadow-pildora` (sombra suave rojiza) |
| `_planificacion/00_producto/propuestas-documentos-protegidos.md` | P-005: cambios de `DESIGN.md` para documentar la píldora |

## Verificación

- `pnpm build`: el CSS compilado tiene `.bg-red`, `.text-white`, `hover:bg-red-hover`, `.rounded-full`, `.min-h-7` (28 px) y `.shadow-pildora`.
- Contraste del texto blanco sobre `#dc0000`: 5,2:1 (cumple AA para texto normal). En modo oscuro la píldora se distingue del fondo del pie (`#560303`).
- El anillo de foco global (`--acc`) sigue visible en la píldora en los dos modos.

## No se pudo verificar

- La captura en 360 px y escritorio, claro y oscuro: el entorno del agente no tiene navegador. Queda en la revisión visual del desarrollador.

## Revisión

- **Resultado frente al objetivo:** cumplido en el código; falta la revisión visual.
- **Qué aprendimos:** en Astro, el espacio entre un texto y un elemento en líneas distintas no está garantizado; la separación se fija con `gap`.
- **Qué cambia para lo que sigue:** la firma también aparece en `/en/` desde la Épica 03, con el texto «Developed by».

## Commit sugerido

`Épica 1 - Corrección 01-04: firma del autor del pie en una píldora roja de la paleta y espacio fijo entre texto y enlace`
