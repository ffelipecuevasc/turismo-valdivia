/**
 * POST /api/contacto: única ruta que corre en el Worker (RDA-003 y RDA-007).
 * La lógica vive en src/lib/contacto-servidor.ts; aquí solo se conectan los enlaces del Worker.
 */
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { procesarContacto } from '../../lib/contacto-servidor';
import { verificarToken } from '../../lib/turnstile';

export const prerender = false;

export const ALL: APIRoute = ({ request }) =>
  procesarContacto(request, {
    enviar: (correo) => env.CORREO.send(correo),
    verificar: (token, ip) => verificarToken(token, env.TURNSTILE_SECRETO, ip),
    remitente: env.CORREO_REMITENTE,
    destino: env.CORREO_DESTINO,
  });
