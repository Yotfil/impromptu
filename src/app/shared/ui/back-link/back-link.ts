import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslationService } from '@core/i18n/translation.service';

/**
 * Enlace "Volver" como chip neomórfico (relieve que se hunde al presionar).
 *
 * Vive en `shared/ui` porque lo usan varias páginas (ejercicio y perfil) — se
 * promovió aquí cuando apareció el segundo caso real. La etiqueta sale de i18n
 * (`common.back`), así que se re-traduce sola al cambiar de idioma.
 */
@Component({
  selector: 'app-back-link',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './back-link.html',
  styleUrl: './back-link.scss',
})
export class BackLink {
  /** Destino del enlace. Por defecto, el dashboard. */
  readonly link = input('/');

  protected readonly i18n = inject(TranslationService);
}
