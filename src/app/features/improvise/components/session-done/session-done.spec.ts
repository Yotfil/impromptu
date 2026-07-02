import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SessionDone } from './session-done';

describe('SessionDone', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [SessionDone] });
  });

  function setup(spokenSec: number): ComponentFixture<SessionDone> {
    const fixture = TestBed.createComponent(SessionDone);
    fixture.componentRef.setInput('spokenSec', spokenSec);
    fixture.detectChanges();
    return fixture;
  }

  it('celebra la sesión completada', () => {
    const fixture = setup(60);
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.done__title')?.textContent).toContain('¡Sesión completada!');
  });

  it('muestra el tiempo hablado formateado como reloj', () => {
    const fixture = setup(75);
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.done__spoken-value')?.textContent).toContain('1:15');
  });
});
