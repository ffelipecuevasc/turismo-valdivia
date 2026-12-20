import { defineMiddleware } from 'astro:middleware';
import { marcarNoIndexSiCorresponde } from './lib/indexacion';

/**
 * Agrega `X-Robots-Tag: noindex` a lo que responde el Worker fuera del dominio oficial.
 * Los archivos estáticos no pasan por el Worker: los cubre `public/_headers`.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (context.isPrerendered) return response;
  return marcarNoIndexSiCorresponde(response, context.url.hostname);
});
