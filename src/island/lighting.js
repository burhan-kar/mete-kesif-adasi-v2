import * as THREE from 'three';

// Işık kalitesi cihazın yaklaşık gücüne göre bir kez seçilir. Oyun sırasında
// değişmediği için ani parlaklık/geçiş yaratmaz ve çocuk deneyimini bozmaz.
export function visualProfile(env = globalThis) {
  const nav = env.navigator || {};
  const memory = Number(nav.deviceMemory || 4);
  const cores = Number(nav.hardwareConcurrency || 4);
  const dpr = Number(env.devicePixelRatio || 1);
  const economical = memory <= 4 || cores <= 4;
  return Object.freeze({
    economical,
    pixelRatio: Math.min(dpr, economical ? 1.5 : 2),
    shadowMapSize: economical ? 1024 : 2048,
  });
}

export function configureIslandRenderer(renderer, profile = visualProfile()) {
  renderer.setPixelRatio(profile.pixelRatio);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  return profile;
}

function directional(color, intensity, position) {
  const light = new THREE.DirectionalLight(color, intensity);
  light.position.fromArray(position);
  return light;
}

// Sıcak ana ışık + soğuk dolgu, maskotların yüzünü ve ada işaretlerini hem
// açık hem koyu zeminde okunur tutar. Dış HDR dosyası veya ağ isteği yoktur.
export function addIslandLights(scene, profile = visualProfile()) {
  const rig = new THREE.Group();
  rig.name = 'Macera Adası gün ışığı';
  rig.add(new THREE.HemisphereLight('#D9F5FF', '#E7B77B', 1.18));

  const sun = directional('#FFF0D0', 2.05, [14, 22, 10]);
  sun.name = 'Yumuşak güneş';
  sun.castShadow = true;
  sun.shadow.mapSize.set(profile.shadowMapSize, profile.shadowMapSize);
  Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 90 });
  sun.shadow.bias = -0.0015;
  sun.shadow.normalBias = 0.025;

  const fill = directional('#9AD8FF', 0.38, [-12, 8, -10]);
  fill.name = 'Gökyüzü dolgusu';
  const rim = directional('#FFD59A', 0.24, [3, 7, -14]);
  rim.name = 'Sıcak kenar ışığı';
  rig.add(sun, sun.target, fill, fill.target, rim, rim.target);
  scene.add(rig);
  return { rig, sun, fill, rim };
}

export function addBayLights(scene) {
  const rig = new THREE.Group();
  rig.name = 'Köpük Koyu ışığı';
  const key = directional('#FFEFD7', 1.85, [4, 6, 5]);
  key.name = 'Koy güneşi';
  const fill = directional('#8FD9FF', 0.34, [-4, 3, 2]);
  fill.name = 'Deniz yansıması';
  rig.add(new THREE.HemisphereLight('#FFFFFF', '#B8D9D9', 1.55), key, key.target, fill, fill.target);
  scene.add(rig);
  return { rig, key, fill };
}
