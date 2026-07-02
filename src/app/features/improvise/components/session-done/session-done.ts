import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslationService } from '@core/i18n/translation.service';
import { formatSeconds } from '@shared/utils/format-time';

/**
 * Cierre de la sesión: celebra el discurso terminado y muestra el tiempo
 * realmente hablado. Es el "refuerzo positivo" que conecta el esfuerzo con la
 * gamificación del dashboard (cada sesión suma a la racha).
 *
 * Componente de PRESENTACIÓN: recibe los segundos hablados por `input()` y los
 * formatea; el registro de la sesión ya lo hizo el contenedor.
 */
@Component({
  selector: 'app-session-done',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './session-done.html',
  styleUrl: './session-done.scss',
})
export class SessionDone {
  /** Segundos realmente hablados en la sesión que acaba de terminar. */
  readonly spokenSec = input.required<number>();

  protected readonly i18n = inject(TranslationService);

  /** El tiempo hablado como reloj legible (75 → "1:15"). */
  protected readonly spokenClock = computed(() => formatSeconds(this.spokenSec()));
}
