import { expect, test } from '@playwright/test';

/**
 * Tests end-to-end del ejercicio "Improvisa".
 *
 * Mientras los tests unitarios verifican piezas aisladas, estos validan los
 * FLUJOS COMPLETOS desde el punto de vista del usuario en un navegador real:
 * iniciar el giro, detenerlo, cambiar idioma/tema y persistir el historial.
 *
 * Estrategia de selección: usamos roles y textos accesibles (lo que "ve" el
 * usuario) siempre que es posible, y clases CSS solo para localizar zonas
 * concretas (p. ej. el tema resultante).
 */

// Empezamos siempre desde una sesión limpia: sin historial ni preferencias.
// La ruta del ejercicio es /improvise (la raíz es ahora el dashboard).
test.beforeEach(async ({ page }) => {
  await page.goto('/improvise');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('carga la app y muestra el ejercicio en español por defecto', async ({ page }) => {
  await expect(page.getByText('SpeakUp')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Improvisa' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Iniciar' })).toBeVisible();
});

test('completa un giro, muestra un tema y lo añade al historial', async ({ page }) => {
  await page.getByRole('button', { name: 'Iniciar' }).click();

  // Durante el giro aparece el botón Detener.
  await expect(page.getByRole('button', { name: 'Detener' })).toBeVisible();

  // El giro dura 4 s; esperamos a que se fije el tema final.
  const result = page.locator('.display__topic--result');
  await expect(result).toBeVisible({ timeout: 8_000 });
  await expect(result).not.toBeEmpty();

  // Tras el resultado se ofrece repetir y el historial tiene una entrada.
  await expect(page.getByRole('button', { name: 'Otra vez' })).toBeVisible();
  await expect(page.locator('mat-list-item')).toHaveCount(1);
});

test('permite detener el giro antes de tiempo y fija un tema', async ({ page }) => {
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();

  await expect(page.locator('.display__topic--result')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Otra vez' })).toBeVisible();
});

test('cambia el idioma a inglés en tiempo real', async ({ page }) => {
  // El selector es un segmentado neomórfico; el botón EN tiene aria-label "English".
  await page.getByRole('button', { name: 'English' }).click();

  // El botón de inicio ahora está en inglés, sin recargar la página.
  await expect(page.getByRole('button', { name: 'Start' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Improvise' })).toBeVisible();
});

test('alterna el tema oscuro y lo mantiene tras recargar', async ({ page }) => {
  const html = page.locator('html');
  await expect(html).toHaveCSS('color-scheme', 'light');

  await page.getByRole('button', { name: 'Cambiar a tema oscuro' }).click();
  await expect(html).toHaveCSS('color-scheme', 'dark');

  // La preferencia vive en localStorage: debe sobrevivir a una recarga.
  await page.reload();
  await expect(html).toHaveCSS('color-scheme', 'dark');
});

test('persiste el historial y permite borrarlo', async ({ page }) => {
  // Generamos una entrada deteniendo un giro.
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();
  await expect(page.locator('mat-list-item')).toHaveCount(1);

  // Persiste tras recargar.
  await page.reload();
  await expect(page.locator('mat-list-item')).toHaveCount(1);

  // Y se puede borrar.
  await page.getByRole('button', { name: 'Borrar historial' }).click();
  await expect(page.getByText('Todavía no has improvisado')).toBeVisible();
});
