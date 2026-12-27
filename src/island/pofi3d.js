// Adadaki 3D Pofi: Blender'da üretilen models/pofi.glb dosyasını yükler ve oynatır.
// Model yüklenemezse ada eksiksiz çalışmaya devam eder (Pofi görünmez).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const CLIPS = ['idle', 'wave', 'jump', 'talk'];

// Mürekkep kontur: her parçanın biraz büyütülmüş, yalnızca arka yüzü çizilen kopyası.
// Kalınlık görüş uzayında eklenir; böylece yassı parçalarda da eşit görünür.
const OUTLINED = /^(body|arm|foot|eye|leaf)/;
const inkMat = new THREE.MeshBasicMaterial({ color: 0x3B2C5A, side: THREE.BackSide });
inkMat.onBeforeCompile = (sh) => {
  sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', `
    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    mvPosition.xyz += normalize(normalMatrix * normal) * 0.055;
    gl_Position = projectionMatrix * mvPosition;`);
};

export function loadPofi(scene, { position = [0, 0, 0], scale = 0.55, onReady } = {}) {
  const group = new THREE.Group();
  group.position.set(...position);
  group.rotation.order = 'YXZ';
  group.rotation.x = -0.62;          // kamera yukarıdan baktığı için yüzünü yukarı kaldırır
  scene.add(group);

  const api = {
    group,
    ready: false,
    /** Animasyonu çalar. once=true ise bitince idle'a döner. */
    play() {},
    update() {},
    /** Konuşurken ağzı oynat */
    talk() {},
  };

  new GLTFLoader().load(
    'models/pofi.glb',
    (gltf) => {
      const model = gltf.scene;
      model.scale.setScalar(scale);
      model.traverse(o => {
        if (o.isMesh) {
          o.castShadow = true;
          o.receiveShadow = true;
          if (o.material) o.material.flatShading = false;
        }
      });
      const solid = [];
      model.traverse(o => { if (o.isMesh && OUTLINED.test(o.name)) solid.push(o); });
      solid.forEach(o => o.add(new THREE.Mesh(o.geometry, inkMat)));
      group.add(model);

      // Dosya konuşma klibinin ilk karesiyle kaydedildiği için dinlenme yüzünü burada kur
      model.getObjectByName('smile')?.scale.setScalar(1);
      for (const n of ['mouth', 'tongue']) model.getObjectByName(n)?.scale.setScalar(0.01);

      const mixer = new THREE.AnimationMixer(model);
      const actions = {};
      for (const name of CLIPS) {
        const clip = gltf.animations.find(a => a.name === name);
        if (!clip) continue;
        const act = mixer.clipAction(clip);
        actions[name] = act;
      }
      let currentName = null;
      let talkAction = null;

      function play(name, { once = false, fade = 0.25 } = {}) {
        const act = actions[name];
        if (!act || currentName === name) return;
        const prev = currentName && actions[currentName];
        act.reset();
        act.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
        act.clampWhenFinished = once;
        act.enabled = true;
        act.setEffectiveWeight(1);
        act.fadeIn(fade).play();
        if (prev) prev.fadeOut(fade);
        currentName = name;
        if (once) {
          const back = (e) => {
            if (e.action !== act) return;
            mixer.removeEventListener('finished', back);
            if (currentName === name) play('idle', { fade: 0.3 });
          };
          mixer.addEventListener('finished', back);
        }
      }

      // Konuşma ağzı, gövde animasyonundan bağımsız katman olarak çalışır
      if (actions.talk) {
        talkAction = actions.talk;
        talkAction.setLoop(THREE.LoopRepeat, Infinity);
        talkAction.setEffectiveWeight(0);
        talkAction.play();
      }

      api.ready = true;
      /** Test için: etkin klip ve ağırlıklar */
      api.state = () => ({ current: currentName,
        weights: Object.fromEntries(Object.entries(actions).map(([k, a]) => [k, a.isRunning() || a.paused ? +a.getEffectiveWeight().toFixed(2) : 0])),
        arm: +model.getObjectByName('arm_r').quaternion.angleTo(new THREE.Quaternion()).toFixed(2),
        mouth: +model.getObjectByName('mouth').scale.y.toFixed(2), smile: model.getObjectByName('smile').visible ? 1 : 0 });
      api.play = play;
      api.talk = (on) => {
        if (!talkAction) return;
        const smile = model.getObjectByName('smile');
        if (smile) smile.visible = !on;   // gülümseme yerini açılan ağza bırakır
        talkAction.setEffectiveWeight(on ? 1 : 0);
        if (on) talkAction.reset().play();
      };
      api.update = (dt) => mixer.update(dt);
      play('idle', { fade: 0 });
      onReady && onReady(api);
    },
    undefined,
    () => { /* model yoksa ada yine de çalışır */ },
  );

  return api;
}

/** Pofi'yi kameraya doğru döndürür (yalnızca Y ekseni) */
export function facePofi(group, camera, dt) {
  const dx = camera.position.x - group.position.x;
  const dz = camera.position.z - group.position.z;
  const want = Math.atan2(dx, dz);
  let diff = want - group.rotation.y;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  group.rotation.y += diff * Math.min(1, dt * 3.2);
}
