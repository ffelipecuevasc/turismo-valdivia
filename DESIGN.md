# DESIGN.md — Valdivia, La Perla del Sur

Este documento describe el diseño actual de la página de inicio de turismovaldivia.cl en su modo claro y su modo oscuro.

## 1. Concepto visual

El sitio presenta Valdivia como una **emisión postal conmemorativa**. La ciudad se muestra con el lenguaje de los sellos y matasellos:

- bordes perforados (dentado de estampilla);
- matasellos circulares con líneas onduladas de cancelación;
- lugares organizados como una hoja de sellos;
- un formulario de contacto con forma de reverso de postal.

La paleta parte de los colores de la bandera de Valdivia: blanco absoluto y rojo `#dc0000`.

## 2. Tipografía

| Rol | Familia | Pesos en uso | Uso |
|---|---|---|---|
| Display | **Big Shoulders Display** (respaldo: `"Arial Narrow", sans-serif`) | 600, 800, 900 | Titulares, nombre de la ciudad, nombres de lugares y platos, valores de sellos, textos de matasellos |
| Texto | **Schibsted Grotesk** (respaldo: `system-ui, sans-serif`) | 400, 500, 600, 700 | Párrafos, navegación, botones, formularios, etiquetas |

Ambas familias se cargan desde Google Fonts en el sitio y van embebidas en base64 en la versión monolito (`.html` de un solo archivo).

### Escala tipográfica

| Elemento | Familia / peso | Tamaño | Interlineado | Otros |
|---|---|---|---|---|
| Texto base (`body`) | Schibsted 400 | 17px | 1.6 | Suavizado `antialiased` |
| H1 hero "VALDIVIA" | Big Shoulders 900 | `clamp(5.2rem, 15vw, 12.5rem)` | 0.82 | Mayúsculas |
| Subtítulo hero "La Perla del Sur" | Schibsted 500 | `clamp(1.25rem, 2.2vw, 1.75rem)` | 1.2 | Tipo oración |
| Bajada del hero | Schibsted 400 | `clamp(1.05rem, 1.4vw, 1.2rem)` | 1.6 | Ancho máximo 34ch |
| H2 de sección (base) | Big Shoulders 800 | `clamp(2.4rem, 5vw, 4rem)` | 1.02 | Mayúsculas, `text-wrap: balance` |
| H2 intro "Una ciudad que se recorre en bote" | Big Shoulders 800 | `clamp(2.8rem, 6.4vw, 5.6rem)` | 0.92 | "en bote" en color de acento |
| H2 Gastronomía | Big Shoulders 800 | `clamp(2.6rem, 6vw, 5rem)` | 0.92 | Blanco sobre rojo |
| H3 ficha de lugar | Big Shoulders 800 | `clamp(2.2rem, 3.6vw, 3.2rem)` | 1.02 | Mayúsculas |
| H3 filas de Cultura | Big Shoulders 800 | `clamp(1.6rem, 2.6vw, 2.2rem)` | 1.02 | Mayúsculas |
| H3 sellos de Gastronomía | Big Shoulders 800 | `clamp(1.7rem, 2.3vw, 2.2rem)` | 1.02 | Mayúsculas, rojo |
| Nombre en sello de lugar | Big Shoulders 800 | `clamp(1.05rem, 1.5vw, 1.35rem)` | 1.05 | Mayúsculas |
| Valor facial del sello | Big Shoulders 800 | 0.95rem | 1 | Mayúsculas, tracking 0.06em |
| Wordmark del menú | Big Shoulders 900 | 1.7rem | 1 | Mayúsculas, tracking 0.04em |
| Wordmark del footer | Big Shoulders 900 | `clamp(2.4rem, 6.5vw, 5.5rem)` | 0.85 | Mayúsculas, color de acento |
| Lema del footer | Schibsted 600 | `clamp(1.05rem, 1.6vw, 1.3rem)` | 1.3 | "La Perla del Sur de Chile" |
| Links del menú | Schibsted 500 | 0.95rem | — | — |
| Botones | Schibsted 600 | 1rem | 1 | — |
| Texto secundario / notas | Schibsted 400 | 0.85rem a 0.95rem | — | — |

Las cifras de coordenadas, números de serie y pie de página usan `font-variant-numeric: tabular-nums`.

## 3. Color

### 3.1 Tokens

Los colores se definen como variables CSS en `:root` con `light-dark()`. El tema se elige con el atributo `data-theme="light" | "dark"` en `<html>` o, si no está, con la preferencia del sistema (`color-scheme: light dark`).

