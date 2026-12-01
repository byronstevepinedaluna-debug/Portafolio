export const CHAPTERS = [
  {
    id: 'inicio',
    index: '01',
    label: 'Inicio',
    shortLabel: 'INICIO',
    polarity: 'dark',
    funkoPose: 'waving',
    funkoTip: '¡Hola! Mira mi video en 1.ª persona y avanza por capítulos.',
  },
  {
    id: 'sobre-mi',
    index: '02',
    label: 'Sobre Mí',
    shortLabel: 'IDENTIDAD',
    polarity: 'dark',
    funkoPose: 'gesture',
    funkoTip: 'Aquí explico mis pilares de ingeniería, uso de Gemini IA y creación de videos.',
  },
  {
    id: 'tecnologias',
    index: '03',
    label: 'Stack',
    shortLabel: 'LAB TECH',
    polarity: 'dark',
    funkoPose: 'idea',
    funkoTip: 'Explora 27 tecnologías en código vivo y su matriz de conexiones reales.',
  },
  {
    id: 'trayectoria',
    index: '04',
    label: 'Kinal',
    shortLabel: 'KINAL',
    polarity: 'light',
    funkoPose: 'pointer',
    funkoTip: 'Mi evolución en Fundación Kinal hasta noviembre de 2026.',
  },
  {
    id: 'proyectos',
    index: '05',
    label: 'Proyectos',
    shortLabel: 'PROYECTOS',
    polarity: 'dark',
    funkoPose: 'clasped',
    funkoTip: '7 sistemas reales con código abierto y capturas interactivas.',
  },
  {
    id: 'contacto',
    index: '06',
    label: 'Contacto',
    shortLabel: 'CONTACTO',
    polarity: 'dark',
    funkoPose: 'waving',
    funkoTip: 'Copia mis datos o arma tu mensaje directo por WhatsApp y correo en segundos.',
  },
];

export const getChapterById = (id) =>
  CHAPTERS.find((chapter) => chapter.id === id) || CHAPTERS[0];
