import { Locale } from '@core/i18n/locale';

/**
 * Las categorías a las que puede pertenecer un tema de improvisación.
 *
 * Una unión cerrada pequeña (no un string libre) para que la UI pueda mapear de
 * forma segura cada categoría a una etiqueta traducida y un color, y para que un
 * error de tipeo sea un error de compilación.
 */
export type TopicCategory =
  | 'personal'
  | 'opinion'
  | 'hypothetical'
  | 'abstract'
  | 'professional'
  | 'fun';

/**
 * Un único reto/tema de improvisación.
 *
 * `text` contiene todos los idiomas soportados. Guardamos el tema *una sola vez*
 * con todas sus traducciones (en lugar de duplicar la lista por idioma) para que
 * los datos y el idioma activo queden desacoplados — la UI elige `text[locale]`
 * en el momento de renderizar.
 */
export interface Topic {
  readonly id: number;
  readonly category: TopicCategory;
  readonly text: Record<Locale, string>;
}
