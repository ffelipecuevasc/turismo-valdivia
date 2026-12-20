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
 */
export async function verificarToken(
  token: string,
  secreto: string | undefined,
  ip: string | null,
  pedir: typeof fetch = fetch,
): Promise<boolean> {
  if (!token || !secreto) return false;
  const cuerpo = new FormData();
  cuerpo.append('secret', secreto);
  cuerpo.append('response', token);
  if (ip) cuerpo.append('remoteip', ip);
  try {
    const respuesta = await pedir(URL_VERIFICACION, { method: 'POST', body: cuerpo });
    if (!respuesta.ok) return false;
    const resultado: unknown = await respuesta.json();
    return typeof resultado === 'object' && resultado !== null && (resultado as { success?: unknown }).success === true;
  } catch {
    return false;
  }
}
