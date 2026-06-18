import { Injectable } from '@angular/core';

/**
 * Envoltorio (wrapper) tipado y delgado sobre `window.localStorage`.
 *
 * ¿Por qué un servicio en lugar de tocar `localStorage` directamente en todas
 * partes?
 *  - **Seguridad:** cada llamada va dentro de try/catch. El almacenamiento puede
 *    fallar (modo privado, cuota excedida, cookies deshabilitadas) y nunca
 *    queremos que un fallo de persistencia rompa una funcionalidad.
 *  - **Serialización en un solo sitio:** aquí se codifica/decodifica JSON, así
 *    que quien lo usa trabaja con objetos reales, no con strings.
 *  - **Testeable / a prueba de futuro:** los consumidores dependen de esta
 *    abstracción, no de un objeto global. Podríamos cambiar el backend
 *    (IndexedDB, una API HTTP) sin tocar el código de las features.
 */
@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  /** Protege cada acceso: `localStorage` no existe en algunos entornos. */
  private get isAvailable(): boolean {
    return typeof window !== 'undefined' && !!window.localStorage;
  }

  /** Lee y parsea un valor; devuelve `fallback` si falta o está corrupto. */
  read<T>(key: string, fallback: T): T {
    if (!this.isAvailable) {
      return fallback;
    }
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? fallback : (JSON.parse(raw) as T);
    } catch {
      return fallback;
    }
  }

  /** Serializa y guarda un valor. No hace nada si el almacenamiento no existe. */
  write<T>(key: string, value: T): void {
    if (!this.isAvailable) {
      return;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Cuota excedida o almacenamiento deshabilitado: degradamos con elegancia.
    }
  }

  /** Elimina una clave. No hace nada si el almacenamiento no existe. */
  remove(key: string): void {
    if (!this.isAvailable) {
      return;
    }
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Nada que hacer.
    }
  }
}
