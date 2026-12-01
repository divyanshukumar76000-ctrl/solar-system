import * as THREE from 'three';

export class OrbitManager {
  constructor(scene, planets, { mobile = false } = {}) {
    this.group = new THREE.Group();
    this.group.name = 'Planetary orbits';
    const segments = mobile ? 96 : 160;
    const material = new THREE.LineBasicMaterial({
      color: 0x8798bd,
      transparent: true,
      opacity: 0.37,
      depthWrite: false,
      toneMapped: false
    });

    planets.forEach(({ orbitRadius, name }) => {
      const points = [];
      for (let i = 0; i < segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(angle) * orbitRadius, -0.035, Math.sin(angle) * orbitRadius));
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const orbit = new THREE.LineLoop(geometry, material);
      orbit.name = `${name} orbit`;
      this.group.add(orbit);
    });

    scene.add(this.group);
  }
}
