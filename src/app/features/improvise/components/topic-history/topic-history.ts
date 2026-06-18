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
  templateUrl: './topic-history.html',
  styleUrl: './topic-history.scss',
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
