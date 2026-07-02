import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PracticeSessionsService } from '@features/improvise/services/practice-sessions.service';
import { HomePage } from './home-page';

describe('HomePage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [HomePage],
      // El dashboard usa routerLink (CTA y tarjetas), así que necesita un router.
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('sin sesiones muestra una racha de 0 y el CTA de práctica', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('.gauge__value')?.textContent).toContain('0');
    expect(host.textContent).toContain('Hablemos de');
  });

  it('refleja en la racha una sesión de práctica registrada hoy', () => {
    // Sembramos una sesión real (discurso hablado) ANTES de crear el componente.
    const sessions = TestBed.inject(PracticeSessionsService);
    sessions.add({ topicId: 1, startedAt: Date.now(), plannedSec: 60, spokenSec: 60 });

    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('.gauge__value')?.textContent).toContain('1');
    expect(host.textContent).toContain('¡Practicaste hoy!');
  });

  it('renderiza el grid de ejercicios destacados', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;

    // "Improvisa" (disponible) + 4 ejercicios "Próximamente" = 5 tarjetas.
    expect(host.querySelectorAll('app-exercise-card').length).toBe(5);
    expect(host.textContent).toContain('Próximamente');
  });
});
