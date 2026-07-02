import { Routes } from '@angular/router';

/**
 * Mapa de rutas de la app.
 *
 * Patrón clave para escalar: cada funcionalidad se carga con `loadComponent`
 * (lazy loading). El código del ejercicio "Improvisa" solo se descarga cuando el
 * usuario entra en su ruta, manteniendo el bundle inicial pequeño. Añadir un
 * ejercicio nuevo en el futuro será simplemente otra entrada `loadComponent`.
 */
export const routes: Routes = [
  // La raíz es el dashboard (home).
  {
    path: '',
    pathMatch: 'full',
    title: 'Impromptu',
    loadComponent: () => import('@features/home/home-page').then((m) => m.HomePage),
  },
  // El ejercicio de improvisación.
  {
    path: 'improvise',
    title: 'Impromptu · Improvisa',
    loadComponent: () => import('@features/improvise/improvise-page').then((m) => m.ImprovisePage),
  },
  // Perfil y ajustes del usuario.
  {
    path: 'profile',
    title: 'Impromptu · Perfil',
    loadComponent: () => import('@features/profile/profile-page').then((m) => m.ProfilePage),
  },
  // Cualquier ruta desconocida vuelve al inicio.
  { path: '**', redirectTo: '' },
];
