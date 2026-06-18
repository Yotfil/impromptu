/**
 * Lógica PURA de "racha de práctica" (streak), calculada a partir de las marcas
 * de tiempo en las que el usuario practicó.
 *
 * ¿Por qué una función pura y no datos inventados? El brief pide gamificación
 * (racha, progreso semanal). En vez de mostrar números falsos, los DERIVAMOS del
 * historial real de práctica. Al ser una función pura (entradas → salida, sin
 * efectos secundarios ni `Date.now()` interno) es trivial de testear con un
 * "ahora" fijo y deterministas.
 *
 * Trabajamos siempre con la MEDIANOCHE LOCAL de cada día (no con la hora exacta),
 * porque una racha se cuenta por días de calendario. Para sumar/restar días
 * usamos la API de `Date` (no milisegundos fijos) para no romper con los cambios
 * de horario de verano (DST).
 */

export interface StreakData {
  /** Días consecutivos practicados que terminan hoy (o ayer, si aún no practicas hoy). */
  readonly current: number;
  /** Racha más larga jamás alcanzada. */
  readonly best: number;
  /** ¿Hay alguna práctica registrada hoy? */
  readonly practicedToday: boolean;
  /** Número total de prácticas registradas. */
  readonly totalSessions: number;
  /** 7 booleanos (lunes→domingo): qué días de ESTA semana se practicó. */
  readonly week: readonly boolean[];
}

/** Devuelve la medianoche local del día que contiene `timestamp`. */
export function startOfLocalDay(timestamp: number): number {
  const date = new Date(timestamp);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}

/** Suma `amount` días (puede ser negativo) respetando el calendario local/DST. */
function addDays(dayStart: number, amount: number): number {
  const date = new Date(dayStart);
  date.setDate(date.getDate() + amount);
  return startOfLocalDay(date.getTime());
}

export function computeStreak(timestamps: readonly number[], now: number): StreakData {
  const totalSessions = timestamps.length;

  // Conjunto de días únicos (como medianoche local) en los que se practicó.
  const days = new Set(timestamps.map(startOfLocalDay));
  const today = startOfLocalDay(now);
  const practicedToday = days.has(today);

  // ── Racha actual ───────────────────────────────────────────────────────────
  // La racha sigue "viva" si practicaste hoy O ayer. El ancla es el día más
  // reciente con práctica dentro de esa ventana; desde ahí contamos hacia atrás.
  let current = 0;
  let anchor: number | null = practicedToday
    ? today
    : days.has(addDays(today, -1))
      ? addDays(today, -1)
      : null;
  while (anchor !== null && days.has(anchor)) {
    current++;
    anchor = addDays(anchor, -1);
  }

  // ── Mejor racha histórica ────────────────────────────────────────────────
  const sortedDays = [...days].sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let previous: number | null = null;
  for (const day of sortedDays) {
    run = previous !== null && day === addDays(previous, 1) ? run + 1 : 1;
    previous = day;
    if (run > best) best = run;
  }

  // ── Progreso de esta semana (lunes→domingo) ──────────────────────────────
  const dayOfWeek = new Date(today).getDay(); // 0=domingo … 6=sábado
  const daysSinceMonday = (dayOfWeek + 6) % 7; // lunes=0 … domingo=6
  const monday = addDays(today, -daysSinceMonday);
  const week = Array.from({ length: 7 }, (_, i) => days.has(addDays(monday, i)));

  return { current, best, practicedToday, totalSessions, week };
}
