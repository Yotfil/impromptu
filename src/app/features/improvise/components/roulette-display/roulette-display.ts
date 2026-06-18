import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslationService } from '@core/i18n/translation.service';
import { TranslationKey } from '@core/i18n/translations';
import { RouletteStatus } from '../../models/roulette-status';
import { Topic } from '../../models/topic';

/**
 * Muestra el "escenario" de la ruleta: el placeholder inicial, el tema que rota
 * durante el giro (con su barra de progreso) y, al final, el tema elegido.
 *
 * Componente de PRESENTACIÓN: todo entra por `input()` y no emite eventos. La
 * lógica de tiempos/estado vive en `RouletteService`; aquí solo se pinta.
 *
 * ─── Accesibilidad (clave) ───────────────────────────────────────────────────
 * Durante el giro el texto cambia ~10 veces por segundo. Anunciar cada cambio a
 * un lector de pantalla sería un caos, así que el texto que parpadea lleva
 * `aria-hidden="true"`. En su lugar, una región `aria-live="polite"` oculta
 * visualmente anuncia ÚNICAMENTE el tema final una vez fijado. Resultado: la
 * animación es visual para quien ve, y limpia para quien escucha.
 */
@Component({
  selector: 'app-roulette-display',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './roulette-display.html',
  styleUrl: './roulette-display.scss',
})
export class RouletteDisplay {
  /** Estado actual de la máquina (controla qué bloque se muestra). */
  readonly status = input.required<RouletteStatus>();
  /** Tema visible en este instante mientras gira (cambia en cada tick). */
  readonly displayedTopic = input<Topic | null>(null);
  /** Tema final fijado. `null` hasta que hay resultado. */
  readonly resultTopic = input<Topic | null>(null);
  /** Progreso del giro 0..1 (lo convertimos a 0..100 para la barra). */
  readonly progress = input(0);

  protected readonly i18n = inject(TranslationService);

  /** Texto del tema que rota, ya traducido al idioma activo. */
  protected readonly displayedText = computed(() => this.localize(this.displayedTopic()));

  /** Texto del tema final, ya traducido al idioma activo. */
  protected readonly resultText = computed(() => this.localize(this.resultTopic()));

  /** Clave i18n de la categoría del tema relevante según el estado. */
  protected readonly categoryKey = computed<TranslationKey | null>(() => {
    const topic = this.status() === 'result' ? this.resultTopic() : this.displayedTopic();
    return topic ? (`category.${topic.category}` as TranslationKey) : null;
  });

  /** Valor entero 0..100 para `mat-progress-bar`. */
  protected readonly progressValue = computed(() => Math.round(this.progress() * 100));

  /** Resuelve el texto de un tema en el idioma actual (o '' si no hay tema). */
  private localize(topic: Topic | null): string {
    return topic ? topic.text[this.i18n.locale()] : '';
  }
}
