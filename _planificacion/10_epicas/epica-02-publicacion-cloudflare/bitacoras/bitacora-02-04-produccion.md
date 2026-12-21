# Bitácora 02-04 (producción) · Evidencia del envío real del formulario

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** `main` (commits `796732f`, `c88427f` y `9ac1d36`)
- **Estado final:** En revisión

## Resumen

El primer envío en producción falló con «No pudimos comprobar que no eres un robot» porque los tres secretos se crearon como variables de compilación (**Settings › Builds**), que el Worker no recibe; la verificación falló cerrada, como se diseñó. Se agregó el registro de la causa en Observability (`src/lib/turnstile.ts`), el desarrollador movió los secretos a las variables del Worker y la postal llegó a su bandeja.

## Evidencia recibida

- **Registro de la compilación de `9ac1d36`:** `mode: "server"`, tres páginas prerenderizadas, 9 módulos del Worker (263,52 KiB, `contacto` de 7,33 KiB), «Worker Startup Time: 15 ms», enlaces `env.CORREO (unrestricted) Send Email` y `env.ASSETS`, y el dominio `turismovaldivia.cl (custom domain)`.
- **Variables del Worker (captura):** `CORREO_DESTINO`, `CORREO_REMITENTE` y `TURNSTILE_SECRETO` como **Secret** en «Runtime variables and secrets» (Production), y el enlace `CORREO` de tipo Email Service.
- **Formulario (capturas):** el widget de Turnstile aparece al empezar a escribir y marca «¡Operación exitosa!».
- **Correo recibido (captura):** asunto «Postal de Chuck Norris · turismovaldivia.cl», de «Turismo Valdivia <postal@turismovaldivia.cl>», con nombre, correo, mensaje y la nota final. El desarrollador confirma que el envío funcionó sin errores.
- **`curl` (23:13 UTC):** con `sitio_web=spam`, `{"ok":true}`; sin token, `{"ok":false,"error":"verificacion"}`.

## Criterios de aceptación

- [x] CA-04: el mensaje llega a la dirección de destino. La captura no muestra la cabecera «Responder a» (Gmail la oculta hasta abrir los detalles); se confirma con el botón «Responder», que debe proponer el correo de la persona.
- [x] CA-06: el campo trampa responde éxito y, según el desarrollador, no generó correo.
- [x] CA-11: sin token, error de verificación.
- [ ] CA-10: la medición con `browser_network_requests` sigue pendiente (sin navegador en el entorno del agente).

## Diferencias entre lo planificado y lo encontrado

- El panel de Cloudflare tiene dos secciones «Variables and secrets»: la del Worker (en tiempo de ejecución) y la de **Builds** (solo durante la compilación). Los pasos de la iteración se corrigieron para nombrar la correcta.
- Antes del despliegue de `9ac1d36`, el panel mostraba el Worker como «solo recursos estáticos» y no dejaba agregar variables, aunque `/api/contacto` ya respondía. Después de ese despliegue, el panel permitió crear los secretos.
- El ZIP de la corrección llevaba la versión anterior de `AGENTS.md` y deshizo la propuesta P-003 que el desarrollador había aplicado en `c88427f`. La entrega siguiente restituye su versión.

## Revisión

- **Resultado frente al objetivo:** cumplido; la postal llega a la bandeja del desarrollador.
- **Qué aprendimos:** un error de configuración que falla cerrado es seguro pero mudo; registrar la causa (sin datos personales) acorta el diagnóstico.
- **Qué cambia para lo que sigue:** los pasos de panel deben nombrar la sección exacta cuando hay dos con el mismo título.

## Commit sugerido

`Épica 2 - Iteración 02-04: registra la evidencia de producción del envío real del formulario`
