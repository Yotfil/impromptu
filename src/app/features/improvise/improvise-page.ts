import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  untracked,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TranslationService } from '@core/i18n/translation.service';
import { RouletteControls } from './components/roulette-controls/roulette-controls';
import { RouletteDisplay } from './components/roulette-display/roulette-display';
import { TopicHistory } from './components/topic-history/topic-history';
import { HistoryItemView } from './models/history-item-view';
import { HistoryService } from './services/history.service';
import { RouletteService } from './services/roulette.service';
import { TopicService } from './services/topic.service';

/**
 * Página del ejercicio "Improvisa". Es el COMPONENTE CONTENEDOR (inteligente):
 *  - Inyecta los servicios y coordina la lógica.
 *  - Compone componentes de presentación (display, controles, historial) y les
 *    pasa estado por `input` y recibe intenciones por `output`.
 *
 * Punto arquitectónico importante: `providers: [RouletteService]`. La ruleta NO
 * es un singleton global; se crea AQUÍ, con el ciclo de vida de la página. Así,
 * al abandonar la pantalla, la instancia (y su temporizador) se destruyen
 * limpiamente. Es DI con alcance de componente (component-scoped).
 */
@Component({
  selector: 'app-improvise-page',
  imports: [RouterLink, MatIconModule, RouletteDisplay, RouletteControls, TopicHistory],
  providers: [RouletteService],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './improvise-page.html',
  styleUrl: './improvise-page.scss',
})
export class ImprovisePage {
  protected readonly roulette = inject(RouletteService);
  protected readonly i18n = inject(TranslationService);
  private readonly history = inject(HistoryService);
  private readonly topics = inject(TopicService);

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

  constructor() {
    // Coordinación reactiva: cuando la ruleta fija un resultado, lo registramos
    // en el historial. Mantener esto como `effect` desacopla la ruleta del
    // historial (la ruleta no sabe que existe persistencia).
    //
    // `untracked` evita que el `effect` dependa del historial al escribir en él
    // (si no, podría re-dispararse a sí mismo).
    effect(() => {
      const result = this.roulette.result();
      if (result) {
        untracked(() => this.history.add(result.id));
      }
    });
  }

  // Manejadores: traducen los eventos de la UI a acciones del servicio.
  protected onStart(): void {
    this.roulette.start();
  }

  protected onStop(): void {
    this.roulette.stop();
  }

  protected onClearHistory(): void {
    this.history.clear();
  }
}
