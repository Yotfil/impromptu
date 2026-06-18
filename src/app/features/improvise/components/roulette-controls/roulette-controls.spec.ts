import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouletteStatus } from '../../models/roulette-status';
import { RouletteControls } from './roulette-controls';

describe('RouletteControls', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [RouletteControls] });
  });

  /** Crea el componente con un estado dado y aplica la detección de cambios. */
  function setup(status: RouletteStatus): ComponentFixture<RouletteControls> {
    const fixture = TestBed.createComponent(RouletteControls);
    fixture.componentRef.setInput('status', status);
    fixture.detectChanges();
    return fixture;
  }

  function buttonText(fixture: ComponentFixture<RouletteControls>): string {
    return (fixture.nativeElement as HTMLElement).querySelector('button')!.textContent ?? '';
  }

  it('muestra "Iniciar" en idle y emite start al pulsar', () => {
    const fixture = setup('idle');
    expect(buttonText(fixture)).toContain('Iniciar');

    let emitted = false;
    fixture.componentInstance.start.subscribe(() => (emitted = true));
    (fixture.nativeElement as HTMLElement).querySelector('button')!.click();
    expect(emitted).toBe(true);
  });

  it('muestra "Detener" en spinning y emite stop al pulsar', () => {
    const fixture = setup('spinning');
    expect(buttonText(fixture)).toContain('Detener');

    let emitted = false;
    fixture.componentInstance.stop.subscribe(() => (emitted = true));
    (fixture.nativeElement as HTMLElement).querySelector('button')!.click();
    expect(emitted).toBe(true);
  });

  it('muestra "Otra vez" en result y emite again al pulsar', () => {
    const fixture = setup('result');
    expect(buttonText(fixture)).toContain('Otra vez');

    let emitted = false;
    fixture.componentInstance.again.subscribe(() => (emitted = true));
    (fixture.nativeElement as HTMLElement).querySelector('button')!.click();
    expect(emitted).toBe(true);
  });
});
