# Solar System Explorer

A responsive browser-based 3D educational project built with Vite and Three.js.

## Features
- Three.js scene and WebGL renderer
- Responsive perspective camera
- Interactive OrbitControls (mouse, touch and pinch zoom)
- Procedural star field and subtle ambient dust
- Animated Sun and all eight planets with generated local surface textures
- Saturn's tilted, multi-band 3D rings and visible planetary orbit paths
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
  planets/
    OrbitManager.js
    Planet.js
    PlanetManager.js
    Sun.js
  scene/SceneManager.js
  ui/Dashboard.js
  style.css
```

## Visual scale and animation
Planet sizes and orbital distances are intentionally compressed and visually scaled so the complete planetary sequence can be explored on desktop and mobile; the scene is not a fully true-to-scale scientific model. Orbital paths are circular and planetary orbital motion is accelerated for an educational visualization. Planet and Sun animation share the scene's single frame loop and use elapsed frame time.

## Performance note
The renderer caps device pixel ratio (1.25 on narrow/mobile screens and 1.6 otherwise). Texture resolution and mesh detail are also reduced on narrow screens. Actual performance varies by device and browser.
