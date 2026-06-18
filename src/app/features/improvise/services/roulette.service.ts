import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { prefersReducedMotion } from '@shared/utils/environment';
import { RouletteStatus } from '../models/roulette-status';
import { Topic } from '../models/topic';
import { TopicService } from './topic.service';

/**
 * Máquina de estados que controla la "ruleta" de temas.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * EL ALGORITMO (animación tipo tragamonedas / slot machine)
 * ─────────────────────────────────────────────────────────────────────────────
 * 1. Al pulsar Iniciar pasamos a `spinning` y arrancamos UN temporizador con
 *    `setInterval` que "tickea" cada TICK_MS milisegundos.
 * 2. En cada tick: mostramos un tema aleatorio distinto del anterior y sumamos
 *    el tiempo transcurrido. El cambio rápido (cada 0.1 s) crea la sensación de
 *    que la ruleta está "buscando" un tema.
 * 3. Cuando el tiempo acumulado alcanza SPIN_DURATION_MS (4 s), nos detenemos:
 *    el tema visible en ese instante queda fijado como resultado -> estado
 *    `result`.
 * 4. El usuario también puede pulsar Detener antes de tiempo: se fija de
 *    inmediato el tema que se esté mostrando (igual que parar una tragamonedas).
 *
 * Usamos un único `setInterval` que también mide el tiempo (en vez de un
 * `setInterval` + un `setTimeout` por separado). Razón: con dos temporizadores
 * habría que sincronizar y limpiar dos recursos; con uno solo, el control del
 * tiempo y del fotograma viven juntos y es imposible que se desincronicen.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * ACCESIBILIDAD (importante)
 * ─────────────────────────────────────────────────────────────────────────────
 * Un parpadeo de 10 cambios por segundo puede ser molesto e incluso un riesgo
 * para personas con fotosensibilidad. Por eso, si el sistema operativo pide
 * "reducir movimiento" (`prefers-reduced-motion`), usamos un tick mucho más
 * lento. La duración total (4 s) no cambia: solo cambia la frecuencia del
 * parpadeo.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * CICLO DE VIDA / LIMPIEZA
 * ─────────────────────────────────────────────────────────────────────────────
 * Este servicio NO es `providedIn: 'root'`. Se provee a nivel del componente de
 * página (ver `ImprovisePage`), de modo que su instancia —y su temporizador— se
 * destruyen al salir de la pantalla. `DestroyRef.onDestroy` garantiza que nunca
 * quede un `setInterval` huérfano corriendo en segundo plano.
 */
@Injectable() // sin `providedIn: 'root'`: se provee por componente (ver ImprovisePage)
export class RouletteService {
  private readonly topics = inject(TopicService);
  private readonly destroyRef = inject(DestroyRef);

  /** Duración total del giro antes de fijar el tema final. */
  static readonly SPIN_DURATION_MS = 4000;
  /** Cada cuánto cambia el tema mostrado en modo normal (0.1 s). */
  static readonly TICK_MS = 100;
  /** Tick más lento cuando el usuario pidió reducir movimiento. */
  static readonly REDUCED_MOTION_TICK_MS = 500;

  // ── Estado privado y escribible (la "verdad" interna) ───────────────────────
  private readonly statusState = signal<RouletteStatus>('idle');
  private readonly displayedState = signal<Topic | null>(null);
  private readonly resultState = signal<Topic | null>(null);
  private readonly elapsedMsState = signal(0);

  // ── Estado público de solo lectura (lo que consume la UI) ───────────────────
  /** Estado actual de la máquina: idle | spinning | result. */
  readonly status = this.statusState.asReadonly();
  /** Tema que se está mostrando en este instante (cambia en cada tick). */
  readonly displayedTopic = this.displayedState.asReadonly();
  /** Tema final, una vez fijado. `null` mientras no haya resultado. */
  readonly result = this.resultState.asReadonly();

  // ── Estado derivado (`computed`): se recalcula solo cuando cambian sus fuentes
  readonly isSpinning = computed(() => this.statusState() === 'spinning');
  readonly hasResult = computed(() => this.statusState() === 'result');
  /** Progreso del giro de 0 a 1, ideal para una barra de progreso. */
  readonly progress = computed(() =>
    Math.min(this.elapsedMsState() / RouletteService.SPIN_DURATION_MS, 1),
  );

  /** Identificador del `setInterval` activo, o `null` si no hay giro en curso. */
  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    // Red de seguridad: si el componente se destruye en mitad de un giro,
    // detenemos el temporizador para no dejar trabajo huérfano.
    this.destroyRef.onDestroy(() => this.clearTimer());
  }

  /**
   * Inicia el giro. Es idempotente: si ya estamos girando, no hace nada (evita
   * crear un segundo temporizador al pulsar Iniciar dos veces).
   */
  start(): void {
    if (this.statusState() === 'spinning') {
      return;
    }

    // Reinicio de estado para un giro limpio.
    this.resultState.set(null);
    this.elapsedMsState.set(0);
    this.statusState.set('spinning');
    this.displayedState.set(this.topics.random(this.displayedState()));

    // El intervalo se adapta a la preferencia de movimiento del usuario.
    const tickMs = prefersReducedMotion()
      ? RouletteService.REDUCED_MOTION_TICK_MS
      : RouletteService.TICK_MS;

    this.intervalId = setInterval(() => this.onTick(tickMs), tickMs);
  }

  /**
   * Detención anticipada solicitada por el usuario. Solo tiene efecto mientras
   * giramos; fija como resultado el tema visible en ese momento.
   */
  stop(): void {
    if (this.statusState() !== 'spinning') {
      return;
    }
    this.finalize();
  }

  /** Vuelve al estado inicial, descartando el resultado y limpiando recursos. */
  reset(): void {
    this.clearTimer();
    this.statusState.set('idle');
    this.displayedState.set(null);
    this.resultState.set(null);
    this.elapsedMsState.set(0);
  }

  /** Un "fotograma" de la animación. Se ejecuta en cada tick del temporizador. */
  private onTick(tickMs: number): void {
    const elapsed = this.elapsedMsState() + tickMs;
    this.elapsedMsState.set(elapsed);

    // ¿Se acabó el tiempo? Fijamos el tema actual como resultado.
    if (elapsed >= RouletteService.SPIN_DURATION_MS) {
      this.finalize();
      return;
    }

    // Si no, seguimos rotando: mostramos otro tema distinto del actual.
    this.displayedState.set(this.topics.random(this.displayedState()));
  }

  /** Transición común a `result`: para el reloj y congela el tema mostrado. */
  private finalize(): void {
    this.clearTimer();
    this.elapsedMsState.set(RouletteService.SPIN_DURATION_MS); // barra de progreso al 100 %
    this.resultState.set(this.displayedState());
    this.statusState.set('result');
  }

  /** Limpia el `setInterval` activo. Seguro de llamar aunque no haya ninguno. */
  private clearTimer(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
