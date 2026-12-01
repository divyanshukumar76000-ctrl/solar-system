import * as THREE from 'three';

const sunVertexShader = `
  varying vec3 vNormal;
  varying vec2 vUv;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const sunFragmentShader = `
  uniform float time;
  varying vec3 vNormal;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float turbulence = noise(uv * vec2(22.0, 14.0) + vec2(time * 0.045, -time * 0.02));
    turbulence += 0.5 * noise(uv * vec2(45.0, 30.0) - vec2(time * 0.07, time * 0.035));
    float granulation = sin((uv.y + turbulence * 0.045) * 92.0 + time * 0.22);
    float heat = clamp(0.42 + turbulence * 0.42 + granulation * 0.11, 0.0, 1.0);
    vec3 surface = mix(vec3(0.95, 0.20, 0.025), vec3(1.0, 0.78, 0.19), heat);
    surface = mix(surface, vec3(1.0, 0.94, 0.58), smoothstep(0.68, 0.96, heat) * 0.42);
    float light = 0.72 + 0.28 * max(dot(normalize(vNormal), normalize(vec3(-0.35, 0.55, 1.0))), 0.0);
    gl_FragColor = vec4(surface * light, 1.0);
  }
`;

const haloVertexShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -viewPosition.xyz;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const haloFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    float rim = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewPosition)), 0.0), 2.2);
    gl_FragColor = vec4(1.0, 0.36, 0.055, rim * 0.3);
  }
`;

export class Sun {
  constructor({ mobile = false } = {}) {
    this.group = new THREE.Group();
    this.group.name = 'Sun';

    const segments = mobile ? 48 : 64;
    const geometry = new THREE.SphereGeometry(2.15, segments, Math.floor(segments * 0.65));
    this.surfaceMaterial = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 } },
      vertexShader: sunVertexShader,
      fragmentShader: sunFragmentShader,
      toneMapped: false
    });
    const surface = new THREE.Mesh(geometry, this.surfaceMaterial);
    surface.name = 'Sun surface';
    this.group.add(surface);

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(2.42, mobile ? 32 : 40, mobile ? 20 : 26),
      new THREE.ShaderMaterial({
        vertexShader: haloVertexShader,
        fragmentShader: haloFragmentShader,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        toneMapped: false
      })
    );
    halo.name = 'Sun glow';
    this.group.add(halo);

    this.light = new THREE.PointLight(0xffc46a, 250, 100, 1.35);
    this.light.name = 'Sun light';
    this.group.add(this.light);
  }

  update(deltaSeconds) {
    this.group.rotation.y += deltaSeconds * 0.045;
    this.surfaceMaterial.uniforms.time.value += deltaSeconds;
  }
}
