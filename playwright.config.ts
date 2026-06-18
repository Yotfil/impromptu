import { defineConfig, devices } from '@playwright/test';

// El puerto del servidor de pruebas es configurable con la variable de entorno
// `E2E_PORT` (por defecto 4200). Útil cuando el 4200 está ocupado por otro
// servidor de desarrollo.
const PORT = Number(process.env['E2E_PORT'] ?? 4200);
const BASE_URL = `http://localhost:${PORT}`;

/**
 * Configuración de Playwright (tests end-to-end).
 *
 * Decisiones:
 *  - `webServer`: Playwright arranca la app real (`npm start`) antes de los
 *    tests y espera a que responda en el puerto 4200. En local reutiliza un
 *    servidor ya levantado para iterar más rápido.
 *  - Probamos sobre Chromium (suficiente para validar la lógica de la UI). Se
 *    pueden añadir más navegadores agregando proyectos.
 *  - `trace: 'on-first-retry'`: si un test falla y se reintenta, guarda una
 *    traza navegable para depurar qué pasó.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'list',
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `npm start -- --port ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
