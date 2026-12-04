import kinalVr1 from '../assets/KinalVr/Captura de pantalla 2026-06-07 154516.webp';
import kinalVr2 from '../assets/KinalVr/Captura de pantalla 2026-06-07 154546.webp';
import kinalVr3 from '../assets/KinalVr/Captura de pantalla 2026-06-07 154551.webp';
import kinalVr4 from '../assets/KinalVr/Captura de pantalla 2026-06-07 154605.webp';

import motoDash from '../assets/MotoGarage/Captura_motogarage_dashboard.webp';
import motoServicios from '../assets/MotoGarage/Captura_motogarage_motos_servicios.webp';
import motoDetalle from '../assets/MotoGarage/Captura_motogarage_orden_detalle.webp';

import gastro1 from '../assets/GastroFlow/Captura de pantalla 2026-06-07 153001.webp';
import gastro2 from '../assets/GastroFlow/Captura de pantalla 2026-06-07 153044.webp';
import gastro3 from '../assets/GastroFlow/Captura de pantalla 2026-06-07 153056.webp';

import nexus1 from '../assets/Nexusbank/Captura de pantalla 2026-06-07 153228.webp';
import nexus2 from '../assets/Nexusbank/Captura de pantalla 2026-06-07 153259.webp';
import nexus3 from '../assets/Nexusbank/Captura de pantalla 2026-06-07 153310.webp';

import blood1 from '../assets/blolink/Captura de pantalla 2026-06-07 154123.webp';
import blood2 from '../assets/blolink/Captura de pantalla 2026-06-07 154146.webp';
import blood3 from '../assets/blolink/Captura de pantalla 2026-06-07 154201.webp';
import blood4 from '../assets/blolink/Captura de pantalla 2026-06-07 154218.webp';

import expo1 from '../assets/Proyecto ExpoKinal/Captura de pantalla 2026-06-07 152723.webp';
import expo2 from '../assets/Proyecto ExpoKinal/Captura de pantalla 2026-06-07 152739.webp';
import expo3 from '../assets/Proyecto ExpoKinal/Captura de pantalla 2026-06-07 152814.webp';

import shoe1 from '../assets/SHOESKI/Foto1.webp';
import shoe2 from '../assets/SHOESKI/Captura de pantalla 2026-06-07 152529.webp';
import shoe3 from '../assets/SHOESKI/Captura de pantalla 2026-06-07 152554.webp';
import shoe4 from '../assets/SHOESKI/Captura de pantalla 2026-06-07 152610.webp';

