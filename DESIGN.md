# DESIGN.md · Sistema de diseño de Turismo Valdivia

Fuente única de verdad del diseño del sitio, en modo claro y modo oscuro y en sus dos idiomas. Parte del diseño de la página de inicio aprobado por el desarrollador.

---

## 1. Concepto visual

**Valdivia como una emisión postal conmemorativa.** La ciudad se muestra con el lenguaje de los sellos y matasellos: bordes perforados (dentado de estampilla), matasellos circulares con líneas onduladas de cancelación, lugares organizados como una hoja de sellos y un formulario de contacto con forma de reverso de postal. La paleta parte de los colores de la bandera de Valdivia: blanco absoluto y rojo `#dc0000`.

1. **Los objetos de papel no cambian de modo.** Sellos, fichas y postal son papel blanco con tinta roja en claro y en oscuro: representan objetos impresos.
2. **La fotografía manda.** Las fotos son el principal argumento del sitio; el diseño las enmarca (sellos, estampillas) sin competir con ellas.
3. **Rojo con medida.** El rojo de bandera marca acción, sellos y acentos; el texto de lectura va en tinta neutra.

## 2. Color

Los colores se definen como variables CSS con `light-dark()`. El tema se elige con el atributo `data-theme="light" | "dark"` en `<html>` o, si no está, con la preferencia del sistema (`color-scheme: light dark`).

### 2.1 Superficies

| Token | Modo claro | Modo oscuro | Uso |
| :---- | :--------- | :---------- | :-- |
| `--paper` | `#ffffff` | `#450000` | Fondo principal de página (inicio e intro, Cultura, Contacto) y barra de navegación fija |
| `--fog` | `#f4f5f6` | `#560303` | Fondo alterno (Turismo, pie de página) y fondo de los campos de formulario |
| `--mist` | `#e8eaec` | `#660707` | Tono adicional de superficie disponible en la paleta |
| `--line` | `#dfe2e5` | `rgb(255 255 255 / .2)` | Filetes, divisores y bordes finos |

### 2.2 Acento y texto

| Token | Modo claro | Modo oscuro | Uso |
| :---- | :--------- | :---------- | :-- |
| `--ink` | `#151515` | `#ffffff` | Texto principal y titulares |
| `--ink2` | `#4b4e53` | `#ebe3e2` | Párrafos y texto secundario |
| `--red` | `#dc0000` | `#dc0000` | Rojo de bandera: botones, bordes de sellos, matasellos, franja de Gastronomía, píldora de la firma del pie, selección de texto |
| `--redt` | `#dc0000` | `#ff2a1a` | Rojo para titulares grandes sobre el fondo de página («en bote», timbre de la intro, wordmark del pie) |
| `--acc` | `#dc0000` | `#ffffff` | Acento de elementos pequeños sobre el fondo de página (sellos circulares de Cultura, anillo de foco, hover de enlaces del pie) |
| `--cta` | `#dc0000` | `#ffffff` | Fondo del botón principal |
| `--ctat` | `#ffffff` | `#dc0000` | Texto del botón principal |
| `--ctah` | `#b80000` | `#f1f1f1` | Fondo del botón principal en hover |

**Objetos de papel.** Los sellos de lugares, los sellos de Gastronomía, la ficha de lugar, la postal de contacto, la estampilla fotográfica de Cultura y la estampilla pequeña de la postal fijan dentro de sí estos valores, en ambos modos: `--paper` `#ffffff`, `--fog` `#f4f5f6`, `--ink` `#151515`, `--ink2` `#4b4e53`, `--line` `#dfe2e5`, `--redt`, `--acc` y `--cta` `#dc0000`, `--ctat` `#ffffff` y `--ctah` `#b80000`.

**Mapa de color por sección:**

