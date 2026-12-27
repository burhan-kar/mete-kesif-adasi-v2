// Kartlardaki 3D hayvanlar: Blender'da üretilen models/<id>.glb dosyalarını tek bir ortak
// WebGL çizicisiyle çizer ve her kartın kendi 2B tuvaline kopyalar. Böylece kartın CSS
// efektleri (solma, büyüme, sallanma) 3D hayvana da uygulanır ve sayfada tek WebGL bağlamı olur.
// Model ya da WebGL yoksa kart, içindeki SVG çizimle aynen çalışmaya devam eder.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { reducedMotion } from './ui.js';

/** 3D modeli hazır olan hayvanlar (models/<id>.glb) */
export const CREATURE_MODELS = new Set(['kedi', 'kopek', 'inek', 'koyun', 'aslan', 'fil', 'kurbaga', 'ayi', 'tavsan', 'ordek', 'maymun', 'panda']);

// Kontur alan parçalar: gövde ve büyük şekiller. İnce çizgiler (bıyık, kaş) kontursuz kalır.
const OUTLINED = /^(body|head|ear_|arm|paw|foot|eye_|muzzle|snout|tail|trunk|mane|horn|beak|wool)/;
const INK = 0x3B2C5A;

function inkMaterial(width) {
  const m = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', `
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      mvPosition.xyz += normalize(normalMatrix * normal) * ${width.toFixed(4)};
      gl_Position = projectionMatrix * mvPosition;`);
  };
  return m;
}

let renderer = null;
let failed = false;
const gltfs = new Map();
const viewers = new Set();
let raf = 0;
const clock = new THREE.Clock();

function getRenderer() {
  if (renderer || failed) return renderer;
  try {
    const c = document.createElement('canvas');
    renderer = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); failed = true; viewers.forEach(v => v.fallback()); });
  } catch {
    failed = true;
    renderer = null;
  }
  return renderer;
}

function loadGltf(id) {
  if (!gltfs.has(id)) {
    gltfs.set(id, new Promise((res, rej) => new GLTFLoader().load(`models/${id}.glb`, res, undefined, rej)));
  }
  return gltfs.get(id);
}

function loop() {
  raf = 0;
  if (!viewers.size || failed) return;
  const dt = Math.min(clock.getDelta(), 0.1);
  for (const v of viewers) v.draw(dt);
  raf = requestAnimationFrame(loop);
}
function kick() { if (!raf) { clock.getDelta(); raf = requestAnimationFrame(loop); } }

/** Ağzı kapalı, gülümseyen dinlenme yüzü (dosyalar konuşma klibinin ilk karesiyle kaydedilir) */
function restFace(model) {
  model.getObjectByName('smile')?.scale.setScalar(1);
  for (const n of ['mouth', 'tongue']) model.getObjectByName(n)?.scale.setScalar(0.01);
}

/**
 * Bir kartın içine 3D hayvan yerleştirir.
 * host: kart elemanı (içinde .art SVG olmalı). Model hazır olunca SVG gizlenir.
 * Dönen nesne: play(klip, { loop }) → Promise (tek seferlikse bitince çözülür), dispose()
 */
export function mountCreature(host, id) {
  const api = { ready: false, play: () => Promise.resolve(), dispose() {} };
  if (!CREATURE_MODELS.has(id) || !getRenderer()) return api;

  const canvas = document.createElement('canvas');
  canvas.className = 'art art3d';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx2d = canvas.getContext('2d');
  let disposed = false;
  let holder, poseTime = 0, scene, camera, mixer, model, actions = {}, current = null, finishResolve = null;

  const viewer = {
    fallback() { canvas.remove(); host.classList.remove('has-3d'); },
    draw(dt) {
      if (!model) return;
      if (reducedMotion() && finishResolve) api.idle();
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.round(w * dpr), ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
      mixer.update(reducedMotion() ? 0 : dt);
      poseTime += dt;
      if (!reducedMotion()) {
        const jump = current === actions.happy && current ? Math.sin(Math.PI*Math.min(1,current.time/current.getClip().duration)) : 0;
        holder.rotation.y = -.32 + .16*Math.sin(poseTime*1.7) + jump*.42;
        holder.rotation.z = .045*Math.sin(poseTime*2)*jump;
        holder.position.y = .09*jump;
      } else { holder.position.y=0; holder.rotation.set(0,-.32,0); }
      renderer.setPixelRatio(1);
      renderer.setSize(pw, ph, false);
      camera.aspect = pw / ph; camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      ctx2d.clearRect(0, 0, pw, ph);
      ctx2d.drawImage(renderer.domElement, 0, 0, pw, ph);
    },
  };

  loadGltf(id).then((gltf) => {
    if (disposed || failed) return;
    scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8c8b0, 1.9));
    const sun = new THREE.DirectionalLight(0xffffff, 2.0); sun.position.set(2.5, 4, 5); scene.add(sun);

    model = gltf.scene.clone(true);
    // Boyu 2 birime getir, tabanı sıfıra, ortası eksene
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const s = 2 / Math.max(size.y, size.x * 0.9);
    model.scale.setScalar(s);
    box.setFromObject(model);
    const c = box.getCenter(new THREE.Vector3());
    model.position.set(-c.x, -box.min.y, -c.z);
    const ink = inkMaterial(0.022);
    const solid = [];
    model.traverse(o => { if (o.isMesh && OUTLINED.test(o.name)) solid.push(o); });
    solid.forEach(o => o.add(new THREE.Mesh(o.geometry, ink)));
    restFace(model);
    holder = new THREE.Group(); holder.add(model); holder.rotation.y = -0.32; scene.add(holder);

    camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.set(0, 1.2, 4.9); camera.lookAt(0, 1.0, 0);

    mixer = new THREE.AnimationMixer(model);
    for (const clip of gltf.animations) actions[clip.name] = mixer.clipAction(clip);
    mixer.addEventListener('finished', (e) => {
      if (e.action !== current) return;
      restFace(model);
      startIdle();
      const r = finishResolve; finishResolve = null; r && r();
    });
    startIdle();

    host.append(canvas);
    host.classList.add('has-3d');
    api.ready = true;
    viewers.add(viewer);
    kick();
  }).catch(() => { /* model yok: SVG kalır */ });

  function startIdle() {
    const a = actions.idle;
    if (!a) return;
    a.reset().setLoop(THREE.LoopRepeat, Infinity);
    // İlk açılışta her hayvan döngünün farklı yerinden başlar: hep birlikte göz kırpmasınlar
    if (!current) a.time = Math.random() * a.getClip().duration;
    if (current && current !== a) current.crossFadeTo(a, 0.2, false);
    a.play();
    current = a;
  }

  api.play = (name, { loop = false } = {}) => {
    const a = actions[name];
    if (!a || disposed || reducedMotion()) return Promise.resolve();
    if (finishResolve) { finishResolve(); finishResolve = null; }
    a.reset();
    a.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
    a.clampWhenFinished = false;
    if (current && current !== a) current.crossFadeTo(a, 0.15, false);
    a.play();
    current = a;
    if (name !== 'talk') restFace(model);
    return loop ? Promise.resolve() : new Promise(r => { finishResolve = r; });
  };
  api.idle = () => { finishResolve?.(); finishResolve = null; if (model) { restFace(model); startIdle(); } };
  api.dispose = () => {
    disposed = true;
    viewers.delete(viewer);
    mixer?.stopAllAction();
    if (finishResolve) { finishResolve(); finishResolve = null; }
    canvas.remove();
  };
  return api;
}

/** Modelleri önceden indirir (ör. oyun açılırken) */
export function preloadCreatures(ids) {
  ids.filter(id => CREATURE_MODELS.has(id)).forEach(id => loadGltf(id).catch(() => {}));
}
