import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { TranslationService } from '@core/i18n/translation.service';
import { SPEECH_DURATIONS, SpeechDuration } from './speech-duration';

/**
 * Selector de duración del discurso (60 / 90 / 120 s) como un "segmentado"
 * NEOMÓRFICO, el mismo patrón visual que el selector de idioma: un carril
 * HUNDIDO (inset) donde la opción activa sobresale (raised) en color de acento.
 *
 * Componente de PRESENTACIÓN: recibe el valor activo por `input()` y avisa la
 * elección con `output()`. No sabe dónde se persiste la preferencia (eso es
 * cosa del contenedor), solo pinta y emite.
 *
 * Vive en `shared/ui` porque lo usan DOS features (el ejercicio y el perfil) —
 * se promovió aquí cuando apareció el segundo caso real, no antes.
 *
 * Las etiquetas ("60 s") no pasan por i18n: los dígitos y el símbolo "s" de
 * segundos son neutrales entre los idiomas soportados.
 */
@Component({
  selector: 'app-duration-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './duration-picker.html',
  styleUrl: './duration-picker.scss',
})
export class DurationPicker {
  /** Duración actualmente elegida. `required` => el padre debe proveerla. */
  readonly value = input.required<SpeechDuration>();

  /** El usuario eligió otra duración. El padre decide qué hacer (persistirla). */
  readonly valueChange = output<SpeechDuration>();

  protected readonly i18n = inject(TranslationService);
  /** Catálogo de duraciones; viene de la única fuente de verdad. */
  protected readonly options = SPEECH_DURATIONS;
}
