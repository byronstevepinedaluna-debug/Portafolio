# Diseño de Actualización Integral — Portafolio Byron Pineda

**Fecha:** 2026-11-30  
**Repositorio origen:** `https://github.com/byronstevepinedaluna-debug/Portafolio.git`  
**Modo Impeccable:** `experience` (`seed:9f6205ced59f0c4b`)  
**Composición aprobada:** Propuesta #3 — **Plano Arquitectónico y Riel de Capítulos** (`.impeccable/mocks/decision/dealt-2.png`)  
**Estado:** Aprobado por el usuario. Listo para `writing-plans`.

---

## 1. Intención y Por Qué

Transformar el portafolio actual de Byron Steve Pineda Luna (graduado de **Perito en Computación** en Fundación Kinal, Guatemala, noviembre 2026, y desarrollador Full Stack de 18 años) de un sitio estático basado en tarjetas encapsuladas repetitivas (`rounded-2xl` sobre el mismo fondo) a una **experiencia web continua por capítulos** donde:
1. Cada categoría/sección tiene identidad visual, atmósfera y transición propias.
2. El trabajo y la capacidad técnica se demuestran en vivo desde el primer viewport: un **video de presentación generado con código** (`ia-video-creator` + Remotion + Edge-TTS) y un **Laboratorio Tecnológico interactivo** donde cada lenguaje y herramienta explica qué domina Byron, para qué sirve y cuándo se usa mediante **cápsulas de video en vivo con `@remotion/player`**.
3. Se corrigen de raíz los elementos genéricos actuales: la nueva foto oficial de graduación de Kinal (`Perfil.jpeg` actualizada con el retrato con su diploma de Perito en Computación y la bandera de Guatemala) deja de ser un círculo (`rounded-full`), el Funko Pop de la esquina pasa de ser un PNG estático con `"Hola Mundo"` a usar el componente SVG animado `ProfesorFunko` como guía contextual, y se recupera **SHOESKI** (cuyas 4 capturas ya existen en `src/assets/SHOESKI/`).

---

## 2. Objetivos, No-Objetivos y Anti-Objetivos

