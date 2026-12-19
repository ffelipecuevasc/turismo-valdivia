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
| AUD-01-001 | Alta | Seguridad | `.gitignore` excluye `pnpm-lock.yaml` | Versionar el archivo de bloqueo (RDA-004) | Abierto (01-01) |
| AUD-01-002 | Media | Diseño | Modo oscuro distinto de `DESIGN.md` y sin sus tokens | Implementar los tokens de `DESIGN.md` | Abierto (01-02) |
| AUD-01-003 | Alta | Rendimiento | HTML de 958 KB por fuentes e imágenes en base64 | Fuentes autoalojadas e imágenes con `astro:assets` | Abierto (01-02 y 01-05) |
| AUD-01-004 | Media | Repositorio | Original de 8,9 MB versionado | Flujo de imágenes de RDA-006 | Abierto (01-05) |
| AUD-01-005 | Alta | SEO | Lugares y platos insertados con JavaScript | Contenido en el HTML compilado | Abierto (01-04) |
| AUD-01-006 | Media | SEO | Sin meta descripción, canonical, Open Graph, ícono, robots, sitemap ni datos estructurados | Layout con metadatos y épica de SEO | Abierto (01-02 y Épica 04) |
| AUD-01-007 | Media | Accesibilidad | Sin `<main>` ni enlace para saltar al contenido | Agregarlos en el layout | Abierto (01-03) |
| AUD-01-008 | Media | Funcionalidad | El formulario no envía | `spec-formulario-contacto.md` | Abierto (Épica 02) |
| AUD-01-009 | Baja | Contenido | Textos de maqueta visibles | Quitarlos y registrar los datos faltantes | Abierto (01-04) |
| AUD-01-010 | Baja | Mantenibilidad | CSS en 10 bloques dentro del `body` y bandera duplicada en línea | Componentes y un solo SVG | Abierto (01-03) |
| AUD-01-011 | Media | Rendimiento | Imágenes sin `width` ni `height` | `astro:assets` con dimensiones | Abierto (01-05) |
| AUD-01-012 | Baja | Interacción | La elección de modo no se recuerda entre páginas | Decisión pendiente del desarrollador | Abierto |
