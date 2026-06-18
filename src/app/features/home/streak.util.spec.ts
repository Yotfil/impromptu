import { computeStreak } from './streak.util';

/**
 * Tests de la lógica de racha. Al ser una función pura, fijamos "ahora" y unos
 * timestamps concretos: cada caso es 100 % determinista.
 *
 * Helper: construye el timestamp de una fecha local a mediodía (para evitar
 * ambigüedades con la medianoche y los husos horarios).
 */
function day(year: number, month: number, date: number): number {
  return new Date(year, month - 1, date, 12, 0, 0).getTime();
}

const NOW = day(2026, 6, 17); // miércoles 17 de junio de 2026

describe('computeStreak', () => {
  it('sin prácticas devuelve todo en cero', () => {
    const s = computeStreak([], NOW);
    expect(s).toEqual({
      current: 0,
      best: 0,
      practicedToday: false,
      totalSessions: 0,
      week: [false, false, false, false, false, false, false],
    });
  });

  it('cuenta una racha de días consecutivos que termina hoy', () => {
    const s = computeStreak([day(2026, 6, 15), day(2026, 6, 16), day(2026, 6, 17)], NOW);
    expect(s.current).toBe(3);
    expect(s.practicedToday).toBe(true);
  });

  it('varias prácticas el mismo día cuentan como un solo día', () => {
    const s = computeStreak([day(2026, 6, 17), day(2026, 6, 17), day(2026, 6, 17)], NOW);
    expect(s.current).toBe(1);
    expect(s.totalSessions).toBe(3);
  });

  it('la racha sigue viva si practicaste ayer aunque hoy todavía no', () => {
    const s = computeStreak([day(2026, 6, 15), day(2026, 6, 16)], NOW);
    expect(s.current).toBe(2);
    expect(s.practicedToday).toBe(false);
  });

  it('la racha se rompe si el último día fue anteayer o antes', () => {
    const s = computeStreak([day(2026, 6, 14), day(2026, 6, 15)], NOW);
    expect(s.current).toBe(0);
  });

  it('calcula la mejor racha histórica aunque la actual sea corta', () => {
    const s = computeStreak(
      [
        day(2026, 6, 1),
        day(2026, 6, 2),
        day(2026, 6, 3),
        day(2026, 6, 4), // racha de 4 (rota después)
        day(2026, 6, 17), // racha actual de 1
      ],
      NOW,
    );
    expect(s.best).toBe(4);
    expect(s.current).toBe(1);
  });

  it('marca los días correctos de la semana (lunes→domingo)', () => {
    // Semana del 15 (lun) al 21 (dom) de junio 2026. Practicó lun, mar y mié.
    const s = computeStreak([day(2026, 6, 15), day(2026, 6, 16), day(2026, 6, 17)], NOW);
    expect(s.week).toEqual([true, true, true, false, false, false, false]);
  });
});
