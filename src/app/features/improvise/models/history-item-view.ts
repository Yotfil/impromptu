/**
 * "View model" del historial: lo que el componente de UI necesita para pintar
 * una fila, ya resuelto y listo para mostrar.
 *
 * Patrón: separar el modelo de *datos* (`HistoryEntry`, que guarda solo ids) del
 * modelo de *vista* (este, que ya trae el texto traducido). La página combina el
 * historial con el idioma activo y produce estos objetos; el componente de
 * presentación se mantiene tonto: recibe strings y los pinta.
 */
export interface HistoryItemView {
  readonly id: number;
  readonly text: string;
  readonly drawnAt: number;
}
