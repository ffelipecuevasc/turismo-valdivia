# Auditoría técnica

Índice de las auditorías del proyecto y estado de todos sus hallazgos. Cada auditoría completa vive en `auditorias/auditoria-NN.md` y no se edita después de entregada; **el estado de los hallazgos se actualiza solo aquí**.

- **Numeración:** antes de agregar una auditoría, revisa el último número de la tabla «Auditorías» y suma uno. Los hallazgos usan `AUD-NN-MMM` (auditoría y correlativo) y nunca se reutilizan.
- **Cierre:** un hallazgo se marca `Resuelto en XX-YY` o `Resuelto en RDA-XXX`, con la evidencia mínima. `Riesgo aceptado` solo si el desarrollador lo aceptó y consta dónde.
- **Severidad:** Alta (bloquea la publicación o afecta al usuario o al negocio), Media (afecta calidad o rendimiento), Baja (mejora).

---

## Auditorías

| N.º | Fecha | Título | Alcance | Archivo |
| :-- | :---- | :----- | :------ | :------ |
| 01 | 2026-12-14 | Revisión inicial del código | Insumos iniciales, commit `3afada6` | [auditoria-01.md](auditorias/auditoria-01.md) |

## Hallazgos

| ID | Severidad | Área | Hallazgo | Acción recomendada | Estado |
| :- | :-------- | :--- | :------- | :----------------- | :----- |
| AUD-01-001 | Alta | Seguridad | `.gitignore` excluye `pnpm-lock.yaml` | Versionar el archivo de bloqueo (RDA-004) | Resuelto en 01-01 (en revisión): `git check-ignore pnpm-lock.yaml` no devuelve nada |
| AUD-01-002 | Media | Diseño | Modo oscuro distinto de `DESIGN.md` y sin sus tokens | Implementar los tokens de `DESIGN.md` | Resuelto en 01-02 (en revisión): `--color-paper` es `light-dark(#fff,#450000)` en el CSS compilado |
| AUD-01-003 | Alta | Rendimiento | HTML de 958 KB por fuentes e imágenes en base64 | Fuentes autoalojadas e imágenes con `astro:assets` | Resuelto en 01-02, 01-03 y 01-07 (en revisión): HTML de 46 581 bytes, fuentes en `/fonts/` e imágenes AVIF y WebP |
| AUD-01-004 | Media | Repositorio | Original de 8,9 MB versionado | Flujo de imágenes de RDA-006 | Resuelto en 01-03 (en revisión): maestras WebP de 2560 px en `src/assets/` y `static/` fuera del árbol de trabajo; el original sigue en el historial de Git |
| AUD-01-005 | Alta | SEO | Lugares y platos insertados con JavaScript | Contenido en el HTML compilado | Resuelto en 01-05 y 01-06 (en revisión): los 5 lugares, sus fichas y los 5 platos están en `dist/index.html` |
| AUD-01-006 | Media | SEO | Sin meta descripción, canonical, Open Graph, ícono, robots, sitemap ni datos estructurados | Layout con metadatos y épica de SEO | Parcial: meta descripción, canonical e ícono en 01-02 (en revisión); `robots.txt` y sitemap en 02-05, `hreflang` en 03-04, Open Graph en 04-02 y datos estructurados en 04-03 (en revisión); se cierra en 04-05 con Search Console sin errores |
| AUD-01-007 | Media | Accesibilidad | Sin `<main>` ni enlace para saltar al contenido | Agregarlos en el layout | Resuelto en 01-02 (en revisión): un `<main id="contenido">` y el enlace de salto como primer enfocable |
| AUD-01-008 | Media | Funcionalidad | El formulario no envía | `spec-formulario-contacto.md` | Resuelto en 02-04 (en revisión): `/api/contacto` envía con `send_email` y la postal de prueba llegó a la bandeja del desarrollador |
| AUD-01-009 | Baja | Contenido | Textos de maqueta visibles | Quitarlos y registrar los datos faltantes | Resuelto en 01-05 y 01-06 (en revisión): búsqueda en `dist/` sin textos de maqueta ni `PENDIENTE` |
| AUD-01-010 | Baja | Mantenibilidad | CSS en 10 bloques dentro del `body` y bandera duplicada en línea | Componentes y un solo SVG | Resuelto en 01-04 (en revisión): CSS en `global.css` y en los componentes; trazado de la bandera 0 veces en HTML y CSS, 1 en su SVG |
| AUD-01-011 | Media | Rendimiento | Imágenes sin `width` ni `height` | `astro:assets` con dimensiones | Resuelto en 01-03 (en revisión): las 8 imágenes compiladas tienen `width` y `height` |
| AUD-01-012 | Baja | Interacción | La elección de modo no se recuerda entre páginas | Decisión pendiente del desarrollador | Abierto |
