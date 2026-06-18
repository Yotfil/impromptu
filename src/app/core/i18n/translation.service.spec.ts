import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslationService } from './translation.service';

describe('TranslationService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('usa español por defecto y traduce una clave', () => {
    const service = TestBed.inject(TranslationService);
    expect(service.locale()).toBe('es');
    expect(service.t('improvise.start')).toBe('Iniciar');
  });

  it('cambia el idioma y devuelve la traducción correspondiente', () => {
    const service = TestBed.inject(TranslationService);
    service.setLocale('en');
    expect(service.t('improvise.start')).toBe('Start');
  });

  it('restaura el idioma guardado previamente en localStorage', () => {
    localStorage.setItem('speakup.locale', JSON.stringify('en'));
    const service = TestBed.inject(TranslationService);
    expect(service.locale()).toBe('en');
  });

  it('persiste el idioma elegido en localStorage', () => {
    const service = TestBed.inject(TranslationService);
    service.setLocale('en');
    // El `effect` de `storedSignal` se vacía al ejecutar la detección de cambios.
    TestBed.inject(ApplicationRef).tick();
    expect(localStorage.getItem('speakup.locale')).toBe(JSON.stringify('en'));
  });
});
