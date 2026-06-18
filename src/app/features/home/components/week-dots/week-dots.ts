import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslationService } from '@core/i18n/translation.service';

/** Lunes de una semana de referencia conocida (2024-01-01 fue lunes). */
const REFERENCE_MONDAY = new Date(2024, 0, 1).getTime();
const DAY_MS = 86_400_000;

/**
 * Fila de 7 puntos (lunes→domingo) que muestra qué días se practicó esta semana.
 * Disparador de "aversión a la pérdida": ver huecos motiva a no romper la cadena.
 *
 * Componente de PRESENTACIÓN. Inyecta `TranslationService` solo para construir
 * etiquetas accesibles con los nombres de día localizados (vía `Intl`), de modo
 * que un lector de pantalla anuncie "Lunes, practicado / pendiente".
 */
@Component({
  selector: 'app-week-dots',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './week-dots.scss',
  template: `
    <ul class="dots" [attr.aria-label]="i18n.t('home.streak.weekProgress')">
      @for (done of week(); track $index) {
        <li
          class="dots__dot"
          [class.dots__dot--done]="done"
          [class.dots__dot--today]="$index === todayIndex()"
          [attr.aria-label]="dayLabel($index, done)"
        ></li>
      }
    </ul>
  `,
})
export class WeekDots {
  /** 7 booleanos (lunes→domingo): true = practicado ese día. */
  readonly week = input.required<readonly boolean[]>();
  /** Índice del día de hoy (0=lunes … 6=domingo) para resaltarlo. */
  readonly todayIndex = input.required<number>();

  protected readonly i18n = inject(TranslationService);

  /** Nombres de día localizados (lunes→domingo), reactivos al idioma activo. */
  private readonly weekdayNames = computed(() => {
    const formatter = new Intl.DateTimeFormat(this.i18n.locale(), { weekday: 'long' });
    return Array.from({ length: 7 }, (_, i) =>
      formatter.format(new Date(REFERENCE_MONDAY + i * DAY_MS)),
    );
  });

  protected dayLabel(index: number, done: boolean): string {
    const name = this.weekdayNames()[index];
    const status = done ? this.i18n.t('home.streak.done') : this.i18n.t('home.streak.pending');
    return `${name}: ${status}`;
  }
}
