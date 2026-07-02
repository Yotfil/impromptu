> Instrucciones permanentes para Claude Code en este proyecto. Se leen en cada sesión.
> Este archivo manda en _cómo_ se trabaja; el _qué_ construir vive en la documentación
> del producto (`docs/DESIGN.md`, gitignored) y en la bitácora (`MEMORY.md`, raíz).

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

# 📌 ESTÁNDARES DEL PROYECTO Impromptu (requeridos por el usuario)

> Nombre de la app: **Impromptu** (rebranding desde "SpeakUp" el 2026-07-02).
> Las claves de `localStorage` conservan el prefijo `speakup.` a propósito
> (namespace interno; renombrarlas rompería los datos de usuarios existentes).

> Este bloque lo mantiene Claude. El usuario pidió explícitamente que se respete.
> Si algo de arriba (best practices genéricas) choca con esto, **manda esto**.

## Bitácora del proyecto (MEMORY.md)

- En la raíz del repo vive `MEMORY.md`: el **registro vivo CANÓNICO** del proyecto
  (estado actual, roadmap, qué se ha hecho, qué falta, aprendizajes e incidentes).
- **Leerla al inicio de cada sesión y actualizarla en cada paso**: cada tarea terminada
  se anota con fecha, rama, commits y estado (pusheado / espera PR / mergeado y pulleado).
- No se versiona: está en `.gitignore` (es registro local de trabajo).
- Anotar también los **aprendizajes** (errores de tooling, trampas del framework,
  decisiones con su porqué) para no repetir tropiezos entre sesiones.

## Git: modelo de ramas (dev + releases versionados)

Dos ramas de larga vida:

- **`main`** = producción/release (lo desplegado, estable).
- **`dev`** = integración (donde se acumulan los features antes de un release).

> ⚠️ Estado actual: el repo **aún no tiene remoto en GitHub**. Los pasos de push,
> links de PR y merges en la nube se activan en cuanto exista; mientras tanto se
> respeta el modelo de ramas en local y el usuario hace los merges.

### Día a día (features)

1. **Una rama por feature**, convención `feature/<nombre-en-kebab-case>`, **sacada de `dev`**.
2. Commits **atómicos**, pequeños, enfocados, con mensaje claro (convención tipo
   `feat(area): descripción`, `fix(area): descripción`, en inglés). Nunca un commit
   gigante. Scopes en uso: `core`, `shared`, `improvise`, `home`, `app`.
3. **Los mensajes de commit NO llevan el trailer `Co-Authored-By` de Claude**
   (ninguno; anula el default del sistema).
4. Cuando el feature esté listo (build + tests + lint en verde): **Claude hace
   `git push` de la rama y se detiene ahí**. **El usuario crea y mergea el Pull
   Request hacia `dev`** (la nube es el registro autoritativo; Claude no crea ni
   mergea PRs).
5. Tras el merge, **Claude hace `git pull` de `dev`**, verifica que quedó bien
   (rama contenida, tests en verde) y saca de ahí la siguiente rama.
6. **NO se borran las ramas de feature**: se conservan a propósito para revisar el
   progreso y los estados de la app a lo largo del tiempo.
7. No meter un feature nuevo hasta que el anterior esté mergeado y `dev` pulleado.

### Entrega de links de PR (formato obligatorio)

Al terminar el push, Claude entrega:

- El **link de comparación de GitHub en su forma SIMPLE**:
  `https://github.com/<owner>/<repo>/compare/dev...<rama>`
  (si el PR va a otra base, se cambia el `dev` de la URL). Sin query params
  pre-cargados (`quick_pull`, título, cuerpo).
- Un **breve resumen del PR listo para copiar y pegar**: título sugerido + unas
  pocas viñetas con qué cambia y por qué, dentro de un bloque de código para
  copiarlo fácil.

### Release

Cuando `dev` esté listo para publicar:

1. Desde `dev` se crea una rama **`version/X.Y.Z`** que contiene **ÚNICAMENTE
   el bump de versión** (`package.json` + lockfile), sin cambios de la app.
2. Se mergea **`version/X.Y.Z` → `dev`** (PR), para que `dev` lleve el número nuevo.
3. **Luego** se abre el PR **`dev` → `main`**. Al mergearlo, `main` queda como release
   desplegable. (El número viaja `version/X.Y.Z` → `dev` → `main`; el release
   SIEMPRE es `dev` → `main`.)

