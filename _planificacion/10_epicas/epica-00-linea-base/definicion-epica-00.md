# Épica 00 · Línea base

- **Estado:** Terminada
- **Objetivo:** registrar lo que el proyecto ya tenía construido cuando se adoptó esta documentación, para planificar desde ahí.

## Origen

- **Proyecto analizado:** repositorio `ffelipecuevasc/turismo-valdivia`, rama `main`
- **Fecha del análisis:** 2026-12-14
- **Versión o commit:** `3afada6` («Inicio - Subida de los archivos base.»)
- **Cómo se analizó:** solo lectura del código y mediciones de los archivos; el sitio no se ejecutó en un navegador

## Lo que ya existe

| Funcionalidad o módulo | Estado | Cómo se sabe | Dónde está |
| :--------------------- | :----- | :----------- | :--------- |
| Navegación fija con bandera, enlaces a secciones, menú móvil y marca de sección activa | No verificada | Observado en el código | `index.html`, `header.nav` y `<script>` |
| Cambio de modo claro u oscuro (no se recuerda entre visitas) | No verificada | Observado en el código | `index.html`, botón `#theme` |
| Hero con fotografía a pantalla completa, título y botones | No verificada | Observado en el código | `index.html`, `section#inicio` |
| Intro con matasellos animado y tres datos | No verificada | Observado en el código | `index.html`, `section.intro` |
| Turismo: cinco sellos seleccionables con ficha del lugar | No verificada; contenido armado con JavaScript | Observado en el código | `index.html`, `section#turismo` y arreglo `places` |
| Cultura: texto, estampilla con foto y cuatro filas con sellos circulares | No verificada | Observado en el código | `index.html`, `section#cultura` |
| Gastronomía: franja roja con cinco sellos de platos | No verificada; contenido armado con JavaScript | Observado en el código | `index.html`, `section#gastronomia` y arreglo `dishes` |
| Postal de contacto con validación de nombre y correo | Parcial: valida, pero no envía | Observado en el código | `index.html`, `form#form` |
| Pie de página con navegación y autoría | No verificada | Observado en el código | `index.html`, `footer.foot` |
| Documento de diseño | Existe; su modo oscuro no coincide con el código | Comparación de tokens | `DESIGN.md` |
| Silueta de la bandera de Valdivia | Existe, pero el HTML usa una copia en línea | Observado en el código | `static/img/bandera_valdivia.svg` |
| Fotografía original del muelle | Existe, 5504 × 3072 px, 8,9 MB | Medición del archivo | `static/img/principal/Valdivia.jpg` |

## Stack detectado

| Pieza | Versión | Deducido de |
| :---- | :------ | :---------- |
| HTML5, CSS y JavaScript sin compilar | — | `index.html` |
| Fuentes Big Shoulders Display y Schibsted Grotesk, embebidas en WOFF2 | — | `@font-face` de `index.html` |
| Node.js, PNPM, Astro, Tailwind | No existen todavía | Ausencia de `package.json`; `.gitignore` prevé `node_modules/` |
| Hosting | Sin configurar | Ausencia de archivos de despliegue |

## Lo que no se pudo verificar

- El funcionamiento en un navegador real, el rendimiento medido (Lighthouse o PageSpeed) y el contraste en pantalla: el sitio no se ejecutó durante el análisis.
- La exactitud de los datos turísticos publicados (tiempos de viaje, descripciones de lugares): quedan por confirmar en el registro.

## Iteraciones

No tiene. Este trabajo se hizo antes de adoptar la documentación y no se reconstruye: no lleva iteraciones ni bitácoras.

## Revisión al cierre

- **Hallazgos de la revisión inicial:** Auditoría 01, en `00_producto/auditorias/auditoria-01.md` (índice en `auditoria-tecnica.md`).
- **Qué entra al backlog:** lo que está a medio hacer y los hallazgos de severidad Alta y Media.
- **Primera épica planificada:** Épica 01 · Fundación en Astro. Reconstruye la página de inicio con el stack acordado y cierra los tres hallazgos de severidad Alta (archivo de bloqueo ignorado, HTML de 958 KB y contenido armado con JavaScript) antes de publicar nada.
