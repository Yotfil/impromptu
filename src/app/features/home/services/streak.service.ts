import { computed, inject, Injectable, signal } from '@angular/core';
import { PracticeSessionsService } from '@features/improvise/services/practice-sessions.service';
import { computeStreak, StreakData } from '../streak.util';

/**
 * Expone la racha de práctica como estado reactivo para el dashboard.
 *
 * Nota de arquitectura: el "home" es un AGREGADOR. Lee las SESIONES de práctica
 * de la feature `improvise` (discursos realmente hablados, no temas sorteados)
 * y las transforma en métricas de gamificación. Esa dependencia es intencional:
 * un dashboard combina datos de varias features. Si en el futuro hubiera más
 * ejercicios, este servicio sería el lugar natural para fusionar sus registros.
 *
 * Toda la lógica difícil vive en la función pura `computeStreak`; aquí solo la
 * "envolvemos" en un `computed` que se recalcula cuando cambian las sesiones.
 */
@Injectable({ providedIn: 'root' })
export class StreakService {
  private readonly sessions = inject(PracticeSessionsService);

  // "Ahora" capturado una vez por sesión. Es una signal para poder refrescarlo
  // (p. ej. al volver a la pestaña) si algún día hiciera falta, sin tocar la UI.
  private readonly now = signal(Date.now());

  /** Datos de racha derivados de las sesiones reales de práctica. */
  readonly data = computed<StreakData>(() =>
    computeStreak(
      this.sessions.sessions().map((session) => session.startedAt),
      this.now(),
    ),
  );

  /** Refresca la referencia temporal (útil si la app lleva abierta varios días). */
  refreshNow(): void {
    this.now.set(Date.now());
  }
}
