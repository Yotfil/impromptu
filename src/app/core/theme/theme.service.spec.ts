import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.style.colorScheme = '';
    TestBed.configureTestingModule({});
  });

  it('alterna el estado isDark', () => {
    const service = TestBed.inject(ThemeService);
    const initial = service.isDark();
    service.toggle();
    expect(service.isDark()).toBe(!initial);
  });

  it('refleja el tema en el color-scheme del documento mediante un effect', () => {
    const service = TestBed.inject(ThemeService);
    service.isDark.set(true);
    TestBed.inject(ApplicationRef).tick(); // vacía el effect
    expect(document.documentElement.style.colorScheme).toBe('dark');

    service.isDark.set(false);
    TestBed.inject(ApplicationRef).tick();
    expect(document.documentElement.style.colorScheme).toBe('light');
  });

  it('restaura la preferencia guardada en localStorage', () => {
    localStorage.setItem('speakup.dark-theme', JSON.stringify(true));
    const service = TestBed.inject(ThemeService);
    expect(service.isDark()).toBe(true);
  });
});
