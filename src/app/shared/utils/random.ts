/**
 * Helpers puros (sin dependencias de Angular) para selección aleatoria.
 *
 * Mantener la aleatoriedad en funciones puras pequeñas hace que el resto de la
 * app sea fácil de testear: cualquier servicio que dependa de esto se puede
 * verificar simulando (`mock`) `Math.random`, y las funciones en sí tienen un
 * contrato evidente (entrada -> salida, sin efectos secundarios).
 */

/** Devuelve un elemento aleatorio de una lista no vacía. */
export function pickRandom<T>(items: readonly T[]): T {
  if (items.length === 0) {
    throw new Error('pickRandom: no se puede elegir de una lista vacía');
  }
  const index = Math.floor(Math.random() * items.length);
  return items[index];
}

/**
 * Devuelve un elemento aleatorio distinto de `exclude` siempre que sea posible.
 *
 * La ruleta lo usa para que dos fotogramas consecutivos no muestren el mismo
 * tema, lo que haría que la animación de "giro" pareciera congelada. Si la lista
 * tiene un solo elemento (o `exclude` es null) cae a una elección aleatoria
 * normal. Algoritmo: "rechazo por reintento" (rejection sampling), válido aquí
 * porque la probabilidad de colisión es baja con 50 elementos.
 */
export function pickRandomExcept<T>(items: readonly T[], exclude: T | null): T {
  if (exclude === null || items.length <= 1) {
    return pickRandom(items);
  }

  let candidate = pickRandom(items);
  while (candidate === exclude) {
    candidate = pickRandom(items);
  }
  return candidate;
}
