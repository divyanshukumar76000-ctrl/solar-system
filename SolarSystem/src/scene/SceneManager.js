import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { PlanetManager } from '../planets/PlanetManager.js';

export class SceneManager {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x050713);
    this.scene.fog = new THREE.FogExp2(0x050713, 0.0022);

    this.mobileLayout = window.innerWidth < 700;
    this.camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1600);
    this.defaultCameraPosition = this.getDefaultCameraPosition();
    this.camera.position.copy(this.defaultCameraPosition);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.domElement.setAttribute('aria-label', 'Animated 3D solar system. Drag to look around and pinch or scroll to zoom.');
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = true;
    this.controls.minDistance = 8;
    this.controls.maxDistance = 110;
    this.controls.maxPolarAngle = Math.PI * 0.92;
    this.controls.target.set(0, 0, 0);
    this.controls.update();

    this.addStarField();
    this.addAmbientDust();
    this.planetManager = new PlanetManager(this.scene, { mobile: this.mobileLayout });

    this.clock = new THREE.Clock();
    this.onResize = () => this.resize();
    window.addEventListener('resize', this.onResize, { passive: true });
    this.resize();
    this.animate();
  }

  getDefaultCameraPosition() {
    return window.innerWidth < 700
      ? new THREE.Vector3(0, 27, 76)
      : new THREE.Vector3(0, 15, 42);
  }

  addStarField() {
    const count = window.innerWidth < 700 ? 1500 : 3000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0x9dbdff),
      new THREE.Color(0xffd7b0),
      new THREE.Color(0x9ce7e8)
    ];

    for (let i = 0; i < count; i++) {
      const radius = 90 + Math.random() * 520;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({
      size: 1.05,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    });
    this.stars = new THREE.Points(geometry, material);
    this.scene.add(this.stars);
  }

  addAmbientDust() {
    const count = 450;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 180;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 180;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      color: 0x7b8db9,
      size: 0.22,
      transparent: true,
      opacity: 0.32,
      depthWrite: false
    });
    this.dust = new THREE.Points(geometry, material);
    this.scene.add(this.dust);
  }

  resize() {
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 700 ? 1.25 : 1.6));
    this.renderer.setSize(width, height, false);
  }

  resetCamera() {
    this.defaultCameraPosition.copy(this.getDefaultCameraPosition());
    this.camera.position.copy(this.defaultCameraPosition);
    this.controls.target.set(0, 0, 0);
    this.controls.update();
  }

  animate = () => {
    this.animationFrame = requestAnimationFrame(this.animate);
    const deltaSeconds = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    if (this.stars) this.stars.rotation.y = elapsed * 0.0012;
    if (this.dust) this.dust.rotation.y = -elapsed * 0.0007;
    this.planetManager.update(deltaSeconds);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    cancelAnimationFrame(this.animationFrame);
    window.removeEventListener('resize', this.onResize);
    this.controls.dispose();
    const disposedTextures = new Set();
    this.scene.traverse((object) => {
      object.geometry?.dispose?.();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if (!material) return;
        Object.values(material).forEach((value) => {
          if (value?.isTexture && !disposedTextures.has(value)) {
            value.dispose();
            disposedTextures.add(value);
          }
        });
        material.dispose();
      });
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}