export const PROJECTS = [
  {
    id: 'kinalvr',
    index: '01',
    name: 'KinalVR',
    subtitle: 'Campus Interactivo 3D e Inmersivo en WebXR',
    category: 'Full Stack · WebXR 3D',
    year: '2026',
    accent: '#38BDF8',
    description:
      'Recorrido virtual inmersivo por las instalaciones de Fundación Kinal ejecutado directamente en navegador con WebXR, React y backend API REST en Node.js + MongoDB para persistencia de nodos, rutas y métricas.',
    highlights: [
      'Renderizado 3D espacial optimizado para navegador y visores compatibles',
      'Desacoplamiento limpio entre cliente React/Vite y API Node.js/Express',
      'Despliegue continuo en la nube listo para demostración pública',
    ],
    techLabels: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'WebXR', 'Tailwind CSS', 'Git'],
    techSlugs: ['react', 'javascript', 'nodejs', 'mongodb', 'framer-motion', 'tailwind', 'git'],
    githubUrl: 'https://github.com/byronstevepinedaluna-debug/KinalVR-Client',
    secondaryRepoUrl: 'https://github.com/byronstevepinedaluna-debug/KinalVR-Server',
    liveUrl: 'https://kinalvr-client.onrender.com',
    images: [kinalVr1, kinalVr2, kinalVr3, kinalVr4],
  },
  {
    id: 'motogarage',
    index: '02',
    name: 'MotoGarage',
    subtitle: 'Módulo ERP Custom de Taller y Órdenes Kanban',
    category: 'ERP · Odoo · Docker',
    year: '2026',
    accent: '#DC2626',
    description:
      'Extensión empresarial sobre Odoo ERP en Python para administrar motocicletas en rampa, diagnóstico, repuestos, presupuestos y seguimiento visual por tablero Kanban sobre PostgreSQL y contenedores Docker.',
    highlights: [
      'Modelos personalizados Odoo ORM, campos computados y vistas XML Kanban/Form',
      'Reglas de acceso por roles entre administrador general y mecánicos',
      'Infraestructura reproducible Docker + Docker Compose + PostgreSQL',
    ],
    techLabels: ['Python', 'Odoo ERP', 'PostgreSQL', 'Docker', 'SQL', 'Git'],
    techSlugs: ['python', 'odoo', 'postgresql', 'docker', 'sql', 'git'],
    githubUrl: 'https://github.com/byronstevepinedaluna-debug/taller-mecanico',
    liveUrl: null,
    video: '/videos/motogarage-demo.mp4',
    videoPoster: '/videos/motogarage-poster.webp',
    images: [motoDash, motoServicios, motoDetalle],
  },
  {
    id: 'gastroflow',
    index: '03',
    name: 'GastroFlow',
    subtitle: 'Gestión Integral de Restaurantes, Menú y Comandas',
    category: 'Full Stack MERN',
    year: '2026',
    accent: '#EAB308',
    description:
      'Plataforma web completa para operación gastronómica: catálogo de platillos con multimedia en Cloudinary, toma de pedidos en tiempo real, panel administrativo y control de roles con JWT.',
    highlights: [
      'Flujos diferenciados por rol de cliente, cocina y administración',
      'Subida y optimización de imágenes mediante Cloudinary CDN',
      'Validación estricta de API con Express y persistencia en MongoDB',
    ],
    techLabels: ['React', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'JWT'],
    techSlugs: [
      'react',
      'javascript',
      'nodejs',
      'mongodb',
      'cloudinary',
      'jwt-auth',
      'tailwind',
      'html-css',
      'postman',
    ],
    githubUrl: 'https://github.com/byronstevepinedaluna-debug/GastroFlow',
    liveUrl: 'https://gastroflow.onrender.com',
    images: [gastro1, gastro2, gastro3],
  },
  {
    id: 'nexusbank',
    index: '04',
    name: 'NexusBank',
    subtitle: 'Banca Digital Transaccional con Seguridad JWT y ACID',
    category: 'Fintech · Full Stack',
    year: '2026',
    accent: '#38BDF8',
    description:
      'Sistema bancario simulado orientado a integridad financiera: apertura de cuentas, transferencias atómicas ACID, historial de movimientos, conversión y protección criptográfica con JWT y bcrypt.',
    highlights: [
      'Garantía de consistencia en transferencias y balances mediante SQL ACID',
      'Autenticación sin estado JWT con middlewares estrictos de roles',
      'Cobertura completa de endpoints validados con colecciones Postman',
    ],
    techLabels: ['PostgreSQL', 'Node.js', 'JWT', 'React', 'SQL', 'Postman'],
    techSlugs: ['postgresql', 'sql', 'nodejs', 'jwt-auth', 'react', 'javascript', 'postman', 'tailwind', 'git'],
    githubUrl: 'https://github.com/byronstevepinedaluna-debug/Sistema-bancario-NexusBank',
    liveUrl: 'https://sistema-bancario-nexusbank.onrender.com/',
    images: [nexus1, nexus2, nexus3],
  },
  {
    id: 'bloodlink',
    index: '05',
    name: 'BloodLink',
    subtitle: 'Red Solidaria de Donación de Sangre y Compatibilidad',
    category: 'Impacto Social · Full Stack',
    year: '2026',
    accent: '#DC2626',
    description:
      'Aplicación orientada a conectar donantes voluntarios con centros y solicitudes urgentes por tipo sanguíneo, implementando registro seguro, búsqueda reactiva y respaldo REST en la nube.',
    highlights: [
      'Búsqueda filtrada por compatibilidad de grupo sanguíneo y urgencia',
      'Gestión segura de perfiles de donantes e instituciones en Express + MongoDB',
      'Interfaz responsiva diseñada para respuesta ágil desde móvil y escritorio',
    ],
    techLabels: ['React', 'Node.js', 'MongoDB', 'JWT', 'Cloudinary', 'Tailwind CSS'],
    techSlugs: ['react', 'javascript', 'nodejs', 'mongodb', 'jwt-auth', 'cloudinary', 'tailwind', 'postman'],
    githubUrl: 'https://github.com/byronstevepinedaluna-debug/BloodLink',
    liveUrl: 'https://bloodlink-web-pgq0.onrender.com/',
    images: [blood1, blood2, blood3, blood4],
  },
  {
    id: 'expokinal',
    index: '06',
    name: 'Proyecto ExpoKinal',
    subtitle: 'Suite de Escritorio y Web en Java, JavaFX, JSP y MySQL',
    category: 'Ecosistema Java',
    year: '2025',
    accent: '#F59E0B',
    description:
      'Sistema desarrollado durante la formación técnica en Kinal aplicando programación orientada a objetos, patrón MVC, interfaces JavaFX / JSP y conectividad relacional directa a MySQL.',
    highlights: [
      'Separación limpia en capas Modelo, DAO, Controlador y Vista',
      'Consultas parametrizadas JDBC para proteger integridad en MySQL',
      'Presentación técnica ante terna evaluadora de ExpoKinal',
    ],
    techLabels: ['Java', 'JavaFX', 'Java EE / JSP', 'MySQL', 'SQL'],
    techSlugs: ['java', 'javafx', 'java-ee', 'mysql', 'sql', 'html-css'],
    githubUrl: 'https://github.com/byronstevepinedaluna-debug/ProyectoExpoKinal',
    liveUrl: null,
    images: [expo1, expo2, expo3],
  },
  {
    id: 'shoeski',
    index: '07',
    name: 'SHOESKI',
    subtitle: 'Catálogo E-Commerce de Calzado Urbano en HTML5 y CSS3',
    category: 'Web Fundacional · Diseño',
    year: '2025',
    accent: '#22C55E',
    description:
      'Primer escaparate comercial web diseñado con maquetación semántica HTML5, Flexbox/Grid en CSS3 y control de versiones en GitHub, consolidando las bases visuales y responsivas previas a React.',
    highlights: [
      'Diseño visual de catálogo de producto con foco en tipografía y contraste',
      'Estructura semántica limpia sin dependencias pesadas',
      'Flujo inicial colaborativo de ramas y entregas en GitHub',
    ],
    techLabels: ['HTML5 & CSS3', 'Git & GitHub'],
    techSlugs: ['html-css', 'git'],
    githubUrl: 'https://github.com/ByronKinal/ProyectoB3PaginaWeb',
    liveUrl: null,
    images: [shoe1, shoe2, shoe3, shoe4],
  },
];

export const PROJECT_META_BY_ID = Object.fromEntries(
  PROJECTS.map((project) => [project.id, { name: project.name, href: '#proyectos' }])
);

export const PROJECT_FILTERS = [
  { id: 'all', label: 'Todos (7)', slugs: null },
  { id: 'react', label: 'React & WebXR', slugs: ['react', 'framer-motion'] },
  { id: 'nodejs', label: 'Node.js & Express', slugs: ['nodejs'] },
  { id: 'python', label: 'Python & Odoo', slugs: ['python', 'odoo'] },
  { id: 'java', label: 'Ecosistema Java', slugs: ['java', 'javafx', 'java-ee'] },
  { id: 'sql', label: 'Bases de Datos', slugs: ['sql', 'postgresql', 'mysql', 'mongodb'] },
  { id: 'html-css', label: 'HTML5 & CSS3', slugs: ['html-css'] },
];
