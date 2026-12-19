# Registro de pendientes

**Backlog y fuente única de verdad del trabajo pendiente.** Si discrepa con cualquier otro documento de planificación sobre el estado del trabajo, prevalece este archivo.

- **Última actualización:** 2026-12-14
- **Iteración activa:** ninguna; la próxima es 01-01, tras aceptar RDA-004.
- **Próximo hito:** sitio publicado en `turismovaldivia.cl` con la página de inicio en Astro (cierre de la Épica 02).
- **Entrega comprometida:** sin fecha comprometida.
- **Flujo de ramas vigente:** una rama por iteración (`iteracion/XX-YY-descripcion-corta`); `main` es producción.

> Cada campo del encabezado ocupa una sola línea. El detalle va en las bitácoras y el historial, no aquí.

---

## 1. Estado de épicas e iteraciones

Solo las épicas abiertas. Al cerrar una épica, sus filas pasan a `registro-archivo.md` y la épica queda resumida en la sección 2.

| Iteración | Nombre | Épica | Estado | Depende de | Bitácoras |
| :-------- | :----- | :---- | :----- | :--------- | :-------- |
| 00 | Línea base | 00 | Terminada | — | — |
| 01-01 | Andamiaje seguro con Astro, Tailwind v4 y PNPM | 01 | Pendiente | — | — |
| 01-02 | Tokens de diseño, fuentes autoalojadas y layout base | 01 | Pendiente | 01-01 | — |
| 01-03 | Imágenes maestras y flujo con `astro:assets` | 01 | Pendiente | 01-01 | — |
| 01-04 | Navegación, hero, intro y pie de página | 01 | Pendiente | 01-02, 01-03 | — |
| 01-05 | Sección Turismo: sellos de lugares y ficha | 01 | Pendiente | 01-04 | — |
| 01-06 | Cultura, Gastronomía y postal de contacto | 01 | Pendiente | 01-04 | — |
| 01-07 | Paridad con `DESIGN.md` y retiro de la línea base | 01 | Pendiente | 01-05, 01-06 | — |
| 02-01 | Despliegue en Cloudflare Workers con vistas previas | 02 | Pendiente | 01-07 | — |
| 02-02 | Dominio oficial y redirección de `www` | 02 | Pendiente | 02-01 | — |
| 02-03 | Correo `contacto@` con Email Routing | 02 | Pendiente | 02-02 | — |
| 02-04 | Envío real del formulario de contacto | 02 | Pendiente | 02-03 | — |
| 02-05 | Web Analytics, sitemap y Google Search Console | 02 | Pendiente | 02-02 | — |

## 2. Épicas cerradas

Una fila por épica cerrada, con enlace a su bitácora de cierre.

| Épica | Nombre | Cerrada | Bitácora de cierre |
| :---- | :----- | :------ | :----------------- |
| 00 | Línea base | 2026-12-14 | — (sin bitácora: ver [definicion-epica-00.md](../10_epicas/epica-00-linea-base/definicion-epica-00.md)) |

## 3. Backlog

Lo comprometido que falta construir, ordenado por prioridad. Un elemento asignado a una iteración muestra su número; al cerrar la iteración se actualizan su fila y las de este backlog. Los terminados se quedan al final hasta que su épica se cierra; entonces pasan a `registro-archivo.md`.

| Prioridad | Elemento | Tipo | Especificación | Iteración | Estado |
| :-------- | :------- | :--- | :------------- | :-------- | :----- |
| 1 | Proyecto Astro con PNPM endurecido y archivo de bloqueo versionado (AUD-01-001) | Técnico | — | 01-01 | Pendiente |
| 2 | Tokens de `DESIGN.md` con el modo oscuro rojo (AUD-01-002) | Corrección | — | 01-02 | Pendiente |
| 3 | Fuentes autoalojadas y layout con `<main>`, enlace de salto y metadatos básicos (AUD-01-003, AUD-01-006, AUD-01-007) | Técnico | — | 01-02 | Pendiente |
| 4 | Imágenes maestras con `astro:assets` y original fuera del repositorio (AUD-01-003, AUD-01-004, AUD-01-011) | Técnico | — | 01-03 | Pendiente |
| 5 | Componentes de navegación, hero, intro y pie (AUD-01-010) | Funcionalidad | — | 01-04 | Pendiente |
| 6 | Sellos de lugares con contenido en el HTML (AUD-01-005) | Funcionalidad | spec-sellos-de-lugares | 01-05 | Pendiente |
| 7 | Cultura, Gastronomía y postal sin textos de maqueta (AUD-01-005, AUD-01-009) | Funcionalidad | spec-formulario-contacto | 01-06 | Pendiente |
| 8 | Paridad visual y retiro del `index.html` monolítico | Técnico | — | 01-07 | Pendiente |
| 9 | Despliegue en Cloudflare Workers con vistas previas por rama | Técnico | — | 02-01 | Pendiente |
| 10 | Dominio `turismovaldivia.cl` y redirección 301 desde `www` | Técnico | — | 02-02 | Pendiente |
| 11 | Reenvío de `contacto@turismovaldivia.cl` | Técnico | — | 02-03 | Pendiente |
| 12 | Envío real del formulario de contacto (AUD-01-008) | Funcionalidad | spec-formulario-contacto | 02-04 | Pendiente |
| 13 | Cloudflare Web Analytics, sitemap, `robots.txt` y Search Console | Técnico | — | 02-05 | Pendiente |
| 14 | Sitio bilingüe: inglés de Estados Unidos en todas las páginas publicadas | Funcionalidad | — | Épica 03 | Pendiente |
| 15 | SEO completo: Open Graph, datos estructurados, `hreflang` en el sitemap (AUD-01-006) | Mejora | — | Épica 04 | Pendiente |
| 16 | PageSpeed 100 en móvil y escritorio, medido en producción | Mejora | — | Épica 04 | Pendiente |
| 17 | Sección Turismo con una página y una galería por ámbito | Funcionalidad | spec-galeria (por escribir) | Épica 05 | Pendiente |
| 18 | Páginas de Cultura, Gastronomía y Contacto | Funcionalidad | — | Épica 06 | Pendiente |
| 19 | Islas interactivas con React, con presupuesto de rendimiento | Funcionalidad | — | Épica 07 | Pendiente |
| 20 | Planificador de viaje de pago con acceso privado | Funcionalidad | — | Épica 08 | Pendiente |

