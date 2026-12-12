import {
  ACESFilmicToneMapping, CatmullRomCurve3, Group, Mesh, MeshPhysicalMaterial,
  PMREMGenerator, PerspectiveCamera, Scene, SphereGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function createCrystalOrbit(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!context) return null;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true, premultipliedAlpha: false });
  renderer.setClearColor(0xe9eff8, .26);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.transmissionResolutionScale = .65;

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, .1, 25);
  camera.position.z = 4;
  const studio = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(studio, .045);
  scene.environment = environment.texture;
  studio.dispose();
  pmrem.dispose();

  const sculpture = new Group();
  const rings = new Group();
  sculpture.add(rings);
  scene.add(sculpture);

  const crystal = new MeshPhysicalMaterial({
    color: 0xb8d6ed,
    transmission: .9,
    roughness: .1,
    ior: 1.45,
    iridescence: 1,
    iridescenceIOR: 1.34,
    iridescenceThicknessRange: [130, 450],
    thickness: 1.5,
    attenuationColor: 0x87a9d8,
    attenuationDistance: 1.1,
    clearcoat: .8,
    clearcoatRoughness: .09,
    envMapIntensity: .85,
  });

  const pearl = new MeshPhysicalMaterial({
    color: 0xc3d7f0,
    metalness: .72,
    roughness: .2,
    clearcoat: 1,
    clearcoatRoughness: .12,
    iridescence: .45,
    envMapIntensity: 1.3,
  });
  const sphere = new Mesh(new SphereGeometry(.28, 48, 32), pearl);
  sculpture.add(sphere);

  const ringMeshes: Mesh<TubeGeometry, MeshPhysicalMaterial>[] = [];
  let activeSeed = -1;

  function clearRings() {
    for (const mesh of ringMeshes) mesh.geometry.dispose();
    ringMeshes.length = 0;
    rings.clear();
  }

  function buildRings(seed: number) {
    clearRings();
    for (let ring = 0; ring < 5; ring++) {
      const tilt = ring * Math.PI / 5 + .18;
      const phase = seed * .31 + ring * 1.18;
      const points = Array.from({ length: 76 }, (_, index) => {
        const angle = index / 76 * Math.PI * 2;
        const radius = 1 + .13 * Math.cos(3 * angle + phase) + .08 * Math.sin(2 * angle - phase);
        const x = radius * Math.cos(angle);
        const z = .24 * Math.sin(2 * angle + phase);
        return new Vector3(
          x * Math.cos(tilt) - z * Math.sin(tilt),
          radius * Math.sin(angle),
          x * Math.sin(tilt) + z * Math.cos(tilt),
        );
      });
      const path = new CatmullRomCurve3(points, true);
      const mesh = new Mesh(new TubeGeometry(path, 160, .038 + (ring % 2) * .007, 10, true), crystal);
      rings.add(mesh);
      ringMeshes.push(mesh);
    }
    activeSeed = seed;
  }

  return {
    resize(width: number, height: number, dpr: number) {
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = 4 / Math.min(1, camera.aspect);
      camera.updateProjectionMatrix();
    },
    draw(yaw: number, pitch: number, seed: number) {
      if (seed !== activeSeed) buildRings(seed);
      sculpture.rotation.set(pitch, yaw, .1, "XYZ");
      renderer.render(scene, camera);
    },
    dispose() {
      clearRings();
      sphere.geometry.dispose();
      crystal.dispose();
      pearl.dispose();
      environment.dispose();
      renderer.dispose();
    },
  };
}
