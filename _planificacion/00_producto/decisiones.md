# Registro de Decisiones Arquitectónicas (RDA)

Consolidado de las decisiones técnicas del proyecto. Reglas en `_planificacion/README.md` (sección 5.3) y plantilla en `_planificacion/plantillas/rda.md`.

| RDA | Título | Estado |
| :-- | :----- | :----- |
| RDA-001 | Nivel de proceso | Aceptada |
| RDA-002 | Stack: Astro, Tailwind CSS v4, TypeScript y PNPM | Aceptada |
| RDA-003 | Hosting en Cloudflare Workers con vistas previas y dominio sin `www` | Aceptada |
| RDA-004 | Protección de la cadena de suministro con PNPM | Propuesta |
| RDA-005 | Sitio bilingüe: español de Chile e inglés de Estados Unidos | Aceptada |
| RDA-006 | Flujo de imágenes: originales fuera del repositorio | Propuesta |
| RDA-007 | Formulario de contacto con un Worker y el correo de Cloudflare | Aceptada |
| RDA-008 | Cloudflare Web Analytics con snippet manual | Aceptada |
| RDA-009 | Verificación visual con Playwright MCP restringido a la vista previa local | Aceptada |
| RDA-010 | Modo oscuro oficial: rojo profundo de `DESIGN.md` | Aceptada |
| RDA-011 | Cloudflare Turnstile en el formulario de contacto | Aceptada |

---

## RDA-001 · Nivel de proceso

- **Fecha:** 2026-12-14
- **Estado:** Aceptada

**Contexto:** el proceso de trabajo (especificaciones, auditorías, plan técnico) se ajusta a la complejidad del proyecto para no crear documentos que no aportan.
**Decisión:** nivel **mediano**. Factores: alcance medio (sitio de varias páginas con galerías por ámbito y en dos idiomas); integraciones medias (Worker y correo de Cloudflare para el formulario, Email Routing, Web Analytics, Search Console); datos personales básicos (nombre y correo del formulario); riesgo técnico medio (el desarrollador domina Astro y Cloudflare, pero la meta de 100 en PageSpeed con un sitio centrado en fotografías es exigente); mantenimiento de largo plazo con agentes de IA. Persistencia, autenticación, arquitectura y despliegue, bajos. Componentes activos: backlog priorizado, especificaciones para las funcionalidades con lógica, plan técnico cuando la iteración toca arquitectura o integraciones, reglas de negocio, RDA, auditoría técnica con `/auditar-epica`, sección «Revisión» en cada bitácora y bitácora de cierre por épica.
**Alternativas consideradas:** nivel pequeño, descartado porque el sitio crece por etapas durante años, lo trabajan agentes y su última etapa incluye cobro y acceso privado.
**Consecuencias:** quedan fuera a propósito el contrato OpenAPI (el único endpoint, `/api/contacto`, lo consume solo el propio sitio y se describe en su especificación) y las pruebas automatizadas obligatorias (se proponen cuando haya lógica que lo justifique). El nivel se revisa al iniciar la épica del planificador de viaje, que suma pagos y acceso con token y probablemente lleve el proyecto a complejo y a tipo fullstack.

---

## RDA-002 · Stack: Astro, Tailwind CSS v4, TypeScript y PNPM

- **Fecha:** 2026-12-14
- **Estado:** Aceptada

**Contexto:** la línea base es un único `index.html` de 958 KB con CSS y JavaScript en línea, fuentes e imágenes en base64 y el contenido de Turismo y Gastronomía armado con JavaScript. No escala a varias páginas, dos idiomas ni galerías, y no puede alcanzar 100 en PageSpeed.
**Decisión:** Astro con TypeScript y salida estática; Tailwind CSS v4 con `@tailwindcss/vite` y los tokens de `DESIGN.md` en `@theme`; colecciones de contenido con esquema; `astro:assets` para las imágenes; React solo en islas puntuales que apruebe su propia RDA; PNPM como único gestor de paquetes. El desarrollador trabaja con WebStorm y Claude Code.
**Alternativas consideradas:** seguir con HTML y Tailwind compilado a mano, descartado porque duplicaría la estructura en cada página e idioma y no optimiza imágenes; un framework SPA, descartado porque envía JavaScript que el sitio no necesita.
**Consecuencias:** la página de inicio se reconstruye en componentes conservando su diseño. El contenido queda en el HTML compilado, lo que mejora el SEO. La descripción del proyecto en otras herramientas que todavía nombre Netlify o NPM queda desactualizada.