| Sección | Modo claro | Modo oscuro |
| :------ | :--------- | :---------- |
| Navegación sobre el hero | Transparente, texto y bandera en blanco | Igual |
| Navegación fija (al desplazarse) | Fondo `#ffffff`, texto `#151515`, bandera `#dc0000`, botón rojo con texto blanco | Fondo `#450000`, texto `#ffffff`, bandera `#ff2a1a`, botón blanco con texto `#dc0000` |
| Hero | Fotografía con degradado oscuro neutro; texto blanco; botón `#dc0000` | Igual |
| Intro | Fondo `#ffffff`; timbre y «en bote» en `#dc0000` | Fondo `#450000`; timbre y «en bote» en `#ff2a1a`; texto blanco |
| Turismo | Fondo `#f4f5f6`; sellos y ficha en papel blanco | Fondo `#560303`; sellos y ficha en papel blanco |
| Cultura | Fondo `#ffffff`; sellos circulares `#dc0000` | Fondo `#450000`; sellos circulares blancos |
| Gastronomía | Franja `#dc0000`, texto blanco, sellos de papel blanco | Igual |
| Contacto | Fondo `#ffffff`, postal blanca con sombra | Fondo `#450000`, postal blanca con sombra |
| Pie de página | Fondo `#f4f5f6`; wordmark `#dc0000`; píldora de la firma `#dc0000` con texto `#ffffff` | Fondo `#560303`; wordmark `#ff2a1a`; texto blanco; píldora de la firma `#dc0000` con texto `#ffffff` |

**Otros colores:** selección de texto con fondo `#dc0000` y texto `#ffffff`; degradado del hero de `rgb(12 10 8 / .78)` a `rgb(12 10 8 / .35)` y luego transparente, de abajo hacia arriba, más un velo lateral `rgb(12 10 8 / .45)` desde la izquierda.

### 2.3 Contraste

Medido con la fórmula de WCAG 2.2 sobre los valores de los tokens.

| Par | Ratio | Uso permitido |
| :-- | :---- | :------------ |
| `#151515` sobre `#ffffff` | 18,26:1 | Cualquier texto |
| `#4b4e53` sobre `#ffffff` | 8,35:1 | Cualquier texto |
| `#4b4e53` sobre `#f4f5f6` | 7,65:1 | Cualquier texto |
| `#dc0000` sobre `#ffffff` (y blanco sobre `#dc0000`) | 5,19:1 | Cualquier texto, botones |
| `#ffffff` sobre `#b80000` | 6,91:1 | Botón en hover |
| `#dc0000` sobre `#f4f5f6` | 4,76:1 | Cualquier texto |
| `#ffffff` sobre `#450000` | 16,76:1 | Cualquier texto |
| `#ebe3e2` sobre `#450000` | 13,26:1 | Cualquier texto |
| `#ffffff` sobre `#560303` | 14,89:1 | Cualquier texto |
| `#ebe3e2` sobre `#560303` | 11,79:1 | Cualquier texto |
| `#dc0000` sobre `#f1f1f1` | 4,60:1 | Botón principal en hover, modo oscuro |
| `#ff2a1a` sobre `#450000` | 4,47:1 | Solo texto grande (titulares) |
| `#ff2a1a` sobre `#560303` | 3,97:1 | Solo texto grande (wordmark del pie) |

Regla práctica: `--redt` en modo oscuro (`#ff2a1a`) se usa solo en titulares de 24 px o más (o 18,66 px en negrita); nunca en texto de lectura ni en elementos pequeños, que usan `--acc`. El texto sobre fotografías va siempre sobre el degradado del hero.

## 3. Tipografía

| Rol | Familia | Pesos | Uso |
| :-- | :------ | :---- | :-- |
| Display | Big Shoulders Display | 600, 800, 900 | Titulares, nombre de la ciudad, nombres de lugares y platos, valores de sellos, textos de matasellos |
| Texto | Schibsted Grotesk | 400, 500, 600, 700 | Párrafos, navegación, botones, formularios, etiquetas |

Fallbacks: `"Arial Narrow", sans-serif` para Display y `system-ui, sans-serif` para Texto. Origen de las fuentes: archivos WOFF2 autoalojados en el propio dominio, con `font-display: swap`; se precargan solo Schibsted Grotesk 400 y Big Shoulders Display 900. Los archivos cubren el alfabeto latino con tildes, ñ, ¿ ¡ y comillas tipográficas, suficiente para español e inglés.

