import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TranslationService } from '@core/i18n/translation.service';
import { PracticePhase } from '../../models/practice-phase';

/**
 * Botonera del ejercicio completo (sorteo + discurso). Es un componente de
 * PRESENTACIÓN ("tonto"):
 *  - Recibe la fase actual con `input()`.
 *  - Avisa de las intenciones del usuario con `output()`; no conoce los
 *    servicios ni el `localStorage`, solo emite eventos.
 *
 * Usa botones NEOMÓRFICOS nativos (no Material) para que se hundan al
 * presionar, coherentes con el resto del sistema de diseño.
 *
 * Los botones dependen de la fase (máquina de estados en la UI):
 *   idle -> Iniciar | spinning -> Detener
 *   prepare -> Empezar a hablar + Cambiar tema
 *   speaking -> Terminé | done -> Otra vez
 */
@Component({
  selector: 'app-practice-controls',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './practice-controls.html',
  styleUrl: './practice-controls.scss',
})
export class PracticeControls {
  /** Fase actual del ejercicio. `required` => el padre debe proveerla siempre. */
  readonly phase = input.required<PracticePhase>();

  // ── Intenciones del usuario. El padre decide qué hacer con ellas. ────────────
  /** Sortear el primer tema (desde idle). */
  readonly start = output<void>();
  /** Detener la ruleta antes de tiempo. */
  readonly stop = output<void>();
  /** Empezar a hablar del tema fijado. */
  readonly speak = output<void>();
  /** Descartar el tema fijado y sortear otro. */
  readonly redraw = output<void>();
  /** Terminar el discurso antes de que acabe el tiempo. */
  readonly finish = output<void>();
  /** Empezar una nueva ronda tras completar una sesión. */
  readonly again = output<void>();

  protected readonly i18n = inject(TranslationService);
}
