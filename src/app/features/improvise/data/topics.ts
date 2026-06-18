import { Topic } from '../models/topic';

/**
 * Catálogo de 50 temas de improvisación, repartidos en 6 categorías.
 *
 * Decisiones de diseño:
 *  - **Datos como constante tipada (`as const`)**: es una "fuente de datos"
 *    estática. Hoy vive en el front; mañana podría venir de una API sin que la
 *    UI cambie, porque el acceso pasa siempre por `TopicService`.
 *  - **Bilingüe en el propio dato**: cada tema trae `es` y `en`. El idioma se
 *    elige al renderizar, no al guardar (ver `Topic`).
 *  - **`id` estable**: el historial referencia temas por `id`, así que estos
 *    números no deben reordenarse ni reciclarse a la ligera.
 */
export const TOPICS: readonly Topic[] = [
  // ── Personal ──────────────────────────────────────────────────────────────
  {
    id: 1,
    category: 'personal',
    text: { es: 'Un recuerdo de infancia que te marcó', en: 'A childhood memory that shaped you' },
  },
  {
    id: 2,
    category: 'personal',
    text: { es: 'La mejor decisión que has tomado', en: 'The best decision you have ever made' },
  },
  {
    id: 3,
    category: 'personal',
    text: { es: 'Algo que aprendiste de un fracaso', en: 'Something you learned from a failure' },
  },
  {
    id: 4,
    category: 'personal',
    text: { es: 'Una persona que admiras y por qué', en: 'A person you admire and why' },
  },
  {
    id: 5,
    category: 'personal',
    text: { es: 'Tu lugar favorito en el mundo', en: 'Your favorite place in the world' },
  },
  {
    id: 6,
    category: 'personal',
    text: { es: 'Un miedo que lograste superar', en: 'A fear you managed to overcome' },
  },
  {
    id: 7,
    category: 'personal',
    text: { es: 'El mejor consejo que te han dado', en: 'The best advice you have ever received' },
  },
  {
    id: 8,
    category: 'personal',
    text: { es: 'Una tradición familiar que valoras', en: 'A family tradition you treasure' },
  },

  // ── Opinión ───────────────────────────────────────────────────────────────
  {
    id: 9,
    category: 'opinion',
    text: {
      es: '¿Las redes sociales nos unen o nos separan?',
      en: 'Do social networks bring us together or apart?',
    },
  },
  {
    id: 10,
    category: 'opinion',
    text: { es: '¿El dinero compra la felicidad?', en: 'Does money buy happiness?' },
  },
  {
    id: 11,
    category: 'opinion',
    text: { es: '¿Deberíamos colonizar otros planetas?', en: 'Should we colonize other planets?' },
  },
  {
    id: 12,
    category: 'opinion',
    text: {
      es: 'El trabajo remoto: ¿ventaja o desventaja?',
      en: 'Remote work: advantage or disadvantage?',
    },
  },
  {
    id: 13,
    category: 'opinion',
    text: { es: '¿La tecnología nos hace más libres?', en: 'Does technology make us freer?' },
  },
  {
    id: 14,
    category: 'opinion',
    text: { es: '¿Es importante aprender historia?', en: 'Is it important to learn history?' },
  },
  { id: 15, category: 'opinion', text: { es: '¿La fama vale la pena?', en: 'Is fame worth it?' } },
  {
    id: 16,
    category: 'opinion',
    text: {
      es: '¿Los videojuegos deberían considerarse deporte?',
      en: 'Should video games be considered a sport?',
    },
  },

  // ── Hipotético ────────────────────────────────────────────────────────────
  {
    id: 17,
    category: 'hypothetical',
    text: {
      es: 'Si pudieras viajar en el tiempo, ¿a dónde irías?',
      en: 'If you could time travel, where would you go?',
    },
  },
  {
    id: 18,
    category: 'hypothetical',
    text: { es: 'Si fueras invisible por un día', en: 'If you were invisible for a day' },
  },
  {
    id: 19,
    category: 'hypothetical',
    text: {
      es: 'Si pudieras cenar con cualquier persona de la historia',
      en: 'If you could dine with anyone in history',
    },
  },
  {
    id: 20,
    category: 'hypothetical',
    text: { es: 'Si ganaras la lotería mañana', en: 'If you won the lottery tomorrow' },
  },
  {
    id: 21,
    category: 'hypothetical',
    text: { es: 'Si pudieras tener un superpoder', en: 'If you could have one superpower' },
  },
  {
    id: 22,
    category: 'hypothetical',
    text: { es: 'Si tuvieras que vivir en otra época', en: 'If you had to live in another era' },
  },
  {
    id: 23,
    category: 'hypothetical',
    text: { es: 'Si pudieras hablar con los animales', en: 'If you could talk to animals' },
  },
  {
    id: 24,
    category: 'hypothetical',
    text: {
      es: 'Si el mundo se quedara sin internet por un año',
      en: 'If the world lost the internet for a year',
    },
  },

  // ── Abstracto ─────────────────────────────────────────────────────────────
  {
    id: 25,
    category: 'abstract',
    text: { es: 'El significado de la libertad', en: 'The meaning of freedom' },
  },
  { id: 26, category: 'abstract', text: { es: '¿Qué es el éxito?', en: 'What is success?' } },
  {
    id: 27,
    category: 'abstract',
    text: { es: 'El valor del silencio', en: 'The value of silence' },
  },
  { id: 28, category: 'abstract', text: { es: '¿Existe la suerte?', en: 'Does luck exist?' } },
  {
    id: 29,
    category: 'abstract',
    text: { es: 'El poder de las palabras', en: 'The power of words' },
  },
  {
    id: 30,
    category: 'abstract',
    text: { es: '¿Qué nos hace humanos?', en: 'What makes us human?' },
  },
  {
    id: 31,
    category: 'abstract',
    text: { es: 'La importancia de los sueños', en: 'The importance of dreams' },
  },
  {
    id: 32,
    category: 'abstract',
    text: { es: 'El tiempo: ¿amigo o enemigo?', en: 'Time: friend or foe?' },
  },

  // ── Profesional ───────────────────────────────────────────────────────────
  {
    id: 33,
    category: 'professional',
    text: {
      es: 'La habilidad más importante para el futuro',
      en: 'The most important skill for the future',
    },
  },
  {
    id: 34,
    category: 'professional',
    text: { es: 'Cómo manejar la crítica', en: 'How to handle criticism' },
  },
  {
    id: 35,
    category: 'professional',
    text: { es: 'El líder que te gustaría ser', en: 'The leader you would like to be' },
  },
  {
    id: 36,
    category: 'professional',
    text: { es: 'La importancia del trabajo en equipo', en: 'The importance of teamwork' },
  },
  {
    id: 37,
    category: 'professional',
    text: {
      es: 'Cómo te recuperas de un error en el trabajo',
      en: 'How you recover from a mistake at work',
    },
  },
  {
    id: 38,
    category: 'professional',
    text: {
      es: '¿Pasión o estabilidad en la carrera?',
      en: 'Passion or stability in your career?',
    },
  },
  {
    id: 39,
    category: 'professional',
    text: { es: 'Cómo sería tu reunión perfecta', en: 'What your perfect meeting looks like' },
  },
  {
    id: 40,
    category: 'professional',
    text: { es: 'Cómo motivar a un equipo desanimado', en: 'How to motivate a discouraged team' },
  },

  // ── Divertido ─────────────────────────────────────────────────────────────
  {
    id: 41,
    category: 'fun',
    text: {
      es: 'Convénceme de que el cereal es una sopa',
      en: 'Convince me that cereal is a soup',
    },
  },
  {
    id: 42,
    category: 'fun',
    text: { es: 'El mejor superhéroe y por qué', en: 'The best superhero and why' },
  },
  {
    id: 43,
    category: 'fun',
    text: { es: 'Inventa un nuevo día festivo', en: 'Invent a brand-new holiday' },
  },
  {
    id: 44,
    category: 'fun',
    text: {
      es: 'La pizza con piña: defiéndela o atácala',
      en: 'Pineapple pizza: defend it or attack it',
    },
  },
  {
    id: 45,
    category: 'fun',
    text: { es: 'Si los animales pudieran votar', en: 'If animals could vote' },
  },
  {
    id: 46,
    category: 'fun',
    text: { es: 'El peor superpoder posible', en: 'The worst possible superpower' },
  },
  {
    id: 47,
    category: 'fun',
    text: {
      es: 'Diseña el parque de diversiones perfecto',
      en: 'Design the perfect amusement park',
    },
  },
  {
    id: 48,
    category: 'fun',
    text: { es: 'Vende arena en el desierto', en: 'Sell sand in the desert' },
  },
  {
    id: 49,
    category: 'fun',
    text: { es: 'El emoji que mejor te describe', en: 'The emoji that best describes you' },
  },
  {
    id: 50,
    category: 'fun',
    text: {
      es: 'Por qué los lunes merecen una segunda oportunidad',
      en: 'Why Mondays deserve a second chance',
    },
  },
] as const;
