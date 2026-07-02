/**
 * La fase de la PÁGINA del ejercicio, compuesta a partir de las dos máquinas de
 * estados subyacentes (ruleta + temporizador de discurso).
 *
 * Ni la ruleta ni el temporizador conocen a la otra; es la página quien deriva
 * esta fase (con un `computed`) y la usa para decidir qué se pinta y qué botones
 * se ofrecen. Es el patrón de COMPOSICIÓN de FSMs: cada máquina se mantiene
 * simple y el estado combinado vive en un único lugar derivado.
 *
 *   idle ──▶ spinning ──▶ prepare ──▶ speaking ──▶ done
 *              ▲             │ (cambiar tema)        │ (otra vez)
 *              └─────────────┴───────────────────────┘
 *
 *  - `idle`     : ruleta en reposo, sin tema.
 *  - `spinning` : la ruleta está sorteando un tema.
 *  - `prepare`  : hay tema fijado; el usuario elige duración y se prepara.
 *  - `speaking` : cuenta atrás activa, el usuario está hablando.
 *  - `done`     : discurso terminado; la sesión quedó registrada.
 */
export type PracticePhase = 'idle' | 'spinning' | 'prepare' | 'speaking' | 'done';
