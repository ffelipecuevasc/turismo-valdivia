# Auditoría 01 · Revisión inicial del código

| Metadato | Valor |
| :------- | :---- |
| Fecha | 2026-12-14 |
| Auditor | Claude (Claude Opus 5.5) con la skill `especs` |
| Commit auditado | `3afada6` en `main` («Inicio - Subida de los archivos base.») |
| Alcance | Insumos iniciales: `index.html`, `DESIGN.md`, `.gitignore` y `static/img/` |
| Método | Lectura del código. Mediciones con scripts propios sobre el archivo: tamaño de `index.html`, cantidad y tamaño de los recursos en base64, conteo de etiquetas, dimensiones de `Valdivia.jpg`. Comparación de los tokens de color contra `DESIGN.md` y contra la maqueta de referencia del modo oscuro |
| Limitaciones | No se ejecutó el sitio en un navegador ni se midió con Lighthouse o PageSpeed Insights: las conclusiones de rendimiento se deducen del peso y la estructura del archivo. No hay despliegue que medir |

## 1. Veredicto

La línea base es una maqueta de alta calidad visual y buena base de accesibilidad, pero no es un sitio publicable: no tiene proyecto de Node, no envía el formulario, arma parte del contenido con JavaScript y pesa 958 KB en un solo HTML porque embebe fuentes e imágenes. Lo más urgente es que `.gitignore` ignora `pnpm-lock.yaml`, lo contrario de lo que necesita la estrategia contra ataques a la cadena de suministro. Su modo oscuro, además, no coincide con `DESIGN.md`.

## 2. Qué se implementó bien

- HTML con etiquetas semánticas en casi todo: `header`, `nav` con `aria-label`, `section` con `aria-labelledby`, `article`, `figure`, `footer`, un solo `h1`.
- Interacciones accesibles: sellos como `button` con `aria-pressed` y `aria-controls`, ficha con `aria-live`, menú con `aria-expanded`, errores con `role="alert"` y `aria-invalid`, controles de 44 px o más.
- `prefers-reduced-motion` desactiva animaciones, transiciones y el desplazamiento suave.
- Texto insertado con escape de caracteres (`esc()`) antes de usar `innerHTML`.
- Fuentes con `font-display: swap` e imagen principal con `fetchpriority="high"` y versión pequeña para móvil.
- `DESIGN.md` detallado y coherente con el concepto postal.

## 3. Verificaciones técnicas

| Verificación | Comando o medición | Resultado |
| :----------- | :----------------- | :-------- |
| Peso del HTML | Tamaño de `index.html` | 958 438 bytes en 405 líneas |
| Recursos embebidos | Conteo de URIs `data:…;base64` | 7 fuentes WOFF2 y 5 JPEG (los JPEG suman unos 724 KB en base64) |
| Bloques de estilo | Conteo de `<style>` | 10, la mayoría dentro del `body` |
| Imagen original versionada | Dimensiones y tamaño de `static/img/principal/Valdivia.jpg` | 5504 × 3072 px, 8 868 741 bytes |
| Dimensiones de imágenes | Atributos de las 4 etiquetas `<img>` | Ninguna declara `width` ni `height` |
| Metadatos SEO | Búsqueda de `description`, `canonical`, `og:`, `application/ld+json`, ícono | Ninguno presente; solo un `<meta name="claude:search">` sin uso para buscadores |
| Proyecto Node | Búsqueda de `package.json` y archivos de bloqueo | No existen |
| Tokens del modo oscuro | Comparación de `:root` con `DESIGN.md` | `--paper` oscuro `#111214` en el repositorio frente a `#450000` en `DESIGN.md`; faltan `--acc`, `--cta`, `--ctat` y `--ctah` |

## 4. Conformidad con DESIGN.md y AGENTS.md

