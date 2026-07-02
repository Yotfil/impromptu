import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { HistoryService } from '@features/improvise/services/history.service';
import { PracticePrefsService } from '@features/improvise/services/practice-prefs.service';
import { PracticeSessionsService } from '@features/improvise/services/practice-sessions.service';
import { ProfilePage } from './profile-page';

/**
 * Test de INTEGRACIÓN de la página de perfil: el contenedor cablea las
 * preferencias compartidas y traduce los borrados confirmados a los servicios.
 */
describe('ProfilePage', () => {
  let fixture: ComponentFixture<ProfilePage>;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [ProfilePage],
      // back-link usa el router; theme-toggle usa Material (animaciones noop).
      providers: [provideRouter([]), provideNoopAnimations()],
    });
    fixture = TestBed.createComponent(ProfilePage);
    fixture.detectChanges();
  });

  /** Busca un botón visible por su texto (falla si no existe). */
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

  it('pinta las cuatro secciones de ajustes', () => {
    const host = fixture.nativeElement as HTMLElement;
    const titles = Array.from(host.querySelectorAll('.section__title')).map((el) => el.textContent);
    expect(titles).toEqual(['Idioma', 'Apariencia', 'Práctica', 'Mis datos']);
  });

  it('cambiar la duración desde el perfil actualiza la preferencia compartida', () => {
    const prefs = TestBed.inject(PracticePrefsService);
    button('120 s').click();
    fixture.detectChanges();
    expect(prefs.preferredDuration()).toBe(120);
  });

  it('borrar historial (confirmado) vacía el historial pero conserva la racha', () => {
    const history = TestBed.inject(HistoryService);
    const sessions = TestBed.inject(PracticeSessionsService);
    history.add(1, 1000);
    sessions.add({ topicId: 1, startedAt: 1000, plannedSec: 60, spokenSec: 60 });

    button('Borrar historial de temas').click();
    fixture.detectChanges();
    button('Sí, borrar').click();
    fixture.detectChanges();

    expect(history.isEmpty()).toBe(true);
    expect(sessions.isEmpty()).toBe(false); // la racha sobrevive
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Historial de temas borrado',
    );
  });

  it('borrar todo (confirmado) vacía historial, sesiones y resetea preferencias', () => {
    const history = TestBed.inject(HistoryService);
    const sessions = TestBed.inject(PracticeSessionsService);
    const prefs = TestBed.inject(PracticePrefsService);
    history.add(1, 1000);
    sessions.add({ topicId: 1, startedAt: 1000, plannedSec: 90, spokenSec: 90 });
    prefs.preferredDuration.set(120);

    button('Borrar todos mis datos').click();
    fixture.detectChanges();
    button('Sí, borrar').click();
    fixture.detectChanges();

    expect(history.isEmpty()).toBe(true);
    expect(sessions.isEmpty()).toBe(true);
    expect(prefs.preferredDuration()).toBe(60);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      'Todos tus datos fueron borrados',
    );
  });
});