| Token | Modo claro | Modo oscuro | Uso |
|---|---|---|---|
| `--paper` | `#ffffff` | `#450000` | Fondo principal de página (Inicio/intro, Cultura, Contacto), barra de navegación fija |
| `--fog` | `#f4f5f6` | `#560303` | Fondo alterno (Turismo, footer); fondo de campos de formulario |
| `--mist` | `#e8eaec` | `#660707` | Tono adicional de superficie disponible en la paleta |
| `--ink` | `#151515` | `#ffffff` | Texto principal y titulares |
| `--ink2` | `#4b4e53` | `#ebe3e2` | Párrafos y texto secundario |
| `--line` | `#dfe2e5` | `rgb(255 255 255 / .2)` | Filetes, divisores y bordes finos |
| `--red` | `#dc0000` | `#dc0000` | Rojo de bandera: botones, bordes de sellos, matasellos, franja de Gastronomía, selección de texto |
| `--redt` | `#dc0000` | `#ff2a1a` | Rojo para titulares grandes sobre el fondo de página ("en bote", timbre de la intro, wordmark del footer) |
| `--acc` | `#dc0000` | `#ffffff` | Acento de elementos pequeños sobre el fondo de página (sellos circulares de Cultura, anillo de foco, hover de links del footer) |
| `--cta` | `#dc0000` | `#ffffff` | Fondo del botón principal |
| `--ctat` | `#ffffff` | `#dc0000` | Texto del botón principal |
| `--ctah` | `#b80000` | `#f1f1f1` | Fondo del botón principal en hover |

### 3.2 Objetos de papel

Los componentes que representan papel impreso mantienen el mismo aspecto en ambos modos: **papel blanco con tinta roja**. Son los sellos de lugares (`.stamp`), los sellos de Gastronomía (`.dish`), la ficha de lugar (`.ficha`), la postal de contacto (`.card`), la estampilla fotográfica de Cultura (`.photo-stamp`) y la estampilla pequeña de la postal (`.mini`).

Dentro de ellos los tokens se fijan a estos valores:

| Token | Valor |
|---|---|
| `--paper` | `#ffffff` |
| `--fog` | `#f4f5f6` |
| `--ink` | `#151515` |
| `--ink2` | `#4b4e53` |
| `--line` | `#dfe2e5` |
| `--redt`, `--acc`, `--cta` | `#dc0000` |
| `--ctat` | `#ffffff` |
| `--ctah` | `#b80000` |

### 3.3 Mapa de color por sección

| Sección | Modo claro | Modo oscuro |
|---|---|---|
| Navegación sobre el hero | Transparente, texto y bandera en blanco | Igual |
| Navegación fija (al hacer scroll) | Fondo `#ffffff`, texto `#151515`, bandera `#dc0000`, botón rojo con texto blanco | Fondo `#450000`, texto `#ffffff`, bandera `#ff2a1a`, botón blanco con texto `#dc0000` |
| Hero | Fotografía con degradado oscuro neutro; texto blanco; botón `#dc0000` | Igual |
| Intro | Fondo `#ffffff`; timbre y "en bote" en `#dc0000` | Fondo `#450000`; timbre y "en bote" en `#ff2a1a`; texto blanco |
| Turismo | Fondo `#f4f5f6`; sellos y ficha en papel blanco | Fondo `#560303`; sellos y ficha en papel blanco |
| Cultura | Fondo `#ffffff`; sellos circulares `#dc0000` | Fondo `#450000`; sellos circulares blancos |
| Gastronomía | Franja `#dc0000`, texto blanco, sellos de papel blanco | Igual |
| Contacto | Fondo `#ffffff`, postal blanca con sombra | Fondo `#450000`, postal blanca con sombra |
| Footer | Fondo `#f4f5f6`; wordmark `#dc0000` | Fondo `#560303`; wordmark `#ff2a1a`; texto blanco |

### 3.4 Otros colores

- **Selección de texto:** fondo `#dc0000`, texto `#ffffff`.
- **Degradado del hero:** `rgb(12 10 8 / .78)` → `rgb(12 10 8 / .35)` → transparente, de abajo hacia arriba, más un velo lateral `rgb(12 10 8 / .45)` desde la izquierda.
- **Sombras:**
  - sellos: `drop-shadow(0 6px 14px rgb(0 0 0 / .08))`;
  - sellos de Gastronomía: `drop-shadow(0 10px 18px rgb(80 0 0 / .25))`;
  - postal: `0 24px 50px -20px rgb(0 0 0 / .18)`;
  - menú móvil: `0 12px 24px rgb(0 0 0 / .08)`.

