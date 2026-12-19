# Producto · Turismo Valdivia

- **Cliente:** proyecto propio de Felipe Cuevas (sin cliente externo).
- **Desarrollador:** Felipe Cuevas (https://felipecuevas.dev)
- **Documento base:** página de inicio actual (`index.html`, descrita en la Épica 00) y `DESIGN.md`.
- **Última revisión:** 2026-12-14

---

## 1. Propósito

Que un turista que está decidiendo o preparando un viaje a Valdivia sepa qué hacer en la ciudad y sus alrededores, y quiera ir, gracias a fotografías de calidad tomadas por alguien que vivió cinco años en ella.

## 2. Qué es

1. Una guía turística independiente de Valdivia y sus alrededores, de varias páginas, en español de Chile y en inglés de Estados Unidos.
2. Una vitrina fotográfica: cada ámbito turístico (ríos, humedales, sitios históricos, cervecerías, deportes acuáticos, parques y santuarios, pueblos cercanos como Niebla y Corral, entre otros por definir) tiene su galería.
3. Un sitio que orienta hacia lugares reales (restaurantes, cervecerías, la oficina de turismo, museos), mencionados sin acuerdos comerciales.
4. Un canal de contacto: formulario y correo `contacto@turismovaldivia.cl`.
5. Más adelante, un planificador de viaje personalizado que el desarrollador prepara a pedido, con un cobro, y entrega en una sección privada del sitio.

## 3. Qué no es

1. No es el sitio oficial de la municipalidad, de Sernatur ni de ninguna oficina de turismo, y no debe parecerlo.
2. No es una agencia: no vende tours, alojamiento ni pasajes, ni hace reservas.
3. No es un directorio pagado: ningún lugar aparece por haber pagado, y el sitio no dice que un lugar sea socio o patrocinador.
4. No publica datos de lugares (horarios, precios, direcciones) que el desarrollador no haya confirmado.

Lo que no está en el backlog de `registro-pendientes.md` está fuera de alcance; una idea nueva se registra como propuesta antes de trabajarla.

## 4. Público objetivo

| Perfil | Situación | Qué necesita del producto |
| :----- | :-------- | :------------------------ |
| Turista chileno | Planea un fin de semana o vacaciones en el sur, muchas veces desde el celular | Ideas concretas de qué hacer, cómo llegar y qué comer, con fotos que lo convenzan |
| Turista extranjero angloparlante | Arma un viaje por Chile y evalúa si incluir Valdivia | Información en inglés natural, contexto que un local daría por sabido, tiempos y distancias |
| Visitante que ya está en Valdivia | Busca qué hacer hoy, en la calle y con señal móvil irregular | Páginas livianas que cargan rápido y van al grano |

Condiciones de uso a considerar en todo diseño:

- La mayoría llega desde el celular y muchas veces desde un buscador: el primer pantallazo y la velocidad de carga deciden si se queda.
- La señal en el río, en los humedales y en los pueblos costeros puede ser débil: las galerías no deben descargar más de lo que se ve.
- Las fotografías son el principal argumento del sitio: su calidad no se sacrifica, pero su peso sí se optimiza.

## 5. Idioma y tono

- El sitio se publica en **español de Chile** (idioma principal) y en **inglés de Estados Unidos**. En español rigen la ortografía, el vocabulario y el formato de números de Chile (`$5.000`, `1,5 km`, `14 de diciembre de 2026`); en inglés, los de Estados Unidos (`CLP 5,000`, `0.9 mi (1.5 km)`, `December 14, 2026`).
- Trato de **tú** en español y un registro cercano en inglés; frases cortas y directas, sin tecnicismos innecesarios.
- Los dos idiomas tienen las mismas páginas y el mismo contenido. El inglés se escribe para un turista estadounidense (explica lo que un chileno daría por sabido), no es una traducción palabra por palabra.
- Toda la documentación del proyecto está en español de Chile.

## 6. Indicadores de éxito

1. **Rendimiento:** PageSpeed Insights con 100 en rendimiento en móvil y en escritorio en cada página publicada, medido sobre producción. Las páginas con islas de React tendrán el piso que fije su RDA.
2. **Visibilidad en buscadores:** todas las páginas del sitemap, en los dos idiomas, aparecen como indexadas en Google Search Console, sin errores de cobertura.
3. **Calidad:** 100 en SEO, Accesibilidad y Prácticas recomendadas de PageSpeed Insights.
4. **Visitas y contacto:** visitas mensuales (Cloudflare Web Analytics) y mensajes recibidos por el formulario. PENDIENTE_DESARROLLADOR: metas numéricas.

## 7. Hitos comprometidos

| Semana o fecha | Hito | Referencia |
| :------------- | :--- | :--------- |
| Sin fecha | Sitio publicado en `turismovaldivia.cl` con la página de inicio en Astro | Épicas 01 y 02 |

No hay fechas comprometidas: el proyecto avanza por épicas según el tiempo del desarrollador. El planificador de viaje es la última etapa y no se diseña hasta definir cómo funcionará.
