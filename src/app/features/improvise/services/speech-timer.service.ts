import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { SpeechTimerStatus } from '../models/speech-timer-status';

/**
 * Cuenta atrás del discurso: cronometra el tiempo que el usuario habla sobre el
 * tema sorteado.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * EL ALGORITMO
 * ─────────────────────────────────────────────────────────────────────────────
 * Misma receta probada de `RouletteService`: UN único `setInterval` que tickea
 * cada segundo y acumula el tiempo transcurrido. Cuando `elapsedSec` alcanza la
 * duración planificada, pasamos a `finished`. El usuario también puede terminar
 * antes con `finishEarly()` (el botón "Terminé"): en ese caso el tiempo hablado
 * queda congelado en el valor acumulado hasta ese momento.
 *
 * Elegimos el modelo ADITIVO (elapsed += 1 por tick) en vez de restar contra
 * `Date.now()`: es determinista en tests (temporizadores falsos) y consistente
 * con la ruleta. El tick es de 1 s — un cronómetro de discurso no necesita más
 * resolución, y un cambio por segundo no supone riesgo de parpadeo (no hace
 * falta el tick lento de `prefers-reduced-motion` que sí necesita la ruleta).
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * CICLO DE VIDA / LIMPIEZA
 * ─────────────────────────────────────────────────────────────────────────────
 * Como la ruleta, NO es `providedIn: 'root'`: se provee en `ImprovisePage`, así
 * la instancia (y su intervalo) mueren al salir de la pantalla. `DestroyRef`
 * garantiza que nunca queda un `setInterval` huérfano.
 */
@Injectable() // sin `providedIn: 'root'`: se provee por componente (ver ImprovisePage)
export class SpeechTimerService {
  private readonly destroyRef = inject(DestroyRef);

  /** Resolución del cronómetro: un tick por segundo. */
  static readonly TICK_MS = 1000;

  // ── Estado privado y escribible (la "verdad" interna) ───────────────────────
  private readonly statusState = signal<SpeechTimerStatus>('idle');
  private readonly plannedSecState = signal(0);
  private readonly elapsedSecState = signal(0);
  private readonly startedAtState = signal(0);

  // ── Estado público de solo lectura (lo que consume la UI) ───────────────────
  /** Estado actual de la máquina: idle | running | finished. */
  readonly status = this.statusState.asReadonly();
  /** Duración elegida para este discurso, en segundos. */
  readonly plannedSec = this.plannedSecState.asReadonly();
  /** Segundos ya hablados. Al terminar, es el "tiempo hablado" real. */
  readonly elapsedSec = this.elapsedSecState.asReadonly();
  /** Marca de tiempo (epoch ms) en la que empezó el discurso actual. */
  readonly startedAt = this.startedAtState.asReadonly();

  // ── Estado derivado (`computed`) ─────────────────────────────────────────────
  readonly isRunning = computed(() => this.statusState() === 'running');
  readonly isFinished = computed(() => this.statusState() === 'finished');
  /** Segundos que faltan para acabar (nunca negativo). */
  readonly remainingSec = computed(() =>
    Math.max(this.plannedSecState() - this.elapsedSecState(), 0),
  );
  /** Progreso del discurso de 0 a 1, para la barra de progreso. */
  readonly progress = computed(() => {
    const planned = this.plannedSecState();
    return planned > 0 ? Math.min(this.elapsedSecState() / planned, 1) : 0;
  });

  /** Identificador del `setInterval` activo, o `null` si no hay cuenta en curso. */
  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    // Red de seguridad: si el componente se destruye a mitad de un discurso,
    // detenemos el temporizador para no dejar trabajo huérfano.
    this.destroyRef.onDestroy(() => this.clearTimer());
  }

  /**
   * Arranca la cuenta atrás con la duración elegida. Idempotente: si ya hay un
   * discurso en curso, no hace nada (evita un segundo temporizador).
   *
   * `now` es inyectable como parámetro (en vez de llamar a `Date.now()` dentro)
   * para que los tests puedan fijar el tiempo y ser deterministas.
   */
  start(plannedSec: number, now: number = Date.now()): void {
    if (this.statusState() === 'running') {
      return;
    }

    // Reinicio de estado para un discurso limpio.
    this.plannedSecState.set(plannedSec);
    this.elapsedSecState.set(0);
    this.startedAtState.set(now);
    this.statusState.set('running');

    this.intervalId = setInterval(() => this.onTick(), SpeechTimerService.TICK_MS);
  }

  /**
   * Fin anticipado solicitado por el usuario ("Terminé"). Solo tiene efecto
   * mientras corre; congela el tiempo hablado en el valor acumulado.
   */
  finishEarly(): void {
    if (this.statusState() !== 'running') {
      return;
    }
    this.finalize();
  }

  /** Vuelve al estado inicial, descartando el discurso y limpiando recursos. */
  reset(): void {
    this.clearTimer();
    this.statusState.set('idle');
    this.plannedSecState.set(0);
    this.elapsedSecState.set(0);
    this.startedAtState.set(0);
  }

  /** Un segundo más de discurso. Se ejecuta en cada tick del temporizador. */
  private onTick(): void {
    const elapsed = this.elapsedSecState() + 1;
    this.elapsedSecState.set(elapsed);

    // ¿Se acabó el tiempo planificado? El discurso termina.
    if (elapsed >= this.plannedSecState()) {
      this.finalize();
    }
  }

  /** Transición común a `finished`: para el reloj y conserva el tiempo hablado. */
  private finalize(): void {
    this.clearTimer();
    this.statusState.set('finished');
  }

  /** Limpia el `setInterval` activo. Seguro de llamar aunque no haya ninguno. */
  private clearTimer(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
