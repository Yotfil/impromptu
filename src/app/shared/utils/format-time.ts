/**
 * Formatea una cantidad de segundos como reloj `m:ss` (p. ej. 90 → "1:30").
 *
 * Función PURA en `shared/utils`: la usan tanto la cuenta atrás como el resumen
 * de sesión, y al no depender de idioma (los dígitos son neutrales) no necesita
 * pasar por i18n.
 */
export function formatSeconds(totalSeconds: number): string {
  // Protegemos contra valores raros (negativos o decimales) redondeando a un
  // entero no negativo: un reloj nunca muestra "-0:05".
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
