import { OrbitManager } from './OrbitManager.js';
import { Planet } from './Planet.js';
import { Sun } from './Sun.js';

export const PLANET_DATA = [
  { name: 'Mercury', radius: 0.34, orbitRadius: 3.2, orbitSpeed: 0.72, rotationSpeed: 0.14, axialTilt: 0.03, surface: 'rocky', baseColor: '#77736e', seed: 1, startAngle: 2.4 },
  { name: 'Venus', radius: 0.54, orbitRadius: 4.65, orbitSpeed: 0.43, rotationSpeed: -0.035, axialTilt: 177.4, surface: 'venus', baseColor: '#d9a353', seed: 2, startAngle: 4.6 },
  { name: 'Earth', radius: 0.57, orbitRadius: 6.1, orbitSpeed: 0.31, rotationSpeed: 0.8, axialTilt: 23.4, surface: 'earth', baseColor: '#174d9b', seed: 3, startAngle: 0.7, emissive: '#061b48' },
  { name: 'Mars', radius: 0.43, orbitRadius: 7.55, orbitSpeed: 0.23, rotationSpeed: 0.76, axialTilt: 25.2, surface: 'rocky', baseColor: '#a44d32', seed: 4, startAngle: 3.5 },
  { name: 'Jupiter', radius: 1.52, orbitRadius: 9.9, orbitSpeed: 0.14, rotationSpeed: 1.15, axialTilt: 3.1, surface: 'jupiter', baseColor: '#c48650', seed: 5, startAngle: 5.4 },
  { name: 'Saturn', radius: 1.28, orbitRadius: 12.35, orbitSpeed: 0.1, rotationSpeed: 0.98, axialTilt: 26.7, surface: 'saturn', baseColor: '#d9c18b', seed: 6, startAngle: 2.9 },
  { name: 'Uranus', radius: 0.82, orbitRadius: 14.8, orbitSpeed: 0.075, rotationSpeed: -0.62, axialTilt: 97.8, surface: 'uranus', baseColor: '#72cbd2', seed: 7, startAngle: 1.1, emissive: '#06383c' },
  { name: 'Neptune', radius: 0.8, orbitRadius: 17.25, orbitSpeed: 0.06, rotationSpeed: 0.72, axialTilt: 28.3, surface: 'neptune', baseColor: '#164b9c', seed: 8, startAngle: 4.0, emissive: '#071a52' }
];

export class PlanetManager {
  constructor(scene, { mobile = false } = {}) {
    this.sun = new Sun({ mobile });
    scene.add(this.sun.group);
    this.planets = PLANET_DATA.map((data) => new Planet(data, { mobile }));
    this.planets.forEach((planet) => scene.add(planet.group));
    this.orbits = new OrbitManager(scene, PLANET_DATA, { mobile });
  }

  update(deltaSeconds) {
    this.sun.update(deltaSeconds);
    this.planets.forEach((planet) => planet.update(deltaSeconds));
  }
}
