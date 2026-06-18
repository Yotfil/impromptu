import { Injectable } from '@angular/core';
import { storedSignal } from '@core/storage/stored-signal';
import { DEFAULT_LOCALE, Locale } from './locale';
import { TRANSLATIONS, TranslationKey } from './translations';

/**
 * Internacionalización (i18n) en tiempo de ejecución, impulsada por una signal.
 *
 * La i18n *integrada* de Angular es en tiempo de compilación: produce un bundle
 * separado por idioma, así que cambiar de idioma implica recargar otra
 * compilación. Eso es genial para sitios con mucho SEO, pero encaja mal aquí,
 * donde queremos un cambio instantáneo dentro de la misma página. Por eso
 * implementamos una i18n de runtime diminuta.
 *
 * La idea clave —y una gran demostración de zoneless + signals— es el método
 * `t()`. Como lee la signal `locale`, cualquier expresión de plantilla que llame
 * a `t(...)` se vuelve reactiva automáticamente: cuando cambia el idioma, solo
 * se re-renderizan las vistas que usan una traducción. Sin suscripciones, sin
 * pipes, sin detección de cambios manual.
 *
 * El idioma elegido se persiste mediante `storedSignal`, así la app recuerda el
 * idioma del usuario entre recargas.
 */
@Injectable({ providedIn: 'root' })
export class TranslationService {
  private static readonly STORAGE_KEY = 'speakup.locale';

  /** El idioma activo. Escribible para que el selector de idioma lo cambie. */
  readonly locale = storedSignal<Locale>(TranslationService.STORAGE_KEY, DEFAULT_LOCALE);

  setLocale(locale: Locale): void {
    this.locale.set(locale);
  }

  /**
   * Traduce una clave al idioma activo.
   *
   * Definida como arrow function para que conserve su enlace de `this` cuando se
   * usa directamente en una plantilla (p. ej. `{{ i18n.t('improvise.start') }}`).
   */
  readonly t = (key: TranslationKey): string => TRANSLATIONS[this.locale()][key];
}
