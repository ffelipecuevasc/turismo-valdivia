# Bitácora 03-02 · Página de inicio en inglés y selector de idioma

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/03-02-inicio-ingles-selector`
- **Estado final:** En revisión

## Resumen

`/en/` publica la página de inicio completa en inglés, con los cinco lugares y los cinco platos traducidos y sus textos alternativos. La página de inicio pasó a un componente común (`PaginaInicio.astro`) que usan `/` y `/en/`. El selector «EN» / «ES» es el último enlace de la navegación (en escritorio, después de las secciones; en móvil, al final del menú), como dice `DESIGN.md` con P-004. La compilación falla si una entrada de una colección no tiene su par.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/content/lugares/en/*.yaml`, `src/content/platos/en/*.yaml` | Nuevos: diez entradas en inglés con el mismo nombre de archivo y las mismas imágenes (PENDIENTE_DESARROLLADOR: revisar los textos) |
| `src/lib/paridad.ts` | Nuevo: `faltantesPorIdioma` y `exigirParidad` |
| `src/lib/colecciones.ts` | Nuevo: `entradasDe(coleccion, idioma)` ordena y exige la paridad |
| `SeccionTurismo.astro`, `SeccionGastronomia.astro` | Leen las colecciones con `entradasDe` |
| `src/components/PaginaInicio.astro` | Nuevo: la página de inicio común |
| `src/pages/index.astro`, `src/pages/en/index.astro` | Usan `PaginaInicio` |
| `src/components/Navegacion.astro` | Selector de idioma con `hreflang`, `lang` y etiqueta en el idioma de destino |
| `src/i18n/es.ts`, `en.ts` | `navegacion.cambiarIdioma` |

## Verificación

- `dist/client/en/index.html`: `lang="en-US"`, canonical `https://turismovaldivia.cl/en/`, selector a `/` con `hreflang="es-CL"`; en `/`, selector a `/en/` con `hreflang="en-US"`.
- Sin `en/kuchen.yaml`, la compilación falla con «La colección «platos» no tiene estas entradas: en/kuchen (RDA-005)»; se restituyó.
- jsdom (fuera del repositorio): 10 textos testigo de cada idioma, ninguno en la página del otro.
- Peso: `/en/` 52 402 bytes y `/` 52 745 bytes (−0,7 %).
- `pnpm build` y `pnpm astro check` sin errores.

## Criterios de aceptación

- [x] `/en/` con `lang` y canonical propios.
- [x] Una entrada faltante hace fallar la compilación.
- [x] El selector lleva a la misma página en el otro idioma.
- [x] Sin textos del otro idioma (jsdom).
- [x] Peso dentro del ±10 %.
- [x] Compilación y `astro check` sin errores.

## Diferencias entre lo planificado y lo encontrado

- El selector es un enlace dentro del mismo `<nav>`; el script de la sección visible solo marca los enlaces cuyo `href` es un ancla, así que no le afecta.
- «Mercado Fluvial», «Crudos», «Kuchen», «Curanto en olla» y «Noche Valdiviana» quedan en español como nombres propios; las descripciones los explican.

## No se pudo verificar

- La revisión visual en 360 px y escritorio, claro y oscuro (sin navegador en el entorno del agente). Los textos en inglés tienen otro largo: revisar los sellos, la ficha y la postal.

## Revisión

- **Resultado frente al objetivo:** cumplido; falta la revisión de textos y la visual.
- **Qué aprendimos:** un componente de página común evita duplicar la página por idioma.
- **Qué cambia para lo que sigue:** 03-03 reutiliza el mismo patrón para las páginas del formulario.

## Commit sugerido

`Épica 3 - Iteración 03-02: publica /en/ con los lugares y platos en inglés, el selector EN/ES y la paridad de colecciones`
