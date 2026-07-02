import { Injectable } from '@angular/core';
import { storedSignal } from '@core/storage/stored-signal';
import {
  DEFAULT_SPEECH_DURATION,
  SpeechDuration,
} from '@shared/ui/duration-picker/speech-duration';

/**
 * Preferencias de práctica del usuario, persistidas entre visitas.
 *
 * ¿Por qué un servicio y no un `storedSignal` suelto en cada página? Porque la
 * preferencia tiene DOS consumidores (el ejercicio la usa, el perfil la edita)
 * y duplicar la clave en ambos crearía dos fuentes de verdad que solo se
 * sincronizan al recargar. Con un singleton `providedIn: 'root'`, ambas
 * pantallas leen y escriben LA MISMA signal: cambiarla en el perfil se refleja
 * al instante en el ejercicio.
 */
@Injectable({ providedIn: 'root' })
export class PracticePrefsService {
  private static readonly DURATION_KEY = 'speakup.speechDuration';

  /** Duración preferida del discurso (60/90/120 s). Escribible desde la UI. */
  readonly preferredDuration = storedSignal<SpeechDuration>(
    PracticePrefsService.DURATION_KEY,
    DEFAULT_SPEECH_DURATION,
  );

  /** Vuelve a los valores de fábrica (lo usa el borrado de datos del perfil). */
  reset(): void {
    this.preferredDuration.set(DEFAULT_SPEECH_DURATION);
  }
}
