import { expect, test } from '@playwright/test';

/**
 * Tests end-to-end del perfil y ajustes (ruta /profile).
 *
 * Validan los flujos clave: navegación desde la topbar, que la duración
 * elegida aquí gobierna el ejercicio (preferencia compartida) y el borrado de
 * datos con confirmación en dos pasos (granular vs total).
 */

// Sesión limpia antes de cada test.
test.beforeEach(async ({ page }) => {
  await page.goto('/profile');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('el avatar de la topbar navega al perfil', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Perfil' }).click();

  await expect(page).toHaveURL(/\/profile$/);
  await expect(page.getByRole('heading', { name: 'Perfil y ajustes' })).toBeVisible();
});

test('muestra las cuatro secciones de ajustes', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Idioma' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Apariencia' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Práctica' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Mis datos' })).toBeVisible();
});

test('la duración elegida en el perfil se aplica al ejercicio', async ({ page }) => {
  // En el perfil elegimos 90 s como duración por defecto.
  await page.getByRole('button', { name: '90 s' }).click();
  await expect(page.getByRole('button', { name: '90 s' })).toHaveAttribute('aria-pressed', 'true');

  // En el ejercicio, tras fijar un tema, el selector muestra 90 s activo.
  await page.goto('/improvise');
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();
  await expect(page.getByRole('button', { name: '90 s' })).toHaveAttribute('aria-pressed', 'true');
});

test('borrar el historial exige confirmación y no toca la racha', async ({ page }) => {
  // Generamos una sesión completa: historial + racha en 1.
  await page.goto('/improvise');
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();
  await page.getByRole('button', { name: 'Empezar a hablar' }).click();
  await page.getByRole('button', { name: 'Terminé' }).click();
  // Esperar la pantalla de cierre garantiza que la sesión ya se persistió
  // antes de navegar (los effects escriben en localStorage al re-pintar).
  await expect(page.getByRole('heading', { name: '¡Sesión completada!' })).toBeVisible();

  // Borramos SOLO el historial de temas (dos pasos).
  await page.goto('/profile');
  await page.getByRole('button', { name: 'Borrar historial de temas' }).click();
  await expect(page.getByText('¿Seguro?')).toBeVisible();
  await page.getByRole('button', { name: 'Sí, borrar' }).click();
  await expect(page.locator('.profile__status')).toHaveText('Historial de temas borrado.');

  // El historial quedó vacío…
  await page.goto('/improvise');
  await expect(page.getByText('Todavía no has improvisado')).toBeVisible();

  // …pero la racha (sesiones) sobrevive.
  await page.goto('/');
  await expect(page.locator('.gauge__value')).toHaveText('1');
});

test('borrar todos los datos resetea la racha y las preferencias', async ({ page }) => {
  // Sesión completa con duración personalizada.
  await page.goto('/improvise');
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();
  await page.getByRole('button', { name: '120 s' }).click();
  await page.getByRole('button', { name: 'Empezar a hablar' }).click();
  await page.getByRole('button', { name: 'Terminé' }).click();
  // Ver la pantalla de cierre asegura que la sesión quedó persistida.
  await expect(page.getByRole('heading', { name: '¡Sesión completada!' })).toBeVisible();
  await page.goto('/');
  await expect(page.locator('.gauge__value')).toHaveText('1');

  // Borrado total con confirmación.
  await page.goto('/profile');
  await page.getByRole('button', { name: 'Borrar todos mis datos' }).click();
  await page.getByRole('button', { name: 'Sí, borrar' }).click();
  await expect(page.locator('.profile__status')).toHaveText('Todos tus datos fueron borrados.');

  // La duración vuelve al valor de fábrica (60 s) y la racha a 0.
  await expect(page.getByRole('button', { name: '60 s' })).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/');
  await expect(page.locator('.gauge__value')).toHaveText('0');
});

test('cancelar la confirmación no borra nada', async ({ page }) => {
  // Un tema en el historial. Esperar a verlo listado asegura que ya se
  // persistió antes de navegar (sin carreras con el effect de escritura).
  await page.goto('/improvise');
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();
  await expect(page.locator('mat-list-item')).toHaveCount(1);

  await page.goto('/profile');
  await page.getByRole('button', { name: 'Borrar todos mis datos' }).click();
  await page.getByRole('button', { name: 'Cancelar' }).click();

  // No hay mensaje de borrado y el historial sigue ahí.
  await expect(page.locator('.profile__status')).toHaveCount(0);
  await page.goto('/improvise');
  await expect(page.locator('mat-list-item')).toHaveCount(1);
});
