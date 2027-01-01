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
  theme: 'Theme',
  lightTheme: 'Light',
  darkTheme: 'Dark',
  previewCaption:
    'A small version of this site. Each language has its own address.',
  menu: 'Menu',
  processLabel: 'How I work',
  contactLabel: 'Contact',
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

  publishAlt:
    'Diagram: GitHub Actions uploads the site to S3, CloudFront reads it from there and delivers it to you',
  publishes: 'Publishes',
  stores: 'Stores the files',
  delivers: 'Delivers them',
  you: 'You',
  reads: 'Read the page',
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
      used: 'The pipeline that publishes this site to AWS, the one of Naticake, and the releases on my own server.',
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

  processTitle:
    'I follow the work from the first conversation with the client to the server.',
  process: {
    client: {
      name: 'The client',
      text: 'The owner of Naticake wanted to understand her sales. So we made every order record its fair, its payments and its discounts.',
      tools: 'Interviews, backlog, sprint reviews',
    },
    interface: {
      name: 'The interface',
      text: 'One need becomes one clear screen. The counter takes the order, and the kitchen sees what it has to prepare.',
      tools: 'React, TypeScript, Tailwind CSS',
    },
    data: {
      name: 'The API and the data',
      text: 'The server owns the rules and the money. The screen only asks.',
      tools: 'Node.js, Express, Prisma, PostgreSQL',
    },
    pipeline: {
      name: 'The pipeline',
      text: 'A release is not done when it starts deploying. It is done when the live app reports the new version.',
      tools: 'GitHub Actions, Vitest, CodeQL',
    },
    server: {
      name: 'The server',
      text: 'On my own server, a new version starts next to the old one. When something fails, I look for the cause, fix it and write down what happened.',
      tools: 'Linux, Kubernetes, ArgoCD',
    },
  },
  scenes: {
    charge: 'Charge at the counter',
    notify: 'Tell the kitchen',
    sales: 'Understand the sales',
    newOrder: 'New order',
    pickup: 'Store pickup',
    confirm: 'Confirm',
    types: 'Format and types',
    tests: 'Automated tests',
    migrations: 'Database migrations',
    version: 'Live version matches',
    server: 'My own server',
    oldVersion: 'Version 1',
    standby: 'standby',
    newVersion: 'Version 2',
    live: 'live',
  },

  contactTitle: "Hiring a junior developer? I'd like to talk.",
  aboutSite: 'How I built this site',
  newTab: 'opens in a new tab',

  notFoundTitle: "This page doesn't exist.",
  notFoundText: 'The address may have a mistake, or the page may have moved.',
  goHome: 'Go to the home page',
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
  theme: 'Tema',
  lightTheme: 'Claro',
  darkTheme: 'Oscuro',
  previewCaption:
    'Una versión pequeña de este sitio. Cada idioma tiene su propia dirección.',
  menu: 'Menú',
  processLabel: 'Cómo trabajo',
  contactLabel: 'Contacto',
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

  publishAlt:
    'Diagrama: GitHub Actions sube el sitio a S3, y CloudFront lo lee de allí y te lo entrega',
  publishes: 'Publica',
  stores: 'Guarda archivos',
  delivers: 'Los entrega',
  you: 'Tú',
  reads: 'Lees la página',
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
      used: 'El pipeline que publica este sitio en AWS, el de Naticake y los despliegues en mi propio servidor.',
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

  processTitle:
    'Sigo el trabajo desde la primera conversación con el cliente hasta el servidor.',
  process: {
    client: {
      name: 'El cliente',
      text: 'La dueña de Naticake quería entender sus ventas. Por eso hicimos que cada pedido registre su feria, sus pagos y sus descuentos.',
      tools: 'Entrevistas, backlog, revisiones de sprint',
    },
    interface: {
      name: 'La interfaz',
      text: 'Una necesidad se vuelve una pantalla clara. La caja toma el pedido y la cocina ve lo que tiene que preparar.',
      tools: 'React, TypeScript, Tailwind CSS',
    },
    data: {
      name: 'La API y los datos',
      text: 'El servidor es dueño de las reglas y del dinero. La pantalla solo pregunta.',
      tools: 'Node.js, Express, Prisma, PostgreSQL',
    },
    pipeline: {
      name: 'El pipeline',
      text: 'Un despliegue no termina cuando empieza. Termina cuando la app en línea confirma que tiene la versión nueva.',
      tools: 'GitHub Actions, Vitest, CodeQL',
    },
    server: {
      name: 'El servidor',
      text: 'En mi propio servidor, una versión nueva arranca junto a la anterior. Cuando algo falla, busco la causa, la corrijo y dejo escrito qué pasó.',
      tools: 'Linux, Kubernetes, ArgoCD',
    },
  },
  scenes: {
    charge: 'Cobrar en la caja',
    notify: 'Avisar a la cocina',
    sales: 'Entender las ventas',
    newOrder: 'Nuevo pedido',
    pickup: 'Recoge en tienda',
    confirm: 'Confirmar',
    types: 'Formato y tipos',
    tests: 'Pruebas automáticas',
    migrations: 'Migraciones de datos',
    version: 'Versión en línea correcta',
    server: 'Mi propio servidor',
    oldVersion: 'Versión 1',
    standby: 'en espera',
    newVersion: 'Versión 2',
    live: 'en línea',
  },

  contactTitle: '¿Buscas un desarrollador junior? Me gustaría hablar contigo.',
  aboutSite: 'Cómo construí este sitio',
  newTab: 'se abre en otra pestaña',

  notFoundTitle: 'Esta página no existe.',
  notFoundText:
    'La dirección puede tener un error, o la página pudo cambiar de lugar.',
  goHome: 'Ir a la página de inicio',
};

export const messages = { en, es };

export type Locale = keyof typeof messages;
