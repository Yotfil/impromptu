import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Tarjeta de métrica reutilizable: una etiqueta pequeña + un valor grande.
 * Componente de PRESENTACIÓN puro: solo recibe `input()` y pinta.
 *
 * La tipografía sigue el brief: dato de soporte en 14px con tracking expandido
 * (mejora la lectura rápida de métricas) y el valor destacado.
 */
@Component({
  selector: 'app-stat-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './stat-card.scss',
  template: `
    <article class="stat">
      <p class="stat__label">{{ label() }}</p>
      <p class="stat__value">{{ value() }}</p>
    </article>
  `,
})
export class StatCard {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
}
