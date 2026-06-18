/**
 * Una entrada del historial de temas ya improvisados.
 *
 * Decisión importante: guardamos solo el `topicId` (no el texto del tema). Así,
 * si el usuario cambia de idioma, el historial se vuelve a mostrar traducido,
 * porque el texto se resuelve desde el catálogo de temas en el momento de
 * renderizar. Guardar el texto "congelaría" el idioma con el que se sorteó.
 */
export interface HistoryEntry {
  readonly topicId: number;
  /** Marca de tiempo (epoch en ms) de cuándo se sorteó el tema. */
  readonly drawnAt: number;
}
