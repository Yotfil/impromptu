import { pickRandom, pickRandomExcept } from './random';

/**
 * Tests de las funciones puras de aleatoriedad.
 *
 * Estrategia: como dependen de `Math.random`, lo "espiamos" (mock) para
 * forzar un resultado concreto y volver el test 100 % determinista. Esta es la
 * gran ventaja de aislar la aleatoriedad en funciones puras.
 */
describe('random utils', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('pickRandom', () => {
    it('devuelve el elemento en el índice calculado a partir de Math.random', () => {
      // Math.random=0.5 sobre 4 elementos => índice floor(0.5*4)=2 => 'c'
      vi.spyOn(Math, 'random').mockReturnValue(0.5);
      expect(pickRandom(['a', 'b', 'c', 'd'])).toBe('c');
    });

    it('lanza un error si la lista está vacía', () => {
      expect(() => pickRandom([])).toThrowError(/lista vacía/);
    });
  });

  describe('pickRandomExcept', () => {
    it('reintenta hasta obtener un elemento distinto del excluido', () => {
      // Primer intento cae en 'a' (el excluido), segundo en 'b' (válido).
      vi.spyOn(Math, 'random').mockReturnValueOnce(0).mockReturnValueOnce(0.5);
      expect(pickRandomExcept(['a', 'b'], 'a')).toBe('b');
    });

    it('hace una elección normal cuando exclude es null', () => {
      vi.spyOn(Math, 'random').mockReturnValue(0);
      expect(pickRandomExcept(['x', 'y'], null)).toBe('x');
    });

    it('devuelve el único elemento aunque coincida con el excluido', () => {
      // Con un solo elemento no hay alternativa: no debe entrar en bucle infinito.
      expect(pickRandomExcept(['solo'], 'solo')).toBe('solo');
    });
  });
});
