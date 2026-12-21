/**
 * Cloudflare Web Analytics (iteración 02-05, RDA-008).
 *
 * El token es público (va en el HTML). Llega como variable de compilación
 * `PUBLIC_CF_WEB_ANALYTICS_TOKEN`, definida en Workers Builds. Sin token válido no se emite nada.
 *
 * Producción y las vistas previas de rama se compilan con el mismo comando, así que la compilación
 * no sabe en qué host terminará la página: el script del beacon solo se inserta en el navegador
 * cuando el host es el dominio oficial.
 */
import { HOST_OFICIAL } from './indexacion';

export const URL_BEACON = 'https://static.cloudflareinsights.com/beacon.min.js';

/** Los tokens de Web Analytics son 32 caracteres hexadecimales. */
const FORMATO_TOKEN = /^[0-9a-f]{32}$/i;

/** Devuelve el token limpio si tiene el formato esperado; si no, `undefined`. */
export function tokenValido(valor: string | undefined): string | undefined {
  const token = valor?.trim();
  return token && FORMATO_TOKEN.test(token) ? token : undefined;
}

/**
 * Código en línea que inserta el beacon solo en el dominio oficial.
 * Lee el token del atributo `data-token` de su propia etiqueta `<script>`.
 */
export const CODIGO_CARGADOR = [
  `if(location.hostname===${JSON.stringify(HOST_OFICIAL)}){`,
  `var s=document.createElement('script');`,
  `s.defer=true;`,
  `s.src=${JSON.stringify(URL_BEACON)};`,
  `s.setAttribute('data-cf-beacon',JSON.stringify({token:document.currentScript.dataset.token}));`,
  `document.body.appendChild(s)}`,
].join('');
