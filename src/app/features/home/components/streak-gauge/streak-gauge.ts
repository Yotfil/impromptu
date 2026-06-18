import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Medidor semicircular (estilo "gauge") que muestra la racha en el centro y el
 * progreso de la semana como un arco que se llena.
 *
 * Técnica: dibujamos DOS arcos SVG idénticos (un "riel" de fondo y un "relleno").
 * Al arco de relleno le damos `pathLength="100"` para que su longitud sea siempre
 * 100 sin importar su tamaño real; así, con `stroke-dashoffset = 100 - progreso`,
 * controlamos cuánto se ve con un número simple de 0 a 100. Es la misma técnica de
 * los anillos de actividad.
 */
@Component({
  selector: 'app-streak-gauge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './streak-gauge.html',
  styleUrl: './streak-gauge.scss',
})
export class StreakGauge {
  /** Número grande del centro (días de racha). */
  readonly value = input.required<number>();
  /** Texto bajo el número (p. ej. "días"). */
  readonly unitLabel = input.required<string>();
  /** Progreso del arco, de 0 a 1. */
  readonly progress = input.required<number>();

  protected readonly progressPct = computed(() => Math.round(this.progress() * 100));

  protected readonly ariaLabel = computed(() => `${this.value()} ${this.unitLabel()}`);
}
