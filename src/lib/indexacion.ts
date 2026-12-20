/**
 * Qué host puede indexar un buscador (RDA-003).
 *
 * Solo el dominio oficial es indexable. Producción en `workers.dev`, las vistas previas de
 * cada rama y la vista previa local responden con `X-Robots-Tag: noindex`, para no competir
 * con `turismovaldivia.cl` en los buscadores. Se decide por host, no por una variable de
 * entorno, para que ninguna vista previa dependa de configurarse a mano.
 */
export const HOST_OFICIAL = 'turismovaldivia.cl';

export const CABECERA_ROBOTS = 'X-Robots-Tag';
export const VALOR_NOINDEX = 'noindex';

/** `true` solo para el host oficial exacto (sin `www`, sin subdominios ni puerto). */
export function esHostIndexable(hostname: string): boolean {
  return hostname.toLowerCase().replace(/\.$/, '') === HOST_OFICIAL;
}

/**
 * Devuelve la respuesta con `X-Robots-Tag: noindex` si el host no es el oficial.
 * Las cabeceras de algunas respuestas son inmutables: en ese caso se copia la respuesta.
 */
export function marcarNoIndexSiCorresponde(response: Response, hostname: string): Response {
  if (esHostIndexable(hostname)) return response;
  try {
    response.headers.set(CABECERA_ROBOTS, VALOR_NOINDEX);
    return response;
  } catch {
    const copia = new Response(response.body, response);
    copia.headers.set(CABECERA_ROBOTS, VALOR_NOINDEX);
    return copia;
  }
}
