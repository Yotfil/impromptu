import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PracticePhase } from '../../models/practice-phase';
import { PracticeControls } from './practice-controls';

describe('PracticeControls', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [PracticeControls] });
  });

  /** Crea el componente en una fase dada y aplica la detección de cambios. */
  function setup(phase: PracticePhase): ComponentFixture<PracticeControls> {
    const fixture = TestBed.createComponent(PracticeControls);
    fixture.componentRef.setInput('phase', phase);
    fixture.detectChanges();
    return fixture;
  }

  function buttons(fixture: ComponentFixture<PracticeControls>): HTMLButtonElement[] {
    return Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'));
  }

  it('muestra "Iniciar" en idle y emite start al pulsar', () => {
    const fixture = setup('idle');
    expect(buttons(fixture)[0].textContent).toContain('Iniciar');

    let emitted = false;
    fixture.componentInstance.start.subscribe(() => (emitted = true));
    buttons(fixture)[0].click();
    expect(emitted).toBe(true);
  });

  it('muestra "Detener" en spinning y emite stop al pulsar', () => {
    const fixture = setup('spinning');
    expect(buttons(fixture)[0].textContent).toContain('Detener');

    let emitted = false;
    fixture.componentInstance.stop.subscribe(() => (emitted = true));
    buttons(fixture)[0].click();
    expect(emitted).toBe(true);
  });

  it('en prepare ofrece hablar (principal) y cambiar de tema (secundaria)', () => {
    const fixture = setup('prepare');
    const [speakBtn, redrawBtn] = buttons(fixture);
    expect(speakBtn.textContent).toContain('Empezar a hablar');
    expect(redrawBtn.textContent).toContain('Cambiar tema');

    let spoke = false;
    let redrew = false;
    fixture.componentInstance.speak.subscribe(() => (spoke = true));
    fixture.componentInstance.redraw.subscribe(() => (redrew = true));
    speakBtn.click();
    redrawBtn.click();
    expect(spoke).toBe(true);
    expect(redrew).toBe(true);
  });

  it('muestra "Terminé" en speaking y emite finish al pulsar', () => {
    const fixture = setup('speaking');
    expect(buttons(fixture)[0].textContent).toContain('Terminé');

    let emitted = false;
    fixture.componentInstance.finish.subscribe(() => (emitted = true));
    buttons(fixture)[0].click();
    expect(emitted).toBe(true);
  });

  it('muestra "Otra vez" en done y emite again al pulsar', () => {
    const fixture = setup('done');
    expect(buttons(fixture)[0].textContent).toContain('Otra vez');

    let emitted = false;
    fixture.componentInstance.again.subscribe(() => (emitted = true));
    buttons(fixture)[0].click();
    expect(emitted).toBe(true);
  });
});
