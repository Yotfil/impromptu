import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HistoryService } from './services/history.service';
import { RouletteService } from './services/roulette.service';
import { ImprovisePage } from './improvise-page';

/**
 * Test de INTEGRACIÓN de la página: comprueba que el contenedor cablea bien la
 * ruleta con el historial. Usamos temporizadores falsos para simular el giro
 * completo sin esperar 4 segundos reales.
 */
describe('ImprovisePage', () => {
  let fixture: ComponentFixture<ImprovisePage>;

  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      imports: [ImprovisePage],
      providers: [provideRouter([])],
    });
    fixture = TestBed.createComponent(ImprovisePage);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('se crea correctamente', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('al completar un giro guarda el resultado en el historial', () => {
    // La ruleta se provee a nivel de componente: tomamos ESA instancia.
    const roulette = fixture.debugElement.injector.get(RouletteService);
    const history = TestBed.inject(HistoryService);
    expect(history.entries().length).toBe(0);

    roulette.start();
    vi.advanceTimersByTime(RouletteService.SPIN_DURATION_MS);
    fixture.detectChanges(); // vacía el effect que persiste el resultado

    expect(roulette.status()).toBe('result');
    expect(history.entries().length).toBe(1);
    expect(history.entries()[0].topicId).toBe(roulette.result()!.id);
  });
});
