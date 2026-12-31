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
  projects: 'Projects',
  kitchenAlt: 'Naticake kitchen screen with a live queue of orders',
  counterAlt: 'Naticake checkout screen with two cookies in the order',
  screens: 'Naticake screens',
  kitchenCaption: 'Kitchen: orders arrive live, sorted by delivery time.',
  counterCaption: 'Counter: build the order and charge it.',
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
  projects: 'Proyectos',
  kitchenAlt: 'Pantalla de cocina de Naticake con una cola de pedidos en vivo',
  counterAlt: 'Pantalla de caja de Naticake con dos galletas en el pedido',
  screens: 'Pantallas de Naticake',
  kitchenCaption:
    'Cocina: los pedidos llegan en vivo, ordenados por hora de entrega.',
  counterCaption: 'Caja: arma el pedido y cobra.',
};

export const messages = { en, es };

export type Locale = keyof typeof messages;