## 4. Layout y espaciado

- **Contenedor (`.wrap`):** ancho máximo 1240px (1440px en navegación y hero), márgenes laterales `clamp(18px, 4vw, 40px)`.
- **Padding vertical de secciones:**

  | Sección | Arriba | Abajo |
  |---|---|---|
  | Intro | `clamp(80px, 12vw, 150px)` | `clamp(60px, 8vw, 110px)` |
  | Turismo | `clamp(70px, 9vw, 120px)` | `clamp(70px, 9vw, 120px)` |
  | Cultura | `clamp(80px, 10vw, 140px)` | `clamp(80px, 10vw, 140px)` |
  | Gastronomía | `clamp(80px, 10vw, 130px)` | `clamp(80px, 10vw, 130px)` |
  | Contacto | `clamp(90px, 11vw, 150px)` | `clamp(70px, 8vw, 110px)` |
  | Footer | `clamp(48px, 6vw, 80px)` | 32px |

- **Grillas (escritorio):**
  - Intro: dos columnas `1.25fr / 1fr`, alineadas abajo.
  - Turismo: hoja de sellos `1.5fr` y ficha `1fr`. La hoja es una grilla de 3 columnas y el sello destacado ocupa 2 filas.
  - Cultura: `0.9fr / 1.4fr`.
  - Gastronomía: 5 columnas.
  - Contacto: postal en `1.15fr / 1fr`.
- **Separaciones:** gap entre sellos de `clamp(12px, 1.6vw, 20px)`; gap entre columnas principales entre `clamp(24px, 4vw, 56px)` y `clamp(32px, 6vw, 90px)`.
- **Desplazamiento:** `scroll-padding-top: 72px` y desplazamiento suave.

## 5. Elementos de la emisión postal

### Perforación (`.perf`)
- Borde dentado hecho con `mask`: un `linear-gradient` en el `content-box` más un patrón `radial-gradient` repetido en modo `round`.
- Radio de los agujeros `--r: 5px` (7px en la estampilla de Cultura, 4px en la estampilla pequeña de la postal).
- Padding de `--r × 1.6`.
- Los agujeros dejan ver el fondo de la sección.

### Bordes dentados de sección
- **Hero:** el borde inferior tiene una fila de semicírculos de 9px de radio cada 26px, que da paso al fondo de la página.
- **Gastronomía:** tiene el mismo dentado arriba y abajo.

### Timbre principal (intro)
- SVG de 340×200: anillo exterior (r 92, trazo 5) y anillo interior (r 50, trazo 2).
- Texto circular "LA PERLA DEL SUR · REGIÓN DE LOS RÍOS ·".
- Centro "1552" y "VALDIVIA".
- Cuatro líneas onduladas de cancelación a la derecha.
- Ancho `clamp(210px, 22vw, 300px)`, rotado −8°, ubicado sobre el titular de la intro.

### Matasellos de la postal
- Anillo con el texto "VALDIVIA · CHILE".
- En el centro, el día y mes actuales (por ejemplo "14 DIC") y el año, calculados con la fecha local del visitante.
- Rotado −9°, opacidad 0.85.

### Marca de timbrado en sellos de lugar
- Anillo con "VALDIVIA", la fecha actual y tres líneas onduladas.
- Aparece sobre el sello seleccionado, rotado −14°, con `mix-blend-mode: multiply`.

### Sellos circulares de Cultura (`.seal`)
- Círculo de 84px (60px en móvil) con borde de 2px.
- Contorno interior con `outline` a −8px.
- Texto en mayúsculas ("S. XVIII", "1850", "FEB", "UACh"), rotado −8°.

## 6. Componentes

### Navegación
- Barra fija de 72px de alto.
- **Izquierda:** silueta de la bandera de Valdivia (máscara SVG de 26×21px) y el wordmark "VALDIVIA".
- **Derecha:**
  - links Inicio, Turismo, Cultura, Gastronomía y Contacto;
  - botón circular de 44px para cambiar el tema (ícono luna o sol);
  - botón principal "Planifica tu viaje".
- **Estados:**
  - sobre el hero es transparente con texto blanco;
  - al pasar el 75% del alto de la ventana cambia a fondo `--paper` con un filete inferior `--line`.
- **Link activo o en hover:** subrayado inferior de 2px en `currentColor`. La sección visible se marca con `aria-current`.
- **Bajo 980px:** los links pasan a un menú desplegable que se abre con un botón circular de 44px (ícono de tres líneas). El botón "Planifica tu viaje" se oculta en ese tamaño.

