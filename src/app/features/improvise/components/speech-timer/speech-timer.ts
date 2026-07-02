import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslationService } from '@core/i18n/translation.service';
import { formatSeconds } from '@shared/utils/format-time';

/**
 * "Pantalla" del discurso en curso: muestra el tema, la cuenta atrás en grande
 * y una barra de progreso. Ocupa el lugar del escenario de la ruleta mientras
 * el usuario habla.
 *
 * Componente de PRESENTACIÓN: todo entra por `input()` (el reloj de verdad vive
 * en `SpeechTimerService`); aquí solo se formatea y se pinta.
 *
 * ─── Accesibilidad (clave) ───────────────────────────────────────────────────
 * El número cambia cada segundo. Anunciar cada tick a un lector de pantalla
 * sería insoportable, así que el reloj usa `role="timer"`: ese rol implica
 * `aria-live="off"`, o sea "existe y puedes consultarlo, pero no te interrumpe".
 * Los avisos importantes (mitad del tiempo, últimos segundos, final) los emite
 * la página en una única región `aria-live` propia — ver `ImprovisePage`.
 */
@Component({
  selector: 'app-speech-timer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './speech-timer.html',
  styleUrl: './speech-timer.scss',
})
export class SpeechTimer {
  /** Texto del tema sobre el que se está hablando, ya traducido. */
  readonly topicText = input.required<string>();
  /** Segundos que faltan para terminar. */
  readonly remainingSec = input.required<number>();
  /** Progreso del discurso 0..1 (lo convertimos a 0..100 para la barra). */
  readonly progress = input(0);

  protected readonly i18n = inject(TranslationService);

  /** El tiempo restante como reloj legible (90 → "1:30"). */
  protected readonly clock = computed(() => formatSeconds(this.remainingSec()));

  /** Valor entero 0..100 para la barra de progreso. */
  protected readonly progressValue = computed(() => Math.round(this.progress() * 100));

  /** Últimos 10 segundos: el reloj se tiñe de acento para avisar visualmente. */
  protected readonly isEnding = computed(() => this.remainingSec() <= 10);
}