---

## RDA-003 · Hosting en Cloudflare Workers con vistas previas y dominio sin `www`

- **Fecha:** 2026-12-14
- **Estado:** Aceptada

**Contexto:** el dominio `turismovaldivia.cl` ya está comprado y sin configurar. El desarrollador usa Cloudflare en `felipecuevas.dev` y quiere el mismo proveedor para hosting, correo y analítica.
**Decisión:** el sitio se publica como Cloudflare Worker con recursos estáticos y el adaptador de Cloudflare para Astro, conectado al repositorio de GitHub: `main` despliega a producción y las demás ramas generan vistas previas. El dominio oficial es `turismovaldivia.cl`; `www.turismovaldivia.cl` redirige con 301 a la misma ruta en el dominio oficial. Toda la configuración de Cloudflare (DNS, dominio, redirección, Email Routing, Web Analytics) y de Google Search Console la hace el desarrollador en sus paneles; el agente solo prepara los archivos del repositorio (`wrangler.jsonc`, código) y la lista de pasos.
**Alternativas consideradas:** Netlify (mencionado en la descripción original del proyecto) y Cloudflare Pages, descartados para concentrar todo en Workers como en el sitio personal del desarrollador.
**Consecuencias:** las vistas previas tienen direcciones públicas en `workers.dev`: deben llevar `noindex` para no competir con producción en Google. `wrangler` no se ejecuta desde el agente.

---

## RDA-004 · Protección de la cadena de suministro con PNPM

- **Fecha:** 2026-12-14
- **Estado:** Propuesta

**Contexto:** el desarrollador quiere evitar NPM por los ataques a la cadena de suministro de paquetes de 2026. La línea base ignora `pnpm-lock.yaml` en `.gitignore` (hallazgo AUD-01-001), lo que permite instalar versiones distintas en cada máquina.
**Decisión:** `pnpm-lock.yaml` se versiona y las instalaciones en el despliegue usan el archivo de bloqueo congelado. `pnpm-workspace.yaml` bloquea los scripts de instalación de las dependencias salvo una lista aprobada y fija una antigüedad mínima para las versiones que se instalan (PENDIENTE_DESARROLLADOR: número de días; la sugerencia es 7). `npm`, `yarn`, `npx`, `pnpm dlx` y `pnpm exec` quedan denegados para el agente. PNPM se fija con `packageManager` en `package.json` y Node con `.nvmrc`.
**Alternativas consideradas:** confiar solo en el archivo de bloqueo, descartado porque no protege al agregar o actualizar una dependencia comprometida recién publicada.
**Consecuencias:** actualizar una dependencia toma unos días más; agregar una que necesita compilar algo al instalarse exige aprobarla de forma explícita.

**Actualización 2026-12-20:** la iteración 01-01 aplicó los valores sugeridos mientras el desarrollador acepta esta RDA: `minimumReleaseAge: 10080` (7 días), `allowBuilds` solo para `sharp` (Astro 7 compila con Rolldown y no instala `esbuild`), PNPM 12.29.0 en `packageManager` y Node 26 (LTS activa) en `.nvmrc`. Detalle en [bitacora-01-01](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-01.md).

---

## RDA-005 · Sitio bilingüe: español de Chile e inglés de Estados Unidos

- **Fecha:** 2026-12-14 (aceptada el 2026-12-21)
- **Estado:** Aceptada

**Contexto:** el sitio debe estar en español de Chile y en inglés de Estados Unidos, y el público incluye turistas extranjeros que llegan desde buscadores.
**Decisión:** enrutamiento i18n de Astro con `es` como idioma por defecto sin prefijo (`/turismo/`) e inglés bajo `/en/` con rutas traducidas (`/en/tourism/`). Textos de interfaz en diccionarios de `src/i18n/` y contenido en colecciones con una entrada por idioma. Cada página declara `hreflang` (`es-CL`, `en-US`, `x-default` hacia español) y un selector de idioma lleva a la misma página en el otro idioma. Desde la Épica 01, ningún componente lleva texto fijo, aunque el inglés se publique en la Épica 03. Confirmado por el desarrollador el 2026-12-21: rutas `/en/`, `/en/contact/sent/` y `/en/contact/error/` (las secciones son anclas de la misma página); el agente redacta el inglés de Estados Unidos y el desarrollador lo revisa.
**Alternativas consideradas:** dominios o subdominios por idioma, descartado porque duplica la configuración de Cloudflare y Search Console; detectar el idioma del navegador y redirigir, descartado porque confunde a los buscadores y a quien comparte un enlace.
**Consecuencias:** cada página nueva nace con su par en inglés o con una fila en el backlog para crearlo; el sitemap y la medición de PageSpeed cubren los dos idiomas.

