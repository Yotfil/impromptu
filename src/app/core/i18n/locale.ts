/**
 * Única fuente de verdad para los idiomas que soporta la app.
 *
 * Derivar el tipo `Locale` de un array `const` (en lugar de escribir la unión a
 * mano) hace que añadir un idioma sea un cambio de una sola línea aquí, y a
 * partir de ahí el compilador obligará a que cada diccionario de traducciones lo
 * cubra.
 */
export const LOCALES = ['es', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';

/** Nombre legible que se muestra en el selector de idioma. */
export const LOCALE_LABELS: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
};
