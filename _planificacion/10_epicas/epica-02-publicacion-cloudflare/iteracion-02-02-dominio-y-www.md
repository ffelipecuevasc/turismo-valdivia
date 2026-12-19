# Iteración 02-02 · Dominio oficial y redirección de `www`

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** Pendiente
- **Rama sugerida:** iteracion/02-02-dominio-y-www
- **Depende de:** 02-01
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-003
- **Hallazgos que cierra:** —

## Objetivo

Que el sitio responda en `https://turismovaldivia.cl` y que cualquier dirección con `www` redirija con 301 a la misma ruta en el dominio oficial, con HTTPS obligatorio.

## Alcance y entregables

- Lista de pasos verificada para el desarrollador (abajo), con los valores exactos.
- Comprobación de que el sitio no tiene enlaces internos absolutos con `www` ni con `workers.dev` (búsqueda en `src/` y `dist/`).
- Comprobación de que la cabecera `noindex` de 02-01 no se aplica al dominio oficial.
- Registro en la bitácora de la evidencia recibida.

## Plan técnico

- El dominio oficial se conecta como dominio personalizado del Worker. Para `www` basta un registro DNS con proxy de Cloudflare y una regla de redirección única (301, conserva ruta y parámetros) hacia `https://turismovaldivia.cl`; no hace falta un segundo Worker.
- Si el dominio ya tiene registros de correo creados por otro proveedor, se anotan antes de cambiar los servidores de nombres, para no perderlos (en 02-03 se reemplazan por los de Email Routing).

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Buscar en `src/` y en `dist/` direcciones absolutas con `www.turismovaldivia.cl` o `workers.dev` y corregirlas.
3. Revisar que la lógica de `noindex` de 02-01 deje indexable exactamente el host `turismovaldivia.cl`.
4. Completar con valores exactos la lista de «Tareas del desarrollador».
5. Cuando llegue la evidencia, comprobarla contra los criterios y escribir la bitácora; actualizar el registro.

## Tareas del desarrollador

1. Agregar `turismovaldivia.cl` como sitio en Cloudflare (plan gratuito) y anotar los registros DNS que Cloudflare importe.
2. En el registrador del dominio, cambiar los servidores de nombres por los dos que indique Cloudflare y esperar a que el sitio quede activo.
3. En el Worker `turismo-valdivia`, agregar `turismovaldivia.cl` como dominio personalizado.
4. Crear el registro DNS de `www` con proxy activo (sin destino propio: solo debe existir para que la regla lo atienda).
5. Crear una regla de redirección única: si el host es `www.turismovaldivia.cl`, redirigir con 301 a `https://turismovaldivia.cl` con la misma ruta y conservando los parámetros.
6. Activar «Always Use HTTPS» en la zona.
7. Entregar la salida de `curl -sI` de: `https://turismovaldivia.cl/`, `http://turismovaldivia.cl/`, `https://www.turismovaldivia.cl/turismo/?x=1` y `http://www.turismovaldivia.cl/`.

## Criterios de aceptación

- [ ] `https://turismovaldivia.cl/` responde 200, sin `X-Robots-Tag: noindex` (evidencia del desarrollador).
- [ ] `http://turismovaldivia.cl/` redirige a `https://turismovaldivia.cl/` (evidencia del desarrollador).
- [ ] `https://www.turismovaldivia.cl/turismo/?x=1` responde 301 con `Location: https://turismovaldivia.cl/turismo/?x=1` (evidencia del desarrollador).
- [ ] `http://www.turismovaldivia.cl/` termina en `https://turismovaldivia.cl/` en una o dos redirecciones (evidencia del desarrollador).
- [ ] `git grep` no encuentra `www.turismovaldivia.cl` ni `workers.dev` en `src/` salvo en la lógica de `noindex`.

## Riesgos

- La propagación de los servidores de nombres puede tardar horas: la iteración queda `Bloqueada` mientras tanto, no se fuerza.
- Si el dominio tenía correo activo con otro proveedor, cambiar los servidores de nombres lo corta hasta 02-03: el desarrollador lo confirma antes del paso 2.

## Fuera de alcance

- Email Routing (02-03) y Search Console (02-05).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Acceso al registrador del dominio y a Cloudflare; la evidencia de `curl`.