---

## RDA-006 · Flujo de imágenes: originales fuera del repositorio

- **Fecha:** 2026-12-14
- **Estado:** Propuesta

**Contexto:** las fotografías son la principal fortaleza del sitio y todas son del desarrollador, en alta resolución. La línea base versiona `static/img/principal/Valdivia.jpg` de 8,9 MB (5504 × 3072 px) y embebe recortes en base64 dentro del HTML (AUD-01-003 y AUD-01-004). Con decenas de galerías, versionar originales así inflaría el repositorio sin beneficio.
**Decisión:** los originales viven fuera del repositorio (PENDIENTE_DESARROLLADOR: dónde se respaldan). Al repositorio entra una versión maestra por foto, ya recortada y reducida (sugerencia: 2560 px en el lado largo, JPEG de buena calidad, sin metadatos de ubicación), en `src/assets/`. `astro:assets` genera en la compilación las variantes AVIF y WebP en varios anchos. Cada foto lleva su texto alternativo en los dos idiomas en la colección de contenido.
**Alternativas consideradas:** Git LFS, descartado por la complejidad que suma al despliegue; Cloudflare Images o R2, que quedan como opción si el volumen de fotos vuelve lenta la compilación (se propondrían en una RDA nueva).
**Consecuencias:** `static/img/principal/Valdivia.jpg` sale del árbol de trabajo, pero sigue en el historial de Git; reescribir el historial para quitarla es decisión del desarrollador. Quitar los metadatos GPS protege la ubicación de quien tomó la foto.

**Actualización 2026-12-20:** el desarrollador pidió las maestras en WebP. La iteración 01-03 generó en WebP calidad 85, sRGB y sin metadatos, con 2560 px en el lado largo, el hero y las seis fotos de la página de inicio (5,4 MB en `src/assets/`), y sacó `static/` del árbol de trabajo mientras el desarrollador acepta esta RDA. Detalle en [bitacora-01-03](../10_epicas/epica-01-fundacion-astro/bitacoras/bitacora-01-03.md).

---

## RDA-007 · Formulario de contacto con un Worker y el correo de Cloudflare

- **Fecha:** 2026-12-14
- **Estado:** Aceptada

**Contexto:** el formulario de la línea base no envía nada. El desarrollador eligió el mismo esquema que usa en `felipecuevas.dev`, donde el formulario envía desde una dirección propia del dominio mediante el correo de Cloudflare hacia una dirección de destino verificada, sin pasar por `contacto@`.
**Decisión:** la ruta `/api/contacto` corre en el servidor (adaptador de Cloudflare) y envía el mensaje con el enlace de correo de Workers (`send_email`) desde una dirección del dominio hacia una dirección de destino verificada en Email Routing, configurada como variable del Worker y nunca escrita en el código. El comportamiento se describe en `spec-formulario-contacto.md`. `contacto@turismovaldivia.cl` es, aparte, una regla de reenvío de Email Routing para quien escribe directo. PENDIENTE_DESARROLLADOR: dirección remitente y dirección de destino.
**Alternativas consideradas:** enlace `mailto:` (pierde el formulario del diseño) y servicios de formularios de terceros (suman un script externo y envían los datos fuera de Cloudflare).
**Consecuencias:** el proyecto recibe datos personales básicos (nombre y correo): no se guardan, solo se reenvían. La protección contra spam se define en la especificación sin agregar scripts de terceros.

---

## RDA-008 · Cloudflare Web Analytics con snippet manual

- **Fecha:** 2026-12-14
- **Estado:** Aceptada

**Contexto:** el desarrollador quiere medir visitas con Cloudflare Web Analytics, activado con «Enable with JS Snippet installation». La regla técnica del proyecto prohíbe recursos de terceros en tiempo de ejecución.
**Decisión:** se acepta una sola excepción: el script de Web Analytics, con `defer`, al final del `body` del layout común y solo en producción (no en desarrollo, en la vista previa local ni en las vistas previas de rama). El token del snippet lo entrega el desarrollador (PENDIENTE_DESARROLLADOR) y, por ser público, puede vivir en el código o en una variable de entorno de compilación.
**Alternativas consideradas:** activación automática por proxy de Cloudflare, descartada por el desarrollador.
**Consecuencias:** el script se descarga después del contenido y no debería afectar las métricas principales, pero se vigila en cada medición de PageSpeed. Las pruebas con Playwright bloquean su dominio para no contaminar las estadísticas.

