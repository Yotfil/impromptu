import { TestBed } from '@angular/core/testing';
import { SpeechTimerService } from './speech-timer.service';

/**
 * Tests de la máquina de estados del temporizador de discurso.
 *
 * Igual que con la ruleta, usamos TEMPORIZADORES FALSOS (`vi.useFakeTimers`)
 * para avanzar el reloj a voluntad sin esperar segundos reales.
 */
describe('SpeechTimerService', () => {
  let service: SpeechTimerService;

  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      providers: [SpeechTimerService],
    });
    service = TestBed.inject(SpeechTimerService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('empieza en estado idle sin tiempo acumulado', () => {
    expect(service.status()).toBe('idle');
    expect(service.elapsedSec()).toBe(0);
    expect(service.progress()).toBe(0);
  });

  it('al iniciar pasa a running con la duración y marca de inicio dadas', () => {
    service.start(60, 123456);
    expect(service.status()).toBe('running');
    expect(service.isRunning()).toBe(true);
    expect(service.plannedSec()).toBe(60);
    expect(service.startedAt()).toBe(123456);
    expect(service.remainingSec()).toBe(60);
  });

  it('cada tick suma un segundo y actualiza restante y progreso', () => {
    service.start(60);
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 15);
    expect(service.elapsedSec()).toBe(15);
    expect(service.remainingSec()).toBe(45);
    expect(service.progress()).toBeCloseTo(0.25, 5);
  });

  it('al agotarse el tiempo pasa a finished con el tiempo hablado completo', () => {
    service.start(60);
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 60);
    expect(service.status()).toBe('finished');
    expect(service.isFinished()).toBe(true);
    expect(service.elapsedSec()).toBe(60);
    expect(service.remainingSec()).toBe(0);
    expect(service.progress()).toBe(1);
  });

  it('tras finished el reloj queda parado (no sigue acumulando)', () => {
    service.start(60);
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 60);
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 30);
    expect(service.elapsedSec()).toBe(60);
  });

  it('finishEarly() termina antes de tiempo y congela lo hablado', () => {
    service.start(90);
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 20);
    service.finishEarly();
    expect(service.status()).toBe('finished');
    expect(service.elapsedSec()).toBe(20);
    // El reloj está parado: el tiempo hablado no cambia aunque pase el tiempo.
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 10);
    expect(service.elapsedSec()).toBe(20);
  });

  it('finishEarly() no hace nada si no hay discurso en curso', () => {
    service.finishEarly();
    expect(service.status()).toBe('idle');
  });

  it('start() es idempotente: no crea un segundo temporizador', () => {
    const spy = vi.spyOn(globalThis, 'setInterval');
    service.start(60);
    service.start(60); // segunda llamada ignorada
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('reset() vuelve al estado inicial', () => {
    service.start(60);
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 60);
    service.reset();
    expect(service.status()).toBe('idle');
    expect(service.elapsedSec()).toBe(0);
    expect(service.plannedSec()).toBe(0);
    expect(service.progress()).toBe(0);
  });
});
