/**
 * Enlaces y secretos del Worker que usa /api/contacto (RDA-007 y RDA-011).
 * Los valores se crean en Cloudflare como secretos; los nombres están en .env.example.
 * Se declaran a mano (en vez de `wrangler types`) porque el agente no ejecuta `wrangler`.
 */
declare module 'cloudflare:workers' {
  interface CorreoSaliente {
    from: { email: string; name: string };
    to: string;
    replyTo: string;
    subject: string;
    text: string;
  }

  export const env: {
    /** Enlace `send_email` declarado en wrangler.jsonc, sin direcciones. */
    CORREO: { send(correo: CorreoSaliente): Promise<{ messageId: string }> };
    /** Dirección remitente del dominio (secreto). */
    CORREO_REMITENTE?: string;
    /** Dirección de destino verificada en Email Routing (secreto). */
    CORREO_DESTINO?: string;
    /** Clave secreta del widget de Turnstile (secreto). */
    TURNSTILE_SECRETO?: string;
  };
}
