# Épica 01 · Fundación en Astro

- **Estado:** En revisión
- **Objetivo:** reconstruir la página de inicio en Astro, Tailwind CSS v4 y PNPM, con el mismo diseño de `DESIGN.md`, el contenido dentro del HTML, imágenes optimizadas y una base lista para varias páginas y dos idiomas.

## Alcance

1. Proyecto Astro con TypeScript, Tailwind CSS v4 y PNPM endurecido (RDA-002, RDA-004).
2. Tokens de `DESIGN.md` en `@theme`, con el modo oscuro rojo (RDA-010), y fuentes autoalojadas.
3. Layout común con `<main>`, enlace de salto, metadatos básicos y textos de interfaz desde el diccionario en español (preparado para el inglés, RDA-005).
4. Flujo de imágenes con maestras en `src/assets/` y `astro:assets` (RDA-006).
5. Todas las secciones de la página de inicio como componentes, con el contenido en colecciones y en el HTML compilado.
6. Retiro del `index.html` monolítico una vez comprobada la paridad.

## Fuera de alcance

- Publicar el sitio, el dominio, el correo y el envío real del formulario (Épica 02).
- Las páginas en inglés (Épica 03): en esta épica solo se deja la estructura para que no haya texto fijo en los componentes.
- Open Graph completo, datos estructurados y medición en producción (Épica 04).
- Páginas nuevas aparte de la de inicio.

## Iteraciones

| Iteración | Nombre |
| :-------- | :----- |
| 01-01 | Andamiaje seguro con Astro, Tailwind v4 y PNPM |
| 01-02 | Tokens de diseño, fuentes autoalojadas y layout base |
| 01-03 | Imágenes maestras y flujo con `astro:assets` |
| 01-04 | Navegación, hero, intro y pie de página |
| 01-05 | Sección Turismo: sellos de lugares y ficha |
| 01-06 | Cultura, Gastronomía y postal de contacto |
| 01-07 | Paridad con `DESIGN.md` y retiro de la línea base |

## Decisiones de la épica

- La referencia visual es `DESIGN.md`; donde el `index.html` difiere, manda `DESIGN.md` (RDA-010).
- Los textos que la línea base ya publica se conservan tal cual, salvo los textos de maqueta (AUD-01-009), hasta que el desarrollador confirme los datos pendientes.

## Reglas comunes de la épica

- Ningún componente lleva texto visible fijo: todo sale de `src/i18n/es.ts` o de `src/content/`.
- Ninguna iteración agrega React ni dependencias de interfaz.
- El `index.html` original no se borra hasta la iteración 01-07.

## Criterio de término

- `pnpm build` y `pnpm astro check` sin errores, y la página de inicio compilada pesa menos que la línea base (HTML de 958 KB).
- El contenido de las cinco secciones aparece en el HTML compilado sin ejecutar JavaScript.
- Revisión con Playwright en 360 px y en escritorio, claro y oscuro, sin diferencias con `DESIGN.md` salvo las registradas.
- Hallazgos AUD-01-001, 002, 003, 004, 005, 007, 009, 010 y 011 resueltos.

## Cierre

Al cerrar la épica se escribe `bitacoras/bitacora-01-cierre.md`, con la revisión al cierre. Aquí solo se enlaza.

- **Bitácora de cierre:** [bitacora-01-cierre.md](bitacoras/bitacora-01-cierre.md)
