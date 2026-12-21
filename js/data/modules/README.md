# Modular Lesson Content Directory (`js/data/modules/`)

Future curriculum chunks are organized in this directory and loaded on demand by `js/data/lessons-registry.js` using ES module dynamic `import()`.

## Planned Module Layout

- `lessons-stage-05-07.js` — Stages 05–07 (Functions, Arrays, Objects)
- `lessons-stage-08-10.js` — Stages 08–10 (Array+Object+DOM, DOM Manipulation, Events)
- `lessons-stage-11-15.js` — Stages 11–15 (Browser APIs, Math/XYZ, CSSOM, `requestAnimationFrame`, Async)
- `lessons-stage-16-20.js` — Stages 16–20 (Three.js Fundamentals through 3D Interaction)

*(Stages 01–04 remain in `../lessons-stage-01-04.js` and `../visual-steps.js` for backward compatibility and are lazily loaded through the same registry.)*

## Module Export Contract

Each module file should export:
```js
export const LESSONS = {
  'stage-05': { /* 11-section bilingual lesson object */ }
};

export const VISUAL_STEPS = {
  'stage-05': [ /* optional guided visual step objects */ ]
};
```

When a module is implemented:
1. Add the file here.
2. Register its dynamic loader in `js/data/lessons-registry.js`.
3. Flip `available: true` for its stages in `js/data/curriculum.js`.
