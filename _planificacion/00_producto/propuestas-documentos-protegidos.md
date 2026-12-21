# Propuestas de cambio a documentos protegidos

Cambios que los agentes proponen para `AGENTS.md`, `DESIGN.md`, `README.md`, `_planificacion/README.md`, `_planificacion/plantillas/`, `_planificacion/00_producto/reglas-de-negocio.md` o `.claude/`. **Ningún agente los aplica:** los revisa y aplica el desarrollador. Es la única fuente vigente de propuestas: no se repiten en las bitácoras, que solo enlazan aquí.

## Cómo aplicarlas

1. Revisa la tabla de estado y abre cada propuesta `Pendiente`.
2. Comprueba que el «Texto actual» siga igual en el documento. Si cambió, la propuesta ya no vale: pídele al agente que la rehaga.
3. Aplica el «Texto propuesto» o descártala, y cambia su estado en la tabla con la fecha.

## Estado de las propuestas

| ID | Documento y sección | Origen | Fecha | Estado |
| :- | :------------------ | :----- | :---- | :----- |
| P-001 | `DESIGN.md` · 9. Implementación de los tokens | Iteración 01-02 | 2026-12-20 | Aplicada (2026-12-20, commit `433f451`) |
| P-002 | `DESIGN.md` · 5. Componentes, 6. Iconografía y 7. Imágenes | Iteraciones 01-03 y 01-05 | 2026-12-20 | Aplicada (2026-12-20, commit `433f451`) |
| P-003 | `AGENTS.md` · 7. Límites de actuación y 9. Reglas técnicas (regla 4) | Iteración 02-04 | 2026-12-20 | Aplicada (c88427f) |
| P-004 | `DESIGN.md` · 5. Componentes (fila «Navegación») | Cierre de la Épica 02 | 2026-12-21 | Aplicada (a5c4a46) |
| P-005 | `DESIGN.md` · 2.2 Acento y texto, mapa de color (pie) y 5. Componentes (fila «Pie de página») | Corrección de 01-04 | 2026-12-21 | Pedida por el desarrollador; pendiente de aplicar |

## P-001 · Nombres de los tokens en Tailwind CSS v4

- **Documento:** `DESIGN.md`
- **Sección:** 9. Implementación de los tokens
- **Por qué:** Tailwind CSS v4 solo convierte en utilidades las variables de `@theme` que llevan el prefijo de su tipo (`--color-`, `--font-`, `--ease-`…). Con los nombres literales del documento (`--paper`, `--ease`) no existirían utilidades como `bg-paper`, así que la iteración 01-02 los escribió con prefijo. Si no se aplica, el documento dice «con los mismos nombres» y el código no lo cumple al pie de la letra, lo que puede confundir a un agente en una revisión futura.

**Texto actual** (copiado literalmente del documento):

```text
Los tokens viven en `@theme` dentro de `src/styles/global.css` (Tailwind CSS v4) con los mismos nombres de este documento, y se usan como utilidades o variables. Los objetos de papel redefinen sus tokens en su propio selector. Ningún componente escribe un color, una fuente o una medida que no venga de un token o de este documento.
```

**Texto propuesto:**

```text
Los tokens viven en `@theme` dentro de `src/styles/global.css` (Tailwind CSS v4). Tailwind exige un prefijo por tipo de token, así que cada uno conserva el nombre de este documento detrás de ese prefijo: `--paper` es `--color-paper` (utilidad `bg-paper`), `--ease` es `--ease-postal` y las familias son `--font-disp` y `--font-sans`. Se usan como utilidades o variables. Los objetos de papel redefinen sus tokens en su propio selector (utilidad `papel`). Ningún componente escribe un color, una fuente o una medida que no venga de un token o de este documento.
```

## P-002 · Fotografías en todos los sellos de lugar

- **Documento:** `DESIGN.md`
- **Sección:** 5. Componentes («Sello de lugar»), 6. Iconografía («Lugares sin fotografía») y 7. Imágenes (punto 1)
- **Por qué:** la página de inicio ya tiene una fotografía propia del desarrollador para cada uno de los cinco lugares y otra para la estampilla de la postal (iteraciones 01-03 y 01-05). El documento todavía describe sellos con ilustración, salvo el destacado, y recortes de la foto principal en la postal. Si no se aplica, una revisión de paridad futura marcaría las fotos como una diferencia con el diseño.

**Texto actual** (copiado literalmente del documento):