### 3.1 Escala tipográfica

| Elemento | Familia y peso | Tamaño | Interlineado | Otros |
| :------- | :------------- | :----- | :----------- | :---- |
| Texto base (`body`) | Schibsted 400 | 17px | 1.6 | Suavizado `antialiased` |
| H1 del hero «VALDIVIA» | Big Shoulders 900 | `clamp(5.2rem, 15vw, 12.5rem)` | 0.82 | Mayúsculas |
| Subtítulo del hero «La Perla del Sur» | Schibsted 500 | `clamp(1.25rem, 2.2vw, 1.75rem)` | 1.2 | Tipo oración |
| Bajada del hero | Schibsted 400 | `clamp(1.05rem, 1.4vw, 1.2rem)` | 1.6 | Ancho máximo 34ch |
| H2 de sección (base) | Big Shoulders 800 | `clamp(2.4rem, 5vw, 4rem)` | 1.02 | Mayúsculas, `text-wrap: balance` |
| H2 de la intro | Big Shoulders 800 | `clamp(2.8rem, 6.4vw, 5.6rem)` | 0.92 | «en bote» en color de acento |
| H2 de Gastronomía | Big Shoulders 800 | `clamp(2.6rem, 6vw, 5rem)` | 0.92 | Blanco sobre rojo |
| H3 de la ficha de lugar | Big Shoulders 800 | `clamp(2.2rem, 3.6vw, 3.2rem)` | 1.02 | Mayúsculas |
| H3 de las filas de Cultura | Big Shoulders 800 | `clamp(1.6rem, 2.6vw, 2.2rem)` | 1.02 | Mayúsculas |
| H3 de los sellos de Gastronomía | Big Shoulders 800 | `clamp(1.7rem, 2.3vw, 2.2rem)` | 1.02 | Mayúsculas, rojo |
| Nombre en el sello de lugar | Big Shoulders 800 | `clamp(1.05rem, 1.5vw, 1.35rem)` | 1.05 | Mayúsculas |
| Valor facial del sello | Big Shoulders 800 | 0.95rem | 1 | Mayúsculas, tracking 0.06em |
| Wordmark del menú | Big Shoulders 900 | 1.7rem | 1 | Mayúsculas, tracking 0.04em |
| Wordmark del pie | Big Shoulders 900 | `clamp(2.4rem, 6.5vw, 5.5rem)` | 0.85 | Mayúsculas, color de acento |
| Lema del pie | Schibsted 600 | `clamp(1.05rem, 1.6vw, 1.3rem)` | 1.3 | — |
| Enlaces del menú | Schibsted 500 | 0.95rem | — | — |
| Botones | Schibsted 600 | 1rem | 1 | — |
| Texto secundario y notas | Schibsted 400 | 0.85rem a 0.95rem | — | — |

1. Las cifras de coordenadas, números de serie y pie de página usan `font-variant-numeric: tabular-nums`.
2. Los titulares en mayúsculas se escriben en minúsculas o tipo oración en el contenido y se transforman con CSS, para que los lectores de pantalla y la traducción no los lean como siglas.

## 4. Espaciado, retícula y forma

| Sección | Padding superior | Padding inferior |
| :------ | :--------------- | :--------------- |
| Intro | `clamp(80px, 12vw, 150px)` | `clamp(60px, 8vw, 110px)` |
| Turismo | `clamp(70px, 9vw, 120px)` | `clamp(70px, 9vw, 120px)` |
| Cultura | `clamp(80px, 10vw, 140px)` | `clamp(80px, 10vw, 140px)` |
| Gastronomía | `clamp(80px, 10vw, 130px)` | `clamp(80px, 10vw, 130px)` |
| Contacto | `clamp(90px, 11vw, 150px)` | `clamp(70px, 8vw, 110px)` |
| Pie de página | `clamp(48px, 6vw, 80px)` | 32px |

