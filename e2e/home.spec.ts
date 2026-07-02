import { expect, test } from '@playwright/test';

/**
 * Tests end-to-end del dashboard (ruta raíz "/").
 *
 * Validan los flujos clave del rediseño: que el panel cargue con sus secciones,
 * que el CTA lleve al ejercicio y que la práctica real se refleje en la racha.
 */

// Sesión limpia antes de cada test.
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});

test('muestra el dashboard con racha, foco y ejercicios', async ({ page }) => {
  await expect(page.getByText('Impromptu')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Racha diaria' })).toBeVisible();
  await expect(page.getByText('Hablemos de')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Ejercicios destacados' })).toBeVisible();
});

test('el CTA "Iniciar práctica" navega al ejercicio', async ({ page }) => {
  await page.getByRole('link', { name: 'Iniciar práctica' }).click();
  await expect(page).toHaveURL(/\/improvise$/);
  await expect(page.getByRole('button', { name: 'Iniciar' })).toBeVisible();
});

test('un discurso completado incrementa la racha del dashboard', async ({ page }) => {
  // Sin prácticas, la racha es 0.
  await expect(page.locator('.gauge__value')).toHaveText('0');

  // Hacemos una práctica COMPLETA: sortear tema, hablar y terminar.
  await page.goto('/improvise');
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();
  await page.getByRole('button', { name: 'Empezar a hablar' }).click();
  await page.getByRole('button', { name: 'Terminé' }).click();
  await expect(page.getByRole('heading', { name: '¡Sesión completada!' })).toBeVisible();

  // De vuelta en el inicio, la racha es 1 y el día queda marcado.
  await page.goto('/');
  await expect(page.locator('.gauge__value')).toHaveText('1');
  await expect(page.getByText('¡Practicaste hoy!')).toBeVisible();
});

test('sortear un tema SIN hablar no suma racha (sortear ≠ practicar)', async ({ page }) => {
  // Sorteamos un tema pero abandonamos sin dar el discurso.
  await page.goto('/improvise');
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();
  await expect(page.locator('.display__topic--result')).toBeVisible();

  // El dashboard sigue en 0: solo hablar cuenta como práctica.
  await page.goto('/');
  await expect(page.locator('.gauge__value')).toHaveText('0');
  await expect(page.getByText('Aún no practicas hoy')).toBeVisible();
});
