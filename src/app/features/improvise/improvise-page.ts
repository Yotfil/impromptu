import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  untracked,
  viewChild,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslationService } from '@core/i18n/translation.service';
import { storedSignal } from '@core/storage/stored-signal';
import { DurationPicker } from './components/duration-picker/duration-picker';
import { PracticeControls } from './components/practice-controls/practice-controls';
import { RouletteDisplay } from './components/roulette-display/roulette-display';
import { SessionDone } from './components/session-done/session-done';
import { SpeechTimer } from './components/speech-timer/speech-timer';
import { TopicHistory } from './components/topic-history/topic-history';
import { HistoryItemView } from './models/history-item-view';
import { PracticePhase } from './models/practice-phase';
import { DEFAULT_SPEECH_DURATION, SpeechDuration } from './models/speech-duration';
import { HistoryService } from './services/history.service';
import { PracticeSessionsService } from './services/practice-sessions.service';
import { RouletteService } from './services/roulette.service';
import { SpeechTimerService } from './services/speech-timer.service';
import { TopicService } from './services/topic.service';

/**
 * Página del ejercicio "Improvisa". Es el COMPONENTE CONTENEDOR (inteligente):
 *  - Inyecta los servicios y coordina la lógica.
 *  - Compone componentes de presentación (display, timer, controles, historial)
 *    y les pasa estado por `input` y recibe intenciones por `output`.
 *
 * El ejercicio son DOS máquinas de estados que la página COMPONE en una única
 * `phase` derivada (ver `PracticePhase`): la ruleta sortea el tema y el
 * temporizador cronometra el discurso. Ninguna conoce a la otra.
 *
 * Punto arquitectónico importante: `providers: [RouletteService,
 * SpeechTimerService]`. Ni la ruleta ni el temporizador son singletons
 * globales; se crean AQUÍ, con el ciclo de vida de la página. Al abandonar la
 * pantalla, las instancias (y sus temporizadores) se destruyen limpiamente.
 * Es DI con alcance de componente (component-scoped).
 */
