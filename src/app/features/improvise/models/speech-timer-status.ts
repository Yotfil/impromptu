/**
 * Los estados del temporizador de discurso, modelados como una máquina de
 * estados finitos (FSM), igual que la ruleta.
 *
 * ¿Por qué otra FSM y no ampliar la de la ruleta? Por responsabilidad única:
 * la ruleta SORTEA temas y el temporizador CRONOMETRA discursos. Son ciclos de
 * vida independientes (puedes re-sortear sin hablar, o hablar varias veces del
 * mismo tema) y mantenerlos separados evita una máquina gigante con estados
 * imposibles. La página los COMPONE (ver `PracticePhase`).
 *
 *   idle     ──(start)──▶  running
 *   running  ──(finishEarly / se acaba el tiempo)──▶  finished
 *   finished ──(reset)──▶  idle
 *
 *  - `idle`     : sin discurso en curso, esperando que el usuario empiece.
 *  - `running`  : la cuenta atrás está activa y el usuario está hablando.
 *  - `finished` : el discurso terminó (por tiempo o de forma anticipada).
 */
export type SpeechTimerStatus = 'idle' | 'running' | 'finished';
