# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers, engineering leads, and potential freelance/project collaborators evaluating Byron Steve Pineda Luna's Full Stack skills, real projects, and hands-on engineering maturity. Secondary users are peers and technical communities checking live demos, source repositories, and code-driven educational videos.

## Product Purpose

Present Byron Steve Pineda Luna (18, Full Stack developer & **Perito en Computación** graduate from Fundación Kinal in Guatemala, November 2026) through an interactive, non-boxed web portfolio that proves both software engineering craft and technical communication clarity. Visitors must be able to immediately understand who Byron is, watch his code-generated presentation video, explore what he specifically knows about each programming language and tool (backed by code-generated explainer videos on *what* each is for and *when* to use it), follow his academic growth at Kinal, and inspect his 7 real projects with source links and live deployments.

## Positioning

Unlike static developer portfolios that repeat card grids and percentage bars, Byron's portfolio pairs full-stack software proof with an interactive **code-generated video system** powered by his Remotion + Edge-TTS character pipeline (`ProfesorFunko`), explaining both *what he built* and *when/why to choose each language or tool* in practice.

## Operating Context

- Deployed as a production React + Vite SPA served by Express 5 (`server/index.js`) inside a Docker container on Render (`NODE_ENV=production`, `PORT=80`).
- Local Remotion video authoring workspace lives alongside `C:\Users\PC\Desktop\Video IA\codigo\`, producing MP4 videos and audio assets via `node-edge-tts` (`es-MX-JorgeNeural`) and `imageio_ffmpeg`.
- Visitors access across desktop and mobile browsers via direct links from GitHub, LinkedIn, CompuTrabajo, or CV/applications.

## Capabilities and Constraints

- **Hybrid Code-Generated Video System:**
  - Main personal presentation video pre-rendered in **two native Remotion compositions**: a `16:9` widescreen web edition (`public/videos/presentacion-byron.mp4`) embedded in the portfolio Hero, and a separate `9:16` vertical (`1080×1920`) edition strictly following `ia-video-creator` (`C:\Users\PC\Desktop\Video IA\`) for Shorts/Reels/LinkedIn. Both feature `ProfesorFunko` presenting Byron in **3rd person** (*"Te presento a Byron Pineda..."*) with a closing CTA oriented toward a junior Full Stack role, supervised internships (*prácticas*), and freelance collaborations.
  - Language and tool explainer capsules rendered interactively in-browser via `@remotion/player` (`4.0.x`, compatible with React 19) synced with compressed Edge-TTS narration, keeping Git/Docker asset bloat bounded.
- **Navigation & Section Architecture:** Continuous chapter-based scroll experience with **fixed chapter polarity** (studio dark `#0B0E14` default across Hero, Identity, Tech Lab, and Projects, inverting cleanly to bright architectural paper `#F4F6F8` on the Kinal Timeline chapter; Navbar adapts contrast dynamically on scroll, removing the redundant global Light/Dark toggle). Supported by keyboard/anchor chapter navigation.
- **Confirmed Content Scope:** Preserve personal bio, Kinal affiliation (`https://www.kinal.org.gt/`), memorial quote and tribute to Alejandro Taboada Sánchez (1997–2019), contact/social links (GitHub, LinkedIn, CompuTrabajo, email, phone/WhatsApp), and all 7 real projects (KinalVR, MotoGarage, GastroFlow, NexusBank, BloodLink, Proyecto ExpoKinal, plus restored SHOESKI using its 4 screenshots in `src/assets/SHOESKI/` and verified repo `https://github.com/ByronKinal/ProyectoB3PaginaWeb`).
- **Hard Constraints:** React 19 (`^19.2.6`), Vite 8, Tailwind CSS v4, Express 5 catch-all serving `dist/`, no invented commercial testimonials/metrics, no unverified external links, and full support for `prefers-reduced-motion`.

## Brand Commitments

- **Color & Identity Anchor:** Evolved Steel / Deep Slate & Crimson palette (`#0B0E14`, `#121722`, `#991B1B`) with fixed chapter-driven polarity shift (`#F4F6F8` light paper on Kinal Timeline) that remains unmistakably Byron's own identity (distinct from `siliezar.studio`'s orange/gaming-3D world).
- **Signature Mascot & Avatar:** Animated SVG Funko Pop presenter (`ProfesorFunko`, navy suit & royal blue tie) plus subtle nods to Duke (Java mascot), replacing the old passive `Hola Mundo` corner image with a context-aware interactive presenter.
- **Portrait Rule:** Profile photo (`src/assets/Perfil.jpeg`) must NEVER appear inside a circular `rounded-full` frame.
- **Anti-Boxing Rule:** Eliminate repetitive encapsulated rounded-box grids across Hero, About/Skills, Timeline, and Projects in favor of open-canvas editorial compositions, hairlines, interactive consoles/nodes, and chapter-level transitions.

## Evidence on Hand

- Uploaded Kinal graduation portrait (`media_1796086457482_61823f18.jpg` — Byron Steve Pineda Luna holding his Fundación Kinal *Perito en Computación* diploma, November 2026, beside the Guatemala flag) replacing the earlier `src/assets/Perfil.jpeg`
- `src/assets/duke.png`, `src/assets/funko.png`, and `C:\Users\PC\Desktop\Video IA\codigo\remotion_pasta_termica\src\components\ProfesorFunko.tsx` (SVG component with 7 poses, lip-sync, blink, breathing)
- `C:\Users\PC\Desktop\Video IA\codigo\synthesize_node.js` and `public/sfx/` audio effects
- Real project screenshot sets in `src/assets/`: `KinalVr/` (4), `MotoGarage/` (3), `GastroFlow/` (3), `Nexusbank/` (3), `blolink/` (4), `Proyecto ExpoKinal/` (3), `SHOESKI/` (4)
- Verified GitHub repositories and Render live deployments recorded in `src/pages/Projects.jsx`

## Product Principles

1. **Prove with Working Artifacts, Not Claims:** Every technology listed explains real usage, trade-offs, and linked projects—never bare skill percentages.
2. **Every Chapter Earns Its Own Identity:** Scrolling across categories triggers deliberate atmospheric, layout, and motion transitions rather than stacked identical sections.
3. **Code-as-Media Transparency:** Explainer videos and animations demonstrate real engineering craft directly in the browser without turning the repository into a multi-gigabyte media archive.
4. **Speed & Clarity Under Real Constraints:** Heavy PNG screenshots and media load lazily/progressively so first paint and scroll responsiveness stay snappy on Render and mobile connections.

## Accessibility & Inclusion

- Preserve Spanish (`lang="es"`) copy clarity, high text contrast across light/dark chapter shifts, full keyboard focus/chapter navigation, `<track>`/visual subtitle clarity in Remotion videos, and graceful motion reduction under `prefers-reduced-motion`.