- **DESIGN.md:** la tipografía, el concepto, la estructura de la página y los componentes coinciden. No coincide el modo oscuro (AUD-01-002) ni el anillo de foco, que usa `--redt` en vez de `--acc`. `DESIGN.md` menciona fuentes desde Google Fonts y archivos `hero.jpg`, `muelle.jpg`, `bandera.jpg` y `sol.jpg` que el repositorio no tiene como archivos: hoy van en base64.
- **AGENTS.md:** la línea base es anterior a estas reglas. Incumple las de contenido en el HTML (AUD-01-005), imágenes con dimensiones y optimizadas (AUD-01-003 y AUD-01-011), `<main>` (AUD-01-007) y textos fuera de los componentes (no hay diccionarios de idioma).
- **Documentos fuera de `.claude/hooks/documentos-permitidos.md`:** ninguno.

## 5. Hallazgos

| ID | Severidad | Área | Hallazgo | Dónde | Acción recomendada |
| :- | :-------- | :--- | :------- | :---- | :----------------- |
| AUD-01-001 | Alta | Seguridad | `.gitignore` excluye `pnpm-lock.yaml` (y los archivos de bloqueo de npm y yarn): cada instalación podría resolver versiones distintas, incluida una comprometida | `.gitignore` | Versionar `pnpm-lock.yaml` y aplicar RDA-004 |
| AUD-01-002 | Media | Diseño | El modo oscuro usa gris neutro y no tiene los tokens `--acc`, `--cta`, `--ctat` y `--ctah` de `DESIGN.md` | `index.html`, bloque `:root` | Implementar los tokens de `DESIGN.md` (RDA-010) |
| AUD-01-003 | Alta | Rendimiento | Fuentes e imágenes embebidas en base64 dejan un HTML de 958 KB que el navegador debe descargar entero antes de mostrar nada: impide la meta de 100 en PageSpeed | `index.html` | Fuentes como archivos WOFF2 autoalojados e imágenes con `astro:assets` |
| AUD-01-004 | Media | Repositorio | Original de 8,9 MB versionado; con varias galerías, el repositorio crecería sin control | `static/img/principal/Valdivia.jpg` | Aplicar RDA-006 y sacar el archivo del árbol de trabajo |
| AUD-01-005 | Alta | SEO | Los cinco lugares de Turismo, sus fichas y los cinco platos de Gastronomía se insertan con JavaScript: no están en el HTML que leen los buscadores | `index.html`, `<script>` (arreglos `places` y `dishes`) | Renderizar el contenido en el HTML compilado; JavaScript solo para la interacción |
| AUD-01-006 | Media | SEO | Faltan meta descripción, canonical, Open Graph, ícono, `robots.txt`, sitemap y datos estructurados | `index.html`, `<head>` | Layout común con metadatos (Épica 01) y SEO completo (Épica 04) |
| AUD-01-007 | Media | Accesibilidad | No hay `<main>` ni enlace para saltar al contenido | `index.html` | Agregar `<main>` y el enlace de salto en el layout |
| AUD-01-008 | Media | Funcionalidad | El formulario no envía: valida y muestra «En el sitio real llegará a la oficina de turismo» | `index.html`, formulario `#form` | Implementar `spec-formulario-contacto.md` (Épica 02) |
| AUD-01-009 | Baja | Contenido | Textos de maqueta visibles: «Ilustraciones de esta vista previa: provisionales…», «Vista previa: el formulario no envía mensajes» y «Dirección, teléfono y correo por confirmar» | `index.html`, Turismo y Contacto | Quitar los textos de maqueta y registrar los datos faltantes como `PENDIENTE_CLIENTE` |
| AUD-01-010 | Baja | Mantenibilidad | CSS repartido en 10 bloques `<style>` dentro del `body` y la silueta de la bandera escrita dos veces en línea (unos 4 KB cada vez) pese a existir `static/img/bandera_valdivia.svg` | `index.html` | Componentes con su estilo y la bandera desde un solo archivo SVG |
| AUD-01-011 | Media | Rendimiento | Ninguna imagen declara `width` ni `height`, lo que puede causar saltos de diseño (CLS) | `index.html`, etiquetas `<img>` | `astro:assets` con dimensiones explícitas |
| AUD-01-012 | Baja | Interacción | La elección de modo claro u oscuro no se guarda: al recargar o cambiar de página vuelve a la preferencia del sistema. En un sitio de varias páginas se notará en cada navegación | `index.html`, botón `#theme` | Decidir si se recuerda la elección (decisión pendiente en el registro) |

## 6. Cierre de hallazgos anteriores

Ninguno.
