/**
 * Reglas del formulario de contacto (spec-formulario-contacto.md, CA-01 a CA-06).
 * Las usan el navegador (FormularioContacto.astro) y el servidor (/api/contacto); vale la del servidor.
 */

/** Largos máximos aprobados por el desarrollador el 2026-12-20. */
export const LIMITES = { nombre: 100, correo: 254, mensaje: 2000 } as const;

/** Nombres de los campos del formulario, compartidos por el HTML y el servidor. */
export const CAMPOS = {
  nombre: 'nombre',
  correo: 'correo',
  mensaje: 'mensaje',
  /** Campo trampa: oculto para las personas; si llega con texto, el envío se descarta en silencio. */
  trampa: 'sitio_web',
  /** Token que agrega el widget de Cloudflare Turnstile (RDA-011). */
  turnstile: 'cf-turnstile-response',
  /** Idioma de la página que envía (Épica 03): elige la página de resultado sin JavaScript. */
  idioma: 'idioma',
} as const;

export interface DatosContacto {
  nombre: string;
  correo: string;
  mensaje: string;
}

export type CampoConError = 'nombre' | 'correo' | 'mensaje';

/**
 * Correo válido según la misma regla que usa el navegador para `type="email"`
 * (HTML Living Standard, «valid email address»).
 */
const PATRON_CORREO =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export function esCorreoValido(correo: string): boolean {
  return correo.length > 0 && correo.length <= LIMITES.correo && PATRON_CORREO.test(correo);
}

/** Normaliza lo que llega del formulario: quita espacios al inicio y al final. */
export function normalizar(datos: Partial<Record<keyof DatosContacto, unknown>>): DatosContacto {
  const texto = (valor: unknown) => (typeof valor === 'string' ? valor.trim() : '');
  return { nombre: texto(datos.nombre), correo: texto(datos.correo), mensaje: texto(datos.mensaje) };
}

/** Campos con error, en el orden del formulario. Una lista vacía significa datos válidos. */
export function validar(datos: DatosContacto): CampoConError[] {
  const errores: CampoConError[] = [];
  if (datos.nombre === '' || datos.nombre.length > LIMITES.nombre) errores.push('nombre');
  if (!esCorreoValido(datos.correo)) errores.push('correo');
  if (datos.mensaje.length > LIMITES.mensaje) errores.push('mensaje');
  return errores;
}

/** Quita saltos de línea y caracteres de control: ningún dato puede agregar cabeceras ni destinatarios. */
export function limpiarParaCabecera(valor: string): string {
  return valor.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();
}