### Botones
- **`.btn`:** alto mínimo 48px, padding horizontal 1.4em, esquinas rectas, transición de fondo, color y desplazamiento de 0.25s.
- **`.btn-red`:** colores `--cta`, `--ctat` y `--ctah`. Al presionar baja 1px.
  - En el hero siempre es `#dc0000` con texto blanco (hover `#b80000`).
- **Link secundario del hero ("Cómo llegar"):** texto blanco 600, subrayado.

### Sello de lugar (`.stamp`)
- Botón con perforación y marco interior con borde de 1.5px `#dc0000`, proporción 4:5.
- Contiene:
  - una ilustración lineal roja (o fotografía en el sello destacado);
  - el nombre del lugar abajo;
  - un valor facial en la esquina superior derecha ("RÍO", "MERCADO", "HISTORIA", "CERVEZA", "NATURALEZA").
- El sello destacado (Costanera y muelle) lleva fotografía, el valor facial en caja roja con texto blanco y ocupa dos filas.
- **Hover:** sube 4px y gira −0.6°.
- **Seleccionado (`aria-pressed="true"`):** sube 4px y muestra la marca de timbrado.

### Ficha de lugar (`.ficha`)
- Panel de papel blanco con filete superior de 4px `#dc0000`. Es fijo al hacer scroll en escritorio (`top: 100px`).
- Contiene:
  - categoría en rojo 600;
  - título H3;
  - descripción;
  - línea de consejo separada por un filete, con "Consejo:" en rojo.
- El contenido entra con una animación de 0.6s (desplazamiento de 10px y opacidad).

### Filas de Cultura
- Lista con filete superior de 2px `--ink` y divisores de 1px `--line`.
- Cada fila tiene un sello circular en una columna de 92px y, al lado, título y texto.

### Estampilla fotográfica de Cultura (`.photo-stamp`)
- Perforación de 7px y marco rojo de 1.5px.
- Foto 4:5 de la bandera de Valdivia.
- Pie con "Bandera de Valdivia" y "Blanco y rojo" (este último en rojo).
- Rotada −2.5°, ancho máximo 360px.

### Sello de Gastronomía (`.dish`)
- Papel perforado con marco rojo y alto mínimo de 250px.
- Contiene:
  - numeración "Serie sabores · n/5";
  - nombre del plato en rojo;
  - descripción.
- Los sellos impares giran −1.5° y los pares +1.2° con 14px de desfase vertical.
- Platos: Kuchen, Crudos, Cerveza, Mariscos y Curanto en olla.

### Postal de contacto (`.card`)
- Panel blanco con borde de 1px y sombra amplia, dividido por una línea punteada vertical (horizontal en móvil).
- **Lado del mensaje:** campos Nombre, Correo y Mensaje.
  - Los campos tienen fondo `#f4f5f6`, línea inferior de 1.5px y esquinas rectas.
  - En foco cambian a fondo blanco con línea roja.
  - El área de mensaje tiene renglones de postal cada 32px.
- **Lado del destinatario:**
  - estampilla pequeña con foto y matasellos;
  - "Para: Turismo Valdivia / Región de Los Ríos, Chile" en display;
  - lista de cómo llegar (en avión, en bus) y oficina de turismo.
- **Validación:** los campos con error muestran línea roja y un mensaje rojo con la causa. El envío correcto muestra una confirmación en rojo 600.

### Footer
- Wordmark "VALDIVIA" con el lema "La Perla del Sur de Chile" debajo, y links de navegación a la derecha.
- Línea inferior con "© 2026 Turismo Valdivia · La Perla del Sur" y "Desarrollado por Felipe Cuevas Dev", con enlace a https://felipecuevas.dev que se abre en una pestaña nueva.

## 7. Estructura de la página

1. **Hero (`#inicio`):**
   - fotografía del muelle de la costanera al atardecer, a 100% del ancho y del alto de la ventana (`100svh`, mínimo 620px), encuadre `50% 42%`;
   - abajo a la izquierda: H1 "VALDIVIA", "La Perla del Sur", bajada y botones;
   - abajo a la derecha: coordenadas y región.
