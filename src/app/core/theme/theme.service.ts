import { effect, Injectable } from '@angular/core';
import { storedSignal } from '@core/storage/stored-signal';
import { prefersDarkScheme } from '@shared/utils/environment';

/**
 * Gobierna la apariencia clara/oscura de la app.
 *
 * Decisiones de diseño:
 *  - **Un booleano, persistido.** Modelamos la elección como `isDark` (una
 *    `storedSignal`) para que la preferencia sobreviva a las recargas. Su valor
 *    inicial toma por defecto la configuración del sistema operativo
 *    (`prefers-color-scheme`), que es el valor por defecto accesible y menos
 *    sorprendente.
 *  - **Un único `effect` aplica el tema.** En lugar de alternar clases CSS desde
 *    muchos lugares, un solo effect reacciona a `isDark` y define el
 *    `color-scheme` del documento. Nuestra hoja de estilos global declara
 *    `color-scheme: light dark`, y los tokens Material-3 de Angular Material usan
 *    la función CSS `light-dark()`, así que cambiar esta única propiedad
 *    re-tematiza toda la UI gratis. Este es el patrón "única fuente de verdad +
 *    efecto secundario declarativo".
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private static readonly STORAGE_KEY = 'speakup.dark-theme';

  /** `true` = tema oscuro. Se inicializa con la preferencia del SO en la 1ª visita. */
  readonly isDark = storedSignal<boolean>(ThemeService.STORAGE_KEY, prefersDarkScheme());

  constructor() {
    // Efecto secundario reactivo: cuando `isDark` cambia, lo reflejamos en la
    // raíz del documento. Protegido para entornos sin navegador (tests/SSR).
    effect(() => {
      if (typeof document === 'undefined') {
        return;
      }
      document.documentElement.style.colorScheme = this.isDark() ? 'dark' : 'light';
    });
  }

  toggle(): void {
    this.isDark.update((dark) => !dark);
  }
}