- Contenedor: ancho máximo 1240px (1440px en navegación y hero), márgenes laterales `clamp(18px, 4vw, 40px)`.
- Retícula (escritorio): intro en dos columnas `1.25fr / 1fr`, alineadas abajo; Turismo con hoja de sellos `1.5fr` y ficha `1fr` (la hoja es una grilla de 3 columnas y el sello destacado ocupa 2 filas); Cultura `0.9fr / 1.4fr`; Gastronomía en 5 columnas; postal `1.15fr / 1fr`. Separación entre sellos `clamp(12px, 1.6vw, 20px)`; entre columnas principales, de `clamp(24px, 4vw, 56px)` a `clamp(32px, 6vw, 90px)`. Desplazamiento con `scroll-padding-top: 72px`.
- Radios: esquinas rectas en botones, campos y papeles; solo son circulares los botones de ícono (44px) y los sellos de Cultura.
- Sombras: sellos `drop-shadow(0 6px 14px rgb(0 0 0 / .08))`; sellos de Gastronomía `drop-shadow(0 10px 18px rgb(80 0 0 / .25))`; postal `0 24px 50px -20px rgb(0 0 0 / .18)`; menú móvil `0 12px 24px rgb(0 0 0 / .08)`.

**Responsive:**

| Ancho | Cambios |
| :---- | :------ |
| ≤ 1000px | Gastronomía en 2 columnas; su encabezado, en una columna |
| ≤ 980px | Menú desplegable; se oculta el botón «Planifica tu viaje» de la barra |
| ≤ 900px | Turismo en una columna (hoja y luego ficha); la hoja en 2 columnas y el sello destacado a ancho completo en proporción 4:3; la ficha deja de ser fija; el hero usa una variante más pequeña de su foto |
| ≤ 860px | Cultura y la postal en una columna; sellos circulares de 60px |
| ≤ 820px | Intro en una columna |
| ≤ 760px | Se ocultan las coordenadas del hero |

## 5. Componentes

### Elementos de la emisión postal

| Componente | Reglas |
| :--------- | :----- |
| Perforación | Borde dentado hecho con `mask`: un `linear-gradient` en el `content-box` más un patrón `radial-gradient` repetido en modo `round`. Radio de los agujeros `--r: 5px` (7px en la estampilla de Cultura, 4px en la estampilla pequeña de la postal) y padding de `--r × 1.6`. Los agujeros dejan ver el fondo de la sección. |
| Bordes dentados de sección | El hero termina abajo en una fila de semicírculos de 9px de radio cada 26px; Gastronomía tiene el mismo dentado arriba y abajo. |
| Timbre principal (intro) | SVG de 340×200: anillo exterior (r 92, trazo 5), anillo interior (r 50, trazo 2), texto circular «LA PERLA DEL SUR · REGIÓN DE LOS RÍOS ·», centro «1552» y «VALDIVIA», y cuatro líneas onduladas de cancelación a la derecha. Ancho `clamp(210px, 22vw, 300px)`, rotado −8°, sobre el titular de la intro. |
| Matasellos de la postal | Anillo con «VALDIVIA · CHILE»; en el centro, día y mes actuales (por ejemplo «14 DIC») y el año, con la fecha local del visitante. Rotado −9°, opacidad 0.85. |
| Marca de timbrado | Anillo con «VALDIVIA», la fecha actual y tres líneas onduladas. Aparece sobre el sello seleccionado, rotada −14°, con `mix-blend-mode: multiply` (normal en modo oscuro). |
| Sellos circulares de Cultura | Círculo de 84px (60px en móvil) con borde de 2px y contorno interior con `outline` a −8px. Texto en mayúsculas («S. XVIII», «1850», «FEB», «UACh»), rotado −8°. |

### Componentes de página

