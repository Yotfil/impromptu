import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { TranslationService } from '@core/i18n/translation.service';
import { HistoryItemView } from '../../models/history-item-view';

/**
 * Lista los temas improvisados recientemente. Componente de PRESENTACIÓN:
 *  - Recibe ya resueltos los items a pintar (`HistoryItemView[]`).
 *  - Emite `clear` cuando el usuario quiere vaciar el historial.
 *
 * No accede a `localStorage` ni resuelve ids: esa responsabilidad es del
 * contenedor (`ImprovisePage`). Aquí solo formateamos la hora con `Intl`, que es
 * sensible al idioma activo.
 */
@Component({
  selector: 'app-topic-history',
  imports: [MatListModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './topic-history.scss',
  template: `
    <section class="history" [attr.aria-label]="i18n.t('improvise.history.title')">
      <header class="history__header">
        <h2 class="history__title">{{ i18n.t('improvise.history.title') }}</h2>
        @if (items().length > 0) {
          <button type="button" class="history__clear" (click)="clear.emit()">
            <mat-icon aria-hidden="true">delete_sweep</mat-icon>
            {{ i18n.t('improvise.history.clear') }}
          </button>
        }
      </header>

      @if (items().length === 0) {
        <p class="history__empty">{{ i18n.t('improvise.history.empty') }}</p>
      } @else {
        <mat-list>
          @for (item of items(); track item.drawnAt) {
            <mat-list-item>
              <span matListItemTitle class="history__topic">{{ item.text }}</span>
              <span matListItemMeta class="history__time">{{ formatTime(item.drawnAt) }}</span>
            </mat-list-item>
          }
        </mat-list>
      }
    </section>
  `,
})
export class TopicHistory {
  /** Items ya listos para mostrar (texto traducido + marca de tiempo). */
  readonly items = input.required<readonly HistoryItemView[]>();

  /** Solicitud de vaciar el historial. */
  readonly clear = output<void>();

  protected readonly i18n = inject(TranslationService);

  /** Formatea la hora según el idioma activo (p. ej. 14:05). */
  protected formatTime(timestamp: number): string {
    return new Intl.DateTimeFormat(this.i18n.locale(), {
      hour: '2-digit',
      minute: '2-digit',
    }).format(timestamp);
  }
}
