# Bitácora 04-03 · Datos estructurados

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/04-03-datos-estructurados`
- **Estado final:** En revisión

## Resumen

`/` y `/en/` llevan un bloque JSON-LD con un `@graph` de dos nodos: `WebSite` (nombre, URL, idioma y descripción) y `TouristDestination` (Valdivia, su descripción, coordenadas, región y los cinco lugares como `TouristAttraction`). Todo sale del diccionario y de las colecciones del idioma de la página, así que no se duplica ningún texto. No hay tipos que presenten el sitio como organismo oficial.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/components/DatosEstructurados.astro` | Nuevo: arma el JSON-LD y escapa `<` |
| `src/components/PaginaInicio.astro` | Agrega el componente en el `head` |
| `src/i18n/es.ts`, `en.ts` | `meta.sitio`: «Turismo Valdivia» |

## Verificación

- El JSON de `dist/client/index.html` y `en/index.html` se lee sin errores: `WebSite` y `TouristDestination`, idioma `es-CL` o `en-US`, URL `https://turismovaldivia.cl/` o `/en/`, cinco atracciones con el nombre del idioma («Costanera y muelle» y «Waterfront and pier»).
- Las páginas del formulario no tienen JSON-LD.
- Coordenadas: −39,8167 y −73,2333, las mismas del hero (39°49′ S, 73°14′ O).
- `pnpm build` y `pnpm astro check` (45 archivos): sin errores.

## No se pudo verificar

- La prueba de resultados enriquecidos de Google y el validador de schema.org necesitan la página publicada (evidencia del desarrollador).

## Revisión

- **Resultado frente al objetivo:** cumplido en el código.
- **Qué aprendimos:** reutilizar las colecciones mantiene los datos estructurados al día sin trabajo extra.
- **Qué cambia para lo que sigue:** las páginas de las Épicas 05 y 06 suman sus propios nodos.

## Commit sugerido

`Épica 4 - Iteración 04-03: datos estructurados WebSite y TouristDestination por idioma en la página de inicio`
