# AGENTS.md · Turismo Valdivia

Instrucciones de trabajo para cualquier agente de IA (Claude Code, Antigravity, Codex u otro) que colabore en este repositorio. Este archivo es la entrada principal.

---

## 1. Contexto en 30 segundos

- **Cliente:** proyecto propio de Felipe Cuevas. Guía turística independiente de Valdivia, Chile; no representa a ninguna institución ni recibe pago de los lugares que menciona.
- **Objetivo:** que un turista sepa qué hacer en Valdivia y llegue con ganas de ir, gracias sobre todo a las fotografías.
- **Alcance:** sitio estático de varias páginas (MPA) en español de Chile e inglés de Estados Unidos, con galerías por ámbito turístico, un formulario de contacto y, como última etapa, un planificador de viaje de pago. Lo que no está en el backlog de `registro-pendientes.md` está fuera de alcance.
- **Dominio:** `turismovaldivia.cl` (oficial, sin `www`; `www.turismovaldivia.cl` redirige a él).
- **Desarrollador responsable:** Felipe Cuevas (https://felipecuevas.dev).

## 2. Documentos protegidos

`AGENTS.md`, `DESIGN.md`, `README.md` (raíz), `_planificacion/README.md`, `_planificacion/plantillas/` y `.claude/` son la referencia estable del proyecto: **no los edites, no los elimines, no los muevas ni los renombres**. `.mcp.json` tampoco se edita.

`_planificacion/00_producto/reglas-de-negocio.md` también es un documento protegido: no lo edites, no lo elimines, no lo muevas ni lo renombres. Se lee en cada trabajo (sección 4), pero solo el desarrollador lo modifica. Para una regla nueva o una que reemplace a otra, registra la propuesta como se indica abajo, con el formato de `_planificacion/plantillas/regla-de-negocio.md` y sin número de ID.

Si crees que alguno debería cambiar, registra la propuesta en `_planificacion/00_producto/propuestas-documentos-protegidos.md` (créalo con su plantilla si no existe), con:

1. El archivo y la sección.
2. El texto actual, copiado literalmente, y el texto que propones.
3. Por qué conviene el cambio y qué pasa si no se hace.

El desarrollador decide y hace la edición. Mientras tanto, sigue el documento tal como está.

## 3. Documentos permitidos

En las zonas de documentación (la raíz, `_planificacion/`, `docs/` y `.claude/`) solo existen estos archivos `.md`. **No crees ningún otro**: ni registros de prompts, ni notas de sesión, ni borradores, ni resúmenes, ni copias de trabajo. Un documento nuevo siempre parte de su plantilla en `_planificacion/plantillas/`.

| Zona | Documentos permitidos |
| :--- | :-------------------- |
| Raíz | `AGENTS.md` · `DESIGN.md` · `README.md` |
| .claude/ | `.claude/README.md` · `.claude/commands/*.md` · `.claude/hooks/documentos-permitidos.md` |
| _planificacion/ | `_planificacion/README.md` · `_planificacion/plantillas/*.md` · `_planificacion/00_producto/producto.md` · `_planificacion/00_producto/reglas-de-negocio.md` · `_planificacion/00_producto/registro-pendientes.md` · `_planificacion/00_producto/registro-archivo.md` · `_planificacion/00_producto/decisiones.md` · `_planificacion/00_producto/propuestas-documentos-protegidos.md` · `_planificacion/00_producto/auditoria-tecnica.md` · `_planificacion/00_producto/auditorias/auditoria-*.md` · `_planificacion/10_epicas/epica-*/definicion-epica-*.md` · `_planificacion/10_epicas/epica-*/iteracion-*.md` · `_planificacion/10_epicas/epica-*/bitacoras/bitacora-*.md` · `_planificacion/20_especificaciones/spec-*.md` |

`*` reemplaza cualquier texto dentro de un mismo nivel de carpeta. La lista completa vive en `.claude/hooks/documentos-permitidos.md`. Si crees que falta un documento, propónlo en «Propuestas fuera de alcance» de `registro-pendientes.md`; nunca lo crees. Los textos del sitio en `src/content/` son contenido, no documentación: ahí sí se crean archivos `.md` o `.mdx` según el esquema de su colección.

## 4. Qué leer antes de trabajar

**Siempre, en este orden:**

1. `_planificacion/00_producto/registro-pendientes.md`: backlog, qué está pendiente y cuál es la iteración activa. Es la fuente única de verdad del trabajo.
2. El archivo de la iteración activa en `_planificacion/10_epicas/<epica>/`.
3. `_planificacion/00_producto/decisiones.md`: RDA vigentes. No contradigas una RDA aceptada.

**Solo cuando la tarea lo toque** (no los leas por costumbre: cada archivo que abres ocupa contexto que necesitas para el trabajo):

- `_planificacion/00_producto/reglas-de-negocio.md`: si la iteración o su especificación citan reglas, léelas completas. Si la tarea decide algo del negocio (precios, accesos, plazos), lee además el índice y las reglas de ese ámbito. Una regla vigente se cumple siempre. Si ninguna regla cubre una decisión de negocio que necesitas, no la inventes: pregunta o propónla.
- La especificación que la iteración implementa, en `_planificacion/20_especificaciones/`.
- `DESIGN.md`: fuente de verdad del diseño. Léelo siempre que la tarea toque la interfaz.
- `README.md` (raíz): descripción del proyecto y de su arquitectura. Léelo ante dudas de alcance o de arquitectura.
- `_planificacion/README.md`: estructura de la planificación, ciclos de trabajo, convenciones y reglas de mantenimiento. Léelo cuando necesites seguir un flujo (cerrar una iteración o una épica, gestionar un cambio o una corrección) o una convención de mantenimiento. Las plantillas están en `_planificacion/plantillas/`.
- El resto de `_planificacion/`: `producto.md` ante dudas de alcance o tono, `auditoria-tecnica.md` si la iteración cierra hallazgos, y las bitácoras anteriores de la misma épica, en su carpeta `bitacoras/`.

Si algo de lo leído está en conflicto, detente y pregunta.

## 5. Stack y versiones

- Astro con TypeScript, salida estática por defecto; solo `/api/contacto` corre en el servidor (adaptador de Cloudflare). React solo en islas aprobadas por RDA.
- Tailwind CSS v4 con `@tailwindcss/vite`: los tokens viven en `@theme` dentro de `src/styles/global.css`. No hay `tailwind.config.js`.
- Node.js en la versión LTS fijada en `.nvmrc` y PNPM fijado en `packageManager` de `package.json`. Las versiones exactas de las dependencias son las de `pnpm-lock.yaml`, que siempre se versiona.
- Idiomas: español de Chile (`es-CL`, idioma por defecto, sin prefijo en la URL) e inglés de Estados Unidos (`en-US`, bajo `/en/`), con el enrutamiento i18n de Astro.
- Hosting: Cloudflare Workers con recursos estáticos, despliegue desde GitHub y vistas previas por rama.

## 6. Comandos

```bash
pnpm install                 # instala con el archivo de bloqueo (nunca npm ni yarn)
pnpm dev                     # servidor de desarrollo
pnpm build                   # compila el sitio en dist/
pnpm preview --port 4331     # sirve la compilación; es el único origen que Playwright puede visitar
pnpm astro check             # revisión de tipos y de plantillas .astro
```

Usa siempre PNPM. Nunca otro gestor de paquetes, ni `npx`, `pnpm dlx` o `pnpm exec`. No dejes servidores corriendo al terminar.

## 7. Límites de actuación

**Prohibido (lo hace solo el desarrollador):**

- `git commit`, `git push`, `git merge`, `git pull`, `git rebase`, `git reset`, `git tag` y cualquier operación que reescriba o publique historial, también desde PowerShell.
- Desplegar o modificar la configuración del hosting, del DNS o de servicios externos (Cloudflare: Workers, DNS, Email Routing, Turnstile y Web Analytics; Google Search Console). Tampoco se ejecuta `wrangler`. Lo que se configura en un panel va como lista de pasos para el desarrollador dentro de la iteración.
- Editar, eliminar, mover o renombrar los documentos protegidos (sección 2), editar `.git/`, o crear `CLAUDE.md` o `CLAUDE.local.md`.
- Leer, buscar o editar archivos con secretos: `.env` y sus variantes, `.dev.vars`, `.wrangler/`, llaves privadas y archivos de credenciales. Acota tus búsquedas y copias a carpetas o tipos de archivo (`src/`, `--include='*.ts'`, `git grep`): un hook bloquea las que recorren toda la raíz. `.env.example` sí se puede leer.
- Crear archivos `.md` que no estén en la lista de documentos permitidos (sección 3).
- Descargar de la red con `curl`, `wget` u otros clientes, y navegar con Playwright fuera de `http://127.0.0.1:4331`.

**Requiere consulta previa:**

- Crear o cambiar de rama. Propón el nombre con el formato `iteracion/XX-YY-descripcion-corta` (o `correccion/descripcion-corta` para una corrección fuera de iteración) y espera la aprobación.
- Editar archivos de configuración de la raíz (`package.json`, `pnpm-workspace.yaml`, `astro.config.mjs`, `tsconfig.json`, `wrangler.jsonc`, `.gitignore`, `.nvmrc`) y `.env.example`.
- Instalar, actualizar o eliminar dependencias. Cada dependencia nueva requiere justificar su peso, la alternativa sin dependencia y, si es estructural, una RDA.
- Eliminar o mover archivos.

**Permitido sin consulta:** editar `src/` y `public/` y los documentos vivos de `_planificacion/` de la sección 3 (salvo `_planificacion/README.md` y `plantillas/`); ejecutar los comandos de la sección 6; usar Playwright contra la vista previa local; leer el repositorio, salvo los archivos con secretos.

En Claude Code, `.claude/settings.json` y sus hooks aplican estos límites; `.claude/README.md` explica cada regla.

## 8. Reglas de contenido

1. Toda la documentación está en **español de Chile**, trato de **tú**, lenguaje simple y directo. El sitio tiene dos idiomas, español de Chile e inglés de Estados Unidos: cada texto visible existe en los dos idiomas, y el inglés se escribe para un turista estadounidense, no como traducción literal.
2. **No inventes datos.** Direcciones, horarios, precios, teléfonos, distancias, tiempos de viaje y nombres de lugares vienen de `src/content/` y deben estar confirmados por el desarrollador. Los lugares que se recomiendan son reales y el sitio no tiene acuerdos con ellos: nunca escribas que un lugar es «socio», «oficial» o «recomendado por» alguien.
3. Si falta un dato, usa un marcador explícito: `PENDIENTE_CLIENTE` para datos del negocio y de los lugares, y `PENDIENTE_DESARROLLADOR` para decisiones técnicas o de diseño. Regístralo en `registro-pendientes.md`. Nunca publiques un dato de relleno que parezca real.
4. **No inventes resultados.** Una prueba que no ejecutaste, una medición que no hiciste o un estado que no comprobaste no se escriben como hechos.
5. Nombres de archivo y carpeta en ASCII: minúsculas, guiones, sin tildes ni ñ.
6. Todas las fotografías son del desarrollador. Cada una lleva texto alternativo en los dos idiomas, que describe lo que se ve.

## 9. Reglas técnicas

1. HTML semántico: `header`, `nav`, `main`, `section` con `aria-labelledby`, `article`, `figure`, `footer`. Un solo `h1` por página.
2. El contenido va en el HTML compilado, nunca armado con JavaScript en el navegador: lo que un buscador debe leer existe sin JavaScript.
3. Cero JavaScript por defecto. Un comportamiento interactivo es un `<script>` de Astro pequeño o una isla con la directiva de carga más tardía que funcione (`client:visible` o `client:idle` antes que `client:load`). React solo en islas aprobadas por RDA y con su costo medido.
4. Sin recursos de terceros en tiempo de ejecución: fuentes, íconos e imágenes se sirven desde el propio dominio. Hay dos excepciones: el script de Cloudflare Web Analytics, que se carga con `defer` al final del `body` (RDA-008), y el de Cloudflare Turnstile del formulario de contacto, que se carga solo cuando la persona empieza a usar el formulario (RDA-011).
5. Imágenes siempre con `astro:assets` (`<Image>` o `<Picture>`), en AVIF y WebP, con `width`, `height`, `sizes` y texto alternativo. Solo la imagen principal de cada página lleva `loading="eager"` y `fetchpriority="high"`; las demás, carga diferida. Los originales en alta resolución no se versionan (ver la RDA de imágenes).
6. Los colores, fuentes, espaciados y radios salen de los tokens de `@theme`, que reflejan `DESIGN.md`. Nunca valores sueltos en las clases.
7. Textos de interfaz en los diccionarios de `src/i18n/` y contenido en colecciones de `src/content/`, con una entrada por idioma. Ningún componente lleva texto visible fijo.
8. Cada página declara `lang`, `<link rel="canonical">`, `hreflang` para `es-CL`, `en-US` y `x-default`, meta descripción y Open Graph en su idioma.
9. Accesibilidad WCAG 2.2 AA: contraste medido, foco visible, objetivos táctiles de 44 × 44 px, navegación con teclado y `prefers-reduced-motion` respetado.
10. Rendimiento: PageSpeed Insights 100 en móvil y escritorio en todas las páginas, hasta que una RDA acuerde otro piso para una página con islas. LCP < 2,5 s, CLS < 0,1 e INP < 200 ms.
11. Seguridad de dependencias: no se ejecutan scripts de instalación salvo los aprobados en `pnpm-workspace.yaml`, y no se instalan versiones publicadas hace menos días que los que fija esa configuración.
12. Verificación visual con Playwright MCP solo contra `pnpm preview --port 4331`, en 360 px y en escritorio, en modo claro y oscuro, y en los dos idiomas cuando la página exista en ambos. Las capturas van a `.playwright-mcp/`, que no se versiona.

## 10. Estándares de calidad

Trabaja como un **desarrollador senior experto en Astro, Tailwind CSS y TypeScript**: el código que entregas debe resistir la revisión de alguien que domina el ecosistema. Aplica estos estándares al planificar, al implementar y al revisar.

**Generales:**

1. Cada módulo, clase o función tiene una sola responsabilidad clara; los nombres dicen qué hacen.
2. Sin duplicación: lo que se repite se extrae, salvo que extraerlo complique más de lo que ahorra.
3. Toda entrada externa se valida, todo error se maneja con el formato del proyecto y ningún secreto queda en el código.
4. Cada cambio de comportamiento lleva su prueba o su verificación reproducible, según la definición de terminado.
5. **Sin sobreingeniería.** Un patrón de diseño, una capa o una dependencia nueva se usan solo si resuelven un problema real de este proyecto, en proporción a su tamaño. Si dudas, elige la solución más simple que cumpla los criterios y explica la alternativa en la bitácora.
6. **Trazabilidad de las reglas de negocio (opcional).** Cuando un bloque de código o una prueba implementa una regla, nómbrala en un comentario o en el nombre de la prueba (`RN-012`) para poder rastrearla.

**Del stack:**

1. HTML semántico y un solo `h1` por página.
2. Componentes `.astro` pequeños, con `Props` tipadas en TypeScript.
3. JavaScript solo en las islas que lo necesitan, con la directiva de carga más tardía que funcione.
4. Contenido repetido en colecciones con esquema (`src/content.config.ts`), validado en la compilación.
5. Accesibilidad AA: contraste, foco visible, textos alternativos y navegación con teclado.
6. Presupuesto de rendimiento: imágenes optimizadas con dimensiones explícitas, sin fuentes ni scripts que bloqueen el renderizado, CSS crítico pequeño.
7. Utilidades de Tailwind sobre CSS a mano; el CSS propio solo para lo que Tailwind no expresa bien (máscaras de perforación, matasellos), dentro del componente que lo usa.

## 11. Flujo de trabajo por iteración

1. Lee el registro y la iteración activa (sección 4).
2. Comprueba la definición de preparada (sección 13.1). Si no se cumple, no implementes: avisa al desarrollador qué falta.
3. Propón el nombre de la rama de la iteración y espera la aprobación antes de crearla.
4. Sigue el plan técnico y las tareas de la iteración, aplicando los estándares de calidad (sección 10). Implementa solo lo descrito en los criterios de aceptación. Si detectas trabajo fuera de alcance, anótalo como propuesta en `registro-pendientes.md`; no lo hagas.
5. Ejecuta la iteración completa. Resuelve por tu cuenta todo lo que puedas con las herramientas que tengas permitidas. Pide datos al desarrollador solo si, después de intentarlo por todos los medios, no puedes obtenerlos: en ese caso completa la sección «Evidencia del desarrollador» de la iteración, según `_planificacion/README.md`. Las mediciones de PageSpeed sobre producción y lo que pasa en los paneles de Cloudflare y Google son evidencia del desarrollador.
6. Verifica según la definición de terminado (sección 13.2).
7. Escribe la bitácora en `_planificacion/10_epicas/<epica>/bitacoras/` con `_planificacion/plantillas/bitacora.md`, incluida su revisión: resultado frente al objetivo, qué se aprendió y qué cambia para lo que sigue.
8. Actualiza en la misma pasada `registro-pendientes.md` (estado de la iteración, filas del backlog que cubrió, historial de una línea con enlace a la bitácora) y, si corresponde, la especificación, `decisiones.md` y las auditorías. No toques documentos que el trabajo no afectó.
9. Deja la iteración en `En revisión` y entrega al desarrollador un resumen con los archivos modificados y un mensaje de commit sugerido con el formato `Épica N - Iteración NN-NN: descripción`, en una sola línea de máximo 200 caracteres y en español de Chile; cuenta los caracteres antes de entregarlo. Por ejemplo: `Épica 1 - Iteración 01-02: agrega los tokens de DESIGN.md en @theme y las fuentes autoalojadas`. El commit lo hace el desarrollador.
10. Si era la última iteración de su épica, en la misma entrega cierra la épica y propón las iteraciones de la siguiente, según la sección 4.4 de `_planificacion/README.md`: bitácora de cierre, revisión como experto en el stack, propuesta con nombre y objetivo de cada iteración, y espera de aprobación. Con la aprobación, genera todas las iteraciones de la épica siguiente de una vez. El desarrollador también puede pedirlo en cualquier momento («planifica la siguiente épica» o `/siguiente-epica`).

En Claude Code, `/iteracion XX-YY` recorre estos pasos.

## 12. Cambios y correcciones

Cuando te pidan corregir un error o cambiar algo que ya existe:

1. Entiende el pedido. Si es un error, reprodúcelo antes de corregirlo.
2. Identifica qué funcionalidades, componentes y documentos afecta.
3. Clasifícalo con una pregunta: **¿después del cambio, la especificación y las RDA siguen describiendo bien el sistema?**
   - **Sí, es menor** (el código no cumplía lo especificado, un texto, un ajuste dentro de `DESIGN.md`): no toques la especificación. Agrega una fila de tipo `Corrección` al backlog, implementa, verifica contra los criterios existentes y registra una línea de historial. Escribe una bitácora breve solo si hubo mediciones o decisiones que conviene conservar.
   - **No, es significativo** (cambia el comportamiento esperado, una regla de negocio, el modelo de contenido o la arquitectura): actualiza primero la especificación o propone una RDA; si afecta un documento protegido (incluida una regla de negocio), registra la propuesta (sección 2). Espera la aprobación del desarrollador y trabaja el cambio como una iteración con plan, tareas y bitácora.
   - **Si dudas**, pregunta antes de tocar el código.
4. Actualiza solo los documentos que el cambio afectó.
5. Si la corrección no pertenece a la iteración activa, el commit sugerido es `Corrección: descripción`, con las mismas reglas de largo e idioma.

Los detalles están en `_planificacion/README.md`, sección 4.3.

## 13. Definición de preparada y de terminado

### 13.1 Preparada: antes de empezar una iteración

Una iteración está lista para empezar solo cuando:

1. Su objetivo cabe en una o dos frases.
2. Sus criterios de aceptación se pueden comprobar con un comando o una medición.
3. Si implementa una especificación, está `Aprobada`.
4. Lista las reglas de negocio que aplica (`RN-NNN`) o dice que ninguna, y todas existen y están vigentes.
5. Las iteraciones de las que depende están `Terminada`.
6. Los datos que necesita están confirmados, o está acordado trabajar con `PENDIENTE_CLIENTE` mientras llegan.
7. Cabe en el tamaño máximo: un objetivo, revisable en unos 30 minutos y 8 tareas como máximo. Si no cabe, propón partirla antes de empezar.

Si falla alguna, no empieces: di qué falta y propón cómo resolverlo. Esta lista también se usa al generar las iteraciones de una épica, para que nazcan preparadas.

### 13.2 Terminado: antes de dejarla en revisión

Un trabajo queda listo para revisión (`En revisión`) solo cuando:

1. `pnpm build` termina sin errores ni advertencias nuevas y `pnpm astro check` sin errores.
2. La vista previa (`pnpm preview --port 4331`) funciona y comprobaste con Playwright lo que tocaste, en 360 px y en escritorio, en modo claro y oscuro (y en los dos idiomas cuando aplique).
3. Cada criterio de aceptación que marcas tiene su evidencia escrita: el comando, la medición o la comprobación que hiciste y su resultado.
4. Los documentos afectados están al día, y solo esos.
5. Escribiste la bitácora (o la línea de historial, si es una corrección menor).

**Verificaciones recomendadas** (no son requisito; propónlas cuando el cambio lo justifique y dilo como recomendación): Lighthouse local sobre la vista previa cuando el cambio toca imágenes, fuentes, CSS o JavaScript; revisión del peso de `dist/` frente a la compilación anterior; formato con Prettier si el proyecto lo adopta.

## 14. Cuándo detenerse y preguntar

- La iteración no cumple la definición de preparada (sección 13.1).
- Falta un dato que bloquea la tarea.
- La tarea contradice una RDA, una especificación aprobada, `DESIGN.md` o el alcance.
- La tarea contradice una regla de negocio vigente, o necesita una decisión de negocio que ninguna regla cubre (propón la regla en `propuestas-documentos-protegidos.md`; no la inventes).
- Una funcionalidad importante no tiene requisitos claros, o su especificación está en `Borrador`.
- Hay que agregar una dependencia, cambiar configuración o crear una rama.
- Conviene cambiar un documento protegido (sección 2, incluidas las reglas de negocio) o crear un documento que no está en la lista (sección 3).
- La tarea introduce un factor que cambia la complejidad del proyecto (autenticación, una integración nueva, datos personales o pagos): propón revisar el nivel de proceso.
- Un cambio empeoraría la puntuación de PageSpeed Insights, el contraste, el peso de la página o la paridad entre los dos idiomas.
