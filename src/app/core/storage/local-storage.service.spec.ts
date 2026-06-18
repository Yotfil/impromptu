import { TestBed } from '@angular/core/testing';
import { LocalStorageService } from './local-storage.service';

describe('LocalStorageService', () => {
  let service: LocalStorageService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(LocalStorageService);
  });

  it('escribe y lee un valor serializado como JSON', () => {
    service.write('clave', { n: 1, ok: true });
    expect(service.read('clave', null)).toEqual({ n: 1, ok: true });
  });

  it('devuelve el fallback cuando la clave no existe', () => {
    expect(service.read('inexistente', 'por-defecto')).toBe('por-defecto');
  });

  it('devuelve el fallback si el contenido está corrupto (no es JSON válido)', () => {
    localStorage.setItem('rota', '{esto no es json');
    expect(service.read('rota', 42)).toBe(42);
  });

  it('elimina una clave', () => {
    service.write('temp', 'x');
    service.remove('temp');
    expect(service.read('temp', null)).toBeNull();
  });
});
