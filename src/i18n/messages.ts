const en = {
  homeTitle: 'Miguel Zuluaga | Full-stack developer',
  homeDescription:
    'Projects by Miguel Zuluaga, a full-stack developer from Cali, Colombia, with the technical decisions behind each one.',
  headline: 'I build software and keep it running.',
  intro:
    "I'm Miguel Zuluaga, a full-stack developer from Cali, Colombia. I'm looking for my first full-time role.",
  language: 'Language',
  switchTheme: 'Switch theme',
};

const es: typeof en = {
  homeTitle: 'Miguel Zuluaga | Desarrollador full-stack',
  homeDescription:
    'Proyectos de Miguel Zuluaga, desarrollador full-stack de Cali, Colombia, con las decisiones técnicas detrás de cada uno.',
  headline: 'Construyo software y lo mantengo en marcha.',
  intro:
    'Soy Miguel Zuluaga, desarrollador full-stack de Cali, Colombia. Estoy buscando mi primera oportunidad laboral a tiempo completo.',
  language: 'Idioma',
  switchTheme: 'Cambiar tema',
};

export const messages = { en, es };

export type Locale = keyof typeof messages;
