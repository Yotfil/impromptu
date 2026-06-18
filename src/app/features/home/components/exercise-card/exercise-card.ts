import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslationService } from '@core/i18n/translation.service';

/**
 * Tarjeta de un ejercicio del grid "Ejercicios destacados".
 *
 * Tiene dos estados:
 *  - Disponible: es un enlace de router real a la ruta del ejercicio.
 *  - "Próximamente": un contenedor no interactivo (`aria-disabled`) para los
 *    ejercicios que aún no existen. Mostrarlos —en gris— comunica la hoja de ruta
 *    y crea expectativa, sin prometer algo que no funciona (honestidad de UX).
 *
 * Inyecta `TranslationService` solo para sus etiquetas propias ("Abrir" /
 * "Próximamente"); el título del ejercicio llega ya traducido por `input()`.
 */
@Component({
  selector: 'app-exercise-card',
  imports: [RouterLink, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './exercise-card.html',
  styleUrl: './exercise-card.scss',
})
export class ExerciseCard {
  readonly title = input.required<string>();
  readonly icon = input.required<string>();
  /** Ruta destino (solo se usa cuando `available` es true). */
  readonly link = input<string>('');
  readonly available = input.required<boolean>();

  protected readonly i18n = inject(TranslationService);
}
