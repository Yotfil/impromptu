import { Locale } from './locale';

/**
 * El "esquema" de traducciones: cada texto de UI que la app puede mostrar, como
 * un mapa plano de claves con espacio de nombres por puntos hacia strings.
 *
 * Definirlo como una interfaz nos da dos garantías fuertes en tiempo de
 * compilación:
 *  1. `TranslationKey` es el conjunto exacto de claves válidas (autocompletado +
 *     los errores de tipeo se convierten en errores de compilación).
 *  2. `TRANSLATIONS` (abajo) DEBE proveer todas las claves para todos los
 *     idiomas, o la compilación falla. Nunca podrás publicar un idioma a medias
 *     por accidente.
 */
export interface TranslationSchema {
  'app.title': string;
  'app.tagline': string;
  'app.skipToContent': string;
  'app.profile': string;
  'common.back': string;
  'language.label': string;
  'theme.toLight': string;
  'theme.toDark': string;
  'home.streak.title': string;
  'home.streak.dayUnit': string;
  'home.streak.daysUnit': string;
  'home.streak.week': string;
  'home.streak.todayDone': string;
  'home.streak.todayPending': string;
  'home.streak.weekProgress': string;
  'home.streak.done': string;
  'home.streak.pending': string;
  'home.stats.current': string;
  'home.stats.week': string;
  'home.stats.best': string;
  'home.stats.total': string;
  'home.practice.eyebrow': string;
  'home.practice.exercise': string;
  'home.practice.subtitle': string;
  'home.practice.cta': string;
  'home.featured.title': string;
  'home.featured.soon': string;
  'home.featured.open': string;
  'home.featured.breathing': string;
  'home.featured.body': string;
  'home.featured.fear': string;
  'home.featured.structure': string;
  'profile.title': string;
  'profile.subtitle': string;
  'profile.appearance.title': string;
  'profile.practice.title': string;
  'profile.practice.hint': string;
  'profile.data.title': string;
  'profile.data.hint': string;
  'profile.data.clearHistory': string;
  'profile.data.clearHistoryDone': string;
  'profile.data.clearAll': string;
  'profile.data.clearAllHint': string;
  'profile.data.clearAllDone': string;
  'profile.data.confirmQuestion': string;
  'profile.data.confirm': string;
  'profile.data.cancel': string;
  'improvise.title': string;
  'improvise.instructions': string;
  'improvise.start': string;
  'improvise.stop': string;
  'improvise.again': string;
  'improvise.idleHint': string;
  'improvise.spinningLabel': string;
  'improvise.yourTopic': string;
  'improvise.prepHint': string;
  'improvise.duration.label': string;
  'improvise.speak': string;
  'improvise.changeTopic': string;
  'improvise.finishEarly': string;
  'improvise.timer.caption': string;
  'improvise.timer.label': string;
  'improvise.timer.started': string;
  'improvise.timer.halfway': string;
  'improvise.timer.lastSeconds': string;
  'improvise.done.title': string;
  'improvise.done.message': string;
  'improvise.done.spoken': string;
  'improvise.history.title': string;
  'improvise.history.empty': string;
  'improvise.history.clear': string;
  'category.personal': string;
  'category.opinion': string;
  'category.hypothetical': string;
  'category.abstract': string;
  'category.professional': string;
  'category.fun': string;
}

export type TranslationKey = keyof TranslationSchema;

