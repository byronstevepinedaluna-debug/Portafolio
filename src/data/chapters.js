export const CHAPTERS = [
  {
    id: 'inicio',
    index: '01',
    label: 'Inicio',
    shortLabel: 'INICIO',
    polarity: 'dark',
    funkoPose: 'waving',
    funkoTip: '¡Hola! Mira mi video de presentación en código arriba.',
  },
  {
    id: 'sobre-mi',
    index: '02',
    label: 'Sobre Mí',
    shortLabel: 'IDENTIDAD',
    polarity: 'dark',
    funkoPose: 'gesture',
    funkoTip: 'Graduado de Perito en Computación en Kinal, listo para construir.',
  },
  {
    id: 'tecnologias',
    index: '03',
    label: 'Stack',
    shortLabel: 'LAB TECH',
    polarity: 'dark',
    funkoPose: 'idea',
    funkoTip: 'Elige cualquier lenguaje o herramienta para ver su video explicativo.',
  },
  {
    id: 'trayectoria',
    index: '04',
    label: 'Kinal',
    shortLabel: 'KINAL',
    polarity: 'light',
    funkoPose: 'pointer',
    funkoTip: 'De Quinto Perito a KinalVR y mi graduación en noviembre de 2026.',
  },
  {
    id: 'proyectos',
    index: '05',
    label: 'Proyectos',
    shortLabel: 'PROYECTOS',
    polarity: 'dark',
    funkoPose: 'clasped',
    funkoTip: '7 sistemas reales con código abierto y despliegues en producción.',
  },
];

export const getChapterById = (id) =>
  CHAPTERS.find((chapter) => chapter.id === id) || CHAPTERS[0];
