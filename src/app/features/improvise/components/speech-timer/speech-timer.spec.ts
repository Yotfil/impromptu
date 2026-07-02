import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpeechTimer } from './speech-timer';

describe('SpeechTimer', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [SpeechTimer] });
  });

  /** Crea el componente con tema y tiempo restante dados. */
  function setup(topicText: string, remainingSec: number): ComponentFixture<SpeechTimer> {
    const fixture = TestBed.createComponent(SpeechTimer);
    fixture.componentRef.setInput('topicText', topicText);
    fixture.componentRef.setInput('remainingSec', remainingSec);
    fixture.detectChanges();
    return fixture;
  }

  function query(fixture: ComponentFixture<SpeechTimer>, selector: string): HTMLElement {
    return (fixture.nativeElement as HTMLElement).querySelector(selector)!;
  }

  it('muestra el tema y el tiempo restante como reloj m:ss', () => {
    const fixture = setup('Mi tema', 90);
    expect(query(fixture, '.timer__topic').textContent).toContain('Mi tema');
    expect(query(fixture, '.timer__clock').textContent).toContain('1:30');
  });

  it('el reloj usa role="timer" (sin anuncios por segundo)', () => {
    const fixture = setup('Mi tema', 60);
    expect(query(fixture, '.timer__clock').getAttribute('role')).toBe('timer');
  });

  it('destaca el reloj en los últimos 10 segundos', () => {
    const early = setup('Mi tema', 30);
    expect(query(early, '.timer__clock').classList).not.toContain('timer__clock--ending');

    const ending = setup('Mi tema', 10);
    expect(query(ending, '.timer__clock').classList).toContain('timer__clock--ending');
  });

  it('expone el progreso en la barra accesible', () => {
    const fixture = setup('Mi tema', 30);
    fixture.componentRef.setInput('progress', 0.5);
    fixture.detectChanges();
    expect(query(fixture, '[role="progressbar"]').getAttribute('aria-valuenow')).toBe('50');
  });
});
