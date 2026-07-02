import { TestBed } from '@angular/core/testing';
import { DEFAULT_SPEECH_DURATION } from '@shared/ui/duration-picker/speech-duration';
import { PracticePrefsService } from './practice-prefs.service';

describe('PracticePrefsService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('arranca con la duración por defecto', () => {
    const service = TestBed.inject(PracticePrefsService);
    expect(service.preferredDuration()).toBe(DEFAULT_SPEECH_DURATION);
  });

  it('persiste la duración elegida en localStorage', () => {
    const service = TestBed.inject(PracticePrefsService);
    service.preferredDuration.set(120);
    TestBed.tick(); // vacía el effect de storedSignal que escribe en storage
    expect(JSON.parse(localStorage.getItem('speakup.speechDuration')!)).toBe(120);
  });

  it('restaura una duración guardada de una visita anterior', () => {
    localStorage.setItem('speakup.speechDuration', JSON.stringify(90));
    const service = TestBed.inject(PracticePrefsService);
    expect(service.preferredDuration()).toBe(90);
  });

  it('reset vuelve a los valores de fábrica', () => {
    const service = TestBed.inject(PracticePrefsService);
    service.preferredDuration.set(120);
    service.reset();
    expect(service.preferredDuration()).toBe(DEFAULT_SPEECH_DURATION);
  });
});
