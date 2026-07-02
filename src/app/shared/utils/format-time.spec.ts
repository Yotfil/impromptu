import { formatSeconds } from './format-time';

describe('formatSeconds', () => {
  it('formatea cero como 0:00', () => {
    expect(formatSeconds(0)).toBe('0:00');
  });

  it('rellena los segundos con cero a la izquierda', () => {
    expect(formatSeconds(5)).toBe('0:05');
    expect(formatSeconds(65)).toBe('1:05');
  });

  it('convierte a minutos y segundos', () => {
    expect(formatSeconds(60)).toBe('1:00');
    expect(formatSeconds(90)).toBe('1:30');
    expect(formatSeconds(120)).toBe('2:00');
  });

  it('trata valores negativos o decimales con seguridad', () => {
    expect(formatSeconds(-3)).toBe('0:00');
    expect(formatSeconds(61.9)).toBe('1:01');
  });
});
