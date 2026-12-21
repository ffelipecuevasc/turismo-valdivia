# Iteración 03-02 · Página de inicio en inglés y selector de idioma

- **Épica:** 03 · Sitio bilingüe
- **Estado:** En revisión
- **Rama sugerida:** iteracion/03-02-inicio-ingles-selector
- **Depende de:** 03-01
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-005, RDA-006
- **Hallazgos que cierra:** —

## Objetivo

Publicar `/en/` con las mismas secciones que la página de inicio en español, con los lugares y los platos en inglés, y un selector de idioma que lleva a la misma página en el otro idioma.

## Alcance y entregables

- `src/pages/en/index.astro`, que reutiliza los componentes de la página en español.
- Entradas en inglés de las colecciones: `src/content/lugares/en/*.yaml` y `src/content/platos/en/*.yaml`, con el mismo nombre de archivo que su par en español (las imágenes se comparten; los textos alternativos se traducen).
- Comprobación al cargar las colecciones: la compilación falla si una entrada en un idioma no tiene su par en el otro.
- Selector de idioma: enlace de texto «EN» / «ES» en la navegación de escritorio y en el menú móvil, con `hreflang` y `lang` en el enlace, que lleva a la ruta traducida de la página actual (ayudante de 03-01).
- `lang="en-US"` en `<html>` y canonical propio en `/en/`.

## Decisiones del desarrollador

- 2026-12-21: el selector es un enlace de texto «EN» / «ES» en la navegación y en el menú móvil, con los tokens de `DESIGN.md` (propuesta P-004 sobre `DESIGN.md`, aceptada, pendiente de aplicar).

## Plan técnico

- El filtro de idioma de las colecciones (`id.startsWith(\`${idioma}/\`)`) ya existe; se agrega una función compartida que lee una colección en un idioma y verifica que los dos idiomas tengan los mismos identificadores.
- El selector es un `<a>` sin JavaScript. En la navegación fija hereda los colores de los enlaces; el área táctil mide al menos 44 px.
- El texto del selector y su etiqueta accesible («Ver en español» / «View in English») salen del diccionario.
- Pruebas del HTML compilado con jsdom fuera del repositorio: `/en/` sin textos en español y `/` sin textos en inglés (con una lista de palabras testigo).

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Redactar las cinco entradas de `lugares` y las cinco de `platos` en inglés.
3. Agregar la comprobación de pares a la lectura de colecciones.
4. Crear `src/pages/en/index.astro`.
5. Agregar el selector a `Navegacion.astro` y al menú móvil.
6. Compilar, probar con jsdom y medir el peso de las dos páginas.
7. Escribir la bitácora con la lista de revisión visual para el desarrollador.

## Tareas del desarrollador

1. Revisar los textos en inglés de las colecciones antes del commit.
2. Tras el despliegue, recorrer `https://turismovaldivia.cl/en/` en 360 px y escritorio, claro y oscuro, y usar el selector en los dos sentidos.

## Criterios de aceptación

- [x] `dist/client/en/index.html` existe, con `lang="en-US"` y canonical `https://turismovaldivia.cl/en/`.
- [x] Borrar un YAML de `en/` hace fallar la compilación (se prueba y se revierte).
- [x] En `/` el selector apunta a `/en/` y en `/en/` apunta a `/`, en la navegación y en el menú móvil.
- [x] jsdom: ninguna palabra testigo del otro idioma en cada página.
- [x] El HTML de `/en/` pesa como el de `/` (± 10 %).
- [x] `pnpm build` y `pnpm astro check` sin errores.

## Riesgos

- Los textos en inglés son más cortos o más largos y pueden mover el diseño de los sellos y la postal: se revisa en la lista visual.

## Fuera de alcance

- El formulario en inglés (03-03) y `hreflang` (03-04).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Revisión de los textos en inglés y la revisión visual después del despliegue.
