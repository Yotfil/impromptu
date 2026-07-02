import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpeechDuration } from '../../models/speech-duration';
import { DurationPicker } from './duration-picker';

describe('DurationPicker', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ imports: [DurationPicker] });
  });

  /** Crea el componente con un valor activo dado. */
  function setup(value: SpeechDuration): ComponentFixture<DurationPicker> {
    const fixture = TestBed.createComponent(DurationPicker);
    fixture.componentRef.setInput('value', value);
    fixture.detectChanges();
    return fixture;
  }

  function buttons(fixture: ComponentFixture<DurationPicker>): HTMLButtonElement[] {
    return Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('button'));
  }

  it('pinta las tres duraciones disponibles', () => {
    const fixture = setup(60);
    expect(buttons(fixture).map((b) => b.textContent?.trim())).toEqual(['60 s', '90 s', '120 s']);
  });

  it('marca la opción activa con aria-pressed', () => {
    const fixture = setup(90);
    expect(buttons(fixture).map((b) => b.getAttribute('aria-pressed'))).toEqual([
      'false',
      'true',
      'false',
    ]);
  });

  it('emite la duración elegida al pulsar una opción', () => {
    const fixture = setup(60);
    let emitted: SpeechDuration | null = null;
    fixture.componentInstance.valueChange.subscribe((value) => (emitted = value));

    buttons(fixture)[2].click();
    expect(emitted).toBe(120);
  });
});
