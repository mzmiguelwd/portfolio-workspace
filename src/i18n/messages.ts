const en = {
  homeTitle: 'Miguel Zuluaga | Full-stack developer',
  homeDescription:
    'Projects by Miguel Zuluaga, a full-stack developer from Cali, Colombia, with the technical decisions behind each one.',
  headlineStart: 'I build software',
  headlineEnd: 'and keep it running.',
  intro:
    "I'm a full-stack developer from Cali, Colombia. I'm looking for my first full-time role, and I'm not waiting for it to start building.",
  language: 'Language',
  switchTheme: 'Switch theme',
};

const es: typeof en = {
  homeTitle: 'Miguel Zuluaga | Desarrollador full-stack',
  homeDescription:
    'Proyectos de Miguel Zuluaga, desarrollador full-stack de Cali, Colombia, con las decisiones técnicas detrás de cada uno.',
  headlineStart: 'Construyo software',
  headlineEnd: 'y lo mantengo en marcha.',
  intro:
    'Soy desarrollador full-stack de Cali, Colombia. Busco mi primera oportunidad a tiempo completo y, mientras llega, sigo construyendo.',
  language: 'Idioma',
  switchTheme: 'Cambiar tema',
};

export const messages = { en, es };

export type Locale = keyof typeof messages;
