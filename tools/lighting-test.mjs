import assert from 'node:assert/strict';
import * as THREE from 'three';
import { addBayLights, addIslandLights, configureIslandRenderer, visualProfile } from '../src/island/lighting.js';

const low = visualProfile({ devicePixelRatio: 3, navigator: { deviceMemory: 2, hardwareConcurrency: 4 } });
assert.deepEqual(low, { economical: true, pixelRatio: 1.5, shadowMapSize: 1024 });
const high = visualProfile({ devicePixelRatio: 3, navigator: { deviceMemory: 8, hardwareConcurrency: 8 } });
assert.deepEqual(high, { economical: false, pixelRatio: 2, shadowMapSize: 2048 });

const renderer = { shadowMap: {}, setPixelRatio(value) { this.pixelRatio = value; } };
configureIslandRenderer(renderer, low);
assert.equal(renderer.pixelRatio, 1.5);
assert.equal(renderer.outputColorSpace, THREE.SRGBColorSpace);
assert.equal(renderer.toneMapping, THREE.ACESFilmicToneMapping);
assert.equal(renderer.shadowMap.enabled, true);

const island = new THREE.Scene();
const islandRig = addIslandLights(island, low);
assert.equal(islandRig.sun.shadow.mapSize.width, 1024);
assert(islandRig.sun.castShadow);
assert.equal(island.getObjectByName('Gökyüzü dolgusu'), islandRig.fill);

const bay = new THREE.Scene();
const bayRig = addBayLights(bay);
assert.equal(bay.getObjectByName('Deniz yansıması'), bayRig.fill);
assert.equal(bayRig.key.castShadow, false);

for (let i = 0; i < 240; i++) {
  const t = i / 60;
  islandRig.rig.rotation.y = Math.sin(t * 0.05) * 0.001;
  island.updateMatrixWorld(true);
  bay.updateMatrixWorld(true);
  for (const scene of [island, bay]) scene.traverse(object => {
    assert(object.matrixWorld.elements.every(Number.isFinite));
    if (object.isLight) assert(object.intensity >= 0 && object.intensity <= 3);
  });
}

console.log('2 quality profiles, 7 lights and 240 environment poses OK');