```text
| Sello de lugar | Botón con perforación y marco interior de 1.5px `#dc0000`, proporción 4:5. Contiene una ilustración lineal roja (o fotografía en el sello destacado), el nombre del lugar abajo y un valor facial en la esquina superior derecha («RÍO», «MERCADO», «HISTORIA», «CERVEZA», «NATURALEZA»). El destacado lleva fotografía, valor facial en caja roja con texto blanco y ocupa dos filas. Hover: sube 4px y gira −0.6°. Seleccionado (`aria-pressed="true"`): sube 4px y muestra la marca de timbrado. |
```

```text
| Lugares sin fotografía | Ilustraciones lineales rojas (pez, cañón sobre muro, jarra de cerveza, cisne de cuello negro), trazo 2.2 y detalles de 1.3 a 1.6, provisorias hasta tener fotografías propias de cada lugar |
```

```text
1. Todas las fotografías son del desarrollador. La foto principal de la página de inicio es el atardecer sobre el río Valdivia desde el muelle de la costanera, con la bandera de Valdivia; los recortes del muelle, de la bandera y del árbol a contraluz salen de la misma foto.
```

**Texto propuesto:**

```text
| Sello de lugar | Botón con perforación y marco interior de 1.5px `#dc0000`, proporción 4:5. Contiene la fotografía del lugar (o una ilustración lineal roja si todavía no la tiene), el nombre del lugar abajo y un valor facial en la esquina superior derecha («RÍO», «MERCADO», «HISTORIA», «CERVEZA», «NATURALEZA»). El destacado lleva valor facial en caja roja con texto blanco y ocupa dos filas. Hover: sube 4px y gira −0.6°. Seleccionado (`aria-pressed="true"`): sube 4px y muestra la marca de timbrado. |
```

```text
| Lugares sin fotografía | Ilustraciones lineales rojas (pez, cañón sobre muro, jarra de cerveza, cisne de cuello negro), trazo 2.2 y detalles de 1.3 a 1.6, solo mientras un lugar no tenga fotografía propia |
```

```text
1. Todas las fotografías son del desarrollador. La foto principal de la página de inicio es el atardecer sobre el río Valdivia desde el muelle de la costanera, con la bandera de Valdivia; la estampilla de Cultura es un recorte de la bandera de esa misma foto. Cada lugar de Turismo tiene su propia fotografía, y la estampilla de la postal muestra Valdivia desde lo alto.
```

## P-003 · Excepción para Cloudflare Turnstile en el formulario

- **Documento:** `AGENTS.md`
- **Sección:** 7. Límites de actuación (primer punto de «Prohibido») y 9. Reglas técnicas (regla 4)
- **Por qué:** el 2026-12-20 el desarrollador pidió proteger el formulario de contacto con Cloudflare Turnstile y aceptó la excepción (RDA-011). Turnstile solo funciona cargando su script desde `challenges.cloudflare.com`, y la regla 4 hoy permite un único script de terceros. Si no se aplica, el código de 02-04 contradice `AGENTS.md` y un agente lo marcaría como infracción en una revisión. El archivo completo con los dos cambios aplicados se entregó aparte (`p-003/AGENTS.md` en la carpeta del proyecto).

**Texto actual** (copiado literalmente del documento):

```text
- Desplegar o modificar la configuración del hosting, del DNS o de servicios externos (Cloudflare: Workers, DNS, Email Routing y Web Analytics; Google Search Console). Tampoco se ejecuta `wrangler`. Lo que se configura en un panel va como lista de pasos para el desarrollador dentro de la iteración.
```

```text
4. Sin recursos de terceros en tiempo de ejecución: fuentes, íconos e imágenes se sirven desde el propio dominio. La única excepción es el script de Cloudflare Web Analytics, que se carga con `defer` al final del `body`.
```

**Texto propuesto:**

```text
- Desplegar o modificar la configuración del hosting, del DNS o de servicios externos (Cloudflare: Workers, DNS, Email Routing, Turnstile y Web Analytics; Google Search Console). Tampoco se ejecuta `wrangler`. Lo que se configura en un panel va como lista de pasos para el desarrollador dentro de la iteración.
```

```text
4. Sin recursos de terceros en tiempo de ejecución: fuentes, íconos e imágenes se sirven desde el propio dominio. Hay dos excepciones: el script de Cloudflare Web Analytics, que se carga con `defer` al final del `body` (RDA-008), y el de Cloudflare Turnstile del formulario de contacto, que se carga solo cuando la persona empieza a usar el formulario (RDA-011).
```

## P-004 · Selector de idioma en la navegación

- **Documento:** `DESIGN.md`
- **Sección:** 5. Componentes, fila «Navegación» de la tabla
- **Por qué:** el 2026-12-21 el desarrollador aprobó, junto con las iteraciones de la Épica 03, que el selector de idioma sea un enlace de texto «EN» / «ES» en la navegación y en el menú móvil (RDA-005). `DESIGN.md` describe la navegación sin selector; si no se aplica, la iteración 03-02 agrega un elemento que el documento de diseño no contempla y una revisión lo marcaría como desviación.

**Texto actual** (copiado literalmente del documento):

```text
| Navegación | Barra fija de 72px. A la izquierda, la silueta de la bandera de Valdivia (máscara SVG de 26×21px) y el wordmark «VALDIVIA». A la derecha, los enlaces de las secciones, el botón circular de 44px para cambiar el modo (ícono luna o sol) y el botón principal «Planifica tu viaje». Sobre el hero es transparente con texto blanco; al pasar el 75 % del alto de la ventana cambia a fondo `--paper` con un filete inferior `--line`. Enlace activo o en hover: subrayado inferior de 2px en `currentColor`, y la sección visible se marca con `aria-current`. Bajo 980px los enlaces pasan a un menú desplegable que abre un botón circular de 44px. |
```

**Texto propuesto:**

```text
| Navegación | Barra fija de 72px. A la izquierda, la silueta de la bandera de Valdivia (máscara SVG de 26×21px) y el wordmark «VALDIVIA». A la derecha, los enlaces de las secciones, el selector de idioma, el botón circular de 44px para cambiar el modo (ícono luna o sol) y el botón principal «Planifica tu viaje». El selector es un enlace de texto con el código del otro idioma («EN» en español, «ES» en inglés), en la misma fuente, tamaño y color que los enlaces de sección y con un área táctil de al menos 44px; lleva a la misma página en el otro idioma. Sobre el hero es transparente con texto blanco; al pasar el 75 % del alto de la ventana cambia a fondo `--paper` con un filete inferior `--line`. Enlace activo o en hover: subrayado inferior de 2px en `currentColor`, y la sección visible se marca con `aria-current`. Bajo 980px los enlaces pasan a un menú desplegable que abre un botón circular de 44px; el selector de idioma va al final de ese menú. |
```

## P-005 · Píldora roja para la firma del autor en el pie

- **Documento:** `DESIGN.md`
- **Sección:** 2.2 Acento y texto (fila `--red`), mapa de color por sección (fila «Pie de página») y 5. Componentes (fila «Pie de página»)
- **Por qué:** el 2026-12-21 el desarrollador pidió que «Felipe Cuevas Dev» vaya dentro de una píldora roja de la paleta del sitio, porque «Desarrollado porFelipe Cuevas Dev» se veía pegado y sin presencia. Si no se aplica, el pie del código no coincide con `DESIGN.md` y una revisión de paridad lo marcaría como desviación.

**Texto actual** (copiado literalmente del documento):

```text
| `--red` | `#dc0000` | `#dc0000` | Rojo de bandera: botones, bordes de sellos, matasellos, franja de Gastronomía, selección de texto |
```

**Texto propuesto:**

```text
| `--red` | `#dc0000` | `#dc0000` | Rojo de bandera: botones, bordes de sellos, matasellos, franja de Gastronomía, píldora de la firma del pie, selección de texto |
```

**Texto actual** (copiado literalmente del documento):

```text
| Pie de página | Fondo `#f4f5f6`; wordmark `#dc0000` | Fondo `#560303`; wordmark `#ff2a1a`; texto blanco |
```

**Texto propuesto:**

```text
| Pie de página | Fondo `#f4f5f6`; wordmark `#dc0000`; píldora de la firma `#dc0000` con texto `#ffffff` | Fondo `#560303`; wordmark `#ff2a1a`; texto blanco; píldora de la firma `#dc0000` con texto `#ffffff` |
```

**Texto actual** (copiado literalmente del documento):

```text
y «Desarrollado por Felipe Cuevas Dev» con enlace a https://felipecuevas.dev en una pestaña nueva. |
```

**Texto propuesto:**

```text
y «Desarrollado por» seguido de «Felipe Cuevas Dev» dentro de una píldora: fondo `--red` (`#dc0000` en ambos modos), texto blanco 600 del tamaño del pie, esquinas completamente redondeadas, alto mínimo de 28px, padding horizontal de 14px, sombra suave rojiza y fondo `#b80000` en hover con transición de 0.25s. Enlaza a https://felipecuevas.dev en una pestaña nueva. |
```

## Propuestas de reglas de negocio

Una regla nueva, o una que reemplaza a otra, se propone aquí con el mismo formato:

- **Documento:** `_planificacion/00_producto/reglas-de-negocio.md`
- **Sección:** «Reglas vigentes · regla nueva» o «Reglas vigentes · reemplaza a RN-NNN».
- **Texto actual:** para una regla nueva, «(no existe)»; para un reemplazo, el bloque de la regla actual copiado literalmente.
- **Texto propuesto:** el bloque completo con el formato de `plantillas/regla-de-negocio.md`, **sin número** (se deja `RN-NNN`). El desarrollador asigna el siguiente ID al aceptarla y mueve la regla reemplazada a la sección de obsoletas.
- **Por qué:** qué dice el cliente o qué se observó, y quién lo confirmó. No se propone una regla que nadie confirmó: se pregunta.
