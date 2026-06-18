import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HistoryService } from '@features/improvise/services/history.service';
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

  it('sin historial muestra una racha de 0 y el CTA de práctica', () => {
    const fixture = TestBed.createComponent(HomePage);
    fixture.detectChanges();
    const host = fixture.nativeElement as HTMLElement;

    expect(host.querySelector('.gauge__value')?.textContent).toContain('0');
    expect(host.textContent).toContain('Hablemos de');
  });

  it('refleja en la racha una práctica registrada hoy', () => {
    // Sembramos el historial ANTES de crear el componente.
    const history = TestBed.inject(HistoryService);
    history.add(1, Date.now());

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
