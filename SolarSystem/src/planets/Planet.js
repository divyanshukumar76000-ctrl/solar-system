import * as THREE from 'three';

const textureSize = (mobile) => (mobile ? 256 : 384);

function createSurfaceTexture(planet, mobile) {
  const width = textureSize(mobile);
  const height = width / 2;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  const random = (() => {
    let seed = planet.seed;
    return () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
  })();

  context.fillStyle = planet.baseColor;
  context.fillRect(0, 0, width, height);

  if (planet.surface === 'earth') {
    context.fillStyle = '#438b53';
    const continents = [
      [[0.08, 0.27], [0.17, 0.19], [0.25, 0.22], [0.28, 0.32], [0.24, 0.4], [0.22, 0.53], [0.16, 0.59], [0.13, 0.48], [0.09, 0.43]],
      [[0.27, 0.53], [0.34, 0.51], [0.37, 0.61], [0.34, 0.73], [0.31, 0.87], [0.27, 0.79], [0.25, 0.65]],
      [[0.43, 0.25], [0.51, 0.2], [0.57, 0.24], [0.59, 0.33], [0.55, 0.4], [0.51, 0.38], [0.48, 0.47], [0.43, 0.42], [0.4, 0.33]],
      [[0.53, 0.45], [0.61, 0.44], [0.65, 0.52], [0.63, 0.64], [0.59, 0.7], [0.56, 0.62]],
      [[0.68, 0.3], [0.77, 0.24], [0.88, 0.29], [0.91, 0.4], [0.84, 0.48], [0.79, 0.43], [0.73, 0.48], [0.68, 0.4]],
      [[0.79, 0.65], [0.84, 0.61], [0.87, 0.69], [0.83, 0.75]]
    ];
    for (const points of continents) {
      context.beginPath();
      points.forEach(([x, y], index) => {
        const px = x * width;
        const py = y * height;
        if (index === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      });
      context.closePath();
      context.fill();
    }
    context.fillStyle = 'rgba(177, 154, 91, 0.34)';
    for (let i = 0; i < 35; i++) {
      context.beginPath();
      context.arc(random() * width, random() * height, 1 + random() * 4, 0, Math.PI * 2);
      context.fill();
    }
  } else if (planet.surface === 'jupiter' || planet.surface === 'saturn' || planet.surface === 'venus') {
    const bands = planet.surface === 'jupiter'
      ? ['#b77845', '#e4bd83', '#aa6240', '#d99b60', '#7f4b39', '#e0b77a', '#b86d43']
      : planet.surface === 'saturn'
        ? ['#c7a773', '#ead9ad', '#b99662', '#e7d2a0', '#d5bd8a']
        : ['#d89c4d', '#f0d18a', '#c98642', '#ecd087', '#bd763d'];
    const bandHeight = height / bands.length;
    bands.forEach((color, index) => {
      context.fillStyle = color;
      context.fillRect(0, index * bandHeight, width, bandHeight + 1);
      context.strokeStyle = 'rgba(255, 232, 183, 0.2)';
      context.lineWidth = Math.max(2, height * 0.012);
      context.beginPath();
      context.moveTo(0, (index + 1) * bandHeight);
      context.bezierCurveTo(width * 0.3, (index + 0.85) * bandHeight, width * 0.7, (index + 1.15) * bandHeight, width, (index + 0.98) * bandHeight);
      context.stroke();
    });
    if (planet.surface === 'jupiter') {
      context.fillStyle = '#bd533c';
      context.beginPath();
      context.ellipse(width * 0.71, height * 0.68, width * 0.09, height * 0.075, -0.08, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = 'rgba(244, 181, 133, 0.65)';
      context.lineWidth = height * 0.012;
      context.beginPath();
      context.ellipse(width * 0.71, height * 0.68, width * 0.1, height * 0.086, -0.08, 0, Math.PI * 2);
      context.stroke();
    }
    if (planet.surface === 'venus') {
      context.strokeStyle = 'rgba(255, 234, 178, 0.27)';
      context.lineWidth = height * 0.035;
      for (let i = 0; i < 24; i++) {
        const y = random() * height;
        context.beginPath();
        context.moveTo(0, y);
        context.bezierCurveTo(width * 0.3, y - 10, width * 0.65, y + 12, width, y - 5);
        context.stroke();
      }
    }
  } else if (planet.surface === 'rocky') {
    const craterCount = mobile ? 44 : 72;
    for (let i = 0; i < craterCount; i++) {
      const x = random() * width;
      const y = random() * height;
      const radius = 1.5 + random() * (planet.name === 'Mercury' ? 8 : 5);
      context.fillStyle = `rgba(20, 20, 20, ${0.08 + random() * 0.18})`;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = 'rgba(255, 230, 205, 0.18)';
      context.lineWidth = 1.2;
      context.beginPath();
      context.arc(x - radius * 0.12, y - radius * 0.12, radius * 0.82, Math.PI * 1.05, Math.PI * 1.85);
      context.stroke();
    }
  } else {
    const bands = planet.surface === 'uranus'
      ? ['#68c8cf', '#86dce0', '#58b6c4', '#91e0df', '#70cbd3']
      : ['#124c9b', '#2670bd', '#143f91', '#3482c8', '#1d5eaa'];
    bands.forEach((color, index) => {
      context.fillStyle = color;
      context.fillRect(0, index * height / bands.length, width, height / bands.length + 1);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createCloudTexture(mobile) {
  const width = textureSize(mobile);
  const height = width / 2;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  context.strokeStyle = 'rgba(245, 250, 255, 0.52)';
  context.lineWidth = height * 0.025;
  for (let i = 0; i < (mobile ? 35 : 55); i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const length = width * (0.025 + Math.random() * 0.12);
    context.beginPath();
    context.moveTo(x, y);
    context.bezierCurveTo(x + length * 0.3, y - 5, x + length * 0.7, y + 5, x + length, y);
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createSaturnRings() {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  const colors = [];
  const bands = [
    [1.47, 1.66, '#c6ae7d'],
    [1.69, 1.91, '#e1d0a6'],
    [1.94, 2.12, '#a78c5f'],
    [2.16, 2.39, '#d7c49a'],
    [2.43, 2.62, '#827151']
  ];
  const segments = 96;

  bands.forEach(([inner, outer, hex]) => {
    const color = new THREE.Color(hex);
    for (let i = 0; i < segments; i++) {
      const a0 = (i / segments) * Math.PI * 2;
      const a1 = ((i + 1) / segments) * Math.PI * 2;
      const points = [
        [inner * Math.cos(a0), inner * Math.sin(a0)],
        [outer * Math.cos(a0), outer * Math.sin(a0)],
        [outer * Math.cos(a1), outer * Math.sin(a1)],
        [inner * Math.cos(a0), inner * Math.sin(a0)],
        [outer * Math.cos(a1), outer * Math.sin(a1)],
        [inner * Math.cos(a1), inner * Math.sin(a1)]
      ];
      points.forEach(([x, z]) => {
        positions.push(x, 0, z);
        colors.push(color.r, color.g, color.b);
      });
    }
  });
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}

export class Planet {
  constructor(data, { mobile = false } = {}) {
    this.data = data;
    this.orbitAngle = data.startAngle;
    this.group = new THREE.Group();
    this.group.name = data.name;
    this.bodyGroup = new THREE.Group();
    this.bodyGroup.rotation.z = THREE.MathUtils.degToRad(data.axialTilt);
    this.spinGroup = new THREE.Group();
    this.group.add(this.bodyGroup);
    this.bodyGroup.add(this.spinGroup);

    const segments = mobile ? 32 : 48;
    const geometry = new THREE.SphereGeometry(data.radius, segments, Math.floor(segments * 0.65));
    this.surfaceTexture = createSurfaceTexture(data, mobile);
    const material = new THREE.MeshStandardMaterial({
      map: this.surfaceTexture,
      roughness: data.surface === 'gas' ? 0.82 : 0.94,
      metalness: 0.02,
      emissive: new THREE.Color(data.emissive ?? '#000000'),
      emissiveIntensity: data.emissive ? 0.08 : 0
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.name = `${data.name} surface`;
    this.spinGroup.add(this.mesh);

    if (data.name === 'Earth') {
      this.cloudTexture = createCloudTexture(mobile);
      this.clouds = new THREE.Mesh(
        new THREE.SphereGeometry(data.radius * 1.012, mobile ? 24 : 36, mobile ? 16 : 24),
        new THREE.MeshStandardMaterial({
          map: this.cloudTexture,
          transparent: true,
          opacity: 0.48,
          roughness: 1,
          depthWrite: false
        })
      );
      this.clouds.name = 'Earth clouds';
      this.spinGroup.add(this.clouds);
    }

    if (data.name === 'Saturn') {
      this.rings = new THREE.Mesh(
        createSaturnRings(),
        new THREE.MeshStandardMaterial({
          vertexColors: true,
          side: THREE.DoubleSide,
          roughness: 0.88,
          metalness: 0.04
        })
      );
      this.rings.name = 'Saturn ring bands';
      this.rings.rotation.x = THREE.MathUtils.degToRad(26);
      this.spinGroup.add(this.rings);
    }
  }

  update(deltaSeconds) {
    this.orbitAngle += this.data.orbitSpeed * deltaSeconds;
    this.group.position.set(
      Math.cos(this.orbitAngle) * this.data.orbitRadius,
      0,
      Math.sin(this.orbitAngle) * this.data.orbitRadius
    );
    this.spinGroup.rotation.y += this.data.rotationSpeed * deltaSeconds;
    if (this.clouds) this.clouds.rotation.y += this.data.rotationSpeed * 0.12 * deltaSeconds;
  }
}
