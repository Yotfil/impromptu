import { TestBed } from '@angular/core/testing';
import { PracticeSession } from '../models/practice-session';
import { HistoryService } from './history.service';
import { PracticeSessionsService } from './practice-sessions.service';

/** Fabrica una sesión de prueba con valores razonables. */
function session(overrides: Partial<PracticeSession> = {}): PracticeSession {
  return { topicId: 1, startedAt: 1000, plannedSec: 60, spokenSec: 60, ...overrides };
}

describe('PracticeSessionsService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('empieza vacío cuando no hay datos previos', () => {
    const service = TestBed.inject(PracticeSessionsService);
    expect(service.isEmpty()).toBe(true);
    expect(service.sessions()).toEqual([]);
  });

  it('añade sesiones al principio (más reciente primero)', () => {
    const service = TestBed.inject(PracticeSessionsService);
    service.add(session({ topicId: 1, startedAt: 1000 }));
    service.add(session({ topicId: 2, startedAt: 2000 }));
    expect(service.sessions().map((s) => s.topicId)).toEqual([2, 1]);
  });

  it('guarda la duración planificada y el tiempo hablado', () => {
    const service = TestBed.inject(PracticeSessionsService);
    service.add(session({ plannedSec: 90, spokenSec: 42 }));
    expect(service.sessions()[0].plannedSec).toBe(90);
    expect(service.sessions()[0].spokenSec).toBe(42);
  });

  it('clear vacía las sesiones (racha a cero)', () => {
    const service = TestBed.inject(PracticeSessionsService);
    service.add(session());
    service.clear();
    expect(service.isEmpty()).toBe(true);
  });

  it('recorta la lista al máximo permitido (cola acotada)', () => {
    const service = TestBed.inject(PracticeSessionsService);
    for (let i = 0; i < PracticeSessionsService.MAX_SESSIONS + 5; i++) {
      service.add(session({ topicId: i, startedAt: i }));
    }
    expect(service.sessions().length).toBe(PracticeSessionsService.MAX_SESSIONS);
    // La más reciente (la última añadida) debe estar primera.
    expect(service.sessions()[0].topicId).toBe(PracticeSessionsService.MAX_SESSIONS + 4);
  });

  describe('migración desde el historial antiguo', () => {
    it('siembra una sesión legado por cada entrada del historial', () => {
      // Simulamos un usuario veterano: tiene historial pero aún no hay sesiones.
      localStorage.setItem(
        'speakup.history',
        JSON.stringify([
          { topicId: 7, drawnAt: 5000 },
          { topicId: 3, drawnAt: 4000 },
        ]),
      );

      const service = TestBed.inject(PracticeSessionsService);

      expect(service.sessions()).toEqual([
        { topicId: 7, startedAt: 5000, plannedSec: 0, spokenSec: 0 },
        { topicId: 3, startedAt: 4000, plannedSec: 0, spokenSec: 0 },
      ]);
    });

    it('NO re-migra si ya existen sesiones registradas', () => {
      localStorage.setItem('speakup.history', JSON.stringify([{ topicId: 7, drawnAt: 5000 }]));
      localStorage.setItem(
        'speakup.sessions',
        JSON.stringify([{ topicId: 9, startedAt: 9000, plannedSec: 60, spokenSec: 60 }]),
      );

      const service = TestBed.inject(PracticeSessionsService);

      // Las sesiones reales se conservan intactas; el historial no las pisa.
      expect(service.sessions().length).toBe(1);
      expect(service.sessions()[0].topicId).toBe(9);
    });

    it('las entradas nuevas del historial no crean sesiones (solo se migra una vez)', () => {
      const service = TestBed.inject(PracticeSessionsService);
      const history = TestBed.inject(HistoryService);

      // Sortear un tema NO es practicar: el historial crece, las sesiones no.
      history.add(5, 1000);
      expect(service.sessions().length).toBe(0);
    });

    it('tras el primer arranque queda marcada: recargar con historial no re-migra', () => {
      // Primer arranque de una instalación limpia: deja la marca persistida.
      TestBed.inject(PracticeSessionsService);

      // El usuario sortea temas (sin hablar) y "recarga la app": simulamos el
      // segundo arranque reseteando el TestBed para construir servicios nuevos.
      localStorage.setItem('speakup.history', JSON.stringify([{ topicId: 7, drawnAt: 5000 }]));
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({});

      const service = TestBed.inject(PracticeSessionsService);
      // Sin la marca, este historial se "farmearía" como práctica. Con ella, no.
      expect(service.sessions()).toEqual([]);
    });
  });
});