### Excepciones y trampas

- Cambios de proceso/meta (p. ej. editar este `CLAUDE.md` u otros archivos no
  versionados) no requieren rama ni PR.
- **Nunca `git rm` a secas** para "dejar de versionar conservando el archivo":
  usar `git rm --cached` + `.gitignore` (`git rm` también borra el archivo del disco).

## Contrato de ingeniería (reglas verificables, aplican a CADA archivo)

- **Legibilidad sobre cleverness.** Nombres completos y descriptivos. Funciones cortas,
  una sola cosa. Explícito y aburrido > ingenioso y compacto. Legible por un junior.
- **Arquitectura por capas (Ports & Adapters):** UI tonta (componentes de presentación);
  la lógica de negocio en servicios puros; una ÚNICA capa habla con la base de
  datos/servicios externos (aquí: `LocalStorageService`/`storedSignal`); las librerías
  de terceros entran como adaptadores detrás de una interfaz.
- **Tipado fuerte, cero `any`** (salvo justificación escrita). TypeScript `strict: true`.
- **Errores explícitos.** Prohibido `catch` vacío (si se degrada con gracia, comentar
  el porqué dentro del `catch`). Cada fallo posible se maneja visible y, donde toca,
  se comunica al usuario.
- **Validación en la frontera** (Zod o equivalente): los datos externos se validan
  ANTES de tocarlos. (Aquí la frontera es `localStorage`: leer siempre con fallback
  seguro y no confiar en la forma de lo guardado.)
- **Secretos en variables de entorno** desde el commit cero. `.env.example` versionado,
  `.env` real en `.gitignore`. NUNCA hardcodear claves.
- **Design tokens: prohibido el valor literal.** Ningún componente escribe un color o
  fuente a mano; siempre un token semántico (`--app-*` / `--neu-*`) del archivo de
  tokens/tema.
- **Documentación viva:** README actualizado; comentarios que explican el _porqué_
  (no el qué); ADRs para decisiones estructurales (aquí viven en `docs/DESIGN.md`).
- **Consistencia por herramientas:** ESLint + Prettier obligatorios (Prettier ya está;
  ESLint pendiente de configurar — ver MEMORY.md).
- **Responsive + accesibilidad como base** (no retoque final): contraste, teclado,
  etiquetas semánticas, `prefers-reduced-motion`, nunca comunicar solo por color.

## Calibración del rigor (NO sobre-construir)

- **Pruebas concentradas en el "cerebro"** (lógica de dominio/negocio). No perseguir
  100 % de cobertura. Verificar cada entrega de punta a punta antes de darla por
  terminada.
- **Fuera de alcance por defecto:** CI/CD, contenedores, optimizaciones
  especulativas (ajustar según el proyecto).
- Abstraer cuando el segundo caso real aparece, no antes.
- Cualquier servicio de pago-por-uso: solo detrás de un adaptador y una bandera de
  configuración, con registro de costo y tope por usuario, empezando por lo mínimo
  hasta demostrar valor.

## Reglas innegociables (código y diseño)

1. **Un componente = un archivo `.html` propio** (`templateUrl`) y un `.scss` propio
   (`styleUrl`) si tiene estilos. **Nunca** plantillas/estilos inline, ni en
   componentes diminutos. Co-ubicar también el `.spec.ts`.
2. **Comentarios de código y documentación: en ESPAÑOL.** Explicar el _porqué_, la
   lógica y el patrón/algoritmo usado.
3. **Diseño = NEOMORFISMO.** Misma color base en fondo/tarjetas/botones; el relieve
   lo dan las sombras (`--neu-raised` / `--neu-pressed`), nunca bordes. Usar tokens
   `--app-*` / `--neu-*` y mixins (`card`, `neu-pressable`, `neu-raised`,
   `neu-pressed`). Para botones/controles interactivos preferir **elementos nativos**
   con `neu-pressable` antes que componentes de Material (que rompen el relieve).
   Acento `#007BFF`. Nada de blancos (#fff) ni negros (#000) puros.
4. **Bilingüe ES/EN.** Toda cadena visible va en `src/app/core/i18n/translations.ts`
   (interface tipada → ambos idiomas obligatorios). En plantilla: `i18n.t('clave')`.
5. **Estado persistente → `localStorage`** mediante `storedSignal`.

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
