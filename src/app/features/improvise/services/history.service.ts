import { computed, Injectable } from '@angular/core';
import { storedSignal } from '@core/storage/stored-signal';
import { HistoryEntry } from '../models/history-entry';

/**
 * Mantiene el historial de los últimos temas improvisados, persistido en
 * `localStorage`.
 *
 * Detalles de diseño:
 *  - Reutiliza `storedSignal`, así toda la lógica de persistencia (leer al
 *    arrancar, escribir en cada cambio) se hereda gratis. El servicio solo se
 *    ocupa de las *reglas de negocio* del historial.
 *  - Es una **cola acotada (bounded queue)**: cada tema nuevo se inserta al
 *    principio y la lista se recorta a `MAX_ENTRIES`. Así el almacenamiento no
 *    crece sin control y siempre mostramos lo más reciente primero.
 */
@Injectable({ providedIn: 'root' })
export class HistoryService {
  private static readonly STORAGE_KEY = 'speakup.history';
  /** Máximo de entradas guardadas (las más antiguas se descartan). */
  static readonly MAX_ENTRIES = 20;

  /** Lista persistida de entradas, de más reciente a más antigua. */
  readonly entries = storedSignal<HistoryEntry[]>(HistoryService.STORAGE_KEY, []);

  /** Estado derivado: ¿hay algo en el historial? Útil para la plantilla. */
  readonly isEmpty = computed(() => this.entries().length === 0);

  /**
   * Registra un tema recién sorteado.
   *
   * `now` es inyectable como parámetro (en vez de llamar a `Date.now()` dentro)
   * para que los tests puedan fijar el tiempo y ser deterministas.
   */
  add(topicId: number, now: number = Date.now()): void {
    this.entries.update((list) =>
      [{ topicId, drawnAt: now }, ...list].slice(0, HistoryService.MAX_ENTRIES),
    );
  }

  clear(): void {
    this.entries.set([]);
  }
}
