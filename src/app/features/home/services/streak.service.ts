import { computed, inject, Injectable, signal } from '@angular/core';
import { HistoryService } from '@features/improvise/services/history.service';
import { computeStreak, StreakData } from '../streak.util';

/**
 * Expone la racha de práctica como estado reactivo para el dashboard.
 *
 * Nota de arquitectura: el "home" es un AGREGADOR. Lee el historial de la feature
 * `improvise` (la única que registra práctica hoy) y lo transforma en métricas de
 * gamificación. Esa dependencia es intencional: un dashboard combina datos de
 * varias features. Si en el futuro hubiera más ejercicios, este servicio sería el
 * lugar natural para fusionar todos sus registros.
 *
 * Toda la lógica difícil vive en la función pura `computeStreak`; aquí solo la
 * "envolvemos" en un `computed` que se recalcula cuando cambia el historial.
 */
@Injectable({ providedIn: 'root' })
export class StreakService {
  private readonly history = inject(HistoryService);

  // "Ahora" capturado una vez por sesión. Es una signal para poder refrescarlo
  // (p. ej. al volver a la pestaña) si algún día hiciera falta, sin tocar la UI.
  private readonly now = signal(Date.now());

  /** Datos de racha derivados del historial real de práctica. */
  readonly data = computed<StreakData>(() =>
    computeStreak(
      this.history.entries().map((entry) => entry.drawnAt),
      this.now(),
    ),
  );

  /** Refresca la referencia temporal (útil si la app lleva abierta varios días). */
  refreshNow(): void {
    this.now.set(Date.now());
  }
}
