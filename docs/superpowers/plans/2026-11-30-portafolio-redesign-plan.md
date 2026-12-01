# Portafolio Byron Pineda Redesign & Remotion Video System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform Byron Pineda's portfolio into a dynamic, chapter-driven open-canvas web experience (`Experience` mode) matching the approved blueprint design (`dealt-2`), integrating a custom Remotion-authored presentation video (`16:9` web + `9:16` Shorts), interactive `@remotion/player` language/tool explainers with Edge-TTS audio, non-circular portrait framing, contextual SVG `ProfesorFunko`, and all 7 real projects including SHOESKI.

**Architecture:** The React 19 + Vite 8 + Tailwind v4 SPA uses fixed chapter-driven polarity (studio obsidian `#0B0E14` across Hero, Identity, Tech Lab, and Projects; bright architectural paper `#F4F6F8` exclusively on Chapter 4 Kinal Timeline) with scroll-synced `Navbar`, `ChapterRail`, and `ProfesorFunkoAvatar`. Video media uses a hybrid pipeline: a Remotion project in `C:\Users\PC\Desktop\Video IA\codigo\remotion_portafolio_intro` pre-renders the flagship 3rd-person presentation MP4 (`16:9` for Hero + `9:16` vertical per `ia-video-creator`), while 23 language and tool explainers run live in-browser via lazy-loaded `@remotion/player` synced with compact neural `.mp3` narration and word timestamps.

**Tech Stack:** React 19.2.6, Vite 8.0.12, Tailwind CSS v4.3.0, `framer-motion` (14.x), `remotion` & `@remotion/player` (4.0.x), `react-icons` 5.6.0, Express 5.2.1 (`server/index.js`), Vitest 5.x + `@testing-library/react` 16.3.x, Node-Edge-TTS (`synthesize_node.js`), Python `imageio_ffmpeg`.

