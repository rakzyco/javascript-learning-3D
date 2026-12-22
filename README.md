# JS3D Studio — JavaScript 3D Learning Studio

Interactive bilingual (**English / Khmer**) JavaScript & Three.js learning platform featuring **20 unlocked stages** (`stage-01`–`stage-20`), **45 practice challenges** (`c1`–`c45`), dedicated interactive visualizers, and a single shared Three.js 3D renderer.

## Phase 3C.13 Completion (Stage 20 Final Release)

- **Stages `01`–`20`:** All 20 stages unlocked and schema-validated (no Stage 21).
- **Practice Challenges `c1`–`c45`:** All 45 challenges preserved and validated (`c7`–`c45` include built-in model solutions).
- **Stage 20 Curriculum:** *JavaScript Web Workers & Multithreading* (`20.1`–`20.10`):
  - 20.1 Understanding Web Workers (Main Thread vs Worker Thread, DOM limitations)
  - 20.2 Dedicated Workers (`new Worker()`, `postMessage()`, `onmessage`, `terminate()`, errors)
  - 20.3 Shared Workers (`SharedWorker()`, `MessagePort`, `port.start()`)
  - 20.4 Structured Clone Algorithm (`structuredClone()`, supported & unsupported types)
  - 20.5 Transferable Objects (`ArrayBuffer`, transfer lists, detached buffers)
  - 20.6 `SharedArrayBuffer` & Cross-Origin Isolation (`COOP`/`COEP`, capability detection & fallback)
  - 20.7 `Atomics` (`load`, `store`, `add`, `sub`, `compareExchange`, `wait`/`notify`, race conditions)
  - 20.8 Async Work & Performance Trade-offs (`performance.now()`, batching)
  - 20.9 Web Workers with Three.js (CPU geometry on Workers, WebGL on Main Thread, optional `OffscreenCanvas`)
  - 20.10 Real-World Worker Architecture (lifecycle, progress, error recovery, cleanup)
- **Interactive Web Worker Visualizer (`js/visualizers/worker-visualizer.js`):** Spawns a real inline Blob-URL Dedicated Worker where supported, measures real Main Thread vs Worker timing via `performance.now()`, handles errors cleanly, and revokes Object URLs on terminate/reset/destroy.
- **Shared Three.js Integration:** Adds `sceneAPI.syncWorker(payload)` in `js/sandbox.js` and `renderWorkerScene(payload)` in `js/three-preview.js` reusing the single shared `LessonThreeStage` WebGL renderer.

## Browser Compatibility & `SharedArrayBuffer` Limitations

- **Dedicated Workers, `structuredClone()`, and Transferable `ArrayBuffer`:** Supported in modern desktop and mobile browsers.
- **`SharedArrayBuffer` & `Atomics`:** Require Cross-Origin Isolation HTTP response headers (`Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp`).
- **GitHub Pages note:** Static hosting on GitHub Pages does not allow custom COOP/COEP response headers by default. JS3D Studio detects `globalThis.crossOriginIsolated` before using `SharedArrayBuffer` and automatically falls back to `postMessage()` + Transferable `ArrayBuffer` so every stage works without special server configuration.
- **`Atomics.wait()`:** Permitted only inside Worker Threads; calling it on the browser Main Thread throws a `TypeError`.

## Running Locally

Because the studio uses native ES modules, serve it over HTTP rather than opening `index.html` via `file://`:

```bash
python3 -m http.server 8080
# Open http://localhost:8080 in your browser
```

## Deploying to GitHub Pages

1. Commit and push the repository contents (including `.github/workflows/static.yml`) to `main`.
2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included workflow deploys the static site with relative URLs and zero build step.

## Automated Testing Summary

Verified with Node.js v18 ESM QA scripts:
- JS syntax (`node --check`) on all JavaScript files
- Zero Thai characters (`\u0E00-\u0E7F`) and balanced CSS braces
- 100% EN/KM translation key parity and HTML `data-i18n*` coverage
- `CURRICULUM_STAGES`: 20 available stages (`stage-01`–`stage-20`), no `stage-21`
- `validateLessonSchema()` on all 20 stages
- Stage 20 `10/10` topic examples, `starterCode`, `modelSolution`, `6` visual steps, and `worker-visualizer.js` engine unit tests
- Practice Challenges `c1`–`c45`: `45/45` starters fail and `39/39` model solutions (`c7`–`c45`) pass
- **Manual browser verification required:** Real WebGL rendering, live Blob-URL Worker message timing inside a browser tab, interactive DOM events, Dark/Light themes, and responsive mobile layout (`<= 760px`).