---

## RDA-009 · Verificación visual con Playwright MCP restringido a la vista previa local

- **Fecha:** 2026-12-14
- **Estado:** Aceptada

**Contexto:** el agente necesita ver el sitio renderizado para comprobar diseño, modos de color, idiomas y formularios. El desarrollador ya tiene una configuración endurecida de Playwright MCP en otro proyecto suyo.
**Decisión:** se adopta esa configuración, adaptada a este sitio: navegador aislado y sin cabeza, 360 × 800 px, `es-CL` y `America/Santiago`; navegación permitida solo a `http://127.0.0.1:4331` y `http://localhost:4331` (`pnpm preview --port 4331`); dominios de producción, vistas previas, Cloudflare, Google y redes bloqueados; un script de inicio que impide abrir enlaces externos, `mailto:`, `tel:` y envíos a otros orígenes; y dos hooks (`limitar-playwright-a-local.mjs` y `revisar-evaluate-playwright.mjs`) que validan cada herramienta antes de ejecutarla. La versión de `@playwright/mcp` se fija en `.mcp.json`.
**Alternativas consideradas:** revisar solo con capturas manuales del desarrollador, descartado porque alarga cada iteración.
**Consecuencias:** las mediciones sobre producción (PageSpeed, Search Console) siguen siendo evidencia del desarrollador. Actualizar `@playwright/mcp` exige revisar la lista de herramientas permitidas del hook.

---

## RDA-010 · Modo oscuro oficial: rojo profundo de `DESIGN.md`

- **Fecha:** 2026-12-14
- **Estado:** Aceptada

**Contexto:** el `index.html` del repositorio usa un modo oscuro gris neutro (`#111214`), mientras `DESIGN.md` y la maqueta de referencia del modo oscuro (archivo `valdivia-la-perla-del-sur-modo-oscuro.html`, guardado fuera del repositorio) usan rojo profundo (`#450000`) con tokens `--acc`, `--cta`, `--ctat` y `--ctah` que el repositorio no tiene (AUD-01-002).
**Decisión:** el modo oscuro oficial es el de `DESIGN.md`. La migración a Astro implementa sus tokens, no los del `index.html`.
**Alternativas consideradas:** conservar el gris neutro, descartado por el desarrollador.
**Consecuencias:** la comparación visual con la línea base en modo oscuro se hace contra `DESIGN.md`, no contra el `index.html` del repositorio.

---

## RDA-011 · Cloudflare Turnstile en el formulario de contacto

- **Fecha:** 2026-12-20
- **Estado:** Aceptada

**Contexto:** `spec-formulario-contacto.md` dejaba la protección contra spam en un campo trampa y dejaba fuera los desafíos de terceros. Al planificar 02-04, el desarrollador pidió la verificación de Cloudflare Turnstile, que ya usa en otro sitio suyo, para que los robots no puedan enviar la postal.
**Decisión:** el formulario usa Turnstile en modo «Managed» además del campo trampa. El script de `challenges.cloudflare.com` se carga recién cuando la persona empieza a usar el formulario (primer foco o toque), así la página de inicio no lo descarga al abrirse. La clave pública del widget vive en el código; la secreta, como secreto del Worker. El servidor valida el token con `siteverify` antes de enviar y rechaza el envío si falta o no es válido. Sin JavaScript, Turnstile no puede funcionar: el envío termina en la página de error, que ofrece escribir directo a `contacto@turismovaldivia.cl`. Aceptado por el desarrollador el 2026-12-20.
**Alternativas consideradas:** solo el campo trampa (la propuesta inicial de la especificación), descartado por el desarrollador; cargar Turnstile con la página, descartado porque suma un script de terceros al primer pantallazo y resta en PageSpeed.
**Consecuencias:** `AGENTS.md` (regla técnica 4) necesita una segunda excepción de terceros (propuesta P-003). La especificación cambia CA-07 (sin JavaScript, un envío termina en la página de error) y CA-10 (ningún script externo hasta que la persona usa el formulario). El widget autoriza `turismovaldivia.cl` y `felipe-cuevas.workers.dev`; en `localhost` el formulario usa la clave de prueba de Cloudflare.

