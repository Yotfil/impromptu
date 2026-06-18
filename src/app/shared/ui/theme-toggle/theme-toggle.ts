import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TranslationService } from '@core/i18n/translation.service';
import { ThemeService } from '@core/theme/theme.service';

/**
 * Botón de icono que alterna entre tema claro y oscuro.
 *
 * Es un componente "conectado" muy pequeño: habla directamente con
 * `ThemeService`. Toda la lógica del tema vive en el servicio; aquí solo
 * pintamos el icono adecuado y exponemos una etiqueta accesible que cambia según
 * el estado (clave para que un lector de pantalla anuncie la acción correcta).
 */
@Component({
  selector: 'app-theme-toggle',
  imports: [MatIconModule, MatTooltipModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './theme-toggle.html',
})
export class ThemeToggle {
  protected readonly theme = inject(ThemeService);
  protected readonly i18n = inject(TranslationService);

  /** Etiqueta accesible reactiva: describe la acción que hará el botón. */
  protected readonly label = computed(() =>
    this.theme.isDark() ? this.i18n.t('theme.toLight') : this.i18n.t('theme.toDark'),
  );
}