| Componente | Reglas |
| :--------- | :----- |
| Navegación | Barra fija de 72px. A la izquierda, la silueta de la bandera de Valdivia (máscara SVG de 26×21px) y el wordmark «VALDIVIA». A la derecha, los enlaces de las secciones, el selector de idioma, el botón circular de 44px para cambiar el modo (ícono luna o sol) y el botón principal «Planifica tu viaje». El selector es un enlace de texto con el código del otro idioma («EN» en español, «ES» en inglés), en la misma fuente, tamaño y color que los enlaces de sección y con un área táctil de al menos 44px; lleva a la misma página en el otro idioma. Sobre el hero es transparente con texto blanco; al pasar el 75 % del alto de la ventana cambia a fondo `--paper` con un filete inferior `--line`. Enlace activo o en hover: subrayado inferior de 2px en `currentColor`, y la sección visible se marca con `aria-current`. Bajo 980px los enlaces pasan a un menú desplegable que abre un botón circular de 44px; el selector de idioma va al final de ese menú. |
| Selector de idioma | PENDIENTE_DESARROLLADOR: ubicación, forma y etiquetas (por ejemplo «ES / EN») en la navegación y en el menú móvil. |
| Sello de lugar | Botón con perforación y marco interior de 1.5px `#dc0000`, proporción 4:5. Contiene la fotografía del lugar (o una ilustración lineal roja si todavía no la tiene), el nombre del lugar abajo y un valor facial en la esquina superior derecha («RÍO», «MERCADO», «HISTORIA», «CERVEZA», «NATURALEZA»). El destacado lleva valor facial en caja roja con texto blanco y ocupa dos filas. Hover: sube 4px y gira −0.6°. Seleccionado (`aria-pressed="true"`): sube 4px y muestra la marca de timbrado. |
| Ficha de lugar | Papel blanco con filete superior de 4px `#dc0000`, fija al desplazarse en escritorio (`top: 100px`). Contiene categoría en rojo 600, título H3, descripción y una línea de consejo separada por un filete, con «Consejo:» en rojo. El contenido entra con una animación de 0.6s. |
| Filas de Cultura | Lista con filete superior de 2px `--ink` y divisores de 1px `--line`; cada fila tiene un sello circular en una columna de 92px y, al lado, título y texto. |
| Estampilla fotográfica | Perforación de 7px, marco rojo de 1.5px, foto 4:5 y pie con el nombre y un detalle en rojo. Rotada −2.5°, ancho máximo 360px. |
| Sello de Gastronomía | Papel perforado con marco rojo y alto mínimo de 250px (200px bajo 1000px). Contiene la numeración «Serie sabores · n/5», el nombre del plato en rojo y la descripción. Los impares giran −1.5° y los pares +1.2° con 14px de desfase vertical. |
| Postal de contacto | Panel blanco con borde de 1px y sombra amplia, dividido por una línea punteada vertical (horizontal en móvil). Lado del mensaje: campos Nombre, Correo y Mensaje con fondo `#f4f5f6`, línea inferior de 1.5px y esquinas rectas; en foco, fondo blanco con línea roja; el área de mensaje tiene renglones de postal cada 32px. Lado del destinatario: estampilla pequeña con foto y matasellos, «Para: Turismo Valdivia / Región de Los Ríos, Chile» en display y la lista de cómo llegar. Los campos con error muestran línea roja y un mensaje rojo con la causa; el envío correcto muestra una confirmación en rojo 600. |
| Galería de fotos | PENDIENTE_DESARROLLADOR: se diseña junto con la especificación de la galería. |
| Pie de página | Wordmark «VALDIVIA» con el lema «La Perla del Sur de Chile» debajo y enlaces de navegación a la derecha. Línea inferior con el año y «Turismo Valdivia · La Perla del Sur», y «Desarrollado por» seguido de «Felipe Cuevas Dev» dentro de una píldora: fondo `--red` (`#dc0000` en ambos modos), texto blanco 600 del tamaño del pie, esquinas completamente redondeadas, alto mínimo de 28px, padding horizontal de 14px, sombra suave rojiza y fondo `#b80000` en hover con transición de 0.25s. Enlaza a https://felipecuevas.dev en una pestaña nueva. |

### 5.1 Botones

| Variante | Fondo | Texto | Hover |
| :------- | :---- | :---- | :---- |
| Principal | `--cta` | `--ctat` | Fondo `--ctah`; al presionar baja 1px |
| Principal en el hero | `#dc0000` en ambos modos | `#ffffff` | `#b80000` |
| Secundario del hero («Cómo llegar») | Sin fondo | Blanco 600, subrayado | — |

