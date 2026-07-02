import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DangerZone } from './danger-zone';

describe('DangerZone', () => {
  let fixture: ComponentFixture<DangerZone>;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [DangerZone] });
    fixture = TestBed.createComponent(DangerZone);
    fixture.detectChanges();
  });

  /** Busca un botón visible por su texto (falla si no existe). */
  function button(label: string): HTMLButtonElement {
    const all = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('button'),
    );
    const match = all.find((b) => b.textContent?.includes(label));
    if (!match) {
      throw new Error(`No hay ningún botón con el texto "${label}"`);
    }
    return match;
  }

  it('pinta las dos acciones de borrado sin confirmación abierta', () => {
    expect(button('Borrar historial de temas')).toBeTruthy();
    expect(button('Borrar todos mis datos')).toBeTruthy();
    expect((fixture.nativeElement as HTMLElement).querySelector('.danger__confirm-box')).toBeNull();
  });

  it('pulsar borrar NO emite nada: abre la confirmación (dos pasos)', () => {
    let emitted = false;
    fixture.componentInstance.clearHistory.subscribe(() => (emitted = true));

    button('Borrar historial de temas').click();
    fixture.detectChanges();

    expect(emitted).toBe(false); // primer paso: solo pregunta
    expect(button('Sí, borrar')).toBeTruthy();
  });

  it('confirmar emite clearHistory y cierra la confirmación', () => {
    let emitted = false;
    fixture.componentInstance.clearHistory.subscribe(() => (emitted = true));

    button('Borrar historial de temas').click();
    fixture.detectChanges();
    button('Sí, borrar').click();
    fixture.detectChanges();

    expect(emitted).toBe(true);
    expect((fixture.nativeElement as HTMLElement).querySelector('.danger__confirm-box')).toBeNull();
  });

  it('confirmar el borrado total emite clearAll (no clearHistory)', () => {
    let history = false;
    let all = false;
    fixture.componentInstance.clearHistory.subscribe(() => (history = true));
    fixture.componentInstance.clearAll.subscribe(() => (all = true));

    button('Borrar todos mis datos').click();
    fixture.detectChanges();
    button('Sí, borrar').click();
    fixture.detectChanges();

    expect(all).toBe(true);
    expect(history).toBe(false);
  });

  it('cancelar cierra la confirmación sin emitir', () => {
    let emitted = false;
    fixture.componentInstance.clearAll.subscribe(() => (emitted = true));

    button('Borrar todos mis datos').click();
    fixture.detectChanges();
    button('Cancelar').click();
    fixture.detectChanges();

    expect(emitted).toBe(false);
    expect(button('Borrar todos mis datos')).toBeTruthy();
  });

  it('mueve el foco al botón de confirmar al abrir la pregunta (a11y)', () => {
    button('Borrar historial de temas').click();
    fixture.detectChanges();

    expect(document.activeElement).toBe(button('Sí, borrar'));
  });
});
