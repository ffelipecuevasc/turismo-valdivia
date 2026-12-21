/**
 * Lógica de `/api/contacto` (spec-formulario-contacto.md, CA-04 a CA-11; RDA-007 y RDA-011).
 * No depende del runtime de Cloudflare: recibe el envío de correo y la verificación como funciones,
 * para poder probarla sin Worker.
 */
import { CAMPOS, limpiarParaCabecera, normalizar, validar, type CampoConError, type DatosContacto } from './contacto';
import { IDIOMAS, ruta, type Idioma } from '../i18n/rutas';

/** Nombre del idioma en el correo al desarrollador, que siempre va en español. */
const NOMBRE_IDIOMA: Record<Idioma, string> = { es: 'español', en: 'inglés' };

/** Idioma enviado por la postal; cualquier valor desconocido o ausente se trata como español. */
export function idiomaDelEnvio(valor: string): Idioma {
  return (IDIOMAS as readonly string[]).includes(valor) ? (valor as Idioma) : 'es';
}

/** Formato único de las respuestas JSON del formulario. */
export type ResultadoContacto =
  | { ok: true }
  | { ok: false; error: 'validacion'; campos: CampoConError[] }
  | { ok: false; error: 'verificacion' | 'envio' | 'solicitud' };

export interface CorreoSaliente {
  from: { email: string; name: string };
  to: string;
  replyTo: string;
  subject: string;
  text: string;
}

export interface Dependencias {
  /** Envía el correo (enlace `send_email` del Worker). Lanza un error si falla. */
  enviar: (correo: CorreoSaliente) => Promise<unknown>;
  /** Valida el token de Turnstile con `siteverify`. */
  verificar: (token: string, ip: string | null) => Promise<boolean>;
  /** Direcciones configuradas como secretos del Worker; nunca en el código. */
  remitente: string | undefined;
  destino: string | undefined;
  /** Registro de errores sin datos personales. */
  registrar?: (mensaje: string) => void;
}

const TIPOS_ACEPTADOS = ['application/x-www-form-urlencoded', 'multipart/form-data'];

function quiereJson(request: Request): boolean {
  return (request.headers.get('Accept') ?? '').includes('application/json');
}

function responder(request: Request, resultado: ResultadoContacto, estado: number, idioma: Idioma = 'es'): Response {
  if (quiereJson(request)) {
    return Response.json(resultado, { status: estado, headers: { 'Cache-Control': 'no-store' } });
  }
  // Sin JavaScript: el navegador termina en una página prerenderizada (CA-07).
  const destino = new URL(ruta(resultado.ok ? 'enviado' : 'errorPostal', idioma), request.url);
  return new Response(null, { status: 303, headers: { Location: destino.pathname, 'Cache-Control': 'no-store' } });
}

/** Arma el correo en texto plano, con «Responder a» igual al correo de la persona (CA-04). */
export function armarCorreo(datos: DatosContacto, remitente: string, destino: string, idioma: Idioma = 'es'): CorreoSaliente {
  const nombre = limpiarParaCabecera(datos.nombre);
  const correo = limpiarParaCabecera(datos.correo);
  return {
    from: { email: remitente, name: 'Turismo Valdivia' },
    to: destino,
    replyTo: correo,
    subject: `Postal de ${nombre} · turismovaldivia.cl`,
    text: [
      `Nombre: ${nombre}`,
      `Correo: ${correo}`,
      `Idioma: ${NOMBRE_IDIOMA[idioma]}`,
      '',
      'Mensaje:',
      datos.mensaje || '(sin mensaje)',
      '',
      '—',
      'Enviado desde el formulario de turismovaldivia.cl. Responde a este correo para contestarle.',
    ].join('\n'),
  };
}

export async function procesarContacto(request: Request, dependencias: Dependencias): Promise<Response> {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }
  const tipo = (request.headers.get('Content-Type') ?? '').split(';')[0].trim().toLowerCase();
  if (!TIPOS_ACEPTADOS.includes(tipo)) {
    return responder(request, { ok: false, error: 'solicitud' }, 415);
  }

  let formulario: FormData;
  try {
    formulario = await request.formData();
  } catch {
    return responder(request, { ok: false, error: 'solicitud' }, 400);
  }
  const campo = (nombre: string) => {
    const valor = formulario.get(nombre);
    return typeof valor === 'string' ? valor : '';
  };
  const idioma = idiomaDelEnvio(campo(CAMPOS.idioma));

  // Campo trampa lleno: se responde como si hubiera funcionado y no se envía nada (CA-06).
  if (campo(CAMPOS.trampa).trim() !== '') {
    return responder(request, { ok: true }, 200, idioma);
  }

  const datos = normalizar({ nombre: campo(CAMPOS.nombre), correo: campo(CAMPOS.correo), mensaje: campo(CAMPOS.mensaje) });
  const campos = validar(datos);
  if (campos.length > 0) {
    return responder(request, { ok: false, error: 'validacion', campos }, 400, idioma);
  }

  const verificado = await dependencias.verificar(campo(CAMPOS.turnstile), request.headers.get('CF-Connecting-IP'));
  if (!verificado) {
    return responder(request, { ok: false, error: 'verificacion' }, 403, idioma);
  }

  const { remitente, destino, registrar = console.error } = dependencias;
  if (!remitente || !destino) {
    registrar('contacto: faltan los secretos de remitente o destino');
    return responder(request, { ok: false, error: 'envio' }, 500, idioma);
  }

  try {
    await dependencias.enviar(armarCorreo(datos, remitente, destino, idioma));
  } catch (error) {
    // Solo el código del error: nunca nombre, correo ni mensaje (requisito 6).
    const codigo = error instanceof Error && 'code' in error ? String((error as { code: unknown }).code) : 'desconocido';
    registrar(`contacto: el envío falló (${codigo})`);
    return responder(request, { ok: false, error: 'envio' }, 502, idioma);
  }
  return responder(request, { ok: true }, 200, idioma);
}
