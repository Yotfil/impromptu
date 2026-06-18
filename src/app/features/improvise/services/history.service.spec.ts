import { TestBed } from '@angular/core/testing';
import { HistoryService } from './history.service';

describe('HistoryService', () => {
  let service: HistoryService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(HistoryService);
  });

  it('empieza vacío', () => {
    expect(service.isEmpty()).toBe(true);
    expect(service.entries()).toEqual([]);
  });

  it('añade entradas al principio (más reciente primero)', () => {
    service.add(1, 1000);
    service.add(2, 2000);
    expect(service.entries().map((e) => e.topicId)).toEqual([2, 1]);
  });

  it('guarda la marca de tiempo proporcionada (determinista para tests)', () => {
    service.add(7, 123456);
    expect(service.entries()[0]).toEqual({ topicId: 7, drawnAt: 123456 });
  });

  it('recorta el historial al máximo permitido (cola acotada)', () => {
    for (let i = 0; i < HistoryService.MAX_ENTRIES + 5; i++) {
      service.add(i, i);
    }
    expect(service.entries().length).toBe(HistoryService.MAX_ENTRIES);
    // La más reciente (la última añadida) debe estar primera.
    expect(service.entries()[0].topicId).toBe(HistoryService.MAX_ENTRIES + 4);
  });

  it('clear vacía el historial', () => {
    service.add(1, 1000);
    service.clear();
    expect(service.isEmpty()).toBe(true);
  });
});
