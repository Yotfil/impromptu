import { TestBed } from '@angular/core/testing';
import { TopicService } from './topic.service';

describe('TopicService', () => {
  let service: TopicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TopicService);
  });

  afterEach(() => vi.restoreAllMocks());

  it('expone exactamente 50 temas', () => {
    expect(service.count()).toBe(50);
    expect(service.topics().length).toBe(50);
  });

  it('todos los temas tienen texto en español e inglés', () => {
    for (const topic of service.topics()) {
      expect(topic.text.es.length).toBeGreaterThan(0);
      expect(topic.text.en.length).toBeGreaterThan(0);
    }
  });

  it('los ids son únicos', () => {
    const ids = service.topics().map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('byId encuentra un tema existente y devuelve undefined si no existe', () => {
    expect(service.byId(1)).toBeDefined();
    expect(service.byId(999)).toBeUndefined();
  });

  it('random nunca repite el tema anterior', () => {
    const previous = service.byId(1)!;
    // Forzamos que el primer intento caiga en el índice 0 (el excluido) y el
    // segundo en otro, demostrando el "reintento" de pickRandomExcept.
    vi.spyOn(Math, 'random').mockReturnValueOnce(0).mockReturnValueOnce(0.5);
    expect(service.random(previous)).not.toBe(previous);
  });
});
