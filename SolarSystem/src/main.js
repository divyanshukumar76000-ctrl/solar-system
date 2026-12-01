import './style.css';
import { SceneManager } from './scene/SceneManager.js';
import { createInterface } from './ui/Dashboard.js';

const sceneHost = document.querySelector('#scene');
const status = document.querySelector('#render-status');

try {
  const solarScene = new SceneManager(sceneHost);
  createInterface({ onReset: () => solarScene.resetCamera() });
  status.textContent = '3D SCENE READY';
  window.addEventListener('pagehide', () => solarScene.dispose(), { once: true });
} catch (error) {
  console.error('Unable to initialize the 3D scene:', error);
  status.textContent = '3D SCENE UNAVAILABLE';
  sceneHost.innerHTML = '<div class="scene-error">The 3D scene could not start. Please check your browser WebGL support and reload.</div>';
}