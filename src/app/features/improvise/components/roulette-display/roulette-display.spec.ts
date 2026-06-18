import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouletteStatus } from '../../models/roulette-status';
import { Topic } from '../../models/topic';
import { RouletteDisplay } from './roulette-display';

const TOPIC: Topic = {
  id: 1,
  category: 'fun',
  text: { es: 'Tema de prueba', en: 'Test topic' },
};

describe('RouletteDisplay', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [RouletteDisplay] });
  });

  function setup(inputs: {
    status: RouletteStatus;
    displayedTopic?: Topic | null;
    resultTopic?: Topic | null;
    progress?: number;
  }): ComponentFixture<RouletteDisplay> {
    const fixture = TestBed.createComponent(RouletteDisplay);
    fixture.componentRef.setInput('status', inputs.status);
    fixture.componentRef.setInput('displayedTopic', inputs.displayedTopic ?? null);
    fixture.componentRef.setInput('resultTopic', inputs.resultTopic ?? null);
    fixture.componentRef.setInput('progress', inputs.progress ?? 0);
    fixture.detectChanges();
    return fixture;
  }

  it('en idle muestra la pista inicial', () => {
    const fixture = setup({ status: 'idle' });
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Tu próximo reto de improvisación',
    );
  });

  it('en spinning el tema que parpadea está oculto a lectores de pantalla', () => {
    const fixture = setup({ status: 'spinning', displayedTopic: TOPIC, progress: 0.25 });
    const spinning = (fixture.nativeElement as HTMLElement).querySelector(
      '.display__topic--spinning',
    )!;
    expect(spinning.getAttribute('aria-hidden')).toBe('true');
    expect(spinning.textContent).toContain('Tema de prueba');
  });

  it('en result muestra el tema final y lo anuncia en la región aria-live', () => {
    const fixture = setup({ status: 'result', resultTopic: TOPIC });
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.display__topic--result')!.textContent).toContain('Tema de prueba');

    const live = host.querySelector('[aria-live="polite"]')!;
    expect(live.textContent).toContain('Tema de prueba');
  });

  it('traduce el tema según el idioma activo', () => {
    const fixture = setup({ status: 'result', resultTopic: TOPIC });
    // Idioma por defecto = español.
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Tema de prueba');
  });
});