/** Diccionarios por idioma. El tipo `Record<Locale, ...>` obliga a cubrirlos todos. */
export const TRANSLATIONS: Record<Locale, TranslationSchema> = {
  es: {
    'app.title': 'Impromptu',
    'app.tagline': 'Entrena tu oratoria, un reto a la vez',
    'app.skipToContent': 'Saltar al contenido principal',
    'app.profile': 'Perfil',
    'common.back': 'Volver',
    'language.label': 'Idioma',
    'theme.toLight': 'Cambiar a tema claro',
    'theme.toDark': 'Cambiar a tema oscuro',
    'home.streak.title': 'Racha diaria',
    'home.streak.dayUnit': 'día',
    'home.streak.daysUnit': 'días',
    'home.streak.week': 'Semana',
    'home.streak.todayDone': '¡Practicaste hoy! Sigue así.',
    'home.streak.todayPending': 'Aún no practicas hoy. ¡No rompas la cadena!',
    'home.streak.weekProgress': 'Progreso de esta semana',
    'home.streak.done': 'practicado',
    'home.streak.pending': 'pendiente',
    'home.stats.current': 'Racha actual',
    'home.stats.week': 'Esta semana',
    'home.stats.best': 'Mejor racha',
    'home.stats.total': 'Prácticas totales',
    'home.practice.eyebrow': 'Hablemos de…',
    'home.practice.exercise': 'Improvisación rápida',
    'home.practice.subtitle': 'Tu práctica de hoy',
    'home.practice.cta': 'Iniciar práctica',
    'home.featured.title': 'Ejercicios destacados',
    'home.featured.soon': 'Próximamente',
    'home.featured.open': 'Abrir',
    'home.featured.breathing': 'Técnicas de respiración',
    'home.featured.body': 'Uso del cuerpo',
    'home.featured.fear': 'Gestión del miedo escénico',
    'home.featured.structure': 'Estructuración del discurso',
    'profile.title': 'Perfil y ajustes',
    'profile.subtitle': 'Personaliza tu práctica. Todo se guarda solo en este dispositivo.',
    'profile.appearance.title': 'Apariencia',
    'profile.practice.title': 'Práctica',
    'profile.practice.hint': 'Se usará como duración por defecto de tus discursos.',
    'profile.data.title': 'Mis datos',
    'profile.data.hint': 'Tu historial, sesiones y racha viven únicamente en este navegador.',
    'profile.data.clearHistory': 'Borrar historial de temas',
    'profile.data.clearHistoryDone': 'Historial de temas borrado.',
    'profile.data.clearAll': 'Borrar todos mis datos',
    'profile.data.clearAllHint':
      'Borra el historial, las sesiones, la racha y las preferencias de práctica.',
    'profile.data.clearAllDone': 'Todos tus datos fueron borrados.',
    'profile.data.confirmQuestion': '¿Seguro? Esta acción no se puede deshacer.',
    'profile.data.confirm': 'Sí, borrar',
    'profile.data.cancel': 'Cancelar',
    'improvise.title': 'Improvisa',
    'improvise.instructions':
      'Pulsa Iniciar y la ruleta elegirá un tema al azar. Después escoge cuánto tiempo hablarás… ¡y a improvisar!',
    'improvise.start': 'Iniciar',
    'improvise.stop': 'Detener',
    'improvise.again': 'Otra vez',
    'improvise.idleHint': 'Tu próximo reto de improvisación aparecerá aquí.',
    'improvise.spinningLabel': 'Eligiendo un tema…',
    'improvise.yourTopic': 'Tu tema',
    'improvise.prepHint': 'Tómate unos segundos para ordenar tus ideas y empieza a hablar.',
    'improvise.duration.label': 'Duración del discurso',
    'improvise.speak': 'Empezar a hablar',
    'improvise.changeTopic': 'Cambiar tema',
    'improvise.finishEarly': 'Terminé',
    'improvise.timer.caption': 'Tiempo restante',
    'improvise.timer.label': 'Cuenta atrás del discurso',
    'improvise.timer.started': 'Tiempo en marcha. ¡Habla!',
    'improvise.timer.halfway': 'Vas por la mitad del tiempo.',
    'improvise.timer.lastSeconds': 'Últimos 10 segundos.',
    'improvise.done.title': '¡Sesión completada!',
    'improvise.done.message': 'Gran trabajo. Cada discurso suma a tu racha diaria.',
    'improvise.done.spoken': 'Tiempo hablado',
    'improvise.history.title': 'Temas recientes',
    'improvise.history.empty': 'Todavía no has improvisado ningún tema.',
    'improvise.history.clear': 'Borrar historial',
    'category.personal': 'Personal',
    'category.opinion': 'Opinión',
    'category.hypothetical': 'Hipotético',
    'category.abstract': 'Abstracto',
    'category.professional': 'Profesional',
    'category.fun': 'Divertido',
  },
  en: {
    'app.title': 'Impromptu',
    'app.tagline': 'Train your public speaking, one challenge at a time',
    'app.skipToContent': 'Skip to main content',
    'app.profile': 'Profile',
    'common.back': 'Back',
    'language.label': 'Language',
    'theme.toLight': 'Switch to light theme',
    'theme.toDark': 'Switch to dark theme',
    'home.streak.title': 'Daily streak',
    'home.streak.dayUnit': 'day',
    'home.streak.daysUnit': 'days',
    'home.streak.week': 'Week',
    'home.streak.todayDone': 'You practiced today! Keep it up.',
    'home.streak.todayPending': "You haven't practiced today. Don't break the chain!",
    'home.streak.weekProgress': "This week's progress",
    'home.streak.done': 'practiced',
    'home.streak.pending': 'pending',
    'home.stats.current': 'Current streak',
    'home.stats.week': 'This week',
    'home.stats.best': 'Best streak',
    'home.stats.total': 'Total practices',
    'home.practice.eyebrow': "Let's talk about…",
    'home.practice.exercise': 'Quick improvisation',
    'home.practice.subtitle': "Today's practice",
    'home.practice.cta': 'Start practice',
    'home.featured.title': 'Featured exercises',
    'home.featured.soon': 'Coming soon',
    'home.featured.open': 'Open',
    'home.featured.breathing': 'Breathing techniques',
    'home.featured.body': 'Body language',
    'home.featured.fear': 'Stage fright management',
    'home.featured.structure': 'Speech structure',
    'profile.title': 'Profile & settings',
    'profile.subtitle': 'Make the practice yours. Everything is stored on this device only.',
    'profile.appearance.title': 'Appearance',
    'profile.practice.title': 'Practice',
    'profile.practice.hint': 'Used as the default length for your speeches.',
    'profile.data.title': 'My data',
    'profile.data.hint': 'Your history, sessions and streak live only in this browser.',
    'profile.data.clearHistory': 'Clear topic history',
    'profile.data.clearHistoryDone': 'Topic history cleared.',
    'profile.data.clearAll': 'Delete all my data',
    'profile.data.clearAllHint': 'Deletes history, sessions, streak and practice preferences.',
    'profile.data.clearAllDone': 'All your data has been deleted.',
    'profile.data.confirmQuestion': "Are you sure? This can't be undone.",
    'profile.data.confirm': 'Yes, delete',
    'profile.data.cancel': 'Cancel',
    'improvise.title': 'Improvise',
    'improvise.instructions':
      'Hit Start and the roulette will pick a random topic. Then choose how long to speak… and improvise away!',
    'improvise.start': 'Start',
    'improvise.stop': 'Stop',
    'improvise.again': 'Again',
    'improvise.idleHint': 'Your next improvisation challenge will appear here.',
    'improvise.spinningLabel': 'Picking a topic…',
    'improvise.yourTopic': 'Your topic',
    'improvise.prepHint': 'Take a few seconds to gather your thoughts, then start talking.',
    'improvise.duration.label': 'Speech length',
    'improvise.speak': 'Start speaking',
    'improvise.changeTopic': 'Change topic',
    'improvise.finishEarly': "I'm done",
    'improvise.timer.caption': 'Time left',
    'improvise.timer.label': 'Speech countdown',
    'improvise.timer.started': 'Timer running. Speak!',
    'improvise.timer.halfway': 'Halfway through your time.',
    'improvise.timer.lastSeconds': 'Last 10 seconds.',
    'improvise.done.title': 'Session complete!',
    'improvise.done.message': 'Great job. Every speech adds to your daily streak.',
    'improvise.done.spoken': 'Time spoken',
    'improvise.history.title': 'Recent topics',
    'improvise.history.empty': "You haven't improvised any topic yet.",
    'improvise.history.clear': 'Clear history',
    'category.personal': 'Personal',
    'category.opinion': 'Opinion',
    'category.hypothetical': 'Hypothetical',
    'category.abstract': 'Abstract',
    'category.professional': 'Professional',
    'category.fun': 'Fun',
  },
};
