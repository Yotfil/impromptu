import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BackLink } from './back-link';

describe('BackLink', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [BackLink],
      providers: [provideRouter([])],
    });
  });

  it('pinta el enlace de vuelta con la etiqueta traducida (ES por defecto)', () => {
    const fixture = TestBed.createComponent(BackLink);
    fixture.detectChanges();
    const anchor = (fixture.nativeElement as HTMLElement).querySelector('a')!;

    expect(anchor.textContent).toContain('Volver');
    expect(anchor.getAttribute('href')).toBe('/');
  });

  it('acepta un destino personalizado', () => {
    const fixture = TestBed.createComponent(BackLink);
    fixture.componentRef.setInput('link', '/improvise');
    fixture.detectChanges();

    const anchor = (fixture.nativeElement as HTMLElement).querySelector('a')!;
    expect(anchor.getAttribute('href')).toBe('/improvise');
  });
});
