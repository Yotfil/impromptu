import { effect, inject, signal, WritableSignal } from '@angular/core';
import { LocalStorageService } from './local-storage.service';

/**
 * Crea una signal escribible cuyo valor se persiste automáticamente en
 * `localStorage` y se restaura en la siguiente visita.
 *
 * Este es el puente entre el mundo reactivo de Angular (signals) y el mundo
 * imperativo (el almacenamiento). El patrón a aprender aquí:
 *
 *  1. Inicializar la signal desde el almacenamiento (o un valor por defecto).
 *  2. Un `effect` se vuelve a ejecutar cada vez que la signal cambia y la
 *     escribe de vuelta. Los `effect` son el lugar oficial de Angular para los
 *     "efectos secundarios reactivos".
 *
 * Se usa exactamente como una signal normal — quien la consume nunca piensa en
 * el almacenamiento:
 *
 *   readonly theme = storedSignal<'light' | 'dark'>('app.theme', 'light');
 *   this.theme.set('dark'); // ahora el valor también queda persistido
 *
 * IMPORTANTE: igual que `inject()`, esto debe llamarse dentro de un "injection
 * context" (el inicializador de un campo de servicio/componente, o el
 * constructor), porque inyecta `LocalStorageService` y crea un `effect`.
 */
export function storedSignal<T>(key: string, initialValue: T): WritableSignal<T> {
  const storage = inject(LocalStorageService);

  const state = signal<T>(storage.read(key, initialValue));

  effect(() => storage.write(key, state()));

  return state;
}