## 4. Datos pendientes del cliente

Mientras falten, se usa `PENDIENTE_CLIENTE` donde corresponda. Una regla de negocio sin confirmar vive aquí como «Regla de negocio candidata: …» hasta que el desarrollador la incorpore a `reglas-de-negocio.md`; ninguna regla sin confirmar entra a ese archivo.

| Dato | Hallazgo | Necesario para | Estado |
| :--- | :------- | :------------- | :----- |
| Dirección, horario, teléfono y correo de la oficina de turismo de Valdivia que el sitio recomendará | AUD-01-009 | 01-06 | Pendiente |
| Confirmar los datos de la línea base: tiempos de vuelo y bus, «capital cervecera de Chile», recorridos de Kunstmann, especies del Santuario Río Cruces | — | 01-05, 01-06 | Pendiente |
| Lista definitiva de ámbitos de Turismo y lugares de cada uno | — | Épica 05 | Pendiente |
| Selección de fotografías para la página de inicio y para cada ámbito | — | 01-03, Épica 05 | Pendiente |
| Regla de negocio candidata: el planificador de viaje cuesta alrededor de $5.000 CLP | — | Épica 08 | Pendiente |
| Regla de negocio candidata: el planificador se entrega en una sección privada del sitio, con acceso por token o clave | — | Épica 08 | Pendiente |

## 5. Decisiones por tomar

Decisiones del desarrollador que bloquean o condicionan trabajo. Mientras falten, se usa `PENDIENTE_DESARROLLADOR`.

| Tema | RDA o hallazgo | Responsable |
| :--- | :------------- | :---------- |
| Aceptar la protección de PNPM y fijar la antigüedad mínima de las versiones (sugerencia: 7 días) | RDA-004 | Desarrollador |
| Versión de Node LTS para `.nvmrc` | RDA-004 | Desarrollador |
| Rutas traducidas en inglés y quién redacta o revisa los textos en inglés | RDA-005 | Desarrollador |
| Dónde se respaldan los originales de las fotografías y tamaño de las maestras | RDA-006 | Desarrollador |
| Reescribir o no el historial de Git para quitar `Valdivia.jpg` | RDA-006 | Desarrollador |
| Direcciones remitente y de destino del formulario | RDA-007 | Desarrollador |
| Protección contra spam del formulario sin scripts de terceros | RDA-007 | Desarrollador |
| Token del snippet de Web Analytics | RDA-008 | Desarrollador |
| Recordar o no la elección de modo claro u oscuro entre páginas | AUD-01-012 | Desarrollador |
| Licencia del código y condiciones de uso de fotos y marca | — | Desarrollador |
| Metas numéricas de visitas y mensajes | — | Desarrollador |
| Adoptar o no Prettier como formato obligatorio | — | Desarrollador |
| Cómo se lanza Playwright MCP en `.mcp.json` (propuesto: `pnpm dlx @playwright/mcp@0.0.86`; en Windows puede requerir `cmd /c`) | RDA-009 | Desarrollador |
| Diseño del selector de idioma | RDA-005, `DESIGN.md` | Desarrollador |
| Diseño de la galería de fotos | `DESIGN.md`, Épica 05 | Desarrollador |
| Guía de estilo de los textos (largo, cifras, mención de negocios) | `DESIGN.md` | Desarrollador |
| ¿Al elegir un sello en móvil, la página se desplaza hasta la ficha? | spec-sellos-de-lugares | Desarrollador |
| ¿`contacto@` solo como dirección personalizada o también un catch-all? | RDA-007, 02-03 | Desarrollador |
| Límites de largo de los campos del formulario (100, 254 y 2000 caracteres propuestos) | spec-formulario-contacto | Desarrollador |

## 6. Propuestas fuera de alcance

Ideas detectadas durante el trabajo que no forman parte de lo comprometido, incluidos los documentos nuevos que un agente crea necesarios (nunca se crean sin aprobación). El agente las anota y sigue con su iteración; no las implementa. Si se aprueba una, pasa al backlog con una fila de historial.

| Propuesta | Origen | Fecha |
| :-------- | :----- | :---- |
| — | — | — |

## 7. Historial

Una fila por cambio, en una sola línea, con enlace a la bitácora que tiene el detalle. Nada se borra: si un cambio queda sin efecto, se agrega una fila que lo dice. Cuando el historial pasa de 50 filas, las más antiguas se mueven a `registro-archivo.md`.

| Fecha | Cambio |
| :---- | :----- |
| 2026-12-14 | Creación de la documentación del proyecto: nivel mediano, línea base (Épica 00) y 8 épicas previstas; 12 iteraciones detalladas en las Épicas 01 y 02. |
| 2026-12-14 | Auditoría 01 de la línea base: 12 hallazgos (3 Altos, 6 Medios, 3 Bajos), en [auditoria-01.md](auditorias/auditoria-01.md). |
