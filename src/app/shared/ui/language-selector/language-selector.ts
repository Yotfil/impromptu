import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Locale, LOCALE_LABELS, LOCALES } from '@core/i18n/locale';
import { TranslationService } from '@core/i18n/translation.service';

/**
 * Selector de idioma (ES / EN) como un "segmentado" NEOMÓRFICO.
 *
 * Construido con botones nativos (no `mat-button-toggle`) para tener control
 * total del relieve: el carril es un contenedor HUNDIDO (inset) y la opción
 * activa sobresale (raised) con el texto en color de acento. Así encaja con el
 * resto del sistema de diseño.
 *
 * Como el resto de la app es reactiva a la signal `locale`, cambiar aquí el
 * idioma re-renderiza al instante cualquier texto traducido, sin recargar.
 */
@Component({
  selector: 'app-language-selector',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './language-selector.html',
  styleUrl: './language-selector.scss',
})
export class LanguageSelector {
  protected readonly i18n = inject(TranslationService);
  /** Lista de idiomas soportados; viene de la única fuente de verdad. */
  protected readonly locales = LOCALES;

  protected labelFor(locale: Locale): string {
    return LOCALE_LABELS[locale];
  }
}
