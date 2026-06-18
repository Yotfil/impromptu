import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Tarjeta focal del dashboard ("Hablemos de…"). Es el elemento visualmente más
 * pesado de la pantalla y el principal disparador de acción.
 *
 * Detalle de engagement (brief): el CTA tiene un "anillo de pulso" que late hacia
 * afuera para guiar el ojo del usuario hacia el inicio del ejercicio. La animación
 * está gateada por `prefers-reduced-motion` (ver el mixin `animate` en el SCSS),
 * así que se desactiva para quien pide menos movimiento.
 *
 * Componente de PRESENTACIÓN: recibe textos y la ruta destino por `input()`. El
 * CTA es un enlace de router real (`routerLink`) → accesible y navegable con teclado.
 */
@Component({
  selector: 'app-practice-card',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './practice-card.html',
  styleUrl: './practice-card.scss',
})
export class PracticeCard {
  /** Título grande (p. ej. "Hablemos de…"). */
  readonly eyebrow = input.required<string>();
  /** Nombre del ejercicio (p. ej. "Improvisación rápida"). */
  readonly exercise = input.required<string>();
  /** Texto de apoyo (p. ej. "Tu práctica de hoy"). */
  readonly subtitle = input.required<string>();
  /** Texto del botón. */
  readonly cta = input.required<string>();
  /** Ruta a la que navega el CTA. */
  readonly link = input.required<string>();
}
