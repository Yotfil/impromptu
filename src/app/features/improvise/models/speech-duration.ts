/**
 * Duraciones de discurso que ofrece el ejercicio, en segundos.
 *
 * Una unión cerrada (no un `number` libre) por la misma razón que las
 * categorías de temas: la UI puede iterar el catálogo con seguridad y un valor
 * inventado es un error de compilación. 60/90/120 s son duraciones típicas de
 * ejercicios de improvisación (elevator pitch → respuesta larga).
 */
export const SPEECH_DURATIONS = [60, 90, 120] as const;

export type SpeechDuration = (typeof SPEECH_DURATIONS)[number];

/** Duración por defecto para quien todavía no ha elegido ninguna. */
export const DEFAULT_SPEECH_DURATION: SpeechDuration = 60;
