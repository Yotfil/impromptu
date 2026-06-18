import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TranslationService } from '@core/i18n/translation.service';
import { LanguageSelector } from '@shared/ui/language-selector/language-selector';
import { ThemeToggle } from '@shared/ui/theme-toggle/theme-toggle';

/**
 * Componente raíz / "shell" de la aplicación.
 *
 * Responsabilidad única: el armazón persistente (barra superior con marca,
 * selector de idioma, toggle de tema y acceso a perfil) y el `<router-outlet>`
 * donde se montan las páginas. Las funcionalidades viven en `features/*` y se
 * cargan de forma perezosa (lazy) según la ruta.
 *
 * Layout en patrón Z: la marca ancla la esquina superior izquierda; los controles,
 * la superior derecha.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, MatIconModule, LanguageSelector, ThemeToggle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly i18n = inject(TranslationService);
}
