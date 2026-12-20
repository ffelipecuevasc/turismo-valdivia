/**
 * Cloudflare Turnstile del formulario de contacto (RDA-011).
 * La clave del sitio es pública (va en el HTML); la secreta es un secreto del Worker.
 */

/** Clave del widget «Formulario de contacto - turismo-valdivia» (turismovaldivia.cl y felipe-cuevas.workers.dev). */
export const CLAVE_SITIO = '0x4AAAAAAG5ktE6ObaacsYDN';

/** Clave de prueba de Cloudflare que siempre aprueba; solo se usa en la vista previa local. */
export const CLAVE_SITIO_PRUEBA = '1x00000000000000000000AA';

export const URL_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const URL_VERIFICACION = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/** Hosts locales, donde el widget real no está autorizado. */
export function esHostLocal(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

/**
 * Valida el token con `siteverify`. Ante cualquier falla (sin token, sin secreto, red o respuesta
 * inesperada) devuelve `false`: el envío nunca sigue sin una verificación exitosa.
 * `registrar` recibe la causa de configuración o los códigos de error de Cloudflare, nunca el token
 * ni datos de la persona, para diagnosticar en Observability.
 */
export async function verificarToken(
  token: string,
  secreto: string | undefined,
  ip: string | null,
  pedir: typeof fetch = fetch,
  registrar: (mensaje: string) => void = console.error,
): Promise<boolean> {
  if (!secreto) {
    registrar('contacto: falta el secreto TURNSTILE_SECRETO en el Worker');
    return false;
  }
  if (!token) return false;
  const cuerpo = new FormData();
  cuerpo.append('secret', secreto);
  cuerpo.append('response', token);
  if (ip) cuerpo.append('remoteip', ip);
  try {
    const respuesta = await pedir(URL_VERIFICACION, { method: 'POST', body: cuerpo });
    if (!respuesta.ok) {
      registrar(`contacto: siteverify respondió ${respuesta.status}`);
      return false;
    }
    const resultado = (await respuesta.json()) as { success?: unknown; 'error-codes'?: unknown };
    if (resultado?.success === true) return true;
    const codigos = Array.isArray(resultado?.['error-codes']) ? resultado['error-codes'].join(',') : 'sin código';
    registrar(`contacto: Turnstile rechazó el token (${codigos})`);
    return false;
  } catch {
    registrar('contacto: no se pudo consultar siteverify');
    return false;
  }
}