2. **Intro:** timbre, titular "Una ciudad que se recorre en bote", párrafo y tres datos (1552, 3 ríos, 1 h 30 de vuelo).
3. **Turismo (`#turismo`):** "Lugares para timbrar". Hoja de cinco sellos (Costanera y muelle, Mercado Fluvial, Fuerte de Niebla, Cervecería Kunstmann, Santuario Río Cruces) y la ficha del lugar seleccionado.
4. **Cultura (`#cultura`):** "Una cultura con sello propio". Texto y estampilla fotográfica a la izquierda; cuatro filas a la derecha (Torreones y fuertes, Herencia alemana, Noche Valdiviana, Ciudad universitaria).
5. **Gastronomía (`#gastronomia`):** franja roja con "Sabores que cuentan siglos" y la serie de cinco sellos.
6. **Contacto (`#contacto`):** "Escríbenos tu postal" y la postal con formulario y datos de llegada.
7. **Footer.**

## 8. Imágenes e ilustraciones

| Archivo | Contenido | Uso |
|---|---|---|
| `hero.jpg` (2200px) / `hero-sm.jpg` (1100px, bajo 900px de ancho) | Atardecer sobre el río Valdivia desde el muelle, con la bandera de Valdivia | Hero |
| `muelle.jpg` | Recorte vertical del muelle y las embarcaciones | Sello destacado de Turismo |
| `bandera.jpg` | Recorte de la bandera de Valdivia flameando | Estampilla de Cultura |
| `sol.jpg` | Recorte del árbol a contraluz sobre el río | Estampilla pequeña de la postal |
| Bandera (SVG) | Silueta de la bandera de Valdivia | Ícono del menú (máscara CSS) |

Las cinco fotos son recortes de la misma fotografía original (`static/img/principal/Valdivia.jpg`).

Los sellos de Mercado Fluvial, Fuerte de Niebla, Kunstmann y Santuario Río Cruces llevan ilustraciones SVG lineales en rojo (pez, cañón sobre muro, jarra de cerveza, cisne de cuello negro). Tienen trazo de 2.2 y detalles de 1.3 a 1.6, y están marcadas como provisorias hasta tener fotografías propias de cada lugar.

## 9. Movimiento

| Elemento | Animación |
|---|---|
| Foto del hero | Al cargar pasa de escala 1.06 a 1 en 2.4s |
| Timbre de la intro | Al entrar en pantalla (40% visible): de escala 1.6 y −22° a escala 1 y −8° en 0.9s |
| Sellos de lugar | Elevación en hover 0.45s; marca de timbrado de escala 1.2 a 1 en 0.5s |
| Ficha de lugar | Entrada del contenido en 0.6s |
| Navegación | Transición de fondo, color y sombra en 0.35s |

- **Curva de aceleración:** `--ease: cubic-bezier(.16, 1, .3, 1)` (ease-out exponencial).
- **Movimiento reducido:** con `prefers-reduced-motion: reduce` se desactivan animaciones y transiciones, el desplazamiento suave y el timbre se muestra directamente.

## 10. Responsive

| Ancho | Cambios |
|---|---|
| ≤ 1000px | Gastronomía pasa a 2 columnas; su encabezado, a una columna |
| ≤ 980px | Menú desplegable; se oculta el botón "Planifica tu viaje" del menú |
| ≤ 900px | Turismo en una columna (hoja y luego ficha); la hoja pasa a 2 columnas y el sello destacado ocupa el ancho completo en proporción 4:3; la ficha deja de ser fija; el hero usa `hero-sm.jpg` |
| ≤ 860px | Cultura y la postal en una columna; sellos circulares de 60px |
| ≤ 820px | Intro en una columna |
| ≤ 760px | Se ocultan las coordenadas del hero |

## 11. Accesibilidad e interacción

- HTML semántico: `header`, `nav` con `aria-label`, `section` con `aria-labelledby`, `article`, `figure`, `footer`.
- Anillo de foco visible: 2px `--acc` con separación de 3px.
- Controles con área táctil de 44px o más.
- Los sellos de lugar son `button` con `aria-pressed` y `aria-controls`; la ficha anuncia sus cambios con `aria-live="polite"`.
- El botón de tema actualiza su `aria-label` ("Cambiar a modo claro" o "Cambiar a modo oscuro"); el del menú usa `aria-expanded`.
- Los errores del formulario usan `role="alert"` y `aria-invalid`.
- Las fotografías tienen texto alternativo descriptivo; los SVG decorativos usan `aria-hidden`.
- Contraste de los pares principales:
  - `#dc0000` / `#ffffff` ≈ 5:1;
  - `#ffffff` / `#450000` ≈ 15:1;
  - `#ff2a1a` / `#450000` ≈ 4.3:1, usado en titulares grandes.