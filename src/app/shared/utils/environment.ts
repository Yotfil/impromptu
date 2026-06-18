/**
 * Sondas del entorno del navegador, protegidas para que nunca lancen errores.
 *
 * Hoy la app es solo para navegador, pero aislar cada acceso a `window`/
 * `document` detrás de estos helpers significa que:
 *  - los tests unitarios (que corren en jsdom) obtienen valores por defecto
 *    seguros y predecibles, y
 *  - si algún día añadimos Server-Side Rendering, hay un único lugar que adaptar.
 */

/** Indica si el usuario pidió al sistema operativo reducir el movimiento. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Indica si el sistema operativo está actualmente en esquema de color oscuro. */
export function prefersDarkScheme(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}
