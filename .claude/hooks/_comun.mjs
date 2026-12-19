// Funciones comunes de los hooks de Playwright (limitar-playwright-a-local.mjs y revisar-evaluate-playwright.mjs).
// Salida 2 = bloquea (el motivo va por stderr y le llega al agente). FALLA CERRADO: si la entrada no se puede leer, bloquea.

/** Bloquea la herramienta con un motivo legible y termina el proceso con código 2. */
export function bloquear(hook, motivo) {
  process.stderr.write(`[${hook}] Bloqueado: ${motivo}\n`);
  process.exit(2);
}

/** Lee el JSON que Claude Code entrega por stdin. Devuelve el evento completo (e) y su tool_input (entrada). */
export async function cargar(hook) {
  let texto = '';
  try {
    process.stdin.setEncoding('utf8');
    for await (const trozo of process.stdin) texto += trozo;
  } catch {
    bloquear(hook, 'no se pudo leer la entrada del hook.');
  }
  let e;
  try {
    e = JSON.parse(texto);
  } catch {
    bloquear(hook, 'la entrada del hook no es JSON válido.');
  }
  if (!e || typeof e !== 'object' || typeof e.tool_name !== 'string') {
    bloquear(hook, 'la entrada del hook no trae tool_name.');
  }
  const entrada = e.tool_input && typeof e.tool_input === 'object' ? e.tool_input : {};
  return { e, entrada };
}

/**
 * Recorre la entrada completa (objetos y arreglos anidados) y entrega cada texto con la clave
 * de la propiedad que lo contiene: { clave, texto }. Los textos dentro de un arreglo heredan
 * la clave del arreglo.
 */
export function* cadenas(valor, clave = '') {
  if (typeof valor === 'string') {
    yield { clave, texto: valor };
  } else if (Array.isArray(valor)) {
    for (const item of valor) yield* cadenas(item, clave);
  } else if (valor && typeof valor === 'object') {
    for (const [k, v] of Object.entries(valor)) yield* cadenas(v, k);
  }
}
