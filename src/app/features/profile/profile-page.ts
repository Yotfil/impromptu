import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { TranslationService } from '@core/i18n/translation.service';
import { TranslationKey } from '@core/i18n/translations';
import { HistoryService } from '@features/improvise/services/history.service';
import { PracticePrefsService } from '@features/improvise/services/practice-prefs.service';
import { PracticeSessionsService } from '@features/improvise/services/practice-sessions.service';
import { BackLink } from '@shared/ui/back-link/back-link';
import { DurationPicker } from '@shared/ui/duration-picker/duration-picker';
import { SpeechDuration } from '@shared/ui/duration-picker/speech-duration';
import { LanguageSelector } from '@shared/ui/language-selector/language-selector';
import { ThemeToggle } from '@shared/ui/theme-toggle/theme-toggle';
import { DangerZone } from './components/danger-zone/danger-zone';
import { SettingsSection } from './components/settings-section/settings-section';

/**
 * Página de perfil y ajustes. Es el COMPONENTE CONTENEDOR:
 *  - Reúne los controles de preferencias existentes (idioma, tema) y los de
 *    práctica (duración por defecto) en secciones neomórficas.
 *  - Traduce las intenciones de borrado de la zona de datos a los servicios
 *    (historial, sesiones, preferencias).
 *
 * Nota de arquitectura: igual que el dashboard, el perfil es un AGREGADOR que
 * consume servicios de la feature `improvise` (preferencias, historial y
 * sesiones). La dependencia es intencional: una pantalla de ajustes toca las
 * preferencias de varias features.
 */
@Component({
  selector: 'app-profile-page',
  imports: [BackLink, SettingsSection, LanguageSelector, ThemeToggle, DurationPicker, DangerZone],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage {
  protected readonly i18n = inject(TranslationService);
  private readonly prefs = inject(PracticePrefsService);
  private readonly history = inject(HistoryService);
  private readonly sessions = inject(PracticeSessionsService);

  /** La misma signal que usa el ejercicio: editar aquí se refleja allí. */
  protected readonly preferredSec = this.prefs.preferredDuration;

  /**
   * Resultado del último borrado, guardado como CLAVE i18n (no como texto):
   * si el usuario cambia de idioma, el mensaje visible se re-traduce solo.
   */
  private readonly clearedKey = signal<TranslationKey | null>(null);

  /** Mensaje visible y anunciado (aria-live) tras borrar datos. */
  protected readonly clearedMessage = computed(() => {
    const key = this.clearedKey();
    return key ? this.i18n.t(key) : '';
  });

  protected onDurationChange(duration: SpeechDuration): void {
    this.prefs.preferredDuration.set(duration);
  }

  /** Borra solo el historial de temas sorteados (la racha no se toca). */
  protected onClearHistory(): void {
    this.history.clear();
    this.clearedKey.set('profile.data.clearHistoryDone');
  }

  /** Borrado total: historial + sesiones (racha) + preferencias de práctica. */
  protected onClearAll(): void {
    this.history.clear();
    this.sessions.clear();
    this.prefs.reset();
    this.clearedKey.set('profile.data.clearAllDone');
  }
}
