/**
 * Textos de interfaz en español de Chile (es-CL).
 * Ningún componente escribe texto visible: todo sale de aquí o de src/content/.
 * El diccionario en inglés de Estados Unidos (en.ts) tiene la misma forma: `satisfies Diccionario` (RDA-005).
 */
export const es = {
  meta: {
    /** Nombre del sitio en los datos estructurados (04-03). */
    sitio: 'Turismo Valdivia',
    titulo: 'Valdivia, La Perla del Sur',
    // Propuesta a partir de la bajada del hero; PENDIENTE_DESARROLLADOR: aprobar el texto (iteración 01-02).
    descripcion:
      'Valdivia, la Perla del Sur: ríos que se cruzan en bote, fuertes coloniales frente al Pacífico, cerveza con herencia alemana y selva valdiviana.',
  },
  layout: {
    saltarAlContenido: 'Saltar al contenido',
  },
  navegacion: {
    marca: 'Valdivia',
    marcaEtiqueta: 'Valdivia, inicio',
    etiqueta: 'Principal',
    enlaces: [
      { href: '#inicio', texto: 'Inicio' },
      { href: '#turismo', texto: 'Turismo' },
      { href: '#cultura', texto: 'Cultura' },
      { href: '#gastronomia', texto: 'Gastronomía' },
      { href: '#contacto', texto: 'Contacto' },
    ],
    modoOscuro: 'Cambiar a modo oscuro',
    modoClaro: 'Cambiar a modo claro',
    abrirMenu: 'Abrir menú',
    llamado: { href: '#contacto', texto: 'Planifica tu viaje' },
    // Selector de idioma (03-02, P-004): va en el idioma de destino.
    cambiarIdioma: { texto: 'EN', etiqueta: 'View this page in English' },
  },
  hero: {
    titulo: 'Valdivia',
    subtitulo: 'La Perla del Sur',
    bajada:
      'Ríos que se cruzan en bote, fuertes coloniales frente al Pacífico, cerveza con herencia alemana y la selva valdiviana a minutos del centro.',
    botonPrincipal: { href: '#turismo', texto: 'Descubre la ciudad' },
    botonSecundario: { href: '#contacto', texto: 'Cómo llegar' },
    coordenadas: '39°49′ S · 73°14′ O',
    region: 'Región de Los Ríos, Chile',
    imagenAlt:
      'Atardecer sobre el río Valdivia desde el muelle de la costanera, con la bandera de Valdivia flameando junto a las embarcaciones',
  },
  intro: {
    timbre: {
      anillo: 'LA PERLA DEL SUR · REGIÓN DE LOS RÍOS ·',
      anio: '1552',
      ciudad: 'VALDIVIA',
    },
    titulo: 'Una ciudad que se recorre',
    tituloAcento: 'en bote',
    parrafo:
      'Valdivia nació en 1552 junto a tres ríos: el Calle-Calle, el Cruces y el Valdivia. Desde entonces vive mirando al agua: sus mercados, fiestas y paseos ocurren en la orilla, y el río sigue siendo el camino más bonito hacia el mar.',
    datos: [
      { valor: '1552', texto: 'año de fundación' },
      { valor: '3', texto: 'ríos en el centro' },
      { valor: '1 h 30', texto: 'de vuelo desde Santiago' },
    ],
  },
  turismo: {
    titulo: 'Lugares para timbrar',
    bajada:
      'Cinco paradas que definen Valdivia. Elige un sello para ver la ficha del lugar y un consejo para tu visita.',
    grupoEtiqueta: 'Lugares de Valdivia',
    consejo: 'Consejo:',
    marcaTimbrado: 'VALDIVIA',
  },
  cultura: {
    titulo: 'Una cultura con sello propio',
    parrafo:
      'Lo valdiviano se arma con capas: colonia española, inmigración alemana, una universidad que llena la ciudad de gente joven y una lluvia que lo pinta todo de verde.',
    estampilla: {
      alt: 'La bandera de Valdivia flameando sobre las embarcaciones del muelle',
      nombre: 'Bandera de Valdivia',
      detalle: 'Blanco y rojo',
    },
    filas: [
      {
        sello: 'S. XVIII',
        titulo: 'Torreones y fuertes',
        texto:
          'Los torreones Los Canelos y Del Barro custodian el centro, y en la bahía de Corral los fuertes de Niebla, Mancera y Corral forman uno de los sistemas defensivos coloniales más completos de América.',
      },
      {
        sello: '1850',
        titulo: 'Herencia alemana',
        texto:
          'Los colonos que llegaron a mediados del siglo XIX dejaron casonas de madera, cervecerías, crudos y kuchen como parte del día a día. En la calle General Lagos todavía se recorre esa ciudad.',
      },
      {
        sello: 'Feb',
        titulo: 'Noche Valdiviana',
        texto:
          'Cada febrero el río se llena de embarcaciones iluminadas y fuegos artificiales. Es la fiesta más grande del sur de Chile y se vive desde la costanera.',
      },
      {
        sello: 'UACh',
        titulo: 'Ciudad universitaria',
        texto:
          'La Universidad Austral de Chile le da a Valdivia su ritmo joven: ciencia, cine, música y vida de barrio durante todo el año.',
      },
    ],
  },
  gastronomia: {
    titulo: 'Sabores que cuentan siglos',
    bajada:
      'La cocina valdiviana junta el río, el mar y la mesa alemana. Esta es la serie que no puede faltar en tu viaje.',
    serie: 'Serie sabores',
  },
  contacto: {
    titulo: 'Escríbenos tu postal',
    bajada:
      '¿Preguntas sobre tu viaje, alojamiento o eventos? Cuéntanos qué te gustaría vivir en Valdivia y te respondemos.',
    formulario: {
      nombre: 'Nombre',
      correo: 'Correo',
      mensaje: 'Tu mensaje',
      mensajeEjemplo: 'Quiero conocer Valdivia en febrero, para la Noche Valdiviana…',
      enviar: 'Enviar postal',
      error: {
        inicio: 'Para enviar tu postal, ',
        nombre: 'escribe tu nombre',
        correo: 'revisa tu correo (ej: nombre@correo.cl)',
        union: ' y ',
        fin: '.',
      },
      errorMensaje: 'acorta tu mensaje (máximo {limite} caracteres)',
      // Campo trampa (spec-formulario-contacto, requisito 5): las personas no lo ven.
      trampa: 'Sitio web (déjalo vacío)',
      verificacion: 'Verificación contra robots',
      enviando: 'Enviando…',
      exito: '¡Gracias, {nombre}! Tu postal va en camino. Te responderemos a {correo}.',
      esperandoVerificacion: 'Estamos comprobando que no eres un robot. Espera un momento y vuelve a enviar.',
      errorVerificacion: 'No pudimos comprobar que no eres un robot. Inténtalo de nuevo.',
      errorEnvio: 'No pudimos enviar tu postal. Escríbenos directo a ',
      errorEnvioFin: '.',
    },
    correo: 'contacto@turismovaldivia.cl',
    // Páginas del envío sin JavaScript (02-04, CA-07). No se indexan.
    enviado: {
      tituloPagina: 'Postal enviada · Turismo Valdivia',
      titulo: 'Tu postal va en camino',
      texto: 'Gracias por escribirnos. Te responderemos al correo que dejaste en la postal.',
      volver: 'Volver al inicio',
    },
    error: {
      tituloPagina: 'No pudimos enviar tu postal · Turismo Valdivia',
      titulo: 'No pudimos enviar tu postal',
      texto:
        'Puede que faltara un dato, que no se completara la verificación contra robots (necesita JavaScript) o que el envío fallara.',
      alternativa: 'Escríbenos directo a ',
      alternativaFin: ' o vuelve a intentarlo desde el formulario.',
      volver: 'Volver al formulario',
    },
    destinatario: {
      linea1: 'Para: Turismo Valdivia',
      linea2: 'Región de Los Ríos, Chile',
    },
    matasellos: 'VALDIVIA · CHILE · VALDIVIA · CHILE ·',
    llegada: [
      {
        titulo: 'En avión',
        texto: 'Aeródromo Pichoy, a unos 30 min del centro. Vuelos directos desde Santiago de aprox. 1 h 30.',
      },
      {
        titulo: 'En bus',
        texto: 'Desde Temuco aprox. 2 h 30, desde Puerto Montt aprox. 3 h y desde Santiago aprox. 11 h.',
      },
    ],
    // La fila «Oficina de turismo» no se publica hasta tener sus datos.
    // PENDIENTE_CLIENTE: dirección, horario, teléfono y correo de la oficina de turismo (AUD-01-009).
    nota: 'Tiempos aproximados.',
  },
  pie: {
    marca: 'Valdivia',
    lema: 'La Perla del Sur de Chile',
    etiqueta: 'Pie de página',
    derechos: '© {anio} Turismo Valdivia · La Perla del Sur',
    desarrollo: 'Desarrollado por',
    autor: { href: 'https://felipecuevas.dev', texto: 'Felipe Cuevas Dev' },
  },
  fechas: {
    mesesCortos: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'],
  },
};

export type Diccionario = typeof es;
