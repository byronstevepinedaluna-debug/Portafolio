# Sistema de Diseño — Portafolio Byron Pineda (`ByronSteve.`)

> **Concepto:** Plano Arquitectónico y Crónica Técnica en Dos Polaridades — un escenario editorial continuo sin cajas repetidas donde la presentación en video con código (Remotion), la guía viva de *El Profesor Funko Pop* y el cambio deliberado a papel arquitectónico claro en la trayectoria de Fundación Kinal estructuran la narrativa técnica en español.

## 1. Polaridades y Paleta Cromática

El portafolio evita un botón genérico de Light/Dark y asigna **polaridad fija por capítulo**: los capítulos `01`, `02`, `03`, `05` y pie de página operan en estudio oscuro obsidiana; el capítulo `04` (*Trayectoria en Fundación Kinal*) invierte limpiamente hacia papel arquitectónico claro para distinguir el registro académico.

| Token (`@theme`) | Hex | Polaridad | Uso exacto |
| --- | --- | --- | --- |
| `--color-studio-bg` | `#0B0E14` | Oscuro | Lienzo base Hero, Identidad, Tech Lab, Proyectos y Footer |
| `--color-studio-surface` | `#121722` | Oscuro | Fondos sutiles de reproductores, tabs activos e índice |
| `--color-studio-border` | `#1E293B` | Oscuro | Retículas, líneas divisorias `1px` y bordes estructurales |
| `--color-studio-text` | `#F1F5F9` | Oscuro | Lectura principal de alto contraste sobre obsidiana |
| `--color-studio-muted` | `#94A3B8` | Oscuro | Coordenadas mono, metadatos y descripciones secundarias |
| `--color-paper-bg` | `#F4F6F8` | Claro | Lienzo exclusivo Capítulo `04` (`#trayectoria`) |
| `--color-paper-surface` | `#FFFFFF` | Claro | Etiquetas técnicas y nodos inactivos en papel |
| `--color-paper-border` | `#CBD5E1` | Claro | Regla cronológica y líneas horizontales en Capítulo `04` |
| `--color-paper-ink` | `#0F172A` | Claro | Tipografía principal de alto contraste en Capítulo `04` |
| `--color-paper-muted` | `#475569` | Claro | Metadatos de fase y notas al pie sobre papel |
| `--color-crimson` / `--color-crimson-bright` | `#991B1B` / `#DC2626` | Acento | Eje arquitectónico, barra titular Hero, botones primarios y pines activos |
| `--color-telemetry` | `#38BDF8` | Telemetría | Estados en vivo del reproductor Remotion, enlaces y acentos técnicos |

## 2. Tipografía Auto-alojada

Las fuentes WOFF2 residen en `public/fonts/` sin peticiones externas en tiempo de ejecución:

- **Display (`--font-display`):** `Saira Condensed` (pesos `700`, `800`) — titulares condensados de impacto (`BYRON PINEDA`, títulos de capítulo y nombres de proyecto).
- **Cuerpo (`--font-sans`):** `Archivo` (variable `400..700`, normal e itálica) — lectura editorial, narrativa de proyectos, cita a Alejandro Taboada y definiciones técnicas.
- **Telemetría (`--font-mono`):** `JetBrains Mono` (variable `400..700`) — coordenadas (`LAT 14.63°N · GUATEMALA`), numeración de capítulos (`01`..`05`), etiquetas de stack y reloj de video.

## 3. Reglas Geométricas y Superficies

- **Cero retratos circulares (`rounded-full` prohibido en fotografía):** El retrato real de graduación (`Perfil.jpeg`) usa `.clip-portrait-diagonal` (`polygon(22% 0%, 100% 0%, 100% 76%, 78% 100%, 0% 100%, 0% 24%)`) con recorte `object-cover object-top` y mirillas en rojo carmesí.
- **Arquitectura abierta sobre líneas `1px`:** Sin tarjetas apiladas con sombras pesadas ni barras de porcentaje en habilidades. Las listas de datos (`dl`), habilidades blandas (`ol`), filtros y proyectos alternados usan divisiones editoriales finas.
- **Navegación por fases sin desplazamiento interminable:** `App.jsx` muestra un capítulo activo a la vez (`01 Inicio`, `02 Sobre Mí`, `03 Stack`, `04 Kinal`, `05 Proyectos`, `06 Contacto`) controlado por la barra superior, `ChapterRail` y `PhaseStepper` (`Anterior` / `Siguiente`). Tanto `Navbar` como `ChapterRail`, `PhaseStepper` y `ProfesorFunkoAvatar` adaptan su polaridad automáticamente (`data-polarity="light"` en `#trayectoria`).

## 4. Sistema de Video Programático y Movimiento

- **Hero Reel (`16:9` pre-renderizado en 5 estilos evolutivos + Prólogo Isekai B&N V4):** Compuesto en código Remotion + Three.js + Blender 5.3 (`ByronPersonalVideo.tsx`, archivos `presentacion-byron-v6.mp4` y `presentacion-poster-v6.webp` sin caché larga en Express) con prólogo de comedia Isekai B&N (entidad celestial, alma expresiva y mapa de Latinoamérica → Guatemala), carteles editoriales de edad/etapa (`15 → 16 → 17 → 18 → VR → HOY`), transiciones temáticas de evolución, subtítulos horizontales 16:9, escena de liderazgo Product Owner en PS1 Low-Poly (`64×64 NearestFilter`), historia real de `KinalVR` (`128` escenas 360°), modelos Blender de familia, logos oficiales, capturas/video real de proyectos, 70+ SFX y narración `Qwen3-TTS` Voz Oficial #13 masterizada a `-14 LUFS`.
- **Tech Lab en vivo (`@remotion/player`):** `RemotionTechStage.jsx` se carga bajo demanda en chunk diferido (`TechVideoPlayer.jsx`), renderizando `TechExplainerComposition.jsx` para **27 tecnologías** (`5` lenguajes + `22` herramientas, incluyendo `Gemini IA`, `Remotion`, `FFmpeg`, `Edge-TTS` y `Whisper Sync`) junto a una tabla interactiva de conexiones reales sincronizada con `public/audio/tech/*.mp3` y `src/data/techAudioTimestamps.json`.
- **Accesibilidad de movimiento (`prefers-reduced-motion`):** Envolvente global `<MotionConfig reducedMotion="user">` y hook `usePrefersReducedMotion`; en modo reducido los explicadores técnicos cambian de inmediato sin animación y ofrecen pista `<audio controls>` directa junto al guion escrito.
