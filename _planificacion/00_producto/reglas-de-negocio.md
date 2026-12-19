# Reglas de negocio · Turismo Valdivia

**Fuente única de verdad de las reglas del negocio.** Cada regla dice qué debe cumplir siempre el sistema, sin importar en qué pantalla o endpoint ocurra. Todos los agentes la leen; **ninguno la edita ni la elimina**: solo la modifica el desarrollador. Si un agente cree que falta una regla, o que una vigente ya no calza, la propone en `propuestas-documentos-protegidos.md`.

- **Última revisión:** 2026-12-14
- **Reglas vigentes:** 0

---

## Cómo se usa

- **Identificador:** `RN-NNN`, correlativo y sin huecos (`RN-001`, `RN-002`…). Un número nunca se reutiliza: una regla que deja de regir conserva su número en la sección 3.
- **Quién lee qué:** el agente lee completas las reglas que cita su iteración o su especificación y, si la tarea decide algo del negocio, el índice de la sección 1 y las del ámbito que va a tocar. Las reglas obsoletas no rigen.
- **Cada regla tiene dos explicaciones:** «En simple», que cualquier persona del negocio entiende sin saber de informática, y «Técnica», que un agente puede implementar y comprobar sin adivinar: condición, resultado, valores exactos, unidades, redondeo, zona horaria, casos borde y qué ocurre cuando no se cumple.
- **Una regla vigente se cumple siempre.** Si una tarea la contradice, el agente se detiene y pregunta. Si falta una regla para decidir, el agente pregunta o la propone: no la inventa.
- **Las especificaciones y las iteraciones citan reglas por su ID** (`RN-012`); no las copian ni las numeran por su cuenta.

## 1. Índice de reglas vigentes

| ID | Título | Ámbito | Vigente desde |
| :- | :----- | :----- | :------------ |
| — | — | — | — |

Todavía no hay reglas confirmadas. Las candidatas (por ejemplo, las del planificador de viaje) están en «Datos pendientes del cliente» de `registro-pendientes.md`.

## 2. Reglas vigentes

Ninguna por ahora.

## 3. Reglas obsoletas y reemplazadas

Una línea por regla. No se repite el texto antiguo: si hace falta, está en el historial de Git. Estas reglas **no rigen**.

| ID | Título | Estado | Desde | Reemplazada por | Motivo |
| :- | :----- | :----- | :---- | :-------------- | :----- |
| — | — | — | — | — | — |
