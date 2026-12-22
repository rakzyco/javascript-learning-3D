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
