import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';

/**
 * Configuración global de proveedores (DI) de la aplicación.
 *
 *  - `provideZonelessChangeDetection()`: activa la detección de cambios SIN
 *    zone.js. La app se actualiza únicamente cuando cambian las signals, lo que
 *    es más rápido y predecible. Es la base de toda la arquitectura reactiva.
 *  - `provideRouter(routes, withComponentInputBinding())`: enrutado standalone.
 *    El binding de inputs permite mapear parámetros de ruta a `input()` del
 *    componente (útil cuando agreguemos más ejercicios con parámetros).
 *  - `provideNoopAnimations()`: registra el sistema de animaciones en modo
 *    "noop". Angular Material lo requiere para componentes con transiciones
 *    (tooltip, menús…). Elegimos *noop* por ser 100 % compatible con zoneless;
 *    se puede cambiar a `provideAnimationsAsync()` si se desean animaciones JS.
 *  - `provideBrowserGlobalErrorListeners()`: captura errores globales no
 *    manejados (incluido por el scaffold de Angular).
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes, withComponentInputBinding()),
    provideNoopAnimations(),
  ],
};