## Phase 4.1 — Multi-Track Architecture & Category Integration

JS3D Studio now organizes **59 total stages** across **4 independent learning tracks** without altering any existing Core Stage IDs or `localStorage` progress:

| Track | Track ID | Stage Namespace | Stages | Status |
| :--- | :--- | :--- | :---: | :--- |
| **JavaScript Core** | `core` | `stage-01`–`stage-20` (canonical alias `core-stage-01`–`core-stage-20`) | 20 | Unlocked & Complete |
| **DOM & Browser** | `dom` | `dom-stage-01`–`dom-stage-12` | 12 | Architecture & Catalog Ready |
| **CSS & Animation** | `css` | `css-stage-01`–`css-stage-12` | 12 | Architecture & Catalog Ready |
| **Three.js 3D** | `threejs` | `three-stage-01`–`three-stage-15` | 15 | Architecture & Catalog Ready |

- **Root Cause Fixed:** All 20 Core stages previously used `category: 'fundamentals'` or `'data'`, leaving `dom`, `motion`/`css`, and `threejs` filters with zero matches.
- **Independent Modules:** Separate curriculum metadata under `js/data/tracks/` (`dom-curriculum.js`, `css-curriculum.js`, `threejs-curriculum.js`), independent `js/data/tracks-registry.js`, planned lazy loaders in `js/data/lessons-registry.js` (`dom-01-12`, `css-01-12`, `three-01-15`), canonical ID resolver (`resolveLessonId`), per-track progress snapshots, and combined category + cross-track search.


## Phase 4.2 — DOM & Browser Track (12 Stages Completed)

- **Unlocked Track**: All 12 **DOM & Browser** stages (`dom-stage-01` through `dom-stage-12`) are now live with complete English and Khmer explanations, interactive `topicGuide` cards, beginner-friendly runnable examples, common mistakes, and guided exercises with model solutions.
- **Interactive DOM & Browser Visualizer**: Added `js/visualizers/dom-visualizer.js` with four live modes (**DOM Tree**, **Event Flow**, **Storage**, and **Fetch API**) synced to the shared Three.js `LessonThreeStage` (`renderDomScene` / `sceneAPI.syncDom`).
- **Practice Challenges (`c1`–`c48`)**: Added 3 DOM & Browser challenges (`c46` DOM Query & Safe Text, `c47` Event Delegation Router, `c48` Safe JSON Storage Helper) while preserving `c1`–`c45`.
- **Track Status**:
  - **JavaScript Core**: 20 / 20 stages unlocked (`stage-01`–`stage-20`)
  - **DOM & Browser**: 12 / 12 stages unlocked (`dom-stage-01`–`dom-stage-12`)
  - **CSS & Animation**: 12 stages planned (locked for Phase 4.3)
  - **Three.js 3D**: 15 stages planned (locked for Phase 4.4)


## Phase 4.3 — CSS & Animation Track (12 Stages Completed)

- **Unlocked Track**: All 12 **CSS & Animation** stages (`css-stage-01` through `css-stage-12`) are now live with complete English and Khmer explanations, interactive `topicGuide` examples, runnable code, common mistakes, and guided exercises with model solutions.
- **Interactive CSS & Animation Visualizer**: Added `js/visualizers/css-visualizer.js` with six live modes (**CSSOM**, **Box Model**, **2D/3D Transform**, **Motion**, **JS rAF**, and **Scroll / IO**) synced to the shared Three.js `LessonThreeStage` (`renderCssScene` / `sceneAPI.syncCss`).
- **Practice Challenges (`c1`–`c51`)**: Added 3 CSS & Animation challenges (`c49` CSS Variable Theme Controller, `c50` Interactive 3D Transform Controller, `c51` JavaScript Animation Controller) while preserving `c1`–`c48`.
- **Track Status**:
  - **JavaScript Core**: 20 / 20 stages unlocked (`stage-01`–`stage-20`)
  - **DOM & Browser**: 12 / 12 stages unlocked (`dom-stage-01`–`dom-stage-12`)
  - **CSS & Animation**: 12 / 12 stages unlocked (`css-stage-01`–`css-stage-12`)
  - **Three.js 3D**: 15 stages planned (locked for Phase 4.4)


