import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HistoryService } from './services/history.service';
import { PracticeSessionsService } from './services/practice-sessions.service';
import { RouletteService } from './services/roulette.service';
import { SpeechTimerService } from './services/speech-timer.service';
import { ImprovisePage } from './improvise-page';

/**
 * Test de INTEGRACIÓN de la página: comprueba que el contenedor compone bien
 * las dos máquinas de estados (ruleta + temporizador) con la persistencia.
 * Usamos temporizadores falsos para simular giros y discursos sin esperar
 * tiempo real, e interactuamos por el DOM (los botones que ve el usuario).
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

  /** Busca un botón visible por su texto y lo devuelve (falla si no existe). */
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

  /** Sortea un tema completo (giro de 4 s) y deja la página en fase "prepare". */
  function drawTopic(): void {
    const roulette = fixture.debugElement.injector.get(RouletteService);
    roulette.start();
    vi.advanceTimersByTime(RouletteService.SPIN_DURATION_MS);
    fixture.detectChanges(); // vacía los effects y re-pinta la fase
  }

  it('se crea correctamente', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('al completar un giro guarda el tema en el historial de sorteados', () => {
    const roulette = fixture.debugElement.injector.get(RouletteService);
    const history = TestBed.inject(HistoryService);
    expect(history.entries().length).toBe(0);

    drawTopic();

    expect(roulette.status()).toBe('result');
    expect(history.entries().length).toBe(1);
    expect(history.entries()[0].topicId).toBe(roulette.result()!.id);
  });

  it('sortear un tema NO registra una sesión de práctica (sortear ≠ practicar)', () => {
    const sessions = TestBed.inject(PracticeSessionsService);
    drawTopic();
    expect(sessions.sessions().length).toBe(0);
  });

  it('tras el sorteo ofrece hablar y elegir duración (fase prepare)', () => {
    drawTopic();
    expect(button('Empezar a hablar')).toBeTruthy();
    expect(button('Cambiar tema')).toBeTruthy();
    // El selector de duración está visible con la opción por defecto activa.
    expect(button('60 s').getAttribute('aria-pressed')).toBe('true');
  });

  it('al agotarse el tiempo registra la sesión con el tiempo hablado completo', () => {
    const roulette = fixture.debugElement.injector.get(RouletteService);
    const sessions = TestBed.inject(PracticeSessionsService);
    drawTopic();

    button('Empezar a hablar').click();
    fixture.detectChanges();
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 60); // duración por defecto: 60 s
    fixture.detectChanges();

    expect(sessions.sessions().length).toBe(1);
    expect(sessions.sessions()[0]).toMatchObject({
      topicId: roulette.result()!.id,
      plannedSec: 60,
      spokenSec: 60,
    });
    // La página celebra la sesión y ofrece repetir.
    expect(button('Otra vez')).toBeTruthy();
  });

  it('"Terminé" registra la sesión con el tiempo parcial hablado', () => {
    const sessions = TestBed.inject(PracticeSessionsService);
    drawTopic();

    button('Empezar a hablar').click();
    fixture.detectChanges();
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 20);
    fixture.detectChanges();
    button('Terminé').click();
    fixture.detectChanges();

    expect(sessions.sessions().length).toBe(1);
    expect(sessions.sessions()[0]).toMatchObject({ plannedSec: 60, spokenSec: 20 });
  });

  it('la duración elegida se usa en el discurso y se persiste', () => {
    const sessions = TestBed.inject(PracticeSessionsService);
    drawTopic();

    button('90 s').click();
    fixture.detectChanges();
    button('Empezar a hablar').click();
    fixture.detectChanges();
    vi.advanceTimersByTime(SpeechTimerService.TICK_MS * 90);
    fixture.detectChanges();

    expect(sessions.sessions()[0]).toMatchObject({ plannedSec: 90, spokenSec: 90 });
    // La preferencia queda persistida para la próxima visita.
    expect(JSON.parse(localStorage.getItem('speakup.speechDuration')!)).toBe(90);
  });

  it('"Otra vez" arranca una nueva ronda limpia (vuelve a girar)', () => {
    const roulette = fixture.debugElement.injector.get(RouletteService);
    drawTopic();

    button('Empezar a hablar').click();
    fixture.detectChanges();
    button('Terminé').click();
    fixture.detectChanges();
    button('Otra vez').click();
    fixture.detectChanges();

    expect(roulette.status()).toBe('spinning');
  });
});
