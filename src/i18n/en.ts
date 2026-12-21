/**
 * Interface copy in United States English (en-US), Épica 03 (RDA-005).
 * Same shape as es.ts: `satisfies Diccionario` makes `astro check` fail if a key is missing or extra.
 * Drafted by the agent; PENDIENTE_DESARROLLADOR: review the English copy (iteración 03-01).
 */
import type { Diccionario } from './es';

export const en = {
  meta: {
    sitio: 'Turismo Valdivia',
    titulo: 'Valdivia, the Pearl of the South',
    descripcion:
      'Valdivia, the Pearl of the South: rivers you cross by boat, colonial forts facing the Pacific, beer with German roots, and the Valdivian rainforest.',
  },
  layout: {
    saltarAlContenido: 'Skip to content',
  },
  navegacion: {
    marca: 'Valdivia',
    marcaEtiqueta: 'Valdivia, home',
    etiqueta: 'Main',
    enlaces: [
      { href: '#inicio', texto: 'Home' },
      { href: '#turismo', texto: 'Tourism' },
      { href: '#cultura', texto: 'Culture' },
      { href: '#gastronomia', texto: 'Food' },
      { href: '#contacto', texto: 'Contact' },
    ],
    modoOscuro: 'Switch to dark mode',
    modoClaro: 'Switch to light mode',
    abrirMenu: 'Open menu',
    llamado: { href: '#contacto', texto: 'Plan your trip' },
    cambiarIdioma: { texto: 'ES', etiqueta: 'Ver esta página en español' },
  },
  hero: {
    titulo: 'Valdivia',
    subtitulo: 'The Pearl of the South',
    bajada:
      'Rivers you cross by boat, colonial forts facing the Pacific, beer with German roots, and the Valdivian rainforest minutes from downtown.',
    botonPrincipal: { href: '#turismo', texto: 'Discover the city' },
    botonSecundario: { href: '#contacto', texto: 'Getting here' },
    coordenadas: '39°49′ S · 73°14′ W',
    region: 'Los Ríos Region, Chile',
    imagenAlt:
      'Sunset over the Valdivia River from the waterfront pier, with the Valdivia flag waving next to the boats',
  },
  intro: {
    timbre: {
      anillo: 'PEARL OF THE SOUTH · LOS RÍOS REGION ·',
      anio: '1552',
      ciudad: 'VALDIVIA',
    },
    titulo: 'A city you explore',
    tituloAcento: 'by boat',
    parrafo:
      'Valdivia was founded in 1552 where three rivers meet: the Calle-Calle, the Cruces, and the Valdivia. Ever since, life here faces the water: its markets, festivals, and strolls all happen along the banks, and the river is still the prettiest way to the sea.',
    datos: [
      { valor: '1552', texto: 'year founded' },
      { valor: '3', texto: 'rivers downtown' },
      { valor: '1 h 30', texto: 'flight from Santiago' },
    ],
  },
  turismo: {
    titulo: 'Places to stamp',
    bajada: 'Five stops that define Valdivia. Pick a stamp to see the place’s card and a tip for your visit.',
    grupoEtiqueta: 'Places in Valdivia',
    consejo: 'Tip:',
    marcaTimbrado: 'VALDIVIA',
  },
  cultura: {
    titulo: 'A culture all its own',
    parrafo:
      'Valdivian identity comes in layers: Spanish colonial history, German immigration, a university that fills the city with young people, and a rain that paints everything green.',
    estampilla: {
      alt: 'The Valdivia flag waving over the boats at the pier',
      nombre: 'Valdivia flag',
      detalle: 'White and red',
    },
    filas: [
      {
        sello: '18th c.',
        titulo: 'Towers and forts',
        texto:
          'The Los Canelos and Del Barro towers guard downtown, and on Corral Bay the forts of Niebla, Mancera, and Corral form one of the most complete colonial defense systems in the Americas.',
      },
      {
        sello: '1850',
        titulo: 'German heritage',
        texto:
          'Settlers who arrived in the mid-1800s left wooden mansions, breweries, crudos, and kuchen as part of everyday life. On General Lagos Street you can still walk through that city.',
      },
      {
        sello: 'Feb',
        titulo: 'Noche Valdiviana',
        texto:
          'Every February the river fills with lit-up boats and fireworks. It is the biggest festival in southern Chile, best enjoyed from the waterfront.',
      },
      {
        sello: 'UACh',
        titulo: 'College town',
        texto:
          'Universidad Austral de Chile gives Valdivia its young rhythm: science, film, music, and neighborhood life all year long.',
      },
    ],
  },
  gastronomia: {
    titulo: 'Flavors centuries in the making',
    bajada:
      'Valdivian cooking brings together the river, the sea, and the German table. This is the series you can’t miss on your trip.',
    serie: 'Flavor series',
  },
  contacto: {
    titulo: 'Send us your postcard',
    bajada:
      'Questions about your trip, lodging, or events? Tell us what you’d like to experience in Valdivia and we’ll get back to you.',
    formulario: {
      nombre: 'Name',
      correo: 'Email',
      mensaje: 'Your message',
      mensajeEjemplo: 'I’d like to visit Valdivia in February for the Noche Valdiviana…',
      enviar: 'Send postcard',
      error: {
        inicio: 'To send your postcard, ',
        nombre: 'enter your name',
        correo: 'check your email (e.g., name@email.com)',
        union: ' and ',
        fin: '.',
      },
      errorMensaje: 'shorten your message ({limite} characters max)',
      trampa: 'Website (leave blank)',
      verificacion: 'Bot check',
      enviando: 'Sending…',
      exito: 'Thanks, {nombre}! Your postcard is on its way. We’ll reply to {correo}.',
      esperandoVerificacion: 'We’re checking that you’re not a bot. Wait a moment and send it again.',
      errorVerificacion: 'We couldn’t confirm that you’re not a bot. Please try again.',
      errorEnvio: 'We couldn’t send your postcard. Email us directly at ',
      errorEnvioFin: '.',
    },
    correo: 'contacto@turismovaldivia.cl',
    enviado: {
      tituloPagina: 'Postcard sent · Turismo Valdivia',
      titulo: 'Your postcard is on its way',
      texto: 'Thanks for writing to us. We’ll reply to the email address you left on the postcard.',
      volver: 'Back to home',
    },
    error: {
      tituloPagina: 'We couldn’t send your postcard · Turismo Valdivia',
      titulo: 'We couldn’t send your postcard',
      texto:
        'A field may have been missing, the bot check may not have finished (it needs JavaScript), or sending may have failed.',
      alternativa: 'Email us directly at ',
      alternativaFin: ' or try again from the form.',
      volver: 'Back to the form',
    },
    destinatario: {
      linea1: 'To: Turismo Valdivia',
      linea2: 'Los Ríos Region, Chile',
    },
    matasellos: 'VALDIVIA · CHILE · VALDIVIA · CHILE ·',
    llegada: [
      {
        titulo: 'By plane',
        texto: 'Pichoy Airport, about 30 min from downtown. Direct flights from Santiago take about 1 h 30.',
      },
      {
        titulo: 'By bus',
        texto: 'About 2 h 30 from Temuco, about 3 h from Puerto Montt, and about 11 h from Santiago.',
      },
    ],
    nota: 'Approximate times.',
  },
  pie: {
    marca: 'Valdivia',
    lema: 'The Pearl of Southern Chile',
    etiqueta: 'Footer',
    derechos: '© {anio} Turismo Valdivia · The Pearl of the South',
    desarrollo: 'Developed by',
    autor: { href: 'https://felipecuevas.dev', texto: 'Felipe Cuevas Dev' },
  },
  fechas: {
    mesesCortos: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
  },
} satisfies Diccionario;
