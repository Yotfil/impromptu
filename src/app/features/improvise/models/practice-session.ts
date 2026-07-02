/**
 * Una sesión de práctica REAL: el usuario habló sobre un tema durante un tiempo.
 *
 * Diferencia clave con `HistoryEntry`: el historial registra temas SORTEADOS
 * (salieron en la ruleta), mientras que una sesión registra un DISCURSO
 * realizado. La racha del dashboard se calcula sobre sesiones — sortear temas
 * sin hablar ya no cuenta como práctica.
 *
 * Igual que en el historial, guardamos `topicId` (no el texto) para que la UI
 * pueda re-traducir el tema si el usuario cambia de idioma.
 */
export interface PracticeSession {
  readonly topicId: number;
  /** Marca de tiempo (epoch en ms) de cuándo empezó el discurso. */
  readonly startedAt: number;
  /** Duración elegida por el usuario, en segundos. 0 = sesión migrada (legado). */
  readonly plannedSec: number;
  /** Segundos realmente hablados (≤ plannedSec si terminó antes de tiempo). */
  readonly spokenSec: number;
}
