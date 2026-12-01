export const TECH_CATEGORIES = [
  {
    id: 'lenguajes',
    index: '01',
    label: 'Lenguajes',
    description: 'Nucleo de logica, concurrencia, consulta relacional e interfaz web.',
  },
  {
    id: 'frontend',
    index: '02',
    label: 'Frontend & XR',
    description: 'Interfaces reactivas, aplicaciones moviles y escenas 3D en navegador.',
  },
  {
    id: 'backend',
    index: '03',
    label: 'Backend & ERP',
    description: 'APIs REST, reglas de negocio transaccionales y modulos empresariales.',
  },
  {
    id: 'datos',
    index: '04',
    label: 'Datos & Seguridad',
    description: 'Persistencia ACID, esquemas documentales y autenticacion sin estado.',
  },
  {
    id: 'devops',
    index: '05',
    label: 'DevOps & Video',
    description: 'Contenedores, control de versiones, redes y video programatico.',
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
      'Construir backends robustos, aplicaciones de escritorio tipadas y sistemas donde la integridad de tipos evita errores en tiempo de ejecucion.',
    whenToUse:
      'Cuando necesitas logica bancaria o empresarial compleja, contratos claros orientados a objetos o integracion con ecosistemas Java EE y JavaFX.',
    whatIKnow: [
      'Programacion orientada a objetos, patrones MVC, interfaces y manejo estricto de excepciones',
      'Aplicaciones de escritorio con JavaFX conectadas a MySQL mediante JDBC',
      'Servicios web con Java EE / Jakarta y Servlets en proyectos academicos de Kinal',
    ],
    spokenScript:
      'Java sirve para construir software empresarial robusto con tipado estricto. Usalo en sistemas complejos y servicios de larga vida. Byron lo domina en programacion orientada a objetos, JavaFX de escritorio y modulos web empresariales.',
    spokenSpeech:
      'Java sirve para construir software empresarial robusto con tipado estricto. Úsalo en sistemas complejos y servicios de larga vida. Byron lo domina en programación orientada a objetos, Java FX de escritorio y módulos web empresariales.',
    diagramPreset: 'oop-layers',
    diagramNodes: ['Entidades POO', 'Servicios MVC', 'JDBC / MySQL'],
    relatedProjectIds: ['expokinal'],
    audioSrc: '/audio/tech/java.mp3',
  },
  {
    id: 'javascript',
    slug: 'javascript',
    name: 'JavaScript',
    category: 'lenguajes',
    accentColor: '#EAB308',
    tagline: 'Asincronia Full Stack entre cliente y servidor',
    whatItIsFor:
      'Orquestar interactividad inmediata en el navegador, animaciones de interfaz y APIs asincronas no bloqueantes en Node.js con un mismo lenguaje.',
    whenToUse:
      'Cuando construyes aplicaciones web modernas en tiempo real, SPAs con React o servidores Express de alta concurrencia.',
    whatIKnow: [
      'ES6+, promesas, async/await, manipulacion declarativa de estado y consumo de APIs',
      'Desarrollo Full Stack unificado compartiendo validaciones entre React y Express',
      'Control de WebSockets y eventos en tiempo real aplicados en KinalVR y GastroFlow',
    ],
    spokenScript:
      'JavaScript impulsa tanto la interfaz interactiva en el navegador como el servidor con Node. Úsalo en aplicaciones web modernas y tiempo real. Byron lo aplica Full Stack desde React y WebXR hasta APIs REST en Express.',
    spokenSpeech:
      'JavaScript impulsa tanto la interfaz interactiva en el navegador como el servidor con Node. Úsalo en aplicaciones web modernas y tiempo real. Byron lo aplica Full Stack desde React y Web XR hasta APIs REST en Express.',
    diagramPreset: 'event-loop',
    diagramNodes: ['UI Eventos', 'Async / Fetch', 'Express API'],
    relatedProjectIds: ['kinalvr', 'gastroflow', 'nexusbank', 'bloodlink'],
    audioSrc: '/audio/tech/javascript.mp3',
  },
  {
    id: 'python',
    slug: 'python',
    name: 'Python',
    category: 'lenguajes',
    accentColor: '#38BDF8',
    tagline: 'Automatizacion, ERP Odoo y pipelines de datos',
    whatItIsFor:
      'Desarrollar rapidamente logica de negocio limpia, modulos ERP sobre Odoo y scripts de automatizacion multimedia y de datos.',
    whenToUse:
      'Cuando buscas velocidad de desarrollo legible, extensiones para Odoo ERP, automatizacion con FFmpeg o procesamiento de datos.',
    whatIKnow: [
      'Modelos ORM, herencia de vistas y reglas de negocio personalizadas en Odoo para MotoGarage',
      'Scripts de automatizacion, generacion de audio neural TTS y masterizacion FFmpeg',
      'Estructuras limpias, consumo HTTP e integracion de servicios en contenedores Linux',
    ],
    spokenScript:
      'Python destaca por su sintaxis clara, automatizacion y desarrollo de modulos empresariales. Usalo para acelerar entregas en ERP, backend o pipelines de datos. Byron lo utiliza en Odoo para MotoGarage y en herramientas de automatizacion.',
    spokenSpeech:
      'Python destaca por su sintaxis clara, automatización y desarrollo de módulos empresariales. Úsalo para acelerar entregas en ERP, backend o pipelines de datos. Byron lo utiliza en Odoo para MotoGarage y en herramientas de automatización.',
    diagramPreset: 'pipeline-flow',
    diagramNodes: ['Modelo Odoo', 'Logica Python', 'PostgreSQL'],
    relatedProjectIds: ['motogarage'],
    audioSrc: '/audio/tech/python.mp3',
  },
  {
    id: 'sql',
    slug: 'sql',
    name: 'SQL',
    category: 'lenguajes',
    accentColor: '#22C55E',
    tagline: 'Consultas relacionales y garantias ACID',
    whatItIsFor:
      'Definir esquemas normalizados, llaves foraneas y transacciones seguras donde ningun centavo ni registro critico puede quedar inconsistente.',
    whenToUse:
      'Siempre que tus datos tengan relaciones estrictas, reportes financieros o transacciones que exijan atomicidad y consistencia.',
    whatIKnow: [
      'Modelado relacional normalizado, joins complejos, indices y constraints de integridad',
      'Transacciones ACID y control de saldos bancarios implementados en NexusBank',
      'Administracion y respaldo de esquemas en PostgreSQL y MySQL',
    ],
    spokenScript:
      'SQL permite modelar datos relacionales con precision y transacciones seguras. Usalo cuando la consistencia financiera o operativa es critica. Byron implementa joins, llaves foraneas y operaciones ACID en NexusBank y sistemas de escritorio.',
    spokenSpeech:
      'SQL permite modelar datos relacionales con precisión y transacciones seguras. Úsalo cuando la consistencia financiera o operativa es crítica. Byron implementa joins, llaves foráneas y operaciones ACID en NexusBank y sistemas de escritorio.',
    diagramPreset: 'relational-grid',
    diagramNodes: ['BEGIN TX', 'Saldo / Join', 'COMMIT ACID'],
    relatedProjectIds: ['nexusbank', 'motogarage', 'expokinal'],
    audioSrc: '/audio/tech/sql.mp3',
  },
  {
    id: 'html-css',
    slug: 'html-css',
    name: 'HTML5 & CSS3',
    category: 'lenguajes',
    accentColor: '#DC2626',
    tagline: 'Semantica, arquitectura Grid/Flex y diseño responsivo',
    whatItIsFor:
      'Estructurar contenido accesible en el DOM y construir layouts responsivos de alta precision sin depender de cajas pesadas.',
    whenToUse:
      'En cada proyecto web donde importen el posicionamiento semantico, el rendimiento nativo, la accesibilidad y el control visual milimetrico.',
    whatIKnow: [
      'HTML5 semantico, landmarks accesibles y jerarquia clara de encabezados',
      'CSS Grid, Flexbox, clip-path geometrico y animaciones eficientes con GPU',
      'Diseño responsivo mobile-first validado desde SHOESKI hasta su portafolio actual',
    ],
    spokenScript:
      'HTML5 y CSS3 son los cimientos de toda web rapida y accesible. Usalos para estructurar el documento con semantica y controlar Grid, Flexbox y transiciones nativas. Byron cuida cada detalle visual desde SHOESKI hasta este portafolio.',
    spokenSpeech:
      'HTML5 y CSS3 son los cimientos de toda web rápida y accesible. Úsalos para estructurar el documento con semántica y controlar Grid, Flexbox y transiciones nativas. Byron cuida cada detalle visual desde Shoeski hasta este portafolio.',
    diagramPreset: 'dom-cascade',
    diagramNodes: ['DOM Semantico', 'CSS Grid / Clip', 'Render 60fps'],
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
    tagline: 'Componentes reutilizables y bundling instantaneo',
    whatItIsFor:
      'Construir interfaces de usuario declarativas basadas en estado con recarga ultrarrapida en desarrollo y bundles ligeros en produccion.',
    whenToUse:
      'Cuando tu aplicacion web tiene vistas dinamicas, paneles interactivos o multiples flujos de usuario conectados a APIs.',
    whatIKnow: [
      'Hooks personalizados, formularios controlados, enrutamiento protegido y estado compartido',
      'Integracion directa con REST APIs, carga diferida con lazy/Suspense y Vitest',
      'Arquitectura frontend en KinalVR, GastroFlow, NexusBank, BloodLink y este portafolio',
    ],
    spokenScript:
      'React junto con Vite permite crear interfaces modulares que responden al instante sin recargar la pagina. Usalo en SPAs complejas y dashboards. Es el motor principal de Byron en Kinal VR, GastroFlow, NexusBank y BloodLink.',
    spokenSpeech:
      'React junto con Vite permite crear interfaces modulares que responden al instante sin recargar la página. Úsalo en aplicaciones web complejas y dashboards. Es el motor principal de Byron en Kinal VR, GastroFlow, NexusBank y BloodLink.',
    diagramPreset: 'component-tree',
    diagramNodes: ['State / Hooks', 'Virtual DOM', 'Vite Bundle'],
    relatedProjectIds: ['kinalvr', 'gastroflow', 'nexusbank', 'bloodlink'],
    audioSrc: '/audio/tech/react.mp3',
  },
  {
    id: 'react-native',
    slug: 'react-native',
    name: 'React Native',
    category: 'frontend',
    accentColor: '#0EA5E9',
    tagline: 'Apps moviles multiplataforma desde codigo React',
    whatItIsFor:
      'Llevar aplicaciones conectadas a servicios REST hacia dispositivos Android e iOS compartiendo logica en JavaScript y componentes nativos.',
    whenToUse:
      'Cuando necesitas presencia movil nativa en dos plataformas con un solo equipo frontend que ya domina React.',
    whatIKnow: [
      'Navegacion movil entre pantallas, consumo seguro de tokens JWT y formularios tactiles',
      'Adaptacion de componentes responsivos para pantallas pequeñas y red movil',
      'Experiencia movil en proyectos integrados durante Sexto Perito en Kinal',
    ],
    spokenScript:
      'React Native transforma conocimiento de React en aplicaciones moviles multiplataforma reales. Usalo cuando quieras desplegar en Android e iOS con una sola base de codigo. Byron lo integro junto a sus clientes REST en Kinal.',
    spokenSpeech:
      'React Native transforma conocimiento de React en aplicaciones móviles multiplataforma reales. Úsalo cuando quieras desplegar en Android e iOS con una sola base de código. Byron lo integró junto a sus clientes REST en Kinal.',
    diagramPreset: 'mobile-bridge',
    diagramNodes: ['JS Thread', 'Native Bridge', 'Android / iOS'],
    relatedProjectIds: ['kinalvr', 'bloodlink'],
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
      'Estilizar interfaces consistentes usando utilidades atomicas y tokens de tema sin inflar hojas CSS huerfanas.',
    whenToUse:
      'En aplicaciones basadas en componentes donde iterar tipografia, contraste y estados responsivos debe ser rapido y predecible.',
    whatIKnow: [
      'Configuracion moderna de Tailwind v4 con tema @theme y variables semanticas',
      'Contraste adaptativo entre capitulos oscuros y claros en un mismo documento',
      'Construccion agil de tableros e interfaces en GastroFlow, NexusBank y Portafolio',
    ],
    spokenScript:
      'Tailwind CSS acelera el diseño manteniendo tokens estrictos de color, espaciado y tipografia. Usalo con librerias de componentes para evitar estilos duplicados. Byron configura Tailwind v4 en sus interfaces mas recientes.',
    spokenSpeech:
      'Tailwind CSS acelera el diseño manteniendo tokens estrictos de color, espaciado y tipografía. Úsalo con librerías de componentes para evitar estilos duplicados. Byron configura Tailwind versión cuatro en sus interfaces más recientes.',
    diagramPreset: 'utility-tokens',
    diagramNodes: ['@theme Tokens', 'Purge JIT', 'CSS Minimo'],
    relatedProjectIds: ['gastroflow', 'nexusbank', 'bloodlink', 'kinalvr'],
    audioSrc: '/audio/tech/tailwind.mp3',
  },
  {
    id: 'framer-motion',
    slug: 'framer-motion',
    name: 'Motion & WebXR',
    category: 'frontend',
    accentColor: '#A855F7',
    tagline: 'Coreografias fluidas y recorridos inmersivos 3D',
    whatItIsFor:
      'Dar ritmo fisico a las transiciones de interfaz con Motion y renderizar entornos virtuales interactivos directo en el navegador mediante WebXR.',
    whenToUse:
      'Cuando la narrativa visual mejora la comprension del usuario o necesitas tours 3D inmersivos sin instalar ejecutables externos.',
    whatIKnow: [
      'Transiciones por capitulo con soporte estricto a prefers-reduced-motion',
      'Escenas 3D, camaras interactivas y telemetria WebXR aplicadas en KinalVR',
      'Micro-interacciones sincronizadas al scroll sin sacrificar el rendimiento de Render',
    ],
    spokenScript:
      'Framer Motion y WebXR convierten interfaces estaticas en experiencias vivas e inmersivas dentro del navegador. Usalos para guiar la atencion con fisica natural o recorridos 3D, tal como Byron construyo en KinalVR.',
    spokenSpeech:
      'Framer Motion y Web XR convierten interfaces estáticas en experiencias vivas e inmersivas dentro del navegador. Úsalos para guiar la atención con física natural o recorridos tres D, tal como Byron construyó en Kinal VR.',
    diagramPreset: 'spatial-motion',
    diagramNodes: ['Spring GPU', 'Escena WebXR', 'Reduced Motion'],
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
      'Crear servidores backend ligeros y rapidos en JavaScript con rutas REST, validacion de entrada, carga de archivos y autenticacion.',
    whenToUse:
      'Cuando necesitas APIs rapidas de E/S intensiva, integracion directa con SPAs React y despliegue continuo en contenedores o Render.',
    whatIKnow: [
      'Arquitectura modular de rutas, controladores, modelos y middlewares en Express 4/5',
      'Seguridad con bcrypt, validacion de payloads, roles y manejadores de error globales',
      'Servidores en produccion para KinalVR, GastroFlow, NexusBank y BloodLink',
    ],
    spokenScript:
      'Node.js con Express es ideal para construir APIs REST veloces y escalables. Usalo en aplicaciones conectadas con React y despliegues ligeros. Byron estructura controladores, rutas y middlewares seguros en cuatro de sus siete proyectos.',
    spokenSpeech:
      'Node jota ese con Express es ideal para construir APIs REST veloces y escalables. Úsalo en aplicaciones conectadas con React y despliegues ligeros. Byron estructura controladores, rutas y middlewares seguros en cuatro de sus siete proyectos.',
    diagramPreset: 'api-pipeline',
    diagramNodes: ['Router HTTP', 'Middleware JWT', 'Controller'],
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
      'Construir aplicaciones web del lado del servidor bajo estandares corporativos Java con controladores, filtros HTTP y vistas JSP.',
    whenToUse:
      'En entornos bancarios o institucionales basados en JVM que requieren estabilidad a largo plazo y estandares Jakarta EE.',
    whatIKnow: [
      'Servlets, paginas JSP con JSTL y separacion estricta entre DAO, modelo y vista',
      'Conexion segura con bases de datos MySQL y administracion de sesiones HTTP',
      'Base solida adquirida en proyectos empresariales de Quinto Perito en Kinal',
    ],
    spokenScript:
      'Java EE y Jakarta estandarizan aplicaciones web corporativas sobre la maquina virtual de Java. Usalo en sistemas institucionales robustos. Byron lo domino con Servlets, JSP y patrones DAO durante su formacion en Kinal.',
    spokenSpeech:
      'Java E E y Jakarta estandarizan aplicaciones web corporativas sobre la máquina virtual de Java. Úsalo en sistemas institucionales robustos. Byron lo dominó con Servlets, J S P y patrones DAO durante su formación en Kinal.',
    diagramPreset: 'mvc-enterprise',
    diagramNodes: ['Servlet HTTP', 'Capa DAO', 'Vista JSP'],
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
      'Desarrollar aplicaciones de escritorio rapidas con interfaz grafica rica, validaciones locales y comunicacion directa a base de datos.',
    whenToUse:
      'Para puntos de venta locales, herramientas administrativas internas o software escolar que corre sin navegador.',
    whatIKnow: [
      'Diseño de interfaces declarativas en FXML con SceneBuilder y hojas CSS propias',
      'Enlace de tablas interactivas ObservableList con consultas JDBC preparadas',
      'Controladores MVC limpios desarrollados en el proyecto ExpoKinal',
    ],
    spokenScript:
      'JavaFX permite crear aplicaciones de escritorio modernas usando vistas FXML y controladores Java limpios. Usalo en puntos de venta o sistemas internos locales, tal como Byron implemento en su proyecto ExpoKinal.',
    spokenSpeech:
      'Java F X permite crear aplicaciones de escritorio modernas usando vistas F X M L y controladores Java limpios. Úsalo en puntos de venta o sistemas internos locales, tal como Byron implementó en su proyecto ExpoKinal.',
    diagramPreset: 'desktop-mvc',
    diagramNodes: ['Vista FXML', 'Controller', 'JDBC Pool'],
    relatedProjectIds: ['expokinal'],
    audioSrc: '/audio/tech/javafx.mp3',
  },
  {
    id: 'odoo',
    slug: 'odoo',
    name: 'Odoo ERP',
    category: 'backend',
    accentColor: '#8B5CF6',
    tagline: 'Modulos empresariales en Python, ORM y talleres',
    whatItIsFor:
      'Extender un ERP completo con modulos propios para inventario, facturacion, ordenes de servicio y flujos operativos empresariales.',
    whenToUse:
      'Cuando una empresa necesita gestionar ordenes reales, clientes e inventarios sobre una plataforma probada sin reinventar el nucleo ERP.',
    whatIKnow: [
      'Creacion de modulos custom con modelos Odoo ORM, vistas kanban, arbol y formulario',
      'Reglas de seguridad por grupos de usuarios y logica computada en Python',
      'Implementacion completa del sistema de taller mecanico MotoGarage sobre Docker',
    ],
    spokenScript:
      'Odoo ERP unifica inventarios, facturacion y operaciones empresariales bajo Python. Usalo cuando necesites software de gestion real adaptable a empresas. Byron construyo el modulo MotoGarage integrando flujos de taller y kanban.',
    spokenSpeech:
      'Odoo E R P unifica inventarios, facturación y operaciones empresariales bajo Python. Úsalo cuando necesites software de gestión real adaptable a empresas. Byron construyó el módulo MotoGarage integrando flujos de taller y kanban.',
    diagramPreset: 'erp-modules',
    diagramNodes: ['Modulo Custom', 'Odoo ORM', 'Vistas Kanban'],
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
      'Almacenar datos criticos con soporte robusto de transacciones concurrentes, tipos avanzados, integridad referencial y alto rendimiento.',
    whenToUse:
      'En sistemas financieros, plataformas ERP como Odoo y cualquier API donde la consistencia estricta no sea negociable.',
    whatIKnow: [
      'Diseño de esquemas normalizados, restricciones CHECK, llaves foraneas e indices',
      'Transacciones atomicas para transferencias y cuentas en NexusBank',
      'Persistencia principal tanto para MotoGarage en Odoo como para servicios Node',
    ],
    spokenScript:
      'PostgreSQL es uno de los motores SQL mas confiables del mundo. Usalo en sistemas financieros, ERPs y datos con alta exigencia ACID. Byron lo implementa como nucleo en NexusBank y en su arquitectura Docker de MotoGarage.',
    spokenSpeech:
      'Postgre S Q L es uno de los motores S Q L más confiables del mundo. Úsalo en sistemas financieros, ERPs y datos con alta exigencia ACID. Byron lo implementa como núcleo en NexusBank y en su arquitectura Docker de MotoGarage.',
    diagramPreset: 'relational-grid',
    diagramNodes: ['Schema Estricto', 'Locking MVCC', 'Backup Seguro'],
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
      'Gestionar bases de datos relacionales confiables y ligeras con excelente integracion en ecosistemas Java y servidores web.',
    whenToUse:
      'En proyectos web clasicos, aplicaciones JavaFX con JDBC y sistemas que priorizan lectura rapida y administracion sencilla.',
    whatIKnow: [
      'Creacion de procedimientos almacenados, vistas SQL y relaciones uno a muchos',
      'Conectividad directa via JDBC PreparedStatement evitando inyeccion SQL',
      'Base de datos empleada en ExpoKinal y multiples laboratorios practicos',
    ],
    spokenScript:
      'MySQL ofrece velocidad y simplicidad probada para sistemas web y de escritorio. Usalo con conexiones preparadas en backends Java o Node para consultas rapidas. Byron lo domino desde sus primeros sistemas relacionales en Kinal.',
    spokenSpeech:
      'My S Q L ofrece velocidad y simplicidad probada para sistemas web y de escritorio. Úsalo con conexiones preparadas en backends Java o Node para consultas rápidas. Byron lo dominó desde sus primeros sistemas relacionales en Kinal.',
    diagramPreset: 'relational-grid',
    diagramNodes: ['Tablas Relacionales', 'PreparedStmt', 'ResultSet'],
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
      'Persistir documentos JSON con esquemas agiles cuando los pedidos, catalogos o metadatos cambian rapido junto a la aplicacion.',
    whenToUse:
      'Cuando tus estructuras de datos son jerarquicas o evolutivas, como comandas de restaurantes, catalogos y perfiles en APIs Node.js.',
    whatIKnow: [
      'Definicion de esquemas validados con Mongoose, populates y virtuals limpios',
      'Consultas de agregacion y filtrado rapido para pedidos en GastroFlow',
      'Persistencia en tiempo real en servidor para KinalVR y gestion de donantes BloodLink',
    ],
    spokenScript:
      'MongoDB almacena documentos flexibles tipo JSON ideales para iterar rapido junto a Node.js. Usalo en catalogos dinamicos y pedidos web. Byron estructura esquemas seguros con Mongoose en GastroFlow, BloodLink y Kinal VR.',
    spokenSpeech:
      'MongoDB almacena documentos flexibles tipo JSON ideales para iterar rápido junto a Node jota ese. Úsalo en catálogos dinámicos y pedidos web. Byron estructura esquemas seguros con Mongoose en GastroFlow, BloodLink y Kinal VR.',
    diagramPreset: 'document-store',
    diagramNodes: ['Documento BSON', 'Mongoose Schema', 'Rest API JSON'],
    relatedProjectIds: ['gastroflow', 'kinalvr', 'bloodlink'],
    audioSrc: '/audio/tech/mongodb.mp3',
  },
  {
    id: 'jwt-auth',
    slug: 'jwt-auth',
    name: 'JWT & Seguridad',
    category: 'datos',
    accentColor: '#DC2626',
    tagline: 'Tokens firmados, RBAC y proteccion de rutas',
    whatItIsFor:
      'Autenticar usuarios entre cliente y servidor sin estado en memoria y restringir acciones sensibles segun roles verificados.',
    whenToUse:
      'En toda API REST moderna, plataforma bancaria o app movil donde cada peticion deba validar identidad y permisos.',
    whatIKnow: [
      'Generacion y verificacion de JSON Web Tokens con expiracion y hashing bcrypt',
      'Middlewares protect y roleGuard por perfil en Express',
      'Aislamiento de operaciones bancarias en NexusBank y paneles administrativos',
    ],
    spokenScript:
      'JWT protege las APIs modernas mediante tokens firmados criptograficamente sin mantener sesiones en memoria. Usalo junto a hashing bcrypt y control por roles. Byron implementa esta capa de seguridad en NexusBank y sus backends REST.',
    spokenSpeech:
      'J W T protege las APIs modernas mediante tokens firmados criptográficamente sin mantener sesiones en memoria. Úsalo junto a hashing bcrypt y control por roles. Byron implementa esta capa de seguridad en NexusBank y sus backends REST.',
    diagramPreset: 'auth-tokens',
    diagramNodes: ['Hash bcrypt', 'Token Firmado', 'Role Guard'],
    relatedProjectIds: ['nexusbank', 'gastroflow', 'bloodlink'],
    audioSrc: '/audio/tech/jwt-auth.mp3',
  },

  // 05. DEVOPS & VIDEO (6)
  {
    id: 'git',
    slug: 'git',
    name: 'Git & GitHub',
    category: 'devops',
    accentColor: '#F1F5F9',
    tagline: 'Versionado atomico, ramas limpias y colaboracion',
    whatItIsFor:
      'Registrar cada cambio tecnico con trazabilidad exacta, aislar nuevas funcionalidades en ramas y colaborar sin sobrescribir trabajo.',
    whenToUse:
      'Desde el minuto uno de cualquier proyecto profesional, ya sea individual o en equipos de desarrollo agil.',
    whatIKnow: [
      'Flujos con ramas feature, resolucion limpia de conflictos y commits descriptivos',
      'Publicacion y documentacion de los siete proyectos reales en GitHub',
      'Despliegue continuo conectado hacia servicios en la nube como Render',
    ],
    spokenScript:
      'Git y GitHub permiten trabajar en equipo con historial auditable y ramas aisladas sin riesgo de perder codigo. Usalos en cada proyecto desde el inicio. Byron mantiene todos sus repositorios documentados y listos para produccion.',
    spokenSpeech:
      'Git y GitHub permiten trabajar en equipo con historial auditable y ramas aisladas sin riesgo de perder código. Úsalos en cada proyecto desde el inicio. Byron mantiene todos sus repositorios documentados y listos para producción.',
    diagramPreset: 'branch-flow',
    diagramNodes: ['Branch Feature', 'Merge Limpio', 'Deploy Auto'],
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
      'Empaquetar aplicaciones, dependencias y bases de datos en contenedores aislados para que corran identico en desarrollo y produccion.',
    whenToUse:
      'Cuando despliegas servidores complejos como Odoo mas PostgreSQL o aplicaciones Express listas para nube con Dockerfile.',
    whatIKnow: [
      'Dockerfiles optimizados en Node Alpine y orquestacion multi-servicio con Docker Compose',
      'Despliegue contenerizado del ecosistema Odoo + PostgreSQL en MotoGarage',
      'Portabilidad garantizada del propio portafolio Full Stack con Express 5',
    ],
    spokenScript:
      'Docker elimina el clasico en mi maquina si funciona empaquetando app y dependencias en contenedores reproducibles. Usalo para orquestar servicios o desplegar en la nube. Byron dockerizo Odoo en MotoGarage y este mismo portafolio.',
    spokenSpeech:
      'Docker elimina el clásico en mi máquina sí funciona empaquetando aplicación y dependencias en contenedores reproducibles. Úsalo para orquestar servicios o desplegar en la nube. Byron dockerizó Odoo en MotoGarage y este mismo portafolio.',
    diagramPreset: 'container-stack',
    diagramNodes: ['Dockerfile', 'Compose Net', 'Cloud Alpine'],
    relatedProjectIds: ['motogarage', 'kinalvr'],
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
      'Validar endpoints, cabeceras Bearer, codigos de estado y contratos JSON antes de conectar la interfaz frontend.',
    whenToUse:
      'Durante el diseño y depuracion de cualquier API REST para detectar errores de autorizacion o formato antes de tiempo.',
    whatIKnow: [
      'Colecciones organizadas por modulo con variables de entorno local y produccion',
      'Pruebas de flujos completos de login JWT, roles y manejo de errores 4xx/5xx',
      'Verificacion continua de endpoints para NexusBank, GastroFlow y BloodLink',
    ],
    spokenScript:
      'Postman permite probar cada endpoint HTTP, token y payload JSON antes de conectar la pantalla React. Usalo para validar contratos y depurar APIs rapidamente. Byron organiza colecciones completas desde Quinto Perito en Kinal.',
    spokenSpeech:
      'Postman permite probar cada endpoint H T T P, token y payload JSON antes de conectar la pantalla React. Úsalo para validar contratos y depurar APIs rápidamente. Byron organiza colecciones completas desde Quinto Perito en Kinal.',
    diagramPreset: 'http-inspector',
    diagramNodes: ['POST /auth', 'Bearer Header', '200 JSON OK'],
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
      'Comprender como viajan los paquetes TCP/IP a nivel de red, direccionamiento IPv4, VLANs y reglas de conectividad entre servidores.',
    whenToUse:
      'Al diagnosticar latencias, configurar firewalls, puertos de contenedores Docker o desplegar servicios en red.',
    whatIKnow: [
      'Subnetting IPv4, modelo OSI, TCP/IP y configuracion practica de VLANs y rutas',
      'Diagnostico de conectividad de red, DNS y exposicion segura de puertos',
      'Formacion certificable Cisco CCNA integrada en el pensum tecnico de Kinal',
    ],
    spokenScript:
      'La formacion Cisco CCNA brinda bases solidas sobre TCP/IP, subredes, VLANs y enrutamiento de paquetes. Usala para diagnosticar despliegues en red y configurar servidores con criterio tecnico. Byron curso esta ruta dentro de Kinal.',
    spokenSpeech:
      'La formación Cisco C C N A brinda bases sólidas sobre T C P I P, subredes, V L A N y enrutamiento de paquetes. Úsala para diagnosticar despliegues en red y configurar servidores con criterio técnico. Byron cursó esta ruta dentro de Kinal.',
    diagramPreset: 'packet-routing',
    diagramNodes: ['Subnetting IP', 'VLAN Switch', 'TCP / Puerto'],
    relatedProjectIds: ['motogarage', 'kinalvr'],
    audioSrc: '/audio/tech/cisco-ccna.mp3',
  },
  {
    id: 'cloudinary',
    slug: 'cloudinary',
    name: 'Cloudinary & Media',
    category: 'devops',
    accentColor: '#6366F1',
    tagline: 'Optimizacion CDN de imagenes y carga segura',
    whatItIsFor:
      'Almacenar, transformar a WebP y servir imagenes de usuarios desde un CDN global sin saturar la base de datos ni el disco del servidor.',
    whenToUse:
      'En plataformas web que reciben fotos de productos, platillos o perfiles y necesitan tiempos de carga minimos.',
    whatIKnow: [
      'Flujos de subida desde Express mediante streams y URLs seguras firmadas',
      'Compresion automatica y formatos WebP adaptativos para mantener LCP veloz',
      'Gestion multimedia aplicada en catalogos reales como GastroFlow y BloodLink',
    ],
    spokenScript:
      'Cloudinary desacopla las imagenes de tu servidor optimizando peso y entrega global en WebP mediante CDN. Usalo cuando tu app suba catalogos o avatares desde React y Express, tal como Byron integro en sus plataformas web.',
    spokenSpeech:
      'Cloudinary desacopla las imágenes de tu servidor optimizando peso y entrega global en WebP mediante C D N. Úsalo cuando tu app suba catálogos o avatares desde React y Express, tal como Byron integró en sus plataformas web.',
    diagramPreset: 'cdn-pipeline',
    diagramNodes: ['Stream Upload', 'Resize WebP', 'CDN Rapido'],
    relatedProjectIds: ['gastroflow', 'bloodlink'],
    audioSrc: '/audio/tech/cloudinary.mp3',
  },
  {
    id: 'remotion',
    slug: 'remotion',
    name: 'Remotion & Video',
    category: 'devops',
    accentColor: '#DC2626',
    tagline: 'Video programatico en React sincronizado con audio',
    whatItIsFor:
      'Programar videos y animaciones deterministas por fotograma directamente con codigo React, SVG, voz neuronal y subtitulos sincronizados.',
    whenToUse:
      'Cuando necesitas explicaciones tecnicas dinámicas, videos automatizados por datos o reproductores interactivos dentro de una web.',
    whatIKnow: [
      'Composiciones @remotion/player en tiempo real y renders MP4 con FFmpeg a -14 LUFS',
      'Sincronizacion de habla y subtitulos por palabra desde JSON generado por script',
      'Tecnologia que impulsa tanto el reel de presentacion como las 23 demos de este Tech Lab',
    ],
    spokenScript:
      'Remotion convierte codigo React y trazos SVG en videos reales sincronizados cuadro por cuadro con voz neuronal. Usalo para generar explicaciones dinamicas o video automatizado: es literalmente la ingenieria detras de este laboratorio.',
    spokenSpeech:
      'Remotion convierte código React y trazos S V G en videos reales sincronizados cuadro por cuadro con voz neuronal. Úsalo para generar explicaciones dinámicas o video automatizado: es literalmente la ingeniería detrás de este laboratorio.',
    diagramPreset: 'frame-timeline',
    diagramNodes: ['Frame 0..N', 'React + SVG', 'TTS + FFmpeg'],
    relatedProjectIds: ['kinalvr'],
    audioSrc: '/audio/tech/remotion.mp3',
  },
];

export const getTechBySlug = (slug) =>
  TECH_ITEMS.find((item) => item.slug === slug) ?? TECH_ITEMS[0];
