/**
 * Los estados posibles de la ruleta de temas, modelados como una máquina de
 * estados finitos (Finite State Machine).
 *
 * ¿Por qué una máquina de estados? Porque describe la UI con precisión y evita
 * "estados imposibles": no podemos estar girando y mostrando un resultado a la
 * vez. Cada estado habilita unas acciones concretas:
 *
 *   idle      ──(start)──▶  spinning
 *   spinning  ──(stop / se acaban los 4 s)──▶  result
 *   result    ──(start de nuevo)──▶  spinning
 *
 *  - `idle`     : pantalla inicial, esperando que el usuario empiece.
 *  - `spinning` : los temas rotan rápido durante la animación.
 *  - `result`   : se fijó un tema final y se muestra al usuario.
 */
export type RouletteStatus = 'idle' | 'spinning' | 'result';
