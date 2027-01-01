import type { Skill } from '../skills';

const en = {
  homeTitle: 'Miguel Zuluaga | Full-stack developer',
  homeDescription:
    'Projects by Miguel Zuluaga, a full-stack developer from Cali, Colombia, with the technical decisions behind each one.',
  headlineStart: 'I build software',
  headlineEnd: 'and keep it running.',
  intro:
    "I'm a full-stack developer from Cali, Colombia. I'm looking for my first full-time role and, in the meantime, I keep building.",
  language: 'Language',
  switchTheme: 'Switch theme',
  projects: 'Projects',
  kitchenAlt: 'Naticake kitchen screen with a live queue of orders',
  counterAlt: 'Naticake checkout screen with two cookies in the order',
  screens: 'Naticake screens',
  kitchenCaption: 'Kitchen: orders arrive live, sorted by delivery time.',
  counterCaption: 'Counter: build the order and take the payment.',

  visitors: 'Visitors',
  releaseAlt: 'Two versions of an app on the same server: blue and green',
  versionOne: 'Version 1',
  versionTwo: 'Version 2',
  promote: 'Promote green',
  blueCaption:
    'Visitors use blue. Green is ready, and I test it at a preview address.',
  greenCaption:
    'Visitors use green now. If something fails, I can go back to blue.',

  fish: 'fish',
  jellyfish: 'jellyfish',
  starfish: 'starfish',
  seaUrchin: 'sea urchin',
  sceneAlt: 'Illustration of an underwater scene with four detected animals',
  enhanced: 'Enhanced',
  original: 'Original',
  compare: 'How much of the image is enhanced',
  compareCaption:
    'Drag to compare. This is an illustration, not a real result.',

  roomAlt: 'Illustration of a video call with four students',
  shareScreen: 'Share screen',
  camerasCaption: 'Four students in a study room, each with their camera on.',
  sharingCaption:
    'The screen uses its own connection, so no camera is interrupted.',

  readCase: 'Read the case study',
  role: 'My role',
  status: 'Status',
  technologies: 'Technologies',
  code: 'Code',
  viewCode: 'View it on GitHub',

  flowAlt:
    'Diagram: the counter sends an order to the API, the API saves it in PostgreSQL and then notifies the kitchen',
  counter: 'Counter',
  kitchen: 'Kitchen',

  callAlt:
    'Diagram: two browsers connect to the server to find each other, and then send the video directly',
  server: 'Server',
  browserA: 'Browser A',
  browserB: 'Browser B',
  skillsTitle: 'Every skill has a project behind it',
  skillsIntro: 'Choose a skill to see where I used it and what I did.',
  skillsLabel: 'Skills',
  skills: {
    frontend: 'Frontend',
    backend: 'Backend',
    databases: 'Databases',
    systemDesign: 'System design',
    testing: 'Testing',
    devops: 'DevOps',
    infrastructure: 'Infrastructure',
    machineLearning: 'Machine learning',
    product: 'Product',
  } satisfies Record<Skill, string>,

  trainingTitle: 'Where I learned it',
  trainingIntro:
    'The training behind the projects, and where I put each part to work.',
  training: 'Training',
  learned: 'What I learned',
  used: 'Where I used it',
  courses: [
    {
      name: 'Technology in Software Development',
      school: 'Universidad del Valle, coursework finished in December 2026',
      learned:
        'Software engineering, databases, and web and mobile development.',
      used: 'Naticake, Space UV and my underwater research all started there.',
    },
    {
      name: 'Decoding DevOps',
      school: 'Udemy, 64 hours, August 2026',
      learned:
        'Building pipelines that test and deploy an app. I also practiced with AWS, Jenkins and Grafana during the course.',
      used: 'The pipelines of Naticake and this site, and the releases on my own server.',
    },
    {
      name: 'Docker & Kubernetes: The Practical Guide',
      school: 'Udemy, 23.5 hours, March 2026',
      learned:
        'Packaging an app in containers and keeping it running with Kubernetes.',
      used: 'My own server, where Kubernetes runs every app.',
    },
    {
      name: 'React: The Complete Guide',
      school: 'Udemy, 71.5 hours, February 2026',
      learned:
        'Building interfaces with components that share and update their data.',
      used: 'The screens of Naticake and the study rooms of Space UV.',
    },
    {
      name: '100 Days of Code: Web Development',
      school: 'Udemy, 79.5 hours, May 2023',
      learned: 'Building web pages with HTML, CSS and JavaScript.',
      used: 'This site, which uses them without a framework in the browser.',
    },
  ],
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

  visitors: 'Visitantes',
  releaseAlt: 'Dos versiones de una app en el mismo servidor: azul y verde',
  versionOne: 'Versión 1',
  versionTwo: 'Versión 2',
  promote: 'Promover la versión verde',
  blueCaption:
    'Los visitantes usan la versión azul. La verde está lista y la pruebo en otra dirección.',
  greenCaption:
    'Ahora los visitantes usan la versión verde. Si algo falla, puedo volver a la azul.',

  fish: 'pez',
  jellyfish: 'medusa',
  starfish: 'estrella de mar',
  seaUrchin: 'erizo de mar',
  sceneAlt:
    'Ilustración de una escena submarina con cuatro animales detectados',
  enhanced: 'Mejorada',
  original: 'Original',
  compare: 'Qué parte de la imagen está mejorada',
  compareCaption:
    'Arrastra para comparar. Es una ilustración, no un resultado real.',

  roomAlt: 'Ilustración de una videollamada con cuatro estudiantes',
  shareScreen: 'Compartir pantalla',
  camerasCaption:
    'Cuatro estudiantes en una sala, cada uno con su cámara encendida.',
  sharingCaption:
    'La pantalla usa su propia conexión, así que ninguna cámara se corta.',

  readCase: 'Leer el caso de estudio',
  role: 'Mi rol',
  status: 'Estado',
  technologies: 'Tecnologías',
  code: 'Código',
  viewCode: 'Verlo en GitHub',

  flowAlt:
    'Diagrama: la caja envía un pedido a la API, la API lo guarda en PostgreSQL y luego avisa a la cocina',
  counter: 'Caja',
  kitchen: 'Cocina',

  callAlt:
    'Diagrama: dos navegadores se conectan al servidor para encontrarse y luego se envían el video directamente',
  server: 'Servidor',
  browserA: 'Navegador A',
  browserB: 'Navegador B',
  skillsTitle: 'Cada habilidad tiene un proyecto detrás',
  skillsIntro: 'Elige una habilidad para ver dónde la usé y qué hice.',
  skillsLabel: 'Habilidades',
  skills: {
    frontend: 'Frontend',
    backend: 'Backend',
    databases: 'Bases de datos',
    systemDesign: 'Diseño de sistemas',
    testing: 'Pruebas',
    devops: 'DevOps',
    infrastructure: 'Infraestructura',
    machineLearning: 'Machine learning',
    product: 'Producto',
  },

  trainingTitle: 'Dónde lo aprendí',
  trainingIntro:
    'La formación detrás de los proyectos y dónde puse en práctica cada parte.',
  training: 'Formación',
  learned: 'Qué aprendí',
  used: 'Dónde lo usé',
  courses: [
    {
      name: 'Tecnología en Desarrollo de Software',
      school: 'Universidad del Valle, materias terminadas en diciembre de 2026',
      learned:
        'Ingeniería de software, bases de datos y desarrollo web y móvil.',
      used: 'Naticake, Space UV y mi investigación submarina empezaron allí.',
    },
    {
      name: 'Decoding DevOps',
      school: 'Udemy, 64 horas, agosto de 2026',
      learned:
        'Crear pipelines que prueban y despliegan una app. En el curso también practiqué con AWS, Jenkins y Grafana.',
      used: 'Los pipelines de Naticake y de este sitio, y los despliegues en mi propio servidor.',
    },
    {
      name: 'Docker & Kubernetes: The Practical Guide',
      school: 'Udemy, 23,5 horas, marzo de 2026',
      learned:
        'Empaquetar una app en contenedores y mantenerla en marcha con Kubernetes.',
      used: 'Mi propio servidor, donde Kubernetes ejecuta todas las apps.',
    },
    {
      name: 'React: The Complete Guide',
      school: 'Udemy, 71,5 horas, febrero de 2026',
      learned:
        'Crear interfaces con componentes que comparten y actualizan sus datos.',
      used: 'Las pantallas de Naticake y las salas de estudio de Space UV.',
    },
    {
      name: '100 Days of Code: Web Development',
      school: 'Udemy, 79,5 horas, mayo de 2023',
      learned: 'Crear páginas web con HTML, CSS y JavaScript.',
      used: 'Este sitio, que los usa sin un framework en el navegador.',
    },
  ],
};

export const messages = { en, es };

export type Locale = keyof typeof messages;
