### RN-NNN · Título corto de la regla

- **Ámbito:** módulo o área del negocio (por ejemplo, Reservas, Pagos, Usuarios)
- **Confirmada por:** cliente | desarrollador
- **Vigente desde:** AAAA-MM-DD
- **En simple:** una o dos frases que el dueño del negocio entiende sin saber de informática.
- **Técnica:** condición → resultado, con valores exactos, unidades, redondeo y zona horaria; casos borde; qué ocurre si no se cumple (estado, error o código de respuesta); en qué capa se aplica.
- **Ejemplo:** una entrada concreta y su resultado. Si hay un caso borde, otro ejemplo.

> Esta plantilla tiene dos usos. El **desarrollador** copia el bloque a la sección 2 de `00_producto/reglas-de-negocio.md`, con el siguiente número libre, y agrega su fila al índice. Un **agente** nunca edita ese archivo: usa el bloque como «Texto propuesto» de una propuesta en `propuestas-documentos-protegidos.md`, dejando `RN-NNN` sin número (el desarrollador asigna el ID al aceptarla). Una propuesta solo lleva reglas que el cliente o el desarrollador confirmaron; si algo no está confirmado, se pregunta, no se propone. Borra esta nota al usar la plantilla.