### Objetivos
- **Cero encapsulamiento repetitivo:** sustituir los grids de tarjetas uniformes por lienzos abiertos (*open canvas*), líneas finas divisorias (`1px`), composición editorial asimétrica y props visuales específicos de cada capítulo.
- **Transiciones reales de categoría:** transición coreografiada al cambiar de capítulo (limpieza de atmósfera, cambio de polaridad/escenario y animaciones respetando `prefers-reduced-motion`).
- **Foto sin círculo:** encuadre editorial asimétrico (`clip-path` poligonal con bisel arquitectónico, plano desplazado y metadatos técnicos) aprovechando la proporción vertical de `Perfil.jpeg`.
- **Videos generados con código (arquitectura híbrida + doble formato):**
  - **Video principal de presentación (~45–55s) en dos composiciones nativas:**
    1. **Edición Web `16:9` (`1920×1080` → `public/videos/presentacion-byron.mp4`):** adaptada específicamente al escenario widescreen del Hero manteniendo la estética y lenguaje visual de `ia-video-creator`.
    2. **Edición Vertical `9:16` (`1080×1920` → `C:\Users\PC\Desktop\Video IA\`):** siguiendo de forma estricta las safe zones, fotograma 0 = portada y proporciones de `ia-video-creator` para YouTube Shorts, TikTok, Reels y LinkedIn.
    - **Narrativa y CTA confirmados:** el **Profesor Funko presenta a Byron en 3.ª persona** (*"Te presento a Byron Pineda..."*), integrando su fotografía real y sus proyectos mientras la voz `es-MX-JorgeNeural` narra su perfil, cerrando con un llamado a la acción orientado a **primer empleo / prácticas supervisadas Full Stack y proyectos freelance**.
  - **Videos explicativos por lenguaje y herramienta:** cápsulas interactivas ejecutadas en vivo en el navegador mediante `@remotion/player` (`4.0.x`, compatible con `react >= 16.8`) sincronizadas con locución neuronal pre-generada y comprimida (`mp3` / `ogg` cortos de 12–22s) + subtítulos dinámicos y diagramas SVG animados sobre cuándo y para qué usar cada tecnología.
- **Proyectos completos (7 en total):** `KinalVR`, `MotoGarage`, `GastroFlow`, `NexusBank`, `BloodLink`, `Proyecto ExpoKinal` y **`SHOESKI`** (usando `Foto1.png` + sus 3 capturas y el repositorio verificado `https://github.com/ByronKinal/ProyectoB3PaginaWeb`).

### No-Objetivos
- No copiar la estética naranja ni el setup gamer 3D ni el personaje "Sili" de `siliezar.studio`.
- No incrustar 22 archivos `.mp4` pesados dentro de Git/Docker (saturaría el repositorio y el deploy en Render).
- No inventar testimonios, clientes ficticios, métricas falsas ni porcentajes arbitrarios de habilidad (`"React 85%"`).
- No eliminar el tributo a Alejandro Taboada Sánchez (1997–2019), la frase *"Si puedes imaginarlo, puedes programarlo"*, los enlaces a Kinal ni los datos reales de contacto.

### Anti-Objetivos (Qué haría que parezca un fracaso)
- Que el portafolio siga viéndose como tarjetas blancas/oscuras iguales apiladas con otro color.
- Que `Perfil.jpeg` aparezca en círculo o en una caja genérica centrada.
- Que el video de presentación o los de tecnologías parezcan diapositivas con texto denso o que fallen al reproducirse en producción (Render/Docker).
- Que la navegación entre controles del header se solape en desktop o móvil.

---

## 3. Restricciones Técnicas y Entorno

- **Frontend:** React `19.2.6`, Vite `8.0.12`, Tailwind CSS `v4.3.0`, `react-icons` `5.6.0`.
- **Backend / Deploy:** `server/index.js` con Express `5.2.1` sirviendo `./dist` estático + fallback SPA compatible con `Dockerfile` (Node 22 Alpine + `pnpm`, `PORT=80` en Render).
- **Audio / Video local (`C:\Users\PC\Desktop\Video IA\`):**
  - `node-edge-tts` operativo en `C:\Users\PC\Desktop\Video IA\codigo\synthesize_node.js` (`es-MX-JorgeNeural`).
  - FFmpeg disponible vía Python `imageio_ffmpeg.get_ffmpeg_exe()` (no en PATH global).
  - `whisper` no está instalado en el Python global; los timestamps palabra por palabra se generan de forma determinista por duración de segmento tras `silenceremove` + `loudnorm` siguiendo el patrón probado de `build_pasta_termica_audio.py`.
  - Dependencias Remotion (`remotion`, `@remotion/cli`, `@remotion/player`) compatibles con React 19 (`peerDependencies: react >= 16.8.0`).
- **Rendimiento:** Varias capturas PNG actuales en `src/assets/` pesan entre 1.0 MB y 1.56 MB (`KinalVr`, `GastroFlow`, `Nexusbank`, `SHOESKI`). Deben optimizarse/redimensionarse o servirse con `loading="lazy"` y dimensiones explícitas.

---

## 4. Enfoques Evaluados y Decisiones Aprobadas (Fase 0)

| Decisión | Alternativas evaluadas | Selección aprobada | Trade-off aceptado |
| :--- | :--- | :--- | :--- |
| **1. Videos en código** | A) Híbrido MP4 + `@remotion/player`<br>B) Solo 9 MP4s agrupados<br>C) 22+ MP4s individuales | **Opción A (Híbrido Remotion):** Presentation MP4 (`ia-video-creator`) + `@remotion/player` vivo + audios Edge-TTS cortos para lenguajes y herramientas. | Requiere añadir `@remotion/player` y `remotion` al bundle frontend (code-split con `React.lazy` para no frenar el primer pintado) a cambio de ahorrar decenas/cientos de MB en Git/Docker. |
| **2. Navegación e identidad** | A) Scroll continuo por capítulos con cambio de atmósfera + Acero/Carmesí + Funko SVG<br>B) Rutas separadas con cortina<br>C) Paleta nueva total | **Opción A:** Scroll continuo por capítulos con transiciones animadas por categoría + paleta **Acero / Hierro / Carmesí** evolucionada + `ProfesorFunko` SVG interactivo. | Mayor cuidado en scroll-anchors, rendimiento de transiciones y contrastes cuando un capítulo invierte de oscuro a claro; mantiene 100% la identidad propia de Byron. |
| **3. Proyectos y contenido** | A) Sumar SHOESKI a los 6 actuales y refinar copy<br>B) Solo 6 actuales<br>C) Nuevos proyectos por texto | **Opción A:** Incluir **SHOESKI** usando sus 4 capturas existentes y su repo verificado `ByronKinal/ProyectoB3PaginaWeb`, refinando descripciones y stack real (sumando Python/Odoo/XML). | Ningún bloqueo; toda la evidencia real ya existe en el repositorio. |

---

## 5. Arquitectura Visual y Funcional (6 Capítulos + Sistema de Diseño)

### 5.1 Identidad Visual Evolucionada (Polaridad Fija por Capítulo, Tipografía y Cero Cajas)
- **Polaridad Fija por Capítulo (sin botón Sol/Luna):**
  - Se elimina el interruptor manual de tema (`localStorage.theme`) en `Navbar.jsx` para garantizar contraste cinematográfico y una transición intencional sin duplicar tokens:
    - **Capítulos 1, 2, 3 y 5:** siempre en **Oscuro Estudio** (`#0B0E14` fondo profundo, `#121722` superficie sutil, `#F1F5F9` tinta principal, `#94A3B8` secundaria).
    - **Capítulo 4 (`Trayectoria Kinal`):** invierte intencionalmente a **Papel Arquitectónico Luminoso** (`#F4F6F8` con tinta `#0F172A` y retícula fina `1px`), creando una pausa editorial inconfundible entre el Laboratorio Tecnológico y los Proyectos.
  - `Navbar`, `ChapterRail` y `ProfesorFunkoAvatar` detectan el capítulo visible y adaptan automáticamente su contraste (fondo, borde y texto) al cruzar la frontera de Trayectoria Kinal.
- **Acentos:** `#991B1B` / `#DC2626` (carmesí Byron) + `#F59E0B` / `#38BDF8` reservados exclusivamente para telemetría de código/video Remotion.
- **Sistema tipográfico de 3 voces:**
  1. **Display:** Titulares tight-tracked (`Space Grotesk` o `Syne` / `Instrument Serif` italic en acentos editoriales — o tipografía técnica audaz bien contrastada; la selección final de fuente display + cuerpo + mono se valida en Fase 1 sin caer en estilos planos).
  2. **Lectura:** Sans limpia (`Plus Jakarta Sans` o `Inter` / `Manrope`) con ancho máximo de lectura `58ch–65ch`.
  3. **Metadatos y Código:** Monospace (`JetBrains Mono`) para índices (`01 / 05`), tags de stack inline, tiempos de video y etiquetas de estado (`En producción`, `Uso diario`, `Base sólida`).
- **Transición entre categorías (`ChapterTransition` + `ChapterRail`):**
  - Barra lateral discreta en desktop (`01 Inicio · 02 Perfil · 03 Stack · 04 Kinal · 05 Proyectos`) con progreso continuo e indicador de capítulo activo.
  - Al entrar a cada sección, un encabezado/cortina de capítulo (`clip-path` + desplazamiento horizontal sutil y cambio de temperatura del canvas) marca la frontera visual y actualiza automáticamente la pose y mensaje del `ProfesorFunko` SVG en la esquina.

### 5.2 Capítulo 1 — Hero Editorial ("Plano Arquitectónico y Riel de Capítulos", Propuesta #3 Aprobada)
- **Composición del primer viewport (`Experience` mode, fiel a `.impeccable/mocks/decision/dealt-2.png`):**
  - Sin las 3 tarjetas inferiores de `Home.jsx`.
  - Fondo oscuro `#0B0E14` con retícula blueprint sutil `1px` (`#1E293B` en baja opacidad), coordenadas monospace en esquinas (`01 · PORTAFOLIO` y `LAT 14.63°N · GUATEMALA`) y un eje estructural horizontal `1px` en carmesí (`#991B1B`) con miras arquitectónicas (`+`) cruzando el viewport.
  - **Columna izquierda (Retrato sin círculo + Dedicatoria):** `Perfil.jpeg` montado en un marco vertical con **corte poligonal diagonal asimétrico** (`clip-path: polygon(...)`) y contorno desplazado `1px` carmesí (nunca círculo). Debajo del retrato se integra en itálica sobria el tributo: *"Si puedes imaginarlo, puedes programarlo" — Alejandro Taboada Sánchez (1997-2019)*.
  - **Columna derecha (Titular + Stage Video 16:9 + CTA):** Titular display de alto impacto `BYRON PINEDA` con franja carmesí `FULL STACK & CÓDIGO EN VIDEO`, seguido del **reproductor 16:9 del Video de Presentación** (`public/videos/presentacion-byron.mp4` + póster de fotograma 0 generado por Remotion con badge `REEL DE PRESENTACIÓN · CÓDIGO + VOZ`, barra de progreso y control de audio/pantalla completa) y CTA principal `Explorar Proyectos ->`.
  - **Borde inferior visible:** regla `1px` que introduce el inicio del Capítulo 3/Lab (`03 / LENGUAJES Y HERRAMIENTAS: JAVA · JS · SQL · PYTHON · REACT · DOCKER`) o el riel lateral discreto de capítulos (`01–05`) para navegar suavemente entre secciones.

### 5.3 Capítulo 2 — Sobre Mí (Editorial Abierto, sin Cajas Repetitivas)
- Sustituye los 3 bloques encerrados (`¿Quién soy?`, `Datos Generales`, `Habilidades & Cualidades`) por:
  - Narrativa editorial en 2 columnas limpias separadas por una línea vertical `1px` y datos de contacto/identidad en formato ficha técnica monospace abierta (sin iconos en cajitas).
  - **Cualidades profesionales** presentadas como índice tipográfico interactivo con micro-ejemplos de cómo trabajas (ej. entrega en ExpoKinal, coordinación en KinalVR, adaptación ERP en MotoGarage).

### 5.4 Capítulo 3 — Laboratorio Original de Lenguajes y Herramientas (+ Videos en Código)
Reemplaza por completo la lista plana de `About.jsx`. Funciona en **2 modos complementarios sobre lienzo abierto**:
1. **Selector / Mapa Interactivo de Ecosistema (`Lenguajes` y `Herramientas`):**
   - **Lenguajes:** `Java`, `JavaScript`, `SQL`, `HTML5 & CSS3`, `Python` (usado en MotoGarage/Odoo y scripts IA).
   - **Herramientas (agrupadas con vista filtrable):**
     - *Frontend & 3D:* `React`, `React Native`, `TailwindCSS`, `Vite`, `JavaFX`, `WebXR & Three.js`.
     - *Backend & Arquitectura:* `Node.js & Express`, `Java EE`, `JWT & Auth`, `Microservicios`, `Odoo`.
     - *Datos & Infraestructura:* `PostgreSQL`, `MongoDB`, `Docker`, `Git & GitHub`, `Postman`, `CCNA (Redes)`, `Trello`.
2. **Inspector en Vivo + Video Explicativo Generado con Código (`@remotion/player`):**
   - Al seleccionar cualquier lenguaje o herramienta (por defecto arranca seleccionado `JavaScript` o `Java` listo para reproducir), el escenario derecho muestra:
     - **Reproductor Remotion interactivo (`@remotion/player`):** animación vectorial en vivo (con `ProfesorFunko` explicando en la esquina, diagramas SVG animados sin relleno de texto, barras/flujos HUD y subtítulos sincronizados con su clip de voz neuronal `es-MX-JorgeNeural` en `public/audio/tech/<slug>.mp3`).
     - **Ficha Técnica de Dominio Real (3 bloques limpios sin cajas):**
       1. *Qué domino específicamente* (ej. en Java: POO, JavaFX, Java EE, JDBC/MVC; en PostgreSQL: relaciones, transacciones ACID en NexusBank y ERP en MotoGarage).
       2. *Para qué se usa y cuándo elegirlo* (regla práctica de ingeniería + cuándo preferir otra opción).
       3. *Proyectos donde lo apliqué* (chips clicables que saltan directo al proyecto correspondiente en el Capítulo 5).

### 5.5 Capítulo 4 — Trayectoria Kinal (Pausa Luminosa en Papel Arquitectónico)
- Fondo claro `#F4F6F8` con retícula fina de ingeniería y acentos carmesí `#991B1B`.
- Recorrido cronológico abierto de **Quinto Perito → Sexto Perito → Actualidad (KinalVR & Móvil)** conectado por una línea de trazo animada por scroll, con etiquetas de hitos (`SHOESKI`, `ExpoKinal`, `React & APIs`, `KinalVR`) y enlace verificado a Fundación Kinal.

### 5.6 Capítulo 5 — Showcase Editorial de Proyectos (7 Proyectos + SHOESKI)
- Reemplaza el carrusel de tarjetas estrechas por un sistema unificado sobre **los 7 proyectos**:
  1. **Vista por defecto (`Todos`):**
     - **Proyectos Insignia (Formato Amplio Alternado):** `KinalVR`, `MotoGarage`, `GastroFlow`, `NexusBank` con galería interactiva limpia (`object-contain` optimizado para no recortar UI), resumen arquitectónico, aprendizajes y repositorios divididos donde aplica.
     - **Archivo Técnico Escaneable (debajo, separado por líneas `1px`):** `BloodLink`, `Proyecto ExpoKinal` y **`SHOESKI`** (con sus 4 capturas y enlace verificado a `https://github.com/ByronKinal/ProyectoB3PaginaWeb`). Al hacer clic en cualquier proyecto del archivo se despliega su galería y detalle inline.
  2. **Vista Filtrada (Categoría o Tecnología desde Capítulo 3):**
     - Los filtros de categoría (`Todos (7)`, `Full Stack`, `Backend / ERP`, `WebXR / 3D`, `Java / Desktop`) y los chips clicables del Laboratorio Tecnológico (por ejemplo `Odoo`, `Python`, `PostgreSQL`, `WebXR & Three.js`) **filtran sobre el conjunto completo de los 7 proyectos** (incluyendo los Insignia y los del Archivo).
     - Cuando hay un filtro activo (por categoría o por tecnología), se muestra un indicador claro (`Filtrado por: <criterio>` + botón `Ver todos`) y se listan todos los proyectos coincidentes con acceso inmediato a su galería, stack y enlaces, evitando pestañas vacías o saltos rotos.

### 5.7 Guía Interactivo `ProfesorFunko` SVG (Evolución del Funko de la Esquina)
- Reemplaza el `<img>` estático de `funko.png` en `App.jsx` por un componente React basado en el SVG `ProfesorFunko.tsx` (adaptado sin dependencias de Remotion para la UI global), con:
  - Cambio automático de pose según capítulo (`waving` en Hero, `gesture` en Sobre Mí, `idea` en Lab Tech, `pointer` en Trayectoria, `thumbs_up` / `clasped` en Proyectos).
  - Micro-drawer rápido al hacer clic: ofrece reproducir el video de presentación, saltar al Lab Tecnológico o abrir datos de contacto, manteniendo el guiño clásico de `"¡Hola Mundo!"` sin estorbar en móvil.

---

## 6. Fases de Implementación Detalladas

- **Fase 1 — Sistema Base, Fuentes, Tokens y Transiciones de Capítulo:**
  - Instalar `framer-motion` (o `motion`) y `@remotion/player` + `remotion` (verificando compatibilidad con React 19 y Vite 8).
  - Definir tokens en `src/index.css`, fuentes, `ChapterSection` (wrapper de identidad + transición por categoría), `ChapterRail` lateral y actualización sutil de `SnowTotoroBackground.jsx` por capítulo.
  - Corregir espaciado y accesibilidad de `Navbar.jsx` y `Footer.jsx`.
- **Fase 2 — Hero Editorial, Retrato Asimétrico y `ProfesorFunko` UI:**
  - Rediseñar `Home.jsx` con retrato poligonal sin círculo (`Perfil.jpeg`), slot del Video de Presentación y tributo integrado.
  - Crear `src/components/ProfesorFunkoAvatar.jsx` (SVG interactivo para la esquina) y conectarlo al estado del capítulo activo.
  - Rediseñar la sección narrativa de identidad (`About` limpio sin tarjetas).
- **Fase 3 — Producción del Video de Presentación en Código (`ia-video-creator`):**
  - Crear proyecto Remotion en `C:\Users\PC\Desktop\Video IA\codigo\remotion_portafolio_intro` con **dos composiciones nativas** (narrativa en 3.ª persona por `ProfesorFunko` + CTA orientado a primer empleo/prácticas Full Stack y proyectos freelance):
    1. `WebPresentation16x9` (`1920×1080`) exportado a `public/videos/presentacion-byron.mp4` para el Hero del portafolio.
    2. `ShortsPresentation9x16` (`1080×1920`) siguiendo estrictamente las safe zones, portada y reglas de `ia-video-creator`, exportado a `C:\Users\PC\Desktop\Video IA\` para redes sociales.
  - Sintetizar guion con `es-MX-JorgeNeural` (`synthesize_node.js`), masterizar audio con `imageio_ffmpeg` (`silenceremove` + `loudnorm -14 LUFS`), generar `timestamps.json`, animar escenas con `ProfesorFunko` y gráficos vectoriales, y verificar ambos renders.
- **Fase 4 — Laboratorio Tecnológico + Videos en Vivo (`@remotion/player` + TTS):**
  - Crear base de datos estructurada `src/data/techStack.js` para todos los lenguajes (5) y herramientas (17+) con: *qué sé hacer*, *para qué se usa*, *cuándo usarlo*, *proyectos relacionados* y guion corto de narración.
  - Generar clips de audio neuronal comprimidos (`public/audio/tech/*.mp3`) vía `node-edge-tts` + `imageio_ffmpeg` y sus `timestamps` por palabra.
  - Construir la composición modular `TechExplainerComposition` en Remotion (con escenas gráficas dedicadas por categoría: Lenguaje/Sintaxis/Runtime, Frontend/3D, Backend/APIs, Bases de Datos, DevOps/Redes) integrada mediante `@remotion/player` con `React.lazy` + fallback visual estático si audio está silenciado o bajo `prefers-reduced-motion`.
- **Fase 5 — Trayectoria Kinal y Proyectos (+ SHOESKI) + Enlace Cruzado:**
  - Rediseñar `Timeline.jsx` en su capítulo luminoso de papel arquitectónico.
  - Rediseñar `Projects.jsx` con Showcase amplio + Archivo filtrable de 7 proyectos incluyendo **SHOESKI** (`Foto1.png` + 3 capturas + repo verificado), conectado con el filtro desde el Laboratorio Tecnológico.
- **Fase 6 — Optimización de Assets, Pruebas Reales y Despliegue:**
  - Optimizar PNGs pesados de `src/assets/` manteniendo nitidez y reduciendo peso total.
  - Ejecutar `pnpm run lint`, `pnpm run build`, levantar servidor Express 5 (`node server/index.js`) y validar visualmente en desktop (1440×900) y móvil (390×844), probando reproducción del video MP4, `@remotion/player`, transiciones de capítulo y enlaces.
  - Verificar `Dockerfile` y preparar cambios para commit/push cuando lo indiques.

---

## 7. Decisiones que quedan para la Fase de Planificación (`writing-plans`) y Aprobación Visual
- Selección exacta del trío tipográfico Google Fonts / local y curación de los guiones cortos (de ~12–18s) de cada lenguaje y herramienta para mantener ritmo ágil sin relleno.
- Selección de la **composición exacta del primer viewport** entre las 3 estructuras generadas para la superficie (`Escenario Continuo de Autor`, `Dossier Vivo en Dos Planos`, `Plano Arquitectónico y Riel de Capítulos`).
