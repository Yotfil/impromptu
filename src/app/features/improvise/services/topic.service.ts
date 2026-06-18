import { computed, Injectable, signal } from '@angular/core';
import { pickRandomExcept } from '@shared/utils/random';
import { TOPICS } from '../data/topics';
import { Topic } from '../models/topic';

/**
 * Fuente de acceso a los temas de improvisación.
 *
 * Patrón: actúa como un pequeño "repositorio". El resto de la app nunca importa
 * el array `TOPICS` directamente, sino que pide los temas a este servicio. Esa
 * indirección permite, en el futuro, cargar los temas desde una API, filtrarlos
 * por categoría o cachearlos, sin tocar a los consumidores.
 *
 * El estado se expone como signals de solo lectura (`asReadonly`) para que nadie
 * fuera del servicio pueda mutarlo: principio de encapsulación.
 */
@Injectable({ providedIn: 'root' })
export class TopicService {
  // `signal` (en vez de una constante) deja la puerta abierta a reemplazar la
  // lista en runtime (p. ej. tras una llamada HTTP) y que la UI reaccione sola.
  private readonly source = signal<readonly Topic[]>(TOPICS);

  /** Todos los temas disponibles (solo lectura). */
  readonly topics = this.source.asReadonly();

  /** Cantidad total de temas (estado derivado con `computed`). */
  readonly count = computed(() => this.source().length);

  /**
   * Devuelve un tema aleatorio, evitando repetir el anterior si se indica.
   * Delega en la función pura `pickRandomExcept` (fácil de testear por separado).
   */
  random(previous: Topic | null = null): Topic {
    return pickRandomExcept(this.source(), previous);
  }

  /** Busca un tema por su id; `undefined` si no existe. Lo usa el historial. */
  byId(id: number): Topic | undefined {
    return this.source().find((topic) => topic.id === id);
  }
}
