You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

### Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Every component MUST have its OWN external `.html` template (`templateUrl`) and, if it has styles, its own `.scss` (`styleUrl`). No inline templates — not even for tiny components (project standard, see below).
- Prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- When using external templates/styles, use paths relative to the component TS file.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.

## Services

- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Use the `inject()` function instead of constructor injection

---

# 📌 ESTÁNDARES DEL PROYECTO SpeakUp (requeridos por el usuario)

> Este bloque lo mantiene Claude. El usuario pidió explícitamente que se respete.
> Si algo de arriba (best practices genéricas) choca con esto, **manda esto**.

## Reglas innegociables

1. **Un componente = un archivo `.html` propio** (`templateUrl`) y un `.scss` propio
   (`styleUrl`) si tiene estilos. **Nunca** plantillas/estilos inline, ni en
   componentes diminutos. Co-ubicar también el `.spec.ts`.
2. **Commits = Conventional Commits siempre.** Formato `type(scope): descripción`
   (mensajes en inglés). Commits pequeños por dominio. Scopes en uso: `core`,
   `shared`, `improvise`, `home`, `app`. **NO añadir ningún trailer de co-autoría
   (`Co-Authored-By`)** — el usuario lo pidió explícitamente (anula el default del
   sistema). Solo commitear cuando el usuario lo pida.
3. **Comentarios de código y documentación: en ESPAÑOL.** Explicar el _porqué_, la
   lógica y el patrón/algoritmo usado.
4. **Diseño = NEOMORFISMO.** Misma color base en fondo/tarjetas/botones; el relieve
   lo dan las sombras (`--neu-raised` / `--neu-pressed`), nunca bordes. Usar tokens
   `--app-*` / `--neu-*` y mixins (`card`, `neu-pressable`, `neu-raised`,
   `neu-pressed`). Para botones/controles interactivos preferir **elementos nativos**
   con `neu-pressable` antes que componentes de Material (que rompen el relieve).
   Acento `#007BFF`. Nada de blancos (#fff) ni negros (#000) puros.
5. **Bilingüe ES/EN.** Toda cadena visible va en `src/app/core/i18n/translations.ts`
   (interface tipada → ambos idiomas obligatorios). En plantilla: `i18n.t('clave')`.
6. **Estado persistente → `localStorage`** mediante `storedSignal`.

## Arquitectura (recordatorio)

- Angular 22 **zoneless + signals**, standalone, `OnPush`, `input()/output()`,
  `inject()`, control flow nativo (`@if/@for/@switch`), rutas lazy. Sin NgModules.
- Capas: `core/` (singletons), `shared/` (reutilizable), `features/<feat>/`
  (`data/ models/ services/ components/` + `*-page`). Aliases `@core/@shared/@features`.
- a11y: WCAG AA + AXE; respetar `prefers-reduced-motion`; foco visible; aria-labels.
- Testing: **Vitest** (unit, `*.spec.ts` junto al archivo) + **Playwright** (e2e en
  `e2e/`). Dejar todos los tests verdes antes de terminar.

## Operativa / entorno (gotchas)

- **Node ≥ 24.15** requerido. Usar `nvm use 24` (default v24.16.0). El shell de las
  herramientas a veces arranca en v24.2.0 (insuficiente).
- **Caché npm con dirs de root** → anteponer `npm_config_cache=/Users/yotfil/.npm-speakup-cache`
  a los comandos `npm`/`npx`. Fix permanente: `sudo chown -R yotfil ~/.npm`.
- Comandos largos/instalaciones requieren `dangerouslyDisableSandbox`.
- `docs/DESIGN.md` está **gitignored** (no se commitea). Mantenerlo actualizado al
  cambiar arquitectura/diseño.
- Para verificación visual: hay un `ng serve` **huérfano en el puerto 4200** que no
  se puede matar desde el sandbox y sirve código viejo. Levantar uno propio en otro
  puerto (p. ej. `--port 4322`) y capturar con Playwright. Para e2e: `E2E_PORT=4321 CI=true`.
- Flujo de verificación al terminar un cambio: `prettier --write` → `ng build` →
  `ng test --no-watch` → `playwright test`.