## Phase 4.4 — Three.js 3D Track (All 59 Stages & 4 Tracks Completed)

- **Unlocked Final Track**: All 15 **Three.js 3D** stages (`three-stage-01` through `three-stage-15`) are now live with complete English and Khmer explanations, runnable examples, step-by-step guides, common pitfalls, and model solutions.
- **Interactive Three.js 3D Visualizer**: Added `js/visualizers/three-visualizer.js` with 11 live modes (**Scene**, **Geometry**, **XYZ**, **Lighting**, **Camera**, **Texture**, **Animation**, **Raycast**, **GLB Model**, **Particles**, and **Post-FX**) driving the single shared `LessonThreeStage` WebGLRenderer (`renderThreeTrackScene` / `sceneAPI.syncThree`) with recursive GPU resource disposal (`disposeObject3D`).
- **Practice Challenges (`c1`–`c56`)**: Added 5 Three.js 3D challenges (`c52` Create a 3D Scene, `c53` Build a Geometry Controller, `c54` Control a 3D Object with XYZ Coordinates, `c55` Create a Raycasting Interaction, `c56` Build an Interactive 3D Scene) while preserving `c1`–`c51`.
- **Final 4-Track Status (59 / 59 Unlocked)**:
  - **JavaScript Core**: 20 / 20 stages unlocked (`stage-01`–`stage-20`)
  - **DOM & Browser**: 12 / 12 stages unlocked (`dom-stage-01`–`dom-stage-12`)
  - **CSS & Animation**: 12 / 12 stages unlocked (`css-stage-01`–`css-stage-12`)
  - **Three.js 3D**: 15 / 15 stages unlocked (`three-stage-01`–`three-stage-15`)


## Phase 4.4 — Complete Small-Screen & Mobile Responsive Optimization

- **Supported Viewports (Portrait & Landscape):** Optimized from `320×568` (iPhone SE / very small phones), `360×640` (Small Android), `375×667` (iPhone 7), `390×844` (Modern iPhone), `414×896` (Large Phone), `768×1024` (Tablet), `1024×768` (Small Desktop / Landscape Tablet), `1366×768` (Desktop), through `1920×1080+` (Large Desktop).
- **Fluid Containment & Breakpoints (`css/responsive.css`):**
  - Enforces `box-sizing: border-box`, `min-width: 0`, and `max-width: 100%` across all flex/grid workspaces, cards, editors, console panels, and all 4-track visualizers without hiding overflow on `body`.
  - Dedicated responsive breakpoints at `<= 1120px`, `<= 1024px`, `<= 900px` (slide-in drawer with `100dvh`), `<= 768px`, `<= 600px`, `<= 480px`, `<= 375px`, `<= 320px`, plus `@media (max-height: 480px) and (orientation: landscape)`.
  - Internal horizontal scrolling for code editors, `<pre>` code blocks, and tables (`overflow-x: auto`) with `overflow-wrap: anywhere` on console logs and long Khmer/English text.
  - iOS Safari safe-area support via `viewport-fit=cover` and `env(safe-area-inset-*)` while preserving full pinch-to-zoom accessibility and `:focus-visible` keyboard focus rings.
- **Responsive Three.js Canvas (`js/three-preview.js`):**
  - Replaces the old `280px`/`260px` minimum width floor with dynamic container sizing (`Math.max(clientWidth, 160)` and `width: 100%; max-width: 100%`) so the WebGL canvas never overflows `320px` viewports.
  - Listens to `ResizeObserver`, `window.resize`, and `window.orientationchange` (cleaned up in `dispose()`) and caps mobile `devicePixelRatio` at `1.5` on viewports `<= 480px` while preserving the single shared `WebGLRenderer`.