Todos: alto mínimo 48px, padding horizontal 1.4em, esquinas rectas, transición de fondo, color y desplazamiento de 0.25s. Los botones de ícono miden 44×44px. Anillo de foco visible de 2px en `--acc` con separación de 3px.

## 6. Iconografía

SVG en línea, de trazo, con `stroke="currentColor"`, sin librería externa.

| Uso | Ícono |
| :-- | :---- |
| Cambiar a modo oscuro | Luna |
| Cambiar a modo claro | Sol |
| Abrir menú | Tres líneas |
| Marca | Silueta de la bandera de Valdivia |
| Lugares sin fotografía | Ilustraciones lineales rojas (pez, cañón sobre muro, jarra de cerveza, cisne de cuello negro), trazo 2.2 y detalles de 1.3 a 1.6, solo mientras un lugar no tenga fotografía propia |

Los SVG decorativos llevan `aria-hidden="true"`; los botones de ícono, un `aria-label` en el idioma de la página.

## 7. Imágenes

1. Todas las fotografías son del desarrollador. La foto principal de la página de inicio es el atardecer sobre el río Valdivia desde el muelle de la costanera, con la bandera de Valdivia; la estampilla de Cultura es un recorte de la bandera de esa misma foto. Cada lugar de Turismo tiene su propia fotografía, y la estampilla de la postal muestra Valdivia desde lo alto.
2. Encuadres: hero a ancho y alto completos de la ventana (`100svh`, mínimo 620px) con encuadre `50% 42%`; sellos en 4:5 (4:3 el destacado en móvil); estampillas en 4:5.
3. Toda foto tiene texto alternativo descriptivo en los dos idiomas; las imágenes decorativas, `alt=""`.
4. Formatos y tamaños: los define `AGENTS.md` en sus reglas técnicas.

## 8. Movimiento

- Permitido: la foto del hero pasa de escala 1.06 a 1 en 2.4s al cargar; el timbre de la intro entra al ser visible en un 40 % (de escala 1.6 y −22° a escala 1 y −8° en 0.9s); los sellos se elevan en hover en 0.45s y la marca de timbrado pasa de escala 1.2 a 1 en 0.5s; la ficha de lugar cambia su contenido en 0.6s; la navegación cambia fondo, color y sombra en 0.35s. Curva de aceleración `cubic-bezier(.16, 1, .3, 1)`.
- No se usa: ningún movimiento fuera de los listados.
- Con `prefers-reduced-motion: reduce`, se desactivan animaciones y transiciones y el desplazamiento suave, y el timbre se muestra directamente.

## 9. Implementación de los tokens

Los tokens viven en `@theme` dentro de `src/styles/global.css` (Tailwind CSS v4). Tailwind exige un prefijo por tipo de token, así que cada uno conserva el nombre de este documento detrás de ese prefijo: `--paper` es `--color-paper` (utilidad `bg-paper`), `--ease` es `--ease-postal` y las familias son `--font-disp` y `--font-sans`. Se usan como utilidades o variables. Los objetos de papel redefinen sus tokens en su propio selector (utilidad `papel`). Ningún componente escribe un color, una fuente o una medida que no venga de un token o de este documento.

## 10. Voz y textos

El sitio habla en español de Chile, con trato de tú, y en inglés de Estados Unidos con un registro cercano.

- Frases cortas y directas, con lugares reales.
- El inglés se escribe para un turista estadounidense, no como traducción literal: explica lo que un chileno daría por sabido.
- PENDIENTE_DESARROLLADOR: guía de estilo de los textos (largo de las descripciones, uso de cifras y nombres propios, cómo se mencionan los negocios recomendados).

**Accesibilidad de la interfaz:** HTML semántico (`header`, `nav` con `aria-label`, `main`, `section` con `aria-labelledby`, `article`, `figure`, `footer`); controles de 44px o más; los sellos de lugar son `button` con `aria-pressed` y `aria-controls`, y la ficha anuncia sus cambios con `aria-live="polite"`; el botón de modo actualiza su `aria-label` y el del menú usa `aria-expanded`; los errores del formulario usan `role="alert"` y `aria-invalid`.