**Spec:** [2026-11-30-portafolio-redesign-design.md](file:///C:/Users/PC/.gemini/antigravity/scratch/Portafolio/docs/superpowers/specs/2026-11-30-portafolio-redesign-design.md)  
**Approved Visual Comp:** `.impeccable/mocks/decision/dealt-2.png` (`seed:9f6205ced59f0c4b`)

---

## Global Constraints

- React `19.2.6`, Vite `8.0.12`, Tailwind CSS `v4.3.0`, Express `5.2.1`, `pnpm` (`Dockerfile`).
- Fixed chapter polarity: dark studio (`#0B0E14` / `#121722`) in Chapters 1, 2, 3, and 5; light architectural paper (`#F4F6F8` / `#0F172A`) exclusively in Chapter 4 (`#trayectoria`). No Light/Dark toggle button in `Navbar.jsx`.
- Profile photo (`src/assets/Perfil.jpeg` replaced by the uploaded Kinal graduation photo `media_1796086457482_61823f18.jpg` showing Byron with his *Perito en Computación* diploma) MUST NEVER use `rounded-full`; always use diagonal architectural polygon `clip-path` (`object-cover object-top`) + `1px` crimson offset frame.
- Update academic status copy accurately across Hero, Identity, Timeline, and Presentation Video to reflect graduation as **Perito en Computación (Fundación Kinal, Noviembre 2026)**.
- Zero repetitive encapsulated card grids (`rounded-2xl` boxes); use open-canvas typography, `1px` hairlines (`#1E293B`), and chapter transitions respecting `prefers-reduced-motion`.
- Local `@font-face` WOFF2 font files served from `public/fonts/` (zero external `fonts.googleapis.com` stylesheet links for `first-viewport`).
- Dual Remotion presentation renders (`WebPresentation16x9` → `public/videos/presentacion-byron.mp4` + `presentacion-poster.png`; `ShortsPresentation9x16` → `C:\Users\PC\Desktop\Video IA\`) narrated in 3rd person by `ProfesorFunko` (`es-MX-JorgeNeural`) with CTA targeting junior Full Stack role, supervised internships, and freelance projects.
- All 7 real projects (`KinalVR`, `MotoGarage`, `GastroFlow`, `NexusBank`, `BloodLink`, `Proyecto ExpoKinal`, `SHOESKI` with verified repo `https://github.com/ByronKinal/ProyectoB3PaginaWeb`) share unified filtering and cross-chapter linking from the Tech Lab.
- Preserve Alejandro Taboada Sánchez (1997–2019) memorial quote, Kinal links (`https://www.kinal.org.gt/`), and real contact details; zero invented claims or percentage skill bars.

## Review Focus

1. **React 19 + `@remotion/player` runtime & bundle splitting:** Ensure `TechVideoPlayer` mounts cleanly inside React 19 (`strictMode`), code-splits `@remotion/player`, and never breaks initial load (`Task 7`).
2. **Unified 7-project filtering & Tech Lab cross-linking:** Ensure every technology in `techStack.js` and every category pill filters across all 7 projects with zero empty filter tabs (`Task 8`).
3. **Navbar / ChapterRail contrast across Chapter 4 light-paper boundary:** Ensure `Navbar`, `ChapterRail`, and `ProfesorFunkoAvatar` invert ink/surfaces cleanly when `#trayectoria` is active (`Task 2` & `Task 5`).
4. **Tech explainer audio + word-timestamp parity & reduced-motion fallback:** Ensure every language/tool slug in `techStack.js` maps to a real `public/audio/tech/<slug>.mp3` and non-empty timestamps, with clean fallback when muted or under `prefers-reduced-motion` (`Task 6` & `Task 7`).
5. **Production Express 5 serving & zero 404 assets:** Ensure `dist/` built by Vite serves `/`, `/favicon.svg`, `/videos/presentacion-byron.mp4`, `/audio/tech/*.mp3`, and `/fonts/*.woff2` with HTTP 200 through `node server/index.js` (`Task 9`).

---

## File Map (Created / Modified)

- `package.json`, `index.html`, `vite.config.js`, `src/index.css`, `public/favicon.svg`, `public/fonts/*`
- `src/data/chapters.js`, `src/data/projectsData.js`, `src/data/techStack.js`, `src/data/techAudioTimestamps.json`
- `src/hooks/useActiveChapter.js`, `src/hooks/usePrefersReducedMotion.js`
- `src/components/ChapterSection.jsx`, `src/components/ChapterRail.jsx`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/SnowTotoroBackground.jsx`
- `src/components/HeroVideoStage.jsx`, `src/components/ProfesorFunkoAvatar.jsx`, `src/components/TechVideoPlayer.jsx`, `src/components/Timeline.jsx`
- `src/remotion/TechExplainerComposition.tsx`
- `src/pages/Home.jsx`, `src/pages/IdentitySection.jsx`, `src/pages/TechLab.jsx`, `src/pages/Projects.jsx`
- `src/App.jsx`
- Tests in `src/__tests__/`
- Remotion Studio project in `C:\Users\PC\Desktop\Video IA\codigo\remotion_portafolio_intro\` + batch tech audio script `C:\Users\PC\Desktop\Video IA\codigo\build_portafolio_tech_audio.py`

---

### Task 1 (Fase 1a): Dependencies, Local Fonts, Favicon, Vitest & Impeccable Build-Phase Setup

**Files:**
- Modify: `package.json`, `vite.config.js`, `index.html`, `src/index.css`
- Create: `public/favicon.svg`, `public/fonts/*.woff2`, `src/test/setup.js`, `src/__tests__/setup.test.jsx`
- Impeccable artifacts: `.impeccable/build/` (via `build-phase start` + `comp-spec`)

**Interfaces:**
- Produces: Installed runtime deps (`framer-motion`, `@remotion/player`, `remotion`), test runner (`pnpm test`), local `@font-face` declarations for `'Space Grotesk'`, `'Plus Jakarta Sans'`, and `'JetBrains Mono'`, and measured `comp-spec` regions for `dealt-2.png`.

- [ ] **Step 1: Install frontend, Remotion Player, and Vitest dependencies**

Run in `C:\Users\PC\.gemini\antigravity\scratch\Portafolio`:
```powershell
pnpm add framer-motion @remotion/player remotion
pnpm add -D vitest @testing-library/react @testing-library/jest-dom jsdom
```
Verify installed versions resolve cleanly with `react@19.2.6` without peer mismatches.

- [ ] **Step 2: Configure Vitest & write failing smoke/font setup test**

Add `"test": "vitest run"` to `package.json` scripts, configure `test: { environment: 'jsdom', setupFiles: './src/test/setup.js' }` in `vite.config.js`, create `src/test/setup.js` importing `@testing-library/jest-dom/vitest`, and write `src/__tests__/setup.test.jsx` asserting `index.html` has no external Google Fonts `<link>` and `public/favicon.svg` + local `@font-face` rules exist.

- [ ] **Step 3: Run test to verify it fails**

Run: `pnpm test src/__tests__/setup.test.jsx`
Expected: FAIL because `public/favicon.svg` and local `@font-face` rules do not exist yet.

- [ ] **Step 4: Bundle local WOFF2 fonts, create SVG favicon, and update `index.html` & `src/index.css`**

Download WOFF2 font files for `Space Grotesk` (600, 700), `Plus Jakarta Sans` (400, 500, 600, 700), and `JetBrains Mono` (400, 500, 700) into `public/fonts/`. Replace Google Fonts links in `index.html` with clean `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />` and `<html lang="es" class="dark">`. Create `public/favicon.svg` (monogram `BP` in obsidian `#0B0E14` + crimson `#991B1B`). Define `@font-face`, `@theme` tokens (`--color-studio-bg: #0B0E14`, `--color-studio-surface: #121722`, `--color-studio-border: #1E293B`, `--color-crimson: #991B1B`, `--color-crimson-bright: #DC2626`, `--color-telemetry: #38BDF8`, `--color-paper-bg: #F4F6F8`, `--color-paper-ink: #0F172A`), and utility classes (`.clip-portrait-diagonal`, `.blueprint-grid`) in `src/index.css`.

- [ ] **Step 5: Start Impeccable comp-led build state & measure `dealt-2.png` regions**

Run:
```powershell
$cmd = "C:\Users\PC\.gemini\config\plugins\impeccable\skills\impeccable\scripts\impeccable.cmd"
& $cmd build-phase start --comp .impeccable/mocks/decision/dealt-2.png --artifact src/App.jsx
& $cmd comp-spec --comp .impeccable/mocks/decision/dealt-2.png --grid
```
Inspect the numbered grid, author `.impeccable/build/regions.json` classifying the portrait (`image`) and video launchpad poster (`plate`) plus semantic `text`/`control`/`chrome` regions, run `comp-spec --inspect-map`, `comp-spec --regions`, and `font-match --measure` / `--rank` on the lead text region, then advance `spec` gate (`build-phase advance`).

- [ ] **Step 6: Run test to verify pass & commit**

Run: `pnpm test src/__tests__/setup.test.jsx`
Expected: PASS.
Commit:
```bash
git add package.json pnpm-lock.yaml vite.config.js index.html src/index.css public/favicon.svg public/fonts src/test src/__tests__/setup.test.jsx
git commit -m "chore: setup design tokens, local fonts, favicon, and vitest"
```

---

### Task 2 (Fase 1b): Chapter Architecture, Scroll Polarity Hook, `Navbar`, `ChapterRail`, `ChapterSection`, & `Footer`

**Files:**
- Create: `src/data/chapters.js`, `src/hooks/useActiveChapter.js`, `src/hooks/usePrefersReducedMotion.js`, `src/components/ChapterSection.jsx`, `src/components/ChapterRail.jsx`, `src/__tests__/chaptersPolarity.test.jsx`
- Modify: `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/SnowTotoroBackground.jsx`

**Interfaces:**
- Produces:
  - `CHAPTERS`: array of `{ id, index, label, shortLabel, polarity: 'dark' | 'light', funkoPose, funkoTip }`
  - `useActiveChapter(sectionIds)`: `{ activeChapterId: string, activeChapter: object, scrollToChapter: (id: string) => void }`
  - `usePrefersReducedMotion()`: `boolean`
  - `ChapterSection({ id, number, title, polarity, children })`: section shell applying chapter identity and animated `clip-path`/opacity reveal.
  - `ChapterRail({ chapters, activeChapterId, polarity, onSelect })`: fixed desktop right-edge navigation rail (`01`–`05`).

- [ ] **Step 1: Write failing tests for chapter polarity and Navbar light/dark adaptation**

Write `src/__tests__/chaptersPolarity.test.jsx` testing:
1. `CHAPTERS` defines 5 chapters (`inicio`, `sobre-mi`, `tecnologias`, `trayectoria`, `proyectos`), with ONLY `trayectoria` having `polarity: 'light'`.
2. `Navbar` renders NO theme toggle (`Sol`/`Luna`) button and renders links (`Inicio`, `Sobre Mí`, `Stack`, `Kinal`, `Proyectos`) without overlapping classes.
3. When `activeChapterId === 'trayectoria'`, `Navbar` and `ChapterRail` apply light-paper adaptive classes (`data-polarity="light"`).

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test src/__tests__/chaptersPolarity.test.jsx`
Expected: FAIL (`Cannot find module '../data/chapters'`).

- [ ] **Step 3: Implement `chapters.js`, hooks, `ChapterSection`, `ChapterRail`, and update `Navbar`, `Footer`, `SnowTotoroBackground`**

- Create `src/data/chapters.js` and `src/hooks/usePrefersReducedMotion.js` + `src/hooks/useActiveChapter.js` (using `IntersectionObserver` + scroll position fallback).
- Create `src/components/ChapterSection.jsx` using `framer-motion` (`motion.section` with subtle `viewport={{ once: true, amount: 0.15 }}` entrance transition disabled cleanly when `prefersReducedMotion` is true, always keeping content visible by default).
- Create `src/components/ChapterRail.jsx` with clean vertical index buttons (`01`–`05`), crimson active bar, and keyboard-accessible labels.
- Refactor `src/components/Navbar.jsx`: remove `isDark` state and theme toggle button; accept `activeChapterId` & `polarity` props; ensure generous gap between `ByronSteve.` wordmark, center navigation links (`Inicio`, `Sobre Mí`, `Stack`, `Kinal`, `Proyectos`), and right icon links (GitHub, LinkedIn, CompuTrabajo).
- Refine `src/components/Footer.jsx` to match open-canvas obsidian `#0B0E14` + `1px` top hairline + crisp social/contact links (Guatemala · Kinal · Email · GitHub · LinkedIn · CompuTrabajo).
- Refine `src/components/SnowTotoroBackground.jsx`: lower particle count (`14`) and opacity (`0.12–0.22`) of Duke (`duke.png`) and blueprint snowflakes, dimming automatically when `polarity === 'light'` so Chapter 4 remains crisp.

- [ ] **Step 4: Run test to verify pass & commit**

Run: `pnpm test src/__tests__/chaptersPolarity.test.jsx`
Expected: PASS.
Commit:
```bash
git add src/data/chapters.js src/hooks src/components/ChapterSection.jsx src/components/ChapterRail.jsx src/components/Navbar.jsx src/components/Footer.jsx src/components/SnowTotoroBackground.jsx src/__tests__/chaptersPolarity.test.jsx
git commit -m "feat: add chapter polarity architecture, rail navigation, and adaptive navbar"
```

---

### Task 3 (Fase 3): Remotion Presentation Videos (`16:9` Web + `9:16` Shorts) via `ia-video-creator`

**Files:**
- Create in `C:\Users\PC\Desktop\Video IA\codigo\remotion_portafolio_intro\`:
  - `package.json`, `tsconfig.json`, `remotion.config.ts`
  - `build_intro_audio.py`
  - `src/index.ts`, `src/Root.tsx`, `src/data/introScript.ts`
  - `src/components/ProfesorFunko.tsx` (copied/extended from `remotion_pasta_termica` with all needed poses: `waving`, `thinking`, `pointer`, `idea`, `gesture`, `clasped`), `src/components/AnimatedProfesor.tsx`, `src/components/DynamicSubtitles.tsx`
  - `src/compositions/WebPresentation16x9.tsx`, `src/compositions/ShortsPresentation9x16.tsx`, `src/compositions/ShortsCoverThumbnail.tsx`
- Output artifacts:
  - `C:\Users\PC\Desktop\Video IA\codigo\remotion_portafolio_intro\public\audio.wav` + `sfx/` (copied from `remotion_pasta_termica/public/sfx/`)
  - `C:\Users\PC\.gemini\antigravity\scratch\Portafolio\public\videos\presentacion-byron.mp4` (`1920×1080` compressed H.264)
  - `C:\Users\PC\.gemini\antigravity\scratch\Portafolio\public\videos\presentacion-poster.png` (frame 0 of `WebPresentation16x9`)
  - `C:\Users\PC\Desktop\Video IA\Byron Pineda - Full Stack Developer.mp4` (`1080×1920`)
  - `C:\Users\PC\Desktop\Video IA\Byron Pineda - Full Stack Developer_portada.png` (`1080×1920`)

**Interfaces:**
- Produces: Web MP4 + frame-0 poster at `public/videos/presentacion-byron.mp4` and `public/videos/presentacion-poster.png` ready for Hero `<video>` stage and `impeccable` `plates` verification, plus standalone `9:16` Shorts deliverable.

- [ ] **Step 1: Scaffold `remotion_portafolio_intro` & install Remotion 4.0.260**

Create `C:\Users\PC\Desktop\Video IA\codigo\remotion_portafolio_intro`, copy `public/sfx/` and `ProfesorFunko.tsx`, `AnimatedProfesor.tsx`, `Perfil.jpeg`, and project screenshots into `public/assets/`, and install dependencies via `pnpm install`.

- [ ] **Step 2: Author 3rd-person presentation script (~45–52s) & synthesize neural audio**

Write `build_intro_audio.py` using `synthesize_node.js` (`es-MX-JorgeNeural`, `rate: +6%`, `pitch: -2Hz`) + `imageio_ffmpeg` (`silenceremove 0.32s` + EQ + single final `loudnorm -14 LUFS, TP -1.5`).  
Script structure (3rd-person `ProfesorFunko` narrator, zero filler intros):
1. *Gancho (0s):* "¿Buscas un desarrollador Full Stack que domine desde la base de datos hasta interfaces en tiempo real? Te presento a Byron Pineda."
2. *Identidad & Kinal:* "A sus 18 años, formado en Fundación Kinal en Guatemala, Byron transforma problemas complejos en software limpio usando Java, JavaScript, SQL y Python."
3. *Proyectos Reales:* "Ha construido plataformas reales como KinalVR en WebXR, MotoGarage sobre Odoo y Docker, GastroFlow y NexusBank con seguridad JWT."
4. *CTA & Despedida:* "Explora cada lenguaje, herramienta y código en su portafolio. Está listo para su primer empleo, prácticas Full Stack o tu próximo proyecto freelance. ¡Contáctalo hoy!"

Run `python build_intro_audio.py` and verify `public/audio.wav` + `src/data/timestamps.json` are created with exact frame duration.

- [ ] **Step 3: Build `WebPresentation16x9` (1920×1080) and `ShortsPresentation9x16` + `CoverThumbnail` (1080×1920)**

Ensure `ShortsPresentation9x16` obeys every rule in `ia-video-creator/SKILL.md` (frame 0 = cover with titular in `Y: 300–550`, zero emojis, zero watermarks, transparent karaoke subtitles at `top: 1010` with `6px` black stroke, `ProfesorFunko` 320×490 changing pose per scene and waving at outro, open dark canvas without boxed frames, dynamic HUD bars/pulses every 2.5s). Ensure `WebPresentation16x9` mirrors the exact same energy and visual quality tailored to `1920×1080` Hero landscape (`REEL DE PRESENTACIÓN` aesthetic matching `dealt-2.png`).

- [ ] **Step 4: Render outputs, optimize web MP4 & verify still frames**

Render with `pnpm exec remotion`:
- Still frame 0 of `WebPresentation16x9` → `Portafolio/public/videos/presentacion-poster.png`
- Full `WebPresentation16x9` → temp MP4 → re-encode with `imageio_ffmpeg` (`libx264 -crf 24 -preset slow -movflags +faststart -pix_fmt yuv420p`, target < 8 MB) → `Portafolio/public/videos/presentacion-byron.mp4`
- `ShortsCoverThumbnail` → `C:\Users\PC\Desktop\Video IA\Byron Pineda - Full Stack Developer_portada.png`
- `ShortsPresentation9x16` → `C:\Users\PC\Desktop\Video IA\Byron Pineda - Full Stack Developer.mp4`
Inspect rendered still frames (`frame 0`, `mid`, `outro`) using `read_file` to verify zero collisions, crisp subtitles, and pose transitions. Run `impeccable embed-prompt` on `Portafolio/public/videos/presentacion-poster.png` and register `Perfil.jpeg` provenance in `Portafolio`.

---

### Task 4 (Fase 2a): Hero Blueprint Stage (`Home.jsx`), Diagonal Portrait & `HeroVideoStage`

**Files:**
- Create: `src/components/HeroVideoStage.jsx`, `src/__tests__/hero.test.jsx`
- Modify: `src/pages/Home.jsx`
- Impeccable gates: `plates` advance + `hero` scaffold & `comp-diff` verification

**Interfaces:**
- Consumes: `public/videos/presentacion-byron.mp4`, `public/videos/presentacion-poster.png`, `src/assets/Perfil.jpeg`
- Produces: `HeroVideoStage({ videoSrc, posterSrc, onOpenProjects })` and `Home({ onNavigateToProjects, onNavigateToTech })` matching `dealt-2.png` blueprint composition.

- [ ] **Step 1: Replace `src/assets/Perfil.jpeg`, complete `plates` provenance, and advance `plates` phase**

Copy the user-uploaded Kinal graduation photo (`C:\Users\PC\.gemini\antigravity\brain\61271a8f-d53e-46f6-8627-d073049a2ab3\.user_uploaded\media_1796086457482_61823f18.jpg`, `731×1024`) over `src/assets/Perfil.jpeg`, and verify `public/videos/presentacion-poster.png` exists as the declared video poster plate. Embed provenance prompts (`embed-prompt`), verify with `impeccable build-phase advance` for `plates`, and generate layout scaffold (`impeccable build-phase scaffold`).

- [ ] **Step 2: Write failing test for Hero structure & non-circular portrait**

Write `src/__tests__/hero.test.jsx` verifying:
1. `Home` renders `BYRON PINEDA`, `FULL STACK & CÓDIGO EN VIDEO`, Alejandro Taboada Sánchez tribute (`1997 - 2019`), `Explorar Proyectos`, and bottom strip `03 / LENGUAJES Y HERRAMIENTAS`.
2. Portrait `<img>` (`alt*="Byron Pineda"`) and its parent frame NEVER contain `rounded-full`.
3. `<video>` element renders with `poster="/videos/presentacion-poster.png"`, `<source src="/videos/presentacion-byron.mp4">`, and working play/mute toggle controls.

- [ ] **Step 3: Run test to verify it fails**

Run: `pnpm test src/__tests__/hero.test.jsx`
Expected: FAIL (`HeroVideoStage` missing and old `Home.jsx` still uses `rounded-full`).

- [ ] **Step 4: Implement `HeroVideoStage.jsx` and redesign `Home.jsx`**

Build `HeroVideoStage.jsx` (clean `16:9` frame with `REEL DE PRESENTACIÓN · CÓDIGO + VOZ` telemetry pill, play/pause overlay button, timeline scrubber, mute/unmute, fullscreen button, zero clutter). Refactor `Home.jsx` matching `dealt-2.png`: faint blueprint `1px` grid (`#1E293B`), monospace corner coordinates (`01 · PORTAFOLIO` / `LAT 14.63°N · GUATEMALA`), central `1px` crimson horizontal crosshair axis (`+`), diagonal polygon `clip-path` portrait on the left above Alejandro Taboada tribute, `BYRON PINEDA` + crimson subtitle bar + `HeroVideoStage` + `Explorar Proyectos ->` on the right, and bottom `1px` hairline bar introducing `03 / LENGUAJES Y HERRAMIENTAS: JAVA · JS · SQL · PYTHON · REACT · DOCKER`.

- [ ] **Step 5: Run test & Impeccable Hero verification**

Run `pnpm test src/__tests__/hero.test.jsx` → PASS.  
Run `pnpm run build`, serve briefly, capture `.impeccable/review/hero-repro.png` via `impeccable first-viewport` and run `impeccable build-phase advance` to verify the Hero gate passes against `dealt-2.png`! Commit:
```bash
git add src/components/HeroVideoStage.jsx src/pages/Home.jsx src/__tests__/hero.test.jsx
git commit -m "feat: implement architectural blueprint hero with diagonal portrait and presentation video stage"
```

---

### Task 5 (Fase 2b): Interactive `ProfesorFunkoAvatar` UI & Open-Canvas Identity (`IdentitySection.jsx`)

**Files:**
- Create: `src/components/ProfesorFunkoAvatar.jsx`, `src/pages/IdentitySection.jsx`, `src/__tests__/identityAndFunko.test.jsx`
- Modify: `src/App.jsx` (temporary wiring before Chapter 3–5 components land)

**Interfaces:**
- Produces:
  - `ProfesorFunkoAvatar({ activeChapterId, polarity, onPlayPresentation, onJumpToChapter })`: animated SVG character using the exact geometry of `ProfesorFunko.tsx` with pose switching per active chapter, speech bubble, and quick-action drawer.
  - `IdentitySection()`: open-canvas editorial `#sobre-mi` chapter (bio, monospace contact/profile ledger, and interactive soft-skills index without rounded card boxes).

- [ ] **Step 1: Write failing test for `ProfesorFunkoAvatar` and `IdentitySection`**

Write `src/__tests__/identityAndFunko.test.jsx` testing:
1. `ProfesorFunkoAvatar` switches SVG pose indicator (`data-pose`) when `activeChapterId` changes (`inicio` → `waving`, `sobre-mi` → `gesture`, `tecnologias` → `idea`, `trayectoria` → `pointer`, `proyectos` → `clasped`), and clicking toggles its interactive quick-menu showing `"Hola Mundo"` greeting + jump actions.
2. `IdentitySection` renders Byron's full name (`Byron Steve Pineda Luna`), age (`18 años`), Kinal link (`https://www.kinal.org.gt/`), WhatsApp (`+502 3698 9854`), email (`byronstevepinedaluna@gmail.com`), and all 6 soft skills in an interactive open-canvas layout without `rounded-2xl` card boxes.

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test src/__tests__/identityAndFunko.test.jsx`
Expected: FAIL (`Cannot find module`).

- [ ] **Step 3: Implement `ProfesorFunkoAvatar.jsx` and `IdentitySection.jsx`**

Port the vector geometry of `ProfesorFunko.tsx` cleanly into `src/components/ProfesorFunkoAvatar.jsx` (with optional idle blink/breathing disabled under `usePrefersReducedMotion()`), contextual speech pill, and non-intrusive quick drawer (`Reproducir Presentación`, `Ir al Lab Tech`, `Contactar`). Build `src/pages/IdentitySection.jsx` with 2-column open-canvas layout separated by `1px` slate hairlines, monospace data ledger, and interactive soft-skills selector where clicking any quality reveals a concrete real-project proof snippet.

- [ ] **Step 4: Run test to verify pass & commit**

Run: `pnpm test src/__tests__/identityAndFunko.test.jsx`
Expected: PASS.
Commit:
```bash
git add src/components/ProfesorFunkoAvatar.jsx src/pages/IdentitySection.jsx src/__tests__/identityAndFunko.test.jsx
git commit -m "feat: add interactive ProfesorFunkoAvatar and open-canvas identity chapter"
```

---

### Task 6 (Fase 4a): Tech Stack Data (`techStack.js`) & 23 Neural Edge-TTS Audio Clips

**Files:**
- Create: `src/data/techStack.js`, `src/data/techAudioTimestamps.json`, `src/__tests__/techStackData.test.jsx`
- Create script: `C:\Users\PC\Desktop\Video IA\codigo\build_portafolio_tech_audio.py`
- Output audio: `public/audio/tech/<slug>.mp3` (23 short mono MP3 files, < 150 KB each)

**Interfaces:**
- Produces:
  - `TECH_CATEGORIES` and `TECH_ITEMS`: 5 languages (`java`, `javascript`, `sql`, `html-css`, `python`) + 18 tools (`react`, `react-native`, `javafx`, `tailwindcss`, `vite`, `webxr-threejs`, `nodejs-express`, `java-ee`, `jwt-auth`, `microservicios`, `odoo`, `mongodb`, `postgresql`, `docker`, `git-github`, `postman`, `trello`, `ccna`) with `{ slug, name, category, tier, whatIKnow, whatItIsFor, whenToUse, relatedProjectIds, diagramPreset, accentColor, spokenScript, audioSrc }`.
  - `techAudioTimestamps.json`: `{ [slug]: { duration, durationInFrames, words: [{ word, start, end }] } }`.

- [ ] **Step 1: Write failing validation test for `techStack.js` & `techAudioTimestamps.json` parity**

Write `src/__tests__/techStackData.test.jsx` asserting:
1. All 5 languages and 18 tools exist with non-empty `whatIKnow`, `whatItIsFor`, `whenToUse`, `spokenScript`, and >= 1 `relatedProjectIds`.
2. Every item's `slug` exists in `techAudioTimestamps.json` with `duration > 3` seconds, `words.length > 5`, and a corresponding file in `public/audio/tech/<slug>.mp3`.

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test src/__tests__/techStackData.test.jsx`
Expected: FAIL (`techStack.js` missing).

- [ ] **Step 3: Author `src/data/techStack.js` & batch-generate all 23 neural audio tracks**

Write accurate, realistic content in `src/data/techStack.js` grounded strictly in Byron's real projects (no inflated claims). Write `C:\Users\PC\Desktop\Video IA\codigo\build_portafolio_tech_audio.py` calling `synthesize_node.js` (`es-MX-JorgeNeural`, `rate: +8%`) + `imageio_ffmpeg` (`silenceremove 0.25s`, `loudnorm -14 LUFS`, encoded as compact `libmp3lame -ac 1 -b:a 64k`) writing directly to `Portafolio/public/audio/tech/<slug>.mp3` and generating `Portafolio/src/data/techAudioTimestamps.json`. Run the script and verify total audio directory footprint stays under ~4 MB.

- [ ] **Step 4: Run test to verify pass & commit**

Run: `pnpm test src/__tests__/techStackData.test.jsx`
Expected: PASS.
Commit:
```bash
git add src/data/techStack.js src/data/techAudioTimestamps.json public/audio/tech src/__tests__/techStackData.test.jsx
git commit -m "feat: add language and tool knowledge base with Edge-TTS explainer audio"
```

---

### Task 7 (Fase 4b): Interactive Tech Lab (`TechLab.jsx`) & Live `@remotion/player` Explainer Composition

**Files:**
- Create: `src/remotion/TechExplainerComposition.tsx` (or `.jsx`), `src/components/TechVideoPlayer.jsx`, `src/pages/TechLab.jsx`, `src/__tests__/techLab.test.jsx`

**Interfaces:**
- Consumes: `TECH_ITEMS`, `TECH_CATEGORIES`, `techAudioTimestamps.json`, `ProfesorFunko` SVG, `usePrefersReducedMotion`
- Produces: `TechLab({ onSelectProjectTech })` (`id="tecnologias"`) rendering category tabs, open-canvas tech node matrix, lazy-loaded `@remotion/player` live composition with synchronized audio & karaoke captions, 3 open-canvas technical explanation columns (*Qué domino*, *Para qué se usa*, *Cuándo elegirlo*), and clickable project links.

- [ ] **Step 1: Write failing component test for `TechLab` & `TechVideoPlayer`**

Write `src/__tests__/techLab.test.jsx` mocking `@remotion/player` lightweight preview in jsdom while also verifying real non-mocked `TechExplainerComposition` frame rendering at frame `0` and frame `60`, plus asserting:
1. Default selected technology renders its title, *Qué domino*, *Para qué se usa*, *Cuándo usarlo*, and related projects.
2. Switching categories (`Lenguajes`, `Backend & Arquitectura`, `Bases de Datos`, etc.) and clicking another tech updates the active inspector and passes the new `inputProps` (`item`, `timestamps`) to `TechVideoPlayer`.
3. Clicking a related project chip calls `onSelectProjectTech(item.name)`.

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test src/__tests__/techLab.test.jsx`
Expected: FAIL.

- [ ] **Step 3: Implement `TechExplainerComposition.jsx`, `TechVideoPlayer.jsx`, and `TechLab.jsx`**

- Build `src/remotion/TechExplainerComposition.jsx` (`1280×720` @ 30fps): dark blueprint canvas, `ProfesorFunko` animated with lip-sync against `timestamps.words`, animated technical vector diagrams keyed by `diagramPreset` (`language-runtime`, `frontend-ui`, `backend-api`, `database-acid`, `infra-network`), animated HUD bars/pulses, and transparent high-contrast karaoke captions (`Audio` from `remotion` synced cleanly to `item.audioSrc`).
- Build `src/components/TechVideoPlayer.jsx`: wraps `React.lazy(() => import('@remotion/player'))` inside `<Suspense>` with custom controls (Play/Pause, Replay, Mute toggle, visual badge `EN VIVO · REMOTION + VOZ IA`) and static storyboard fallback when `usePrefersReducedMotion()` is true.
- Build `src/pages/TechLab.jsx`: open-canvas layout with `1px` hairline dividers, category filter bar with counts, interactive tech selector strip, live `TechVideoPlayer` showcase + 3 editorial explanation columns + related project jump pills.

- [ ] **Step 4: Run test to verify pass & commit**

Run: `pnpm test src/__tests__/techLab.test.jsx`
Expected: PASS.
Commit:
```bash
git add src/remotion src/components/TechVideoPlayer.jsx src/pages/TechLab.jsx src/__tests__/techLab.test.jsx
git commit -m "feat: build interactive TechLab with live Remotion Player language and tool videos"
```

---

### Task 8 (Fase 5): Light-Paper Kinal Chronicle (`Timeline.jsx`) & Unified 7-Project Editorial Showcase (`Projects.jsx` + `SHOESKI`)

**Files:**
- Create: `src/data/projectsData.js`, `src/__tests__/projectsAndTimeline.test.jsx`
- Modify: `src/components/Timeline.jsx`, `src/pages/Projects.jsx`, `src/App.jsx` (wire all 5 chapters + `ChapterRail` + `ProfesorFunkoAvatar` + cross-chapter `techFilter` state)

**Interfaces:**
- Produces:
  - `PROJECTS`: all 7 real projects (`kinalvr`, `motogarage`, `gastroflow`, `nexusbank`, `bloodlink`, `expokinal`, `shoeski`), each with `{ id, title, tier: 'flagship' | 'archive', categories, technologies, year, description, learnedSkills, images, githubLink, liveLink }`.
  - `Projects({ activeTechFilter, onClearTechFilter })` (`id="proyectos"`): unified filter logic over all 7 projects.

- [ ] **Step 1: Write failing tests for all 7 projects, SHOESKI recovery, unified filters & Timeline light-paper chapter**

Write `src/__tests__/projectsAndTimeline.test.jsx` verifying:
1. `PROJECTS` contains 7 entries including `SHOESKI` (`https://github.com/ByronKinal/ProyectoB3PaginaWeb`, 4 images).
2. Every technology in `TECH_ITEMS` matches >= 1 project in `PROJECTS` (or has an explicit alias map tested cleanly), and every category pill (`Todos (7)`, `Full Stack`, `Backend / ERP`, `WebXR / 3D`, `Java / Desktop`) returns >= 1 matching project.
3. Passing `activeTechFilter="Docker"` to `Projects` immediately filters down to matching projects (`MotoGarage`) and exposes a `"Ver todos (7)"` reset button.
4. `Timeline` renders all 3 Kinal stages (`Actualidad (Este Año)`, `Sexto Perito`, `Quinto Perito`) with light-paper polarity styling (`bg-[#F4F6F8]`, `text-[#0F172A]`) and Kinal links.

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test src/__tests__/projectsAndTimeline.test.jsx`
Expected: FAIL.

- [ ] **Step 3: Implement `projectsData.js`, redesign `Timeline.jsx`, `Projects.jsx`, and assemble `App.jsx`**

- Create `src/data/projectsData.js` consolidating all 7 projects (including `SHOESKI` with `Foto1.png` first and its 3 captures, plus `Python`, `Odoo`, `Docker`, `WebXR`, `JWT`, etc. aligned cleanly with `TECH_ITEMS`).
- Redesign `src/components/Timeline.jsx` (`id="trayectoria"`): deliberate `#F4F6F8` architectural light-paper ground with faint `#CBD5E1` engineering grid, `#0F172A` editorial typography, animated vertical scroll progress rule in `#991B1B`, and open-canvas milestone columns without boxed cards.
- Redesign `src/pages/Projects.jsx` (`id="proyectos"`): dark `#0B0E14` open-canvas showcase:
  - Unified filter bar at top (`Todos (7)`, `Full Stack`, `Backend / ERP`, `WebXR / 3D`, `Java / Desktop`) + active Tech Lab chip banner.
  - When `Todos (7)` and no tech filter: alternates wide **Proyectos Insignia** (`KinalVR`, `MotoGarage`, `GastroFlow`, `NexusBank`) with interactive clean image viewer (`object-contain` + subtle prev/next) and inline monospace tech stacks, followed by the `1px` hairline **Archivo Técnico Escaneable** (`BloodLink`, `Proyecto ExpoKinal`, `SHOESKI`) with inline accordion/expandable preview.
  - When a category or tech filter is active: filters across **all 7 projects** cleanly in the wide spotlight layout so no filter ever renders empty.
- Assemble complete `src/App.jsx` connecting `Navbar`, `ChapterRail`, `Home`, `IdentitySection`, `TechLab`, `Timeline`, `Projects`, `Footer`, and `ProfesorFunkoAvatar` with cross-chapter filter & smooth scroll jump.

- [ ] **Step 4: Run tests to verify pass & commit**

Run: `pnpm test`
Expected: ALL Vitest suites PASS.
Commit:
```bash
git add src/data/projectsData.js src/components/Timeline.jsx src/pages/Projects.jsx src/App.jsx src/__tests__/projectsAndTimeline.test.jsx
git commit -m "feat: add light-paper Kinal chronicle and unified 7-project editorial showcase with SHOESKI"
```

---

### Task 9 (Fase 6): Asset Optimization, Express 5 / Docker Check & Impeccable Audits

**Files:**
- Modify: heavy PNG screenshots in `src/assets/` (convert oversized > 400KB screenshots to crisp WebP via Pillow/ffmpeg or resize/re-import in `projectsData.js`), `DESIGN.md`, `.impeccable/design.json`
- Verify: `server/index.js`, `Dockerfile`, `.impeccable/review/` captures

- [ ] **Step 1: Optimize oversized project PNG screenshots**

Convert > 400 KB PNG captures in `src/assets/` (`KinalVr`, `GastroFlow`, `Nexusbank`, `SHOESKI`, `Proyecto ExpoKinal`) to high-quality `.webp` (quality 85, max width 1600px) using Python Pillow, update imports in `src/data/projectsData.js`, and remove replaced heavyweight PNGs so bundle weight drops dramatically while preserving sharpness. Re-run `impeccable embed-prompt --scan src/assets public/videos` to verify provenance on shipping rasters.

- [ ] **Step 2: Run full test suite, ESLint, production Vite build, & Express 5 verification**

Run:
```powershell
pnpm test
pnpm run lint
pnpm run build
```
Start `node server/index.js` on test port (`$env:PORT=4173; node server/index.js`), verify HTTP 200 on `/`, `/favicon.svg`, `/videos/presentacion-byron.mp4`, `/audio/tech/javascript.mp3`, and SPA fallback `/proyectos`, then cleanly stop server.

- [ ] **Step 3: Run Impeccable visual, motion, detector & finish reviews**

1. Run `impeccable first-viewport` and `impeccable motion-capture` (normal & `--reduced-motion`) capturing `desktop.png` (1440×900) and `mobile.png` (390×844) into `.impeccable/review/`, plus `impeccable comp-diff` against `dealt-2.png` and advance remaining `build-phase` gates (`sections`, `motion`, `responsive`).
2. Run `impeccable detect --json --changed` and fix any mechanical findings in one clean batch.
3. Spawn fresh `impeccable-finish-reviewer` and `impeccable-motion-reviewer` (or follow fallback if unsupported), fix any material findings, record `build-phase finish --disposition ship`, and generate `DESIGN.md` + `.impeccable/design.json` via `impeccable-documenter` / `document.md`.

- [ ] **Step 4: Final verification & git status review**

Re-run `pnpm test`, `pnpm run lint`, `pnpm run build`, verify `Dockerfile` integrity, check `git status` (ensuring temporary `.impeccable/mocks/`, `.impeccable/review/`, `.impeccable/questions/` stay ignored), and commit final changes ready for user-approved push to GitHub.
