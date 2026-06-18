import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslationService } from '@core/i18n/translation.service';
import { RouletteStatus } from '../../models/roulette-status';

/**
 * Botonera del ejercicio. Es un componente de PRESENTACIÓN ("tonto"):
 *  - Recibe el estado actual con `input()`.
 *  - Avisa de las intenciones del usuario con `output()` (start/stop/again).
 *  - No conoce la `RouletteService` ni el `localStorage`: solo emite eventos.
 *
 * Usa botones NEOMÓRFICOS nativos (no Material) para que se hundan al presionar,
 * coherentes con el resto del sistema de diseño.
 *
 * El botón mostrado depende del estado (máquina de estados en la UI):
 *   idle -> Iniciar | spinning -> Detener | result -> Otra vez
 */
@Component({
  selector: 'app-roulette-controls',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './roulette-controls.scss',
  template: `
    <div class="controls">
      @switch (status()) {
        @case ('idle') {
          <button type="button" class="controls__button" (click)="start.emit()">
            <mat-icon aria-hidden="true">play_arrow</mat-icon>
            {{ i18n.t('improvise.start') }}
          </button>
        }
        @case ('spinning') {
          <button
            type="button"
            class="controls__button controls__button--stop"
            (click)="stop.emit()"
          >
            <mat-icon aria-hidden="true">stop</mat-icon>
            {{ i18n.t('improvise.stop') }}
          </button>
        }
        @case ('result') {
          <button type="button" class="controls__button" (click)="again.emit()">
            <mat-icon aria-hidden="true">refresh</mat-icon>
            {{ i18n.t('improvise.again') }}
          </button>
        }
      }
    </div>
  `,
})
export class RouletteControls {
  /** Estado actual de la ruleta. `required` => el padre debe proveerlo siempre. */
  readonly status = input.required<RouletteStatus>();

  /** Eventos de intención del usuario. El padre decide qué hacer con ellos. */
  readonly start = output<void>();
  readonly stop = output<void>();
  readonly again = output<void>();

  protected readonly i18n = inject(TranslationService);
}
