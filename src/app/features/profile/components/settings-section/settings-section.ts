import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Tarjeta contenedora de una sección de ajustes: título + descripción opcional
 * + el control que la página proyecte dentro (`ng-content`).
 *
 * Componente de PRESENTACIÓN puro y genérico: no sabe qué ajuste contiene.
 * Usar proyección de contenido evita crear una tarjeta distinta por cada tipo
 * de control (idioma, tema, duración…): una sola pieza, muchos usos.
 */
@Component({
  selector: 'app-settings-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './settings-section.html',
  styleUrl: './settings-section.scss',
})
export class SettingsSection {
  /** Título visible de la sección (ya traducido por el padre). */
  readonly title = input.required<string>();
  /** Descripción opcional bajo el título. */
  readonly hint = input('');
}
