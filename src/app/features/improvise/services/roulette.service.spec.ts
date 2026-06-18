import { TestBed } from '@angular/core/testing';
import { RouletteService } from './roulette.service';
import { TopicService } from './topic.service';

/**
 * Tests de la máquina de estados de la ruleta.
 *
 * Clave: usamos TEMPORIZADORES FALSOS (`vi.useFakeTimers`). Así controlamos el
 * paso del tiempo a voluntad con `advanceTimersByTime`, sin esperar 4 segundos
 * reales. Esto hace los tests rápidos y deterministas.
 */
describe('RouletteService', () => {
  let service: RouletteService;

  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      providers: [TopicService, RouletteService],
    });
    service = TestBed.inject(RouletteService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('empieza en estado idle sin tema ni resultado', () => {
    expect(service.status()).toBe('idle');
    expect(service.displayedTopic()).toBeNull();
    expect(service.result()).toBeNull();
  });

  it('al iniciar pasa a spinning y muestra un tema', () => {
    service.start();
    expect(service.status()).toBe('spinning');
    expect(service.displayedTopic()).not.toBeNull();
    expect(service.isSpinning()).toBe(true);
  });

  it('en cada tick cambia el tema mostrado por otro distinto', () => {
    service.start();
    const first = service.displayedTopic();
    vi.advanceTimersByTime(RouletteService.TICK_MS);
    expect(service.displayedTopic()).not.toBe(first);
  });

  it('la barra de progreso avanza con el tiempo', () => {
    service.start();
    expect(service.progress()).toBeCloseTo(0, 5);
    vi.advanceTimersByTime(RouletteService.SPIN_DURATION_MS / 2);
    expect(service.progress()).toBeCloseTo(0.5, 1);
  });

  it('tras la duración completa fija un resultado y pasa a result', () => {
    service.start();
    vi.advanceTimersByTime(RouletteService.SPIN_DURATION_MS);
    expect(service.status()).toBe('result');
    expect(service.hasResult()).toBe(true);
    expect(service.result()).not.toBeNull();
    expect(service.progress()).toBe(1);
  });

  it('stop() detiene antes de tiempo y fija el tema visible como resultado', () => {
    service.start();
    vi.advanceTimersByTime(RouletteService.TICK_MS * 3);
    const visible = service.displayedTopic();
    service.stop();
    expect(service.status()).toBe('result');
    expect(service.result()).toBe(visible);
  });

  it('stop() no hace nada si no se está girando', () => {
    service.stop();
    expect(service.status()).toBe('idle');
  });

  it('start() es idempotente: no crea un segundo temporizador', () => {
    const spy = vi.spyOn(globalThis, 'setInterval');
    service.start();
    service.start(); // segunda llamada ignorada
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('reset() vuelve al estado inicial', () => {
    service.start();
    vi.advanceTimersByTime(RouletteService.SPIN_DURATION_MS);
    service.reset();
    expect(service.status()).toBe('idle');
    expect(service.displayedTopic()).toBeNull();
    expect(service.result()).toBeNull();
    expect(service.progress()).toBe(0);
  });
});
