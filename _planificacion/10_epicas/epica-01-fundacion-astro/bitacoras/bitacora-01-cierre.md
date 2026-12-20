# Bitácora 01 (cierre) · Cierre de la Épica 01: Fundación en Astro

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (entrega en ZIP)
- **Estado final:** En revisión

## Resumen

La página de inicio está reconstruida en Astro 7 con TypeScript estricto, Tailwind CSS v4 y PNPM 12 protegido. Los tokens, las fuentes autoalojadas y el modo oscuro rojo salen de `DESIGN.md`; las fotos tienen maestras WebP y se sirven en AVIF y WebP con `astro:assets`; los lugares y los platos son colecciones con esquema y todo el contenido está en el HTML compilado. Los cinco sellos de Turismo y la postal llevan fotos propias del desarrollador. El `index.html` de 958 KB se retiró: la página nueva pesa 47 KB de HTML. Las siete iteraciones están `En revisión`, a la espera de la revisión visual y el commit del desarrollador.

## Iteraciones de la épica

| Iteración | Nombre | Estado | Bitácoras |
| :-------- | :----- | :----- | :-------- |
| 01-01 | Andamiaje seguro con Astro, Tailwind v4 y PNPM | En revisión | [bitacora-01-01](bitacora-01-01.md) |
| 01-02 | Tokens de diseño, fuentes autoalojadas y layout base | En revisión | [bitacora-01-02](bitacora-01-02.md) |
| 01-03 | Imágenes maestras y flujo con `astro:assets` | En revisión | [bitacora-01-03](bitacora-01-03.md) |
| 01-04 | Navegación, hero, intro y pie de página | En revisión | [bitacora-01-04](bitacora-01-04.md) |
| 01-05 | Sección Turismo: sellos de lugares y ficha | En revisión | [bitacora-01-05](bitacora-01-05.md) |
| 01-06 | Cultura, Gastronomía y postal de contacto | En revisión | [bitacora-01-06](bitacora-01-06.md) |
| 01-07 | Paridad con `DESIGN.md` y retiro de la línea base | En revisión | [bitacora-01-07](bitacora-01-07.md) |

## Criterio de término

| Criterio | Cómo se comprobó | Resultado |
| :------- | :--------------- | :-------- |
| `pnpm build` y `pnpm astro check` sin errores | Compilación desde cero y `astro check` (22 archivos) | Cumple |
| La página compilada pesa menos que la línea base (958 KB) | Tamaño de `dist/index.html`: 46 581 bytes | Cumple |
| El contenido de las cinco secciones está en el HTML sin JavaScript | Comparación de los textos de los YAML y del diccionario con `dist/index.html` | Cumple |
| Revisión con Playwright en 360 px y escritorio, claro y oscuro | No se pudo: el entorno del agente no tiene navegador. Se revisó el código contra `DESIGN.md` y el comportamiento con jsdom (39 de 39 pruebas) | Pendiente del desarrollador |
| Hallazgos AUD-01-001, 002, 003, 004, 005, 007, 009, 010 y 011 resueltos | Ver la tabla de hallazgos de `auditoria-tecnica.md` | Cumple, en revisión |

## Hallazgos abiertos

| Hallazgo | Severidad | Decisión |
| :------- | :-------- | :------- |
| AUD-01-006 | Media | Resuelta la parte de la Épica 01 (meta descripción, canonical, ícono). Open Graph, sitemap y datos estructurados siguen en las Épicas 02 y 04 |
| AUD-01-008 | Media | Sigue en 02-04 (envío real del formulario) |
| AUD-01-012 | Baja | Sigue como decisión pendiente del desarrollador |

## Decisiones del desarrollador registradas

- 2026-12-20: el desarrollador pidió completar la Épica 01 entera de una vez y recibirla en un ZIP. Por eso no se crearon ramas y las consultas previas de configuración y dependencias se resolvieron con los valores sugeridos en las RDA, que siguen `Propuesta` hasta que las acepte.

## Revisión al cierre

- **Resultado frente al criterio de término:** cumplido salvo la revisión visual con Playwright, que no se pudo hacer en el entorno del agente y queda como primera tarea del desarrollador.
- **Qué aprendimos:**
  - la maqueta tenía errores que no se veían en el código (la sombra recortada por la máscara, el timbre invisible sin JavaScript);
  - Tailwind v4 obliga a nombrar los tokens con prefijo y rota con la propiedad `rotate`;
  - PNPM 12 cambió las claves de seguridad (`allowBuilds`, `strictDepBuilds` activo por defecto).
- **Qué cambia en el backlog o en las épicas siguientes:**
  - se agregan a «Decisiones por tomar» los textos nuevos que esperan aprobación: meta descripción, aviso de la postal y textos alternativos de las fotos de los sellos;
  - se proponen dos mejoras fuera de alcance: pruebas automatizadas de los scripts y cerrar el menú móvil con Escape.

## Propuesta de la épica siguiente

La Épica 02 ya tiene sus cinco iteraciones escritas en detalle, así que no se rehacen. Revisión técnica frente a lo que dejó la Épica 01:

- **02-01:** sigue válida. Ajuste propuesto: comprobar que Workers Builds compile con Node 26 (`.nvmrc`) y PNPM 12.29.0 (`packageManager`). Si el panel no ofrece Node 26, decidir antes de instalar el adaptador. El adaptador de Cloudflare debe ser compatible con Astro 7.
- **02-02 y 02-03:** sin cambios.
- **02-04:** sin cambios de alcance. `FormularioContacto.astro` ya tiene `method="post"`, `action="/api/contacto"` y la validación en el navegador; hay que reemplazar el aviso provisorio por el envío real y quitar ese texto del diccionario.
- **02-05:** sin cambios. El snippet de Web Analytics va en `BaseLayout.astro`, que ya tiene el lugar al final del `body`.

Estado de la aprobación: pendiente del desarrollador. Las filas de la Épica 01 pasan a `registro-archivo.md` cuando él marque las iteraciones como `Terminada` y apruebe esta propuesta.

## Pendientes y riesgos

- Revisión visual con Playwright (lista exacta en la bitácora 01-07).
- Aceptar RDA-004, RDA-005 y RDA-006; aprobar `spec-sellos-de-lugares.md` y `spec-formulario-contacto.md`.
- Respaldar `Valdivia.jpg` y las seis fotos originales antes del commit: el ZIP solo trae las maestras WebP.
- Revisar las propuestas P-001 (nombres de los tokens) y P-002 (fotos en los sellos) sobre `DESIGN.md`.
- Si quiere otra foto para la estampilla de Cultura, entregarla: hoy usa el recorte de la bandera de la foto principal.

## Commit sugerido

`Épica 1 - Cierre: página de inicio en Astro con tokens de DESIGN.md, contenido en el HTML, imágenes optimizadas y retiro del index.html`
