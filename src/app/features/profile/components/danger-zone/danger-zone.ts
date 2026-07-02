import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { TranslationService } from '@core/i18n/translation.service';

/** Acción destructiva pendiente de confirmar (o ninguna). */
type PendingClear = 'history' | 'all' | null;

/**
 * Zona de borrado de datos con CONFIRMACIÓN EN DOS PASOS: pulsar un botón de
 * borrado no ejecuta nada; despliega inline la pregunta "¿Seguro?" con
 * confirmar/cancelar. Solo la confirmación explícita emite el evento.
 *
 * Componente de PRESENTACIÓN: no borra nada él mismo, solo emite intenciones
 * (`clearHistory` / `clearAll`) que el contenedor traduce a servicios. El único
 * estado propio es cuál confirmación está abierta (UI efímera, no de negocio).
 *
 * Accesibilidad: al abrir la confirmación el botón original desaparece, así que
 * movemos el FOCO al botón "Sí, borrar" (si no, quedaría perdido en el body).
 * El resultado del borrado lo anuncia la página en su región `aria-live`.
 */
@Component({
  selector: 'app-danger-zone',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './danger-zone.html',
  styleUrl: './danger-zone.scss',
})
export class DangerZone {
  /** El usuario confirmó borrar solo el historial de temas. */
  readonly clearHistory = output<void>();
  /** El usuario confirmó borrar todos sus datos. */
  readonly clearAll = output<void>();

  protected readonly i18n = inject(TranslationService);

  /** Qué confirmación está desplegada. Solo puede haber una a la vez. */
  protected readonly pending = signal<PendingClear>(null);

  /** Botón "Sí, borrar" visible (existe solo mientras hay confirmación). */
  private readonly confirmButton = viewChild<ElementRef<HTMLButtonElement>>('confirmButton');

  constructor() {
    // Gestión de foco: cuando se abre una confirmación, el foco va al botón
    // de confirmar para que el teclado/lector siga el flujo sin perderse.
    effect(() => {
      if (this.pending() !== null) {
        this.confirmButton()?.nativeElement.focus();
      }
    });
  }

  protected ask(action: 'history' | 'all'): void {
    this.pending.set(action);
  }

  protected cancel(): void {
    this.pending.set(null);
  }

  /** Ejecuta la acción pendiente emitiendo el evento que corresponda. */
  protected confirm(): void {
    const action = this.pending();
    if (action === 'history') {
      this.clearHistory.emit();
    } else if (action === 'all') {
      this.clearAll.emit();
    }
    this.pending.set(null);
  }
}