@Component({
  selector: 'app-improvise-page',
  imports: [
    RouterLink,
    MatIconModule,
    RouletteDisplay,
    PracticeControls,
    DurationPicker,
    SpeechTimer,
    SessionDone,
    TopicHistory,
  ],
  providers: [RouletteService, SpeechTimerService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './improvise-page.html',
  styleUrl: './improvise-page.scss',
})
export class ImprovisePage {
  protected readonly roulette = inject(RouletteService);
  protected readonly timer = inject(SpeechTimerService);
  protected readonly i18n = inject(TranslationService);
  private readonly history = inject(HistoryService);
  private readonly sessions = inject(PracticeSessionsService);
  private readonly topics = inject(TopicService);

  /**
   * Duración preferida del discurso, persistida entre visitas. Vive en la
   * página (no en el temporizador) porque es una PREFERENCIA del usuario, no
   * estado del cronómetro; en el futuro la pantalla de ajustes la reutilizará.
   */
  protected readonly preferredSec = storedSignal<SpeechDuration>(
    'speakup.speechDuration',
    DEFAULT_SPEECH_DURATION,
  );

  /**
   * Fase única de la página, derivada de las dos FSMs. El orden importa: un
   * discurso en curso o terminado manda sobre el estado de la ruleta (que en
   * esas fases sigue en `result`).
   */
  protected readonly phase = computed<PracticePhase>(() => {
    if (this.timer.isRunning()) return 'speaking';
    if (this.timer.isFinished()) return 'done';
    if (this.roulette.hasResult()) return 'prepare';
    return this.roulette.isSpinning() ? 'spinning' : 'idle';
  });

  /** Texto del tema fijado, traducido al idioma activo (para el timer). */
  protected readonly resultText = computed(() => {
    const topic = this.roulette.result();
    return topic ? topic.text[this.i18n.locale()] : '';
  });

  /**
   * Anuncios para lectores de pantalla durante el discurso. Una ÚNICA región
   * `aria-live` en la página (persiste entre fases, requisito para que los
   * cambios se anuncien de forma fiable) que solo emite HITOS: arranque, mitad
   * del tiempo, últimos 10 segundos y sesión completada. Como `aria-live`
   * anuncia al CAMBIAR el texto, devolver el mismo string durante un tramo
   * hace que cada hito se anuncie exactamente una vez.
   */
  protected readonly speechAnnouncement = computed(() => {
    switch (this.phase()) {
      case 'speaking': {
        const remaining = this.timer.remainingSec();
        if (remaining <= 10) return this.i18n.t('improvise.timer.lastSeconds');
        if (remaining <= this.timer.plannedSec() / 2) return this.i18n.t('improvise.timer.halfway');
        return this.i18n.t('improvise.timer.started');
      }
      case 'done':
        return this.i18n.t('improvise.done.title');
      default:
        return '';
    }
  });

  /**
   * Estado derivado: combina el historial (ids) con el idioma activo para
   * producir los items listos para pintar. Al ser `computed`, se recalcula solo
   * cuando cambia el historial o el idioma (cambiar idioma re-traduce la lista).
   */
  protected readonly historyItems = computed<HistoryItemView[]>(() => {
    const locale = this.i18n.locale();
    return this.history.entries().map((entry) => {
      const topic = this.topics.byId(entry.topicId);
      return {
        id: entry.topicId,
        drawnAt: entry.drawnAt,
        text: topic ? topic.text[locale] : '',
      };
    });
  });

  /** Escenario del discurso: recibe el foco al empezar a hablar. */
  private readonly speechStage = viewChild<ElementRef<HTMLElement>>('speechStage');

  constructor() {
    // Coordinación reactiva: cuando la ruleta fija un resultado, lo registramos
    // en el historial de TEMAS SORTEADOS. Ojo: esto ya no es "practicar" — la
    // práctica real (la que alimenta la racha) se registra al terminar el
    // discurso, en el effect de abajo.
    //
    // `untracked` evita que el `effect` dependa del historial al escribir en él
    // (si no, podría re-dispararse a sí mismo).
    effect(() => {
      const result = this.roulette.result();
      if (result) {
        untracked(() => this.history.add(result.id));
      }
    });

    // Cuando el discurso termina (por tiempo o "Terminé"), registramos la
    // SESIÓN DE PRÁCTICA con el tiempo realmente hablado. Es lo que hace crecer
    // la racha del dashboard. El temporizador no sabe que existe persistencia.
    effect(() => {
      if (this.timer.isFinished()) {
        untracked(() => {
          const result = this.roulette.result();
          if (result) {
            this.sessions.add({
              topicId: result.id,
              startedAt: this.timer.startedAt(),
              plannedSec: this.timer.plannedSec(),
              spokenSec: this.timer.elapsedSec(),
            });
          }
        });
      }
    });

    // Gestión de foco (WCAG): al pasar a "speaking" el botón pulsado desaparece
    // y el foco quedaría perdido en el <body>. Lo movemos al escenario del
    // discurso, que además hace que el lector de pantalla lea el tema y reloj.
    effect(() => {
      if (this.phase() === 'speaking') {
        this.speechStage()?.nativeElement.focus();
      }
    });
  }

  // Manejadores: traducen los eventos de la UI a acciones de los servicios.

  /** Sortea un tema (primera vez, cambiar tema u otra ronda tras una sesión). */
  protected onDraw(): void {
    this.timer.reset(); // descarta cualquier discurso anterior
    this.roulette.start();
  }

  protected onStop(): void {
    this.roulette.stop();
  }

  /** Empieza el discurso con la duración preferida del usuario. */
  protected onSpeak(): void {
    this.timer.start(this.preferredSec());
  }

  protected onFinish(): void {
    this.timer.finishEarly();
  }

  protected onDurationChange(duration: SpeechDuration): void {
    this.preferredSec.set(duration);
  }

  protected onClearHistory(): void {
    this.history.clear();
  }
}
