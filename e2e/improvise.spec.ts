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
  await expect(page.getByText('Impromptu')).toBeVisible();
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

  // Tras el resultado se ofrece hablar (fase prepare) y el historial crece.
  await expect(page.getByRole('button', { name: 'Empezar a hablar' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Cambiar tema' })).toBeVisible();
  await expect(page.locator('mat-list-item')).toHaveCount(1);
});

test('permite detener el giro antes de tiempo y fija un tema', async ({ page }) => {
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();

  await expect(page.locator('.display__topic--result')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Empezar a hablar' })).toBeVisible();
});

test('flujo completo de discurso: hablar, terminar y repetir', async ({ page }) => {
  // Sorteamos un tema (detención anticipada para no esperar los 4 s).
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();

  // Fase prepare: elegimos duración y empezamos a hablar.
  await page.getByRole('button', { name: '90 s' }).click();
  await page.getByRole('button', { name: 'Empezar a hablar' }).click();

  // Fase speaking: cuenta atrás visible ("Terminé" sin fricción, un solo toque).
  await expect(page.getByRole('timer')).toBeVisible();
  await expect(page.getByText('Tiempo restante')).toBeVisible();
  await page.getByRole('button', { name: 'Terminé' }).click();

  // Fase done: celebración con el tiempo hablado y opción de repetir. Usamos el
  // rol heading porque el texto también vive en la región aria-live (oculta).
  await expect(page.getByRole('heading', { name: '¡Sesión completada!' })).toBeVisible();
  await expect(page.getByText('Tiempo hablado')).toBeVisible();

  // "Otra vez" arranca una nueva ronda (la ruleta vuelve a girar).
  await page.getByRole('button', { name: 'Otra vez' }).click();
  await expect(page.getByRole('button', { name: 'Detener' })).toBeVisible();
});

test('"Cambiar tema" descarta el tema fijado y vuelve a sortear', async ({ page }) => {
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();

  await page.getByRole('button', { name: 'Cambiar tema' }).click();
  await expect(page.getByRole('button', { name: 'Detener' })).toBeVisible();
});

test('la duración elegida se recuerda entre visitas', async ({ page }) => {
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();
  await page.getByRole('button', { name: '120 s' }).click();
  // Esperamos el feedback de la UI: además de validar la selección, garantiza
  // que la escritura en localStorage ocurrió antes de recargar (sin carreras).
  await expect(page.getByRole('button', { name: '120 s' })).toHaveAttribute('aria-pressed', 'true');

  // La preferencia vive en localStorage: debe sobrevivir a una recarga.
  await page.reload();
  await page.getByRole('button', { name: 'Iniciar' }).click();
  await page.getByRole('button', { name: 'Detener' }).click();
  await expect(page.getByRole('button', { name: '120 s' })).toHaveAttribute('aria-pressed', 'true');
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
