# Solar System Explorer — Phase 1

A responsive browser-based 3D educational project built with Vite and Three.js.

## Phase 1 includes
- Three.js scene and WebGL renderer
- Responsive perspective camera
- Interactive OrbitControls (mouse, touch and pinch zoom)
- Procedural star field and subtle ambient dust
- Reset camera button
- Responsive English interface for Android and desktop
- Adaptive pixel ratio for balanced performance
- Basic cleanup and WebGL initialization error handling

## Requirements
- Node.js 20.19+ or 22.12+
- A modern browser with WebGL support

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite. To create a production build:
```bash
npm run build
npm run preview
```

## Controls
- Desktop: drag to rotate, scroll to zoom, right-drag to pan.
- Android: touch-drag to rotate, pinch to zoom, two-finger pan where supported.
- Use **Reset camera** to return to the initial view.

## Project structure
```text
src/
  main.js
  scene/SceneManager.js
  ui/Dashboard.js
  style.css
```

## Phase 1 scope note
This is the foundation only. The Sun, planets, moons, orbit paths, planet information panels and quiz are intentionally reserved for later phases.

## Performance note
The renderer caps device pixel ratio (1.25 on narrow/mobile screens and 1.6 otherwise). Actual performance varies by device and browser.
