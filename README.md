# Turismo Valdivia

Guía turística independiente de Valdivia, la Perla del Sur de Chile. Muestra la ciudad a través de fotografías propias y orienta al visitante hacia lugares reales: ríos, humedales, fuertes, cervecerías, mercados y pueblos cercanos.

🔹 **Sitio:** https://turismovaldivia.cl
🔹 **Repositorio:** https://github.com/ffelipecuevasc/turismo-valdivia
🔹 **Desarrollo:** Felipe Cuevas (https://felipecuevas.dev)

---

## 1. De qué trata el proyecto

Quien planea un viaje al sur de Chile encuentra información de Valdivia dispersa, desactualizada o pensada para vender un paquete. Este sitio reúne lo que vale la pena conocer, contado por alguien que vivió en la ciudad, y deja que las fotografías hagan el trabajo de convencer. Está escrito para turistas chilenos y extranjeros, en español de Chile y en inglés de Estados Unidos.

El sitio se organiza en:

- **Inicio:** la ciudad en una página, presentada como una emisión de sellos postales.
- **Turismo:** un apartado por ámbito (ríos, humedales, sitios históricos, cervecerías, deportes acuáticos, parques y santuarios, pueblos cercanos como Niebla y Corral), cada uno con su galería de imágenes.
- **Cultura** y **Gastronomía:** la historia, las fiestas y la cocina valdiviana.
- **Contacto:** un formulario con forma de postal que llega al correo del proyecto.
- **Planificador de viaje:** un itinerario personalizado, preparado a pedido y entregado en una sección privada del sitio.

Los lugares que el sitio menciona no pagan por aparecer: se recomiendan porque forman parte de lo que un turista hace en Valdivia.

## 2. Tecnologías y para qué sirve cada una

🔸 **HTML5 semántico:** da a cada página una estructura que entienden los lectores de pantalla y los buscadores.
🔸 **Astro:** arma el sitio como páginas HTML estáticas, optimiza las imágenes y maneja las dos versiones de idioma. Solo envía JavaScript donde una sección lo necesita.
🔸 **Tailwind CSS v4:** concentra los colores, tipografías y espaciados del diseño en un solo lugar y genera solo el CSS que se usa.
🔸 **TypeScript:** revisa que los datos de las páginas y de los componentes tengan la forma esperada antes de publicar.
🔸 **React:** se usa solo en secciones puntuales que requieren mucha interacción, sin cargar el resto del sitio.
🔸 **PNPM:** instala las dependencias con un archivo de bloqueo y reglas que reducen el riesgo de paquetes maliciosos.
🔸 **Cloudflare Workers:** publica el sitio, recibe el formulario de contacto y envía el correo; además, Cloudflare redirige el correo del dominio y mide las visitas sin cookies.
🔸 **Google Search Console:** muestra cómo encuentra Google el sitio y avisa de problemas de indexación.
🔸 **Claude Code con Playwright MCP:** agente de IA que trabaja en el código y revisa el sitio en un navegador local.

## 3. Cómo está construido

Astro genera, en cada compilación, una página HTML por sección y por idioma. El texto de cada lugar, plato o ámbito vive como contenido estructurado dentro del repositorio, en una entrada por idioma, y las páginas se arman a partir de él. Así el contenido queda dentro del HTML que leen Google y los lectores de pantalla, sin depender de JavaScript.

Las fotografías del desarrollador entran al repositorio ya reducidas; en la compilación, Astro produce versiones modernas (AVIF y WebP) en varios tamaños para que cada pantalla descargue solo lo que necesita. Las galerías se construyen con el mismo sistema.

El diseño sigue el concepto de una emisión postal conmemorativa (sellos perforados, matasellos y una postal de contacto) y está descrito en `DESIGN.md`. Sus colores y tipografías se traducen en variables de Tailwind, de modo que un cambio de diseño se hace en un solo lugar.

Casi todo el sitio es estático. La única pieza que corre en el servidor es la que recibe el formulario de contacto: valida los datos y envía el mensaje con el servicio de correo de Cloudflare.

## 4. Organización del repositorio

```text
turismo-valdivia/
├── src/
│   ├── components/      componentes de la interfaz (sellos, galería, navegación…)
│   ├── content/         textos de lugares, platos y ámbitos, en español e inglés
│   ├── assets/          fotografías e ilustraciones que Astro optimiza
│   ├── i18n/            textos de interfaz por idioma
│   ├── layouts/         estructura común de las páginas
│   ├── pages/           una ruta por página; las páginas en inglés bajo en/
│   └── styles/          CSS global y tokens del diseño
├── public/              archivos que se sirven tal cual (fuentes, ícono, robots.txt)
├── _planificacion/      backlog, épicas, iteraciones, especificaciones, decisiones y bitácoras
├── .claude/             permisos y reglas del agente de IA
├── AGENTS.md            reglas de trabajo para los agentes de IA
└── DESIGN.md            sistema de diseño
```

## 5. Qué necesitas para trabajar con el proyecto

Node.js en su versión LTS y PNPM, ambos en las versiones que fija el proyecto. Para revisar el sitio con el agente de IA, Claude Code con el servidor Playwright MCP; en Windows, además, Git Bash para los hooks del agente. Los comandos de desarrollo y compilación están en `AGENTS.md`.

## 6. Cómo se publica

Cada cambio que llega a la rama principal de GitHub se compila en Cloudflare Workers y queda disponible en `turismovaldivia.cl`; la dirección con `www` redirige a la oficial. Las demás ramas generan una vista previa con su propia dirección, para revisar un cambio antes de llevarlo a producción. El correo `contacto@turismovaldivia.cl` se reenvía con Cloudflare Email Routing a la bandeja del desarrollador.

## 7. Metodología de trabajo

El desarrollo se organiza en épicas e iteraciones documentadas en `_planificacion/`, a partir de un backlog priorizado. Las funcionalidades con lógica (galerías, formulario de contacto, planificador) se describen primero en una especificación con sus criterios de aceptación, y se verifican contra ella. Cada iteración deja una bitácora con lo que se hizo, cómo se verificó y qué se aprendió, y las decisiones técnicas se registran como RDA (Registro de Decisión Arquitectónica). El detalle está en `_planificacion/README.md`.

Los agentes de IA que colaboran en el proyecto siguen las reglas de `AGENTS.md`. Los commits, pushes y merges los hace exclusivamente el desarrollador.

## 8. Autoría y licencia

Proyecto propio, desarrollado por **Felipe Cuevas (https://felipecuevas.dev)**. Las fotografías son de su autoría.

PENDIENTE_DESARROLLADOR: licencia del código y condiciones de uso de las fotografías y de la marca «Turismo Valdivia».
