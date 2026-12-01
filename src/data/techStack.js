export const TECH_CATEGORIES = [
  {
    id: 'lenguajes',
    index: '01',
    label: 'Lenguajes',
    description: 'Núcleo de lógica, concurrencia, consulta relacional e interfaz web.',
  },
  {
    id: 'frontend',
    index: '02',
    label: 'Frontend & XR',
    description: 'Interfaces reactivas, aplicaciones móviles y escenas 3D en navegador.',
  },
  {
    id: 'backend',
    index: '03',
    label: 'Backend & ERP',
    description: 'APIs REST, reglas de negocio transaccionales y módulos empresariales.',
  },
  {
    id: 'datos',
    index: '04',
    label: 'Datos & Seguridad',
    description: 'Persistencia ACID, esquemas documentales y autenticación sin estado.',
  },
  {
    id: 'devops',
    index: '05',
    label: 'DevOps, IA & Video',
    description: 'Contenedores, inteligencia artificial Gemini, redes y video programático.',
  },
];

export const TECH_ITEMS = [
  // 01. LENGUAJES (5)
  {
    id: 'java',
    slug: 'java',
    name: 'Java',
    category: 'lenguajes',
    accentColor: '#F59E0B',
    tagline: 'Tipado fuerte, POO y servicios empresariales',
    whatItIsFor:
      'Construir backends robustos, aplicaciones de escritorio tipadas y sistemas donde la integridad de tipos evita errores en tiempo de ejecución.',
    whenToUse:
      'Cuando necesitas lógica bancaria o empresarial compleja, contratos claros orientados a objetos o integración con ecosistemas Java EE y JavaFX.',
    whatIKnow: [
      'Programación orientada a objetos, patrones MVC, interfaces y manejo estricto de excepciones',
      'Aplicaciones de escritorio con JavaFX conectadas a MySQL mediante JDBC',
      'Servicios web con Java EE / Jakarta y Servlets en proyectos académicos de Kinal',
    ],
    spokenScript:
      'Java sirve para construir software empresarial robusto con tipado estricto. Úsalo en sistemas complejos y servicios de larga vida. Byron lo domina en programación orientada a objetos, JavaFX de escritorio y módulos web empresariales.',
    diagramPreset: 'oop-layers',
    diagramNodes: ['Entidades POO', 'Servicios MVC', 'JDBC / MySQL'],
    connectsWith: ['javafx', 'java-ee', 'mysql', 'sql'],
    whatCanBeBuilt: 'Puntos de venta de escritorio JavaFX, sistemas web corporativos JSP y gestores escolares con MySQL',
    relatedProjectIds: ['expokinal'],
    audioSrc: '/audio/tech/java.mp3',
  },
  {
    id: 'javascript',
    slug: 'javascript',
    name: 'JavaScript',
    category: 'lenguajes',
    accentColor: '#EAB308',
    tagline: 'Asincronía Full Stack entre cliente y servidor',
    whatItIsFor:
      'Orquestar interactividad inmediata en el navegador, animaciones de interfaz y APIs asíncronas no bloqueantes en Node.js con un mismo lenguaje.',
    whenToUse:
      'Cuando construyes aplicaciones web modernas en tiempo real, SPAs con React o servidores Express de alta concurrencia.',
    whatIKnow: [
      'ES6+, promesas, async/await, manipulación declarativa de estado y consumo de APIs',
      'Desarrollo Full Stack unificado compartiendo validaciones entre React y Express',
      'Control de eventos asíncronos y comunicación REST aplicados en KinalVR y GastroFlow',
    ],
    spokenScript:
      'JavaScript impulsa tanto la interfaz interactiva en el navegador como el servidor con Node. Úsalo en aplicaciones web modernas y tiempo real. Byron lo aplica Full Stack desde React y WebXR hasta APIs REST en Express.',
    diagramPreset: 'event-loop',
    diagramNodes: ['UI Eventos', 'Async / Fetch', 'Express API'],
    connectsWith: ['react', 'nodejs', 'react-native', 'framer-motion', 'gemini-ai'],
    whatCanBeBuilt: 'Aplicaciones web Full Stack, APIs REST en tiempo real, tours 3D WebXR, apps móviles y asistentes con Gemini IA',
    relatedProjectIds: ['kinalvr', 'gastroflow', 'nexusbank', 'bloodlink'],
    audioSrc: '/audio/tech/javascript.mp3',
  },
  {
    id: 'python',
    slug: 'python',
    name: 'Python',
    category: 'lenguajes',
    accentColor: '#38BDF8',
    tagline: 'Automatización, ERP Odoo y pipelines de datos',
    whatItIsFor:
      'Desarrollar rápidamente lógica de negocio limpia, módulos ERP sobre Odoo y scripts de automatización multimedia y de datos.',
    whenToUse:
      'Cuando buscas velocidad de desarrollo legible, extensiones para Odoo ERP, automatización con FFmpeg o procesamiento de datos.',
    whatIKnow: [
      'Modelos ORM, herencia de vistas y reglas de negocio personalizadas en Odoo para MotoGarage',
      'Scripts de automatización, generación de audio neural TTS y masterización FFmpeg',
      'Estructuras limpias, consumo HTTP e integración de servicios en contenedores Linux',
    ],
    spokenScript:
      'Python destaca por su sintaxis clara, automatización y desarrollo de módulos empresariales. Úsalo para acelerar entregas en ERP, backend o pipelines de datos. Byron lo utiliza en Odoo para MotoGarage y en herramientas de automatización.',
    diagramPreset: 'pipeline-flow',
    diagramNodes: ['Modelo Odoo', 'Lógica Python', 'PostgreSQL'],
    connectsWith: ['odoo', 'postgresql', 'docker', 'gemini-ai'],
    whatCanBeBuilt: 'Módulos ERP Odoo para empresas y talleres, pipelines multimedia TTS/FFmpeg y automatizaciones con IA Gemini',
    relatedProjectIds: ['motogarage'],
    audioSrc: '/audio/tech/python.mp3',
  },
  {
    id: 'sql',
    slug: 'sql',
    name: 'SQL',
    category: 'lenguajes',
    accentColor: '#22C55E',
    tagline: 'Consultas relacionales y garantías ACID',
    whatItIsFor:
      'Definir esquemas normalizados, llaves foráneas y transacciones seguras donde ningún centavo ni registro crítico puede quedar inconsistente.',
    whenToUse:
      'Siempre que tus datos tengan relaciones estrictas, reportes financieros o transacciones que exijan atomicidad y consistencia.',
    whatIKnow: [
      'Modelado relacional normalizado, joins complejos, índices y restricciones de integridad',
      'Transacciones ACID y control de saldos bancarios implementados en NexusBank',
      'Administración y respaldo de esquemas en PostgreSQL y MySQL',
    ],
    spokenScript:
      'SQL permite modelar datos relacionales con precisión y transacciones seguras. Úsalo cuando la consistencia financiera o operativa es crítica. Byron implementa joins, llaves foráneas y operaciones ACID en NexusBank y sistemas de escritorio.',
    diagramPreset: 'relational-grid',
    diagramNodes: ['BEGIN TX', 'Saldo / Join', 'COMMIT ACID'],
    connectsWith: ['postgresql', 'mysql', 'odoo', 'nodejs'],
    whatCanBeBuilt: 'Bancos transaccionales ACID, facturación e inventarios seguros, auditorías y reportes analíticos',
    relatedProjectIds: ['nexusbank', 'motogarage', 'expokinal'],
    audioSrc: '/audio/tech/sql.mp3',
  },
  {
    id: 'html-css',
    slug: 'html-css',
    name: 'HTML5 & CSS3',
    category: 'lenguajes',
    accentColor: '#DC2626',
    tagline: 'Semántica, arquitectura Grid/Flex y diseño responsivo',
    whatItIsFor:
      'Estructurar contenido accesible en el DOM y construir layouts responsivos de alta precisión sin depender de cajas pesadas.',
    whenToUse:
      'En cada proyecto web donde importen el posicionamiento semántico, el rendimiento nativo, la accesibilidad y el control visual milimétrico.',
    whatIKnow: [
      'HTML5 semántico, regiones accesibles y jerarquía clara de encabezados',
      'CSS Grid, Flexbox, clip-path geométrico y animaciones eficientes con GPU',
      'Diseño responsivo mobile-first validado desde SHOESKI hasta su portafolio actual',
    ],
    spokenScript:
      'HTML5 y CSS3 son los cimientos de toda web rápida y accesible. Úsalos para estructurar el documento con semántica y controlar Grid, Flexbox y transiciones nativas. Byron cuida cada detalle visual desde SHOESKI hasta este portafolio.',
    diagramPreset: 'dom-cascade',
    diagramNodes: ['DOM Semántico', 'CSS Grid / Clip', 'Render 60fps'],
    connectsWith: ['tailwind', 'react', 'javascript', 'framer-motion'],
    whatCanBeBuilt: 'Tiendas e-commerce responsivas, portafolios interactivos, landing pages veloces y tableros accesibles',
    relatedProjectIds: ['shoeski', 'expokinal', 'gastroflow'],
    audioSrc: '/audio/tech/html-css.mp3',
  },

  // 02. FRONTEND & XR (4)
  {
    id: 'react',
    slug: 'react',
    name: 'React + Vite',
    category: 'frontend',
    accentColor: '#38BDF8',
    tagline: 'Componentes reutilizables y compilación instantánea',
    whatItIsFor:
      'Construir interfaces de usuario declarativas basadas en estado con recarga ultrarrápida en desarrollo y paquetes ligeros en producción.',
    whenToUse:
      'Cuando tu aplicación web tiene vistas dinámicas, paneles interactivos o múltiples flujos de usuario conectados a APIs.',
    whatIKnow: [
      'Hooks personalizados, formularios controlados, composición modular y estado compartido',
      'Integración directa con REST APIs, carga diferida con lazy/Suspense y Vitest',
      'Arquitectura frontend en KinalVR, GastroFlow, NexusBank, BloodLink y este portafolio',
    ],
    spokenScript:
      'React junto con Vite permite crear interfaces modulares que responden al instante sin recargar la página. Úsalo en aplicaciones web complejas y paneles. Es el motor principal de Byron en KinalVR, GastroFlow, NexusBank y BloodLink.',
    diagramPreset: 'component-tree',
    diagramNodes: ['Hooks / Estado', 'DOM Virtual', 'Bundle Vite'],
    connectsWith: ['tailwind', 'nodejs', 'remotion', 'gemini-ai'],
    whatCanBeBuilt: 'Dashboards empresariales, portales de pedidos y banca digital, y video reactivo en vivo',
    relatedProjectIds: ['kinalvr', 'gastroflow', 'nexusbank', 'bloodlink'],
    audioSrc: '/audio/tech/react.mp3',
  },
  {
    id: 'react-native',
    slug: 'react-native',
    name: 'React Native',
    category: 'frontend',
    accentColor: '#0EA5E9',
    tagline: 'Apps móviles multiplataforma desde código React',
    whatItIsFor:
      'Llevar aplicaciones conectadas a servicios REST hacia dispositivos Android e iOS compartiendo lógica en JavaScript y componentes nativos.',
    whenToUse:
      'Cuando necesitas presencia móvil nativa en dos plataformas con un solo equipo frontend que ya domina React.',
    whatIKnow: [
      'Navegación móvil entre pantallas, consumo seguro de tokens JWT y formularios táctiles',
      'Adaptación de componentes responsivos para pantallas pequeñas y red móvil',
      'Experiencia móvil en proyectos integrados durante Sexto Perito en Kinal',
    ],
    spokenScript:
      'React Native transforma conocimiento de React en aplicaciones móviles multiplataforma reales. Úsalo cuando quieras desplegar en Android e iOS con una sola base de código. Byron lo integró junto a sus clientes REST en Kinal.',
    diagramPreset: 'mobile-bridge',
    diagramNodes: ['Hilo JS', 'Puente Nativo', 'Android / iOS'],
    connectsWith: ['javascript', 'react', 'nodejs', 'jwt-auth'],
    whatCanBeBuilt: 'Apps móviles Android e iOS conectadas a APIs REST con login seguro JWT',
    relatedProjectIds: ['trayectoria'],
    audioSrc: '/audio/tech/react-native.mp3',
  },
  {
    id: 'tailwind',
    slug: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    accentColor: '#06B6D4',
    tagline: 'Sistema de diseño utility-first y tokens limpios',
    whatItIsFor:
      'Estilizar interfaces consistentes usando utilidades atómicas y tokens de tema sin inflar hojas CSS huérfanas.',
    whenToUse:
      'En aplicaciones basadas en componentes donde iterar tipografía, contraste y estados responsivos debe ser rápido y predecible.',
    whatIKnow: [
      'Configuración moderna de Tailwind v4 con directiva @theme y variables semánticas',
      'Contraste adaptativo entre capítulos oscuros y claros en un mismo documento',
      'Construcción ágil de tableros e interfaces en GastroFlow, NexusBank y Portafolio',
    ],
    spokenScript:
      'Tailwind CSS acelera el diseño manteniendo tokens estrictos de color, espaciado y tipografía. Úsalo con librerías de componentes para evitar estilos duplicados. Byron configura Tailwind v4 en sus interfaces más recientes.',
    diagramPreset: 'utility-tokens',
    diagramNodes: ['Tokens @theme', 'Estilos JIT', 'CSS Mínimo'],
    connectsWith: ['html-css', 'react', 'framer-motion'],
    whatCanBeBuilt: 'Sistemas de diseño consistentes con polaridad dual claro/oscuro y carga CSS mínima',
    relatedProjectIds: ['gastroflow', 'nexusbank', 'bloodlink', 'kinalvr'],
    audioSrc: '/audio/tech/tailwind.mp3',
  },
  {
    id: 'framer-motion',
    slug: 'framer-motion',
    name: 'Motion & WebXR',
    category: 'frontend',
    accentColor: '#A855F7',
    tagline: 'Coreografías fluidas y recorridos inmersivos 3D',
    whatItIsFor:
      'Dar ritmo físico a las transiciones de interfaz con Motion y renderizar entornos virtuales interactivos directo en el navegador mediante WebXR.',
    whenToUse:
      'Cuando la narrativa visual mejora la comprensión del usuario o necesitas tours 3D inmersivos sin instalar ejecutables externos.',
    whatIKnow: [
      'Transiciones por capítulo con soporte estricto a prefers-reduced-motion',
      'Escenas 3D, cámaras interactivas y telemetría WebXR aplicadas en KinalVR',
      'Micro-interacciones fluidas sin sacrificar el rendimiento de Render',
    ],
    spokenScript:
      'Framer Motion y WebXR convierten interfaces estáticas en experiencias vivas e inmersivas dentro del navegador. Úsalos para guiar la atención con física natural o recorridos 3D, tal como Byron construyó en KinalVR.',
    diagramPreset: 'spatial-motion',
    diagramNodes: ['Motor GPU', 'Escena WebXR', 'Acceso Fluido'],
    connectsWith: ['react', 'javascript', 'html-css'],
    whatCanBeBuilt: 'Recorridos virtuales 3D en navegador WebXR y transiciones fluidas orientadas a historia',
    relatedProjectIds: ['kinalvr'],
    audioSrc: '/audio/tech/framer-motion.mp3',
  },

  // 03. BACKEND & ERP (4)
  {
    id: 'nodejs',
    slug: 'nodejs',
    name: 'Node.js + Express',
    category: 'backend',
    accentColor: '#22C55E',
    tagline: 'Servidores REST escalables y middlewares limpios',
    whatItIsFor:
      'Crear servidores backend ligeros y rápidos en JavaScript con rutas REST, validación de entrada, carga de archivos y autenticación.',
    whenToUse:
      'Cuando necesitas APIs rápidas de entrada y salida intensiva, integración directa con SPAs React y despliegue continuo en contenedores o Render.',
    whatIKnow: [
      'Arquitectura modular de rutas, controladores, modelos y middlewares en Express 4/5',
      'Seguridad con bcrypt, validación de payloads, roles y manejadores de error globales',
      'Servidores en producción para KinalVR, GastroFlow, NexusBank y BloodLink',
    ],
    spokenScript:
      'Node.js con Express es ideal para construir APIs REST veloces y escalables. Úsalo en aplicaciones conectadas con React y despliegues ligeros. Byron estructura controladores, rutas y middlewares seguros en cuatro de sus siete proyectos.',
    diagramPreset: 'api-pipeline',
    diagramNodes: ['Router HTTP', 'Guardia JWT', 'Controlador'],
    connectsWith: ['javascript', 'mongodb', 'postgresql', 'jwt-auth', 'gemini-ai'],
    whatCanBeBuilt: 'Backends REST con control de roles, pasarelas hacia Gemini IA y servidores Docker en la nube',
    relatedProjectIds: ['kinalvr', 'gastroflow', 'nexusbank', 'bloodlink'],
    audioSrc: '/audio/tech/nodejs.mp3',
  },
  {
    id: 'java-ee',
    slug: 'java-ee',
    name: 'Java EE / Jakarta',
    category: 'backend',
    accentColor: '#EA580C',
    tagline: 'Arquitectura web multicapa y Servlets corporativos',
    whatItIsFor:
      'Construir aplicaciones web del lado del servidor bajo estándares corporativos Java con controladores, filtros HTTP y vistas JSP.',
    whenToUse:
      'En entornos bancarios o institucionales basados en JVM que requieren estabilidad a largo plazo y estándares Jakarta EE.',
    whatIKnow: [
      'Servlets, páginas JSP con JSTL y separación estricta entre DAO, modelo y vista',
      'Conexión segura con bases de datos MySQL y administración de sesiones HTTP',
      'Base sólida adquirida en proyectos empresariales de Quinto Perito en Kinal',
    ],
    spokenScript:
      'Java EE y Jakarta estandarizan aplicaciones web corporativas sobre la máquina virtual de Java. Úsalo en sistemas institucionales robustos. Byron lo dominó con Servlets, JSP y patrones DAO durante su formación en Kinal.',
    diagramPreset: 'mvc-enterprise',
    diagramNodes: ['Servlet HTTP', 'Capa DAO', 'Vista JSP'],
    connectsWith: ['java', 'mysql', 'sql'],
    whatCanBeBuilt: 'Portales administrativos en JVM, módulos DAO transaccionales y sistemas web institucionales',
    relatedProjectIds: ['expokinal'],
    audioSrc: '/audio/tech/java-ee.mp3',
  },
  {
    id: 'javafx',
    slug: 'javafx',
    name: 'JavaFX',
    category: 'backend',
    accentColor: '#F97316',
    tagline: 'Clientes de escritorio nativos con FXML y MVC',
    whatItIsFor:
      'Desarrollar aplicaciones de escritorio rápidas con interfaz gráfica rica, validaciones locales y comunicación directa a base de datos.',
    whenToUse:
      'Para puntos de venta locales, herramientas administrativas internas o software escolar que corre sin navegador.',
    whatIKnow: [
      'Diseño de interfaces declarativas en FXML con SceneBuilder y hojas CSS propias',
      'Enlace de tablas interactivas ObservableList con consultas JDBC preparadas',
      'Controladores MVC limpios desarrollados en el proyecto ExpoKinal',
    ],
    spokenScript:
      'JavaFX permite crear aplicaciones de escritorio modernas usando vistas FXML y controladores Java limpios. Úsalo en puntos de venta o sistemas internos locales, tal como Byron implementó en su proyecto ExpoKinal.',
    diagramPreset: 'desktop-mvc',
    diagramNodes: ['Vista FXML', 'Controlador', 'Pool JDBC'],
    connectsWith: ['java', 'mysql', 'sql'],
    whatCanBeBuilt: 'Puntos de venta de caja, software administrativo de escritorio e inventarios con JDBC',
    relatedProjectIds: ['expokinal'],
    audioSrc: '/audio/tech/javafx.mp3',
  },
  {
    id: 'odoo',
    slug: 'odoo',
    name: 'Odoo ERP',
    category: 'backend',
    accentColor: '#8B5CF6',
    tagline: 'Módulos empresariales en Python, ORM y talleres',
    whatItIsFor:
      'Extender un ERP completo con módulos propios para inventario, facturación, órdenes de servicio y flujos operativos empresariales.',
    whenToUse:
      'Cuando una empresa necesita gestionar órdenes reales, clientes e inventarios sobre una plataforma probada sin reinventar el núcleo ERP.',
    whatIKnow: [
      'Creación de módulos propios con modelos Odoo ORM, vistas Kanban, árbol y formulario',
      'Reglas de seguridad por grupos de usuarios y lógica computada en Python',
      'Implementación completa del sistema de taller mecánico MotoGarage sobre Docker',
    ],
    spokenScript:
      'Odoo ERP unifica inventarios, facturación y operaciones empresariales bajo Python. Úsalo cuando necesites software de gestión real adaptable a empresas. Byron construyó el módulo MotoGarage integrando flujos de taller y Kanban.',
    diagramPreset: 'erp-modules',
    diagramNodes: ['Módulo Custom', 'Odoo ORM', 'Vistas Kanban'],
    connectsWith: ['python', 'postgresql', 'docker'],
    whatCanBeBuilt: 'Sistemas de taller Kanban, inventarios empresariales, facturación y CRMs a la medida',
    relatedProjectIds: ['motogarage'],
    audioSrc: '/audio/tech/odoo.mp3',
  },

  // 04. DATOS & SEGURIDAD (4)
  {
    id: 'postgresql',
    slug: 'postgresql',
    name: 'PostgreSQL',
    category: 'datos',
    accentColor: '#38BDF8',
    tagline: 'Motor relacional avanzado y transacciones ACID',
    whatItIsFor:
      'Almacenar datos críticos con soporte robusto de transacciones concurrentes, tipos avanzados, integridad referencial y alto rendimiento.',
    whenToUse:
      'En sistemas financieros, plataformas ERP como Odoo y cualquier API donde la consistencia estricta no sea negociable.',
    whatIKnow: [
      'Diseño de esquemas normalizados, restricciones CHECK, llaves foráneas e índices',
      'Transacciones atómicas para transferencias y cuentas en NexusBank',
      'Persistencia principal tanto para MotoGarage en Odoo como para servicios Node',
    ],
    spokenScript:
      'PostgreSQL es uno de los motores SQL más confiables del mundo. Úsalo en sistemas financieros, ERPs y datos con alta exigencia ACID. Byron lo implementa como núcleo en NexusBank y en su arquitectura Docker de MotoGarage.',
    diagramPreset: 'relational-grid',
    diagramNodes: ['Esquema SQL', 'Bloqueo MVCC', 'Respaldo'],
    connectsWith: ['sql', 'odoo', 'nodejs', 'docker'],
    whatCanBeBuilt: 'Motores bancarios concurrentes, bases de datos ERP Odoo y auditoría financiera ACID',
    relatedProjectIds: ['nexusbank', 'motogarage'],
    audioSrc: '/audio/tech/postgresql.mp3',
  },
  {
    id: 'mysql',
    slug: 'mysql',
    name: 'MySQL / MariaDB',
    category: 'datos',
    accentColor: '#0284C7',
    tagline: 'Relacional veloz para aplicaciones web y escritorio',
    whatItIsFor:
      'Gestionar bases de datos relacionales confiables y ligeras con excelente integración en ecosistemas Java y servidores web.',
    whenToUse:
      'En proyectos web clásicos, aplicaciones JavaFX con JDBC y sistemas que priorizan lectura rápida y administración sencilla.',
    whatIKnow: [
      'Creación de procedimientos almacenados, vistas SQL y relaciones uno a muchos',
      'Conectividad directa vía JDBC PreparedStatement evitando inyección SQL',
      'Base de datos empleada en ExpoKinal y múltiples laboratorios prácticos',
    ],
    spokenScript:
      'MySQL ofrece velocidad y simplicidad probada para sistemas web y de escritorio. Úsalo con conexiones preparadas en backends Java o Node para consultas rápidas. Byron lo dominó desde sus primeros sistemas relacionales en Kinal.',
    diagramPreset: 'relational-grid',
    diagramNodes: ['Tablas SQL', 'PreparedStmt', 'ResultSet'],
    connectsWith: ['sql', 'java', 'javafx', 'java-ee'],
    whatCanBeBuilt: 'Registros académicos, inventarios de tienda JavaFX y aplicaciones web relacionales',
    relatedProjectIds: ['expokinal'],
    audioSrc: '/audio/tech/mysql.mp3',
  },
  {
    id: 'mongodb',
    slug: 'mongodb',
    name: 'MongoDB',
    category: 'datos',
    accentColor: '#16A34A',
    tagline: 'Documentos JSON flexibles y Mongoose ODM',
    whatItIsFor:
      'Persistir documentos JSON con esquemas ágiles cuando los pedidos, catálogos o metadatos cambian rápido junto a la aplicación.',
    whenToUse:
      'Cuando tus estructuras de datos son jerárquicas o evolutivas, como comandas de restaurantes, catálogos y perfiles en APIs Node.js.',
    whatIKnow: [
      'Definición de esquemas validados con Mongoose, populates y virtuals limpios',
      'Consultas de agregación y filtrado rápido para pedidos en GastroFlow',
      'Persistencia en la nube para KinalVR y gestión de donantes en BloodLink',
    ],
    spokenScript:
      'MongoDB almacena documentos flexibles tipo JSON ideales para iterar rápido junto a Node.js. Úsalo en catálogos dinámicos y pedidos web. Byron estructura esquemas seguros con Mongoose en GastroFlow, BloodLink y KinalVR.',
    diagramPreset: 'document-store',
    diagramNodes: ['Documento JSON', 'Esquema ODM', 'REST API'],
    connectsWith: ['nodejs', 'javascript', 'react', 'cloudinary'],
    whatCanBeBuilt: 'Catálogos gastronómicos, redes solidarias en tiempo real y APIs JSON con Mongoose',
    relatedProjectIds: ['gastroflow', 'kinalvr', 'bloodlink'],
    audioSrc: '/audio/tech/mongodb.mp3',
  },
  {
    id: 'jwt-auth',
    slug: 'jwt-auth',
    name: 'JWT & Seguridad',
    category: 'datos',
    accentColor: '#DC2626',
    tagline: 'Tokens firmados, RBAC y protección de rutas',
    whatItIsFor:
      'Autenticar usuarios entre cliente y servidor sin estado en memoria y restringir acciones sensibles según roles verificados.',
    whenToUse:
      'En toda API REST moderna, plataforma bancaria o app móvil donde cada petición deba validar identidad y permisos.',
    whatIKnow: [
      'Generación y verificación de JSON Web Tokens con expiración y hashing bcrypt',
      'Middlewares protect y control de acceso por perfil en Express',
      'Aislamiento de operaciones bancarias en NexusBank y paneles administrativos',
    ],
    spokenScript:
      'JWT protege las APIs modernas mediante tokens firmados criptográficamente sin mantener sesiones en memoria. Úsalo junto a hashing bcrypt y control por roles. Byron implementa esta capa de seguridad en NexusBank y sus backends REST.',
    diagramPreset: 'auth-tokens',
    diagramNodes: ['Hash bcrypt', 'Token Firmado', 'Control Rol'],
    connectsWith: ['nodejs', 'postman', 'postgresql', 'react'],
    whatCanBeBuilt: 'Inicio de sesión sin estado, permisos por rol (admin/cliente) y rutas bancarias protegidas',
    relatedProjectIds: ['nexusbank', 'gastroflow', 'bloodlink'],
    audioSrc: '/audio/tech/jwt-auth.mp3',
  },

  // 05. DEVOPS, IA & VIDEO (7)
  {
    id: 'git',
    slug: 'git',
    name: 'Git & GitHub',
    category: 'devops',
    accentColor: '#F1F5F9',
    tagline: 'Versionado atómico, ramas limpias y colaboración',
    whatItIsFor:
      'Registrar cada cambio técnico con trazabilidad exacta, aislar nuevas funcionalidades en ramas y colaborar sin sobrescribir trabajo.',
    whenToUse:
      'Desde el minuto uno de cualquier proyecto profesional, ya sea individual o en equipos de desarrollo ágil.',
    whatIKnow: [
      'Flujos con ramas feature, resolución limpia de conflictos y commits descriptivos',
      'Publicación y documentación de los siete proyectos reales en GitHub',
      'Despliegue continuo conectado hacia servicios en la nube como Render',
    ],
    spokenScript:
      'Git y GitHub permiten trabajar en equipo con historial auditable y ramas aisladas sin riesgo de perder código. Úsalos en cada proyecto desde el inicio. Byron mantiene todos sus repositorios documentados y listos para producción.',
    diagramPreset: 'branch-flow',
    diagramNodes: ['Rama Feature', 'Merge Limpio', 'Deploy Auto'],
    connectsWith: ['docker', 'react', 'nodejs', 'python'],
    whatCanBeBuilt: 'Trabajo en equipo con Pull Requests, despliegues continuos y control seguro de entregas',
    relatedProjectIds: ['kinalvr', 'motogarage', 'nexusbank', 'shoeski'],
    audioSrc: '/audio/tech/git.mp3',
  },
  {
    id: 'docker',
    slug: 'docker',
    name: 'Docker',
    category: 'devops',
    accentColor: '#2563EB',
    tagline: 'Entornos reproducibles multi-contenedor',
    whatItIsFor:
      'Empaquetar aplicaciones, dependencias y bases de datos en contenedores aislados para que corran idéntico en desarrollo y producción.',
    whenToUse:
      'Cuando despliegas servidores complejos como Odoo más PostgreSQL o aplicaciones Express listas para nube con Dockerfile.',
    whatIKnow: [
      'Dockerfiles optimizados en Node Alpine y orquestación multi-servicio con Docker Compose',
      'Despliegue contenerizado del ecosistema Odoo + PostgreSQL en MotoGarage',
      'Portabilidad garantizada del propio portafolio Full Stack con Express 5',
    ],
    spokenScript:
      'Docker elimina el clásico en mi máquina sí funciona empaquetando aplicación y dependencias en contenedores reproducibles. Úsalo para orquestar servicios o desplegar en la nube. Byron dockerizó Odoo en MotoGarage y este mismo portafolio.',
    diagramPreset: 'container-stack',
    diagramNodes: ['Dockerfile', 'Red Compose', 'Nube Alpine'],
    connectsWith: ['odoo', 'postgresql', 'nodejs', 'git'],
    whatCanBeBuilt: 'Stacks ERP multi-contenedor y despliegues portátiles en Render/Cloud con cero conflictos',
    relatedProjectIds: ['motogarage', 'portafolio'],
    audioSrc: '/audio/tech/docker.mp3',
  },
  {
    id: 'postman',
    slug: 'postman',
    name: 'Postman & REST',
    category: 'devops',
    accentColor: '#EA580C',
    tagline: 'Pruebas de contratos HTTP, headers y payloads',
    whatItIsFor:
      'Validar endpoints, cabeceras Bearer, códigos de estado y contratos JSON antes de conectar la interfaz frontend.',
    whenToUse:
      'Durante el diseño y depuración de cualquier API REST para detectar errores de autorización o formato antes de tiempo.',
    whatIKnow: [
      'Colecciones organizadas por módulo con variables de entorno local y producción',
      'Pruebas de flujos completos de inicio de sesión JWT, roles y manejo de errores 4xx/5xx',
      'Verificación continua de endpoints para NexusBank, GastroFlow y BloodLink',
    ],
    spokenScript:
      'Postman permite probar cada endpoint HTTP, token y payload JSON antes de conectar la pantalla React. Úsalo para validar contratos y depurar APIs rápidamente. Byron organiza colecciones completas desde Quinto Perito en Kinal.',
    diagramPreset: 'http-inspector',
    diagramNodes: ['POST /auth', 'Token Bearer', '200 JSON OK'],
    connectsWith: ['nodejs', 'jwt-auth', 'gemini-ai'],
    whatCanBeBuilt: 'Documentación viva de endpoints, pruebas de seguridad Bearer y contratos JSON confiables',
    relatedProjectIds: ['nexusbank', 'gastroflow', 'bloodlink'],
    audioSrc: '/audio/tech/postman.mp3',
  },
  {
    id: 'cisco-ccna',
    slug: 'cisco-ccna',
    name: 'Cisco CCNA',
    category: 'devops',
    accentColor: '#0EA5E9',
    tagline: 'Fundamentos de switching, routing y subredes IP',
    whatItIsFor:
      'Comprender cómo viajan los paquetes TCP/IP a nivel de red, direccionamiento IPv4, VLANs y reglas de conectividad entre servidores.',
    whenToUse:
      'Al diagnosticar latencias, configurar cortafuegos, puertos de contenedores Docker o desplegar servicios en red.',
    whatIKnow: [
      'Subnetting IPv4, modelo OSI, TCP/IP y configuración práctica de VLANs y rutas',
      'Diagnóstico de conectividad de red, DNS y exposición segura de puertos',
      'Formación certificable Cisco CCNA integrada en el pensum técnico de Kinal',
    ],
    spokenScript:
      'La formación Cisco CCNA brinda bases sólidas sobre TCP/IP, subredes, VLANs y enrutamiento de paquetes. Úsala para diagnosticar despliegues en red y configurar servidores con criterio técnico. Byron cursó esta ruta dentro de Kinal.',
    diagramPreset: 'packet-routing',
    diagramNodes: ['Subredes IP', 'Switch VLAN', 'Puertos TCP'],
    connectsWith: ['docker', 'nodejs', 'postgresql'],
    whatCanBeBuilt: 'Redes segmentadas VLAN, túneles inversos seguros y diagnóstico de servidores TCP/HTTP',
    relatedProjectIds: ['trayectoria'],
    audioSrc: '/audio/tech/cisco-ccna.mp3',
  },
  {
    id: 'cloudinary',
    slug: 'cloudinary',
    name: 'Cloudinary & Media',
    category: 'devops',
    accentColor: '#6366F1',
    tagline: 'Optimización CDN de imágenes y carga segura',
    whatItIsFor:
      'Almacenar, transformar a WebP y servir imágenes de usuarios desde un CDN global sin saturar la base de datos ni el disco del servidor.',
    whenToUse:
      'En plataformas web que reciben fotos de productos, platillos o perfiles y necesitan tiempos de carga mínimos.',
    whatIKnow: [
      'Flujos de subida desde Express mediante streams y URLs seguras firmadas',
      'Compresión automática y formatos WebP adaptativos para mantener carga veloz',
      'Gestión multimedia aplicada en catálogos reales como GastroFlow y BloodLink',
    ],
    spokenScript:
      'Cloudinary desacopla las imágenes de tu servidor optimizando peso y entrega global en WebP mediante CDN. Úsalo cuando tu app suba catálogos o avatares desde React y Express, tal como Byron integró en sus plataformas web.',
    diagramPreset: 'cdn-pipeline',
    diagramNodes: ['Subida Stream', 'Compresión WebP', 'CDN Rápido'],
    connectsWith: ['nodejs', 'react', 'mongodb'],
    whatCanBeBuilt: 'Galerías WebP veloces desde CDN y subidas seguras de platillos, perfiles o catálogos',
    relatedProjectIds: ['gastroflow', 'bloodlink'],
    audioSrc: '/audio/tech/cloudinary.mp3',
  },
  {
    id: 'remotion',
    slug: 'remotion',
    name: 'Remotion & Video',
    category: 'devops',
    accentColor: '#DC2626',
    tagline: 'Video programático en React sincronizado con audio',
    whatItIsFor:
      'Programar videos y animaciones deterministas por fotograma directamente con código React, SVG, voz neuronal y subtítulos sincronizados.',
    whenToUse:
      'Cuando necesitas explicaciones técnicas dinámicas, videos automatizados por datos o reproductores interactivos dentro de una web.',
    whatIKnow: [
      'Composiciones @remotion/player en tiempo real y renders MP4 con FFmpeg a -14 LUFS',
      'Sincronización de habla y subtítulos por palabra desde JSON generado por script',
      'Tecnología que impulsa tanto el reel de presentación como las 27 demos de este Tech Lab',
    ],
    spokenScript:
      'Remotion convierte código React y trazos SVG en videos reales sincronizados cuadro por cuadro con voz neuronal. Úsalo para generar explicaciones dinámicas o video automatizado: es literalmente la ingeniería detrás de este laboratorio.',
    diagramPreset: 'frame-timeline',
    diagramNodes: ['Cuadros 0..N', 'React + SVG', 'TTS + FFmpeg'],
    connectsWith: ['react', 'gemini-ai', 'ffmpeg', 'edge-tts', 'whisper-sync', 'javascript'],
    whatCanBeBuilt: 'Reels automatizados por código, reproductores explicativos en vivo y cápsulas educativas con subtítulos',
    relatedProjectIds: ['portafolio'],
    audioSrc: '/audio/tech/remotion.mp3',
  },
  {
    id: 'gemini-ai',
    slug: 'gemini-ai',
    name: 'Gemini IA',
    category: 'devops',
    accentColor: '#38BDF8',
    tagline: 'IA multimodal de Google integrada por API y código',
    whatItIsFor:
      'Integrar inteligencia artificial multimodal de Google Gemini en aplicaciones web, guiones técnicos estructurados, análisis documental y respuestas JSON deterministas.',
    whenToUse:
      'Cuando tu aplicación necesita razonamiento en lenguaje natural, asistentes contextuales, clasificación inteligente de datos o generación de guiones conectados al pipeline de video.',
    whatIKnow: [
      'Diseño de prompts estructurados, salidas JSON deterministas y flujos multimodales texto e imagen',
      'Integración de la API de Gemini junto a backends Node.js/Express y scripts Python',
      'Generación y revisión técnica de guiones, metadatos y contenido en video junto a Remotion',
    ],
    spokenScript:
      'Gemini IA integra inteligencia artificial multimodal de Google directamente en tus aplicaciones mediante API. Úsalo para crear asistentes inteligentes, analizar documentos o generar guiones estructurados en JSON. Byron lo conecta con Node.js, Python y su fábrica de videos con Remotion.',
    diagramPreset: 'pipeline-flow',
    diagramNodes: ['Prompt / Imagen', 'API Gemini IA', 'JSON / Video'],
    connectsWith: ['nodejs', 'python', 'react', 'remotion', 'edge-tts'],
    whatCanBeBuilt: 'Asistentes inteligentes para aplicaciones web, clasificación automática de datos y guiones técnicos para video con IA',
    relatedProjectIds: ['portafolio'],
    audioSrc: '/audio/tech/gemini-ai.mp3',
  },
  {
    id: 'ffmpeg',
    slug: 'ffmpeg',
    name: 'FFmpeg',
    category: 'devops',
    accentColor: '#22C55E',
    tagline: 'Masterización de audio -14 LUFS y transcodificación de video',
    whatItIsFor:
      'Procesar señales de audio y video por CLI: eliminar silencios muertos, ecualizar voz, normalizar volumen a -14 LUFS y comprimir MP4 o WebP optimizados para web y redes.',
    whenToUse:
      'Siempre que necesites nivelar locuciones antes de sincronizarlas, generar clips H.264 compatibles en todo navegador o reducir peso de capturas sin perder claridad.',
    whatIKnow: [
      'Cadenas de filtros con silenceremove calibrado a 0.32s, ecualización vocal y loudnorm único a -14 LUFS',
      'Transcodificación libx264 con pixel format yuv420p y faststart para streaming inmediato en web',
      'Automatización por script Python con imageio-ffmpeg en el pipeline de Remotion',
    ],
    spokenScript:
      'FFmpeg es el motor multimedia que automatiza masterización de audio y compresión de video desde consola o scripts. Úsalo para recortar silencios, normalizar la voz a menos catorce LUFS y exportar MP4 ligeros y universales en producción.',
    diagramPreset: 'pipeline-flow',
    diagramNodes: ['Silenceremove 0.32s', 'Loudnorm -14 LUFS', 'MP4 H.264 / Web'],
    connectsWith: ['remotion', 'edge-tts', 'whisper-sync', 'python'],
    whatCanBeBuilt: 'Audio con volumen profesional de estudio (-14 LUFS), clips H.264 optimizados y conversión masiva a WebP',
    relatedProjectIds: ['portafolio'],
    audioSrc: '/audio/tech/ffmpeg.mp3',
  },
  {
    id: 'edge-tts',
    slug: 'edge-tts',
    name: 'Edge-TTS',
    category: 'devops',
    accentColor: '#06B6D4',
    tagline: 'Locución neuronal en español automatizada por código',
    whatItIsFor:
      'Sintetizar narraciones neuronales naturales y consistentes en español desde guiones generados con IA, controlando velocidad, tono y caché por segmento.',
    whenToUse:
      'Cuando necesitas generar docenas de locuciones reproducibles para explicadores interactivos, Shorts o interfaces accesibles sin regrabar manualmente cada cambio de texto.',
    whatIKnow: [
      'Síntesis neural en español con control de cadencia (+6% rate) y timbre (-2Hz pitch)',
      'Sistema de caché determinista por hash SHA-256 para regenerar únicamente escenas modificadas',
      'Integración directa desde Node.js y Python antes de pasar cada voz a masterización en FFmpeg',
    ],
    spokenScript:
      'Edge TTS transforma guiones escritos en código en locuciones neuronales claras en español con ajuste preciso de velocidad y tono. Úsalo junto a Gemini IA y FFmpeg para producir narraciones deterministas a escala, tal como las veintisiete pistas de este laboratorio.',
    diagramPreset: 'event-loop',
    diagramNodes: ['Guion / JSON', 'Voz Neural ES', 'Caché SHA-256'],
    connectsWith: ['gemini-ai', 'ffmpeg', 'whisper-sync', 'remotion', 'nodejs'],
    whatCanBeBuilt: 'Fábricas automáticas de locución para reels educativos, guías web y demos interactivas multitema',
    relatedProjectIds: ['portafolio'],
    audioSrc: '/audio/tech/edge-tts.mp3',
  },
  {
    id: 'whisper-sync',
    slug: 'whisper-sync',
    name: 'Whisper Sync',
    category: 'devops',
    accentColor: '#A855F7',
    tagline: 'Timestamps por palabra para lip-sync y subtítulos dinámicos',
    whatItIsFor:
      'Alinear la voz ya masterizada con el texto original para generar marcas de tiempo exactas por palabra, impulsando subtítulos karaoke y apertura bucal sincronizada.',
    whenToUse:
      'Justo después de masterizar el audio con FFmpeg, para evitar cualquier desfase acumulado entre audio, animaciones del personaje y subtítulos cuadro por cuadro.',
    whatIKnow: [
      'Extracción de timestamps por palabra tras silenceremove para garantizar cero desfase',
      'Mapeo a fotogramas @ 30fps en JSON para animar la boca de El Profesor Funko',
      'Sincronización de bloques de subtítulos de alto contraste en composiciones Remotion',
    ],
    spokenScript:
      'Whisper Sync alinea la pista de voz ya masterizada contra el guion para calcular el inicio y fin exacto de cada palabra. Úsalo después de FFmpeg para lograr sincronización labial y subtítulos dinámicos sin desfase cuadro por cuadro.',
    diagramPreset: 'frame-timeline',
    diagramNodes: ['Audio Master', 'Alineación Palabra', 'Lip-Sync + Karaoke'],
    connectsWith: ['edge-tts', 'ffmpeg', 'remotion', 'python', 'javascript'],
    whatCanBeBuilt: 'Subtítulos karaoke precisos al milisegundo y avatares 2D con lip-sync automatizado',
    relatedProjectIds: ['portafolio'],
    audioSrc: '/audio/tech/whisper-sync.mp3',
  },
];

export const getTechBySlug = (slug) =>
  TECH_ITEMS.find((item) => item.slug === slug) ?? TECH_ITEMS[0];
