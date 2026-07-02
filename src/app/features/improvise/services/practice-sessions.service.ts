import { computed, inject, Injectable } from '@angular/core';
import { LocalStorageService } from '@core/storage/local-storage.service';
import { storedSignal } from '@core/storage/stored-signal';
import { PracticeSession } from '../models/practice-session';
import { HistoryService } from './history.service';

/**
 * Registro persistente de las sesiones de práctica (discursos realizados).
 *
 * Es la fuente de verdad de la GAMIFICACIÓN: la racha del dashboard se deriva
 * de estas sesiones, no del historial de temas sorteados. Así "practicar"
 * significa hablar de verdad, no solo girar la ruleta.
 *
 * Detalles de diseño:
 *  - Igual que el historial, es una cola acotada (más reciente primero) sobre
 *    `storedSignal`: persistencia gratis y almacenamiento con techo conocido.
 *  - El techo es alto (500) porque la racha necesita mirar hacia atrás en el
 *    calendario; con una sesión diaria dan ~16 meses de datos.
 *
 * ── Migración desde el historial (compatibilidad) ────────────────────────────
 * Antes de existir este servicio, la racha se calculaba sobre el historial de
 * temas. Para NO romper la racha de quien ya usaba la app, en el PRIMER
 * arranque tras la actualización "sembramos" una sesión por cada entrada
 * antigua del historial (con duración 0, que las marca como legado).
 *
 * Crucial: la migración corre UNA SOLA VEZ, y lo garantiza una marca persistida
 * (`speakup.sessionsMigrated`). Sin la marca, bastaría con sortear temas sin
 * hablar y recargar para que el historial se re-migrara como práctica — es
 * decir, se podría "farmear" la racha sin dar un solo discurso.
 */
@Injectable({ providedIn: 'root' })
export class PracticeSessionsService {
  private static readonly STORAGE_KEY = 'speakup.sessions';
  /** Marca persistida de "la migración ya corrió" (ver nota de migración). */
  private static readonly MIGRATED_KEY = 'speakup.sessionsMigrated';
  /** Máximo de sesiones guardadas (las más antiguas se descartan). */
  static readonly MAX_SESSIONS = 500;

  private readonly history = inject(HistoryService);
  private readonly storage = inject(LocalStorageService);

  /** Lista persistida de sesiones, de más reciente a más antigua. */
  readonly sessions = storedSignal<PracticeSession[]>(PracticeSessionsService.STORAGE_KEY, []);

  /** Estado derivado: ¿ya hay alguna sesión registrada? */
  readonly isEmpty = computed(() => this.sessions().length === 0);

  constructor() {
    this.migrateFromHistory();
  }

  /** Registra un discurso terminado (completo o anticipado). */
  add(session: PracticeSession): void {
    this.sessions.update((list) =>
      [session, ...list].slice(0, PracticeSessionsService.MAX_SESSIONS),
    );
  }

  /** Borra todas las sesiones (lo usa el borrado de datos del perfil). */
  clear(): void {
    this.sessions.set([]);
  }

  /**
   * Siembra las sesiones a partir del historial antiguo, UNA sola vez en la
   * vida de la instalación. Ver la nota de migración en el comentario de clase.
   */
  private migrateFromHistory(): void {
    if (this.storage.read(PracticeSessionsService.MIGRATED_KEY, false)) {
      return;
    }
    // Marcamos ANTES de sembrar: a partir de aquí, el historial que se genere
    // sorteando temas ya nunca se convertirá en sesiones de práctica.
    this.storage.write(PracticeSessionsService.MIGRATED_KEY, true);

    if (this.sessions().length > 0) {
      return;
    }
    const legacy = this.history.entries();
    if (legacy.length === 0) {
      return;
    }
    this.sessions.set(
      legacy.map((entry) => ({
        topicId: entry.topicId,
        startedAt: entry.drawnAt,
        plannedSec: 0,
        spokenSec: 0,
      })),
    );
  }
}
