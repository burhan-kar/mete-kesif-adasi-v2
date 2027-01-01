import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const glbPath = process.argv[2] || 'assets/characters/pati/pati_v01.glb';
const sourcePath = process.argv[3] || 'assets/characters/pati/pati_v01.gltf';
const file = readFileSync(glbPath);
assert.equal(file.toString('utf8', 0, 4), 'glTF', 'İkili GLB başlığı yok');
assert.equal(file.readUInt32LE(4), 2, 'GLB sürümü 2 olmalı');
assert.equal(file.readUInt32LE(8), file.length, 'GLB toplam boyutu hatalı');

let at = 12, doc = null, binary = null;
while (at < file.length) {
  const length = file.readUInt32LE(at);
  const type = file.toString('utf8', at + 4, at + 8);
  const body = file.subarray(at + 8, at + 8 + length);
  if (type === 'JSON') doc = JSON.parse(body.toString('utf8').trimEnd());
  if (type === 'BIN\0') binary = body;
  at += 8 + length;
}
assert(doc && binary, 'JSON ve BIN parçaları gerekli');
assert.equal(doc.asset?.version, '2.0');
assert(file.length < 128 * 1024, 'Teknik mobil GLB bütçesi 128 KB altında olmalı');
assert.equal(doc.buffers?.length, 1);
assert(!doc.buffers[0].uri, 'GLB harici tampon içermemeli');
assert(binary.length >= doc.buffers[0].byteLength);
assert((doc.nodes?.length || 0) >= 50, 'Pati parça düğümleri eksik');
assert((doc.meshes?.length || 0) >= 10, 'Pati meshleri eksik');
assert((doc.materials?.length || 0) >= 10, 'PBR malzemeleri eksik');

const expected = ['Idle', 'Blink', 'Happy', 'Wash', 'Feed', 'Pet', 'Celebrate'];
const names = (doc.animations || []).map(animation => animation.name);
assert.deepEqual(names, expected, 'Yedi Pati klibi ve sırası korunmalı');

const componentBytes = { 5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4 };
const components = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
function accessorData(index) {
  const accessor = doc.accessors[index];
  assert(accessor && Number.isInteger(accessor.bufferView), `Accessor ${index} tampon görünümü eksik`);
  const view = doc.bufferViews[accessor.bufferView];
  assert(view && (view.buffer ?? 0) === 0);
  const width = componentBytes[accessor.componentType] * components[accessor.type];
  const stride = view.byteStride || width;
  const start = (view.byteOffset || 0) + (accessor.byteOffset || 0);
  const end = start + stride * Math.max(0, accessor.count - 1) + width;
  assert(start >= 0 && end <= doc.buffers[0].byteLength, `Accessor ${index} sınır dışında`);
  return { accessor, view, start, stride };
}
function scalars(index) {
  const { accessor, start, stride } = accessorData(index);
  assert.equal(accessor.type, 'SCALAR');
  assert.equal(accessor.componentType, 5126);
  return Array.from({ length: accessor.count }, (_, i) => binary.readFloatLE(start + i * stride));
}
function vectors(index) {
  const { accessor, start, stride } = accessorData(index);
  assert.equal(accessor.componentType, 5126);
  const n = components[accessor.type];
  return Array.from({ length: accessor.count }, (_, i) =>
    Array.from({ length: n }, (_, j) => binary.readFloatLE(start + i * stride + j * 4)));
}

for (let i = 0; i < doc.accessors.length; i++) accessorData(i);
for (const material of doc.materials) {
  const pbr = material.pbrMetallicRoughness;
  assert(pbr && pbr.baseColorFactor?.length === 4, `${material.name}: PBR renk eksik`);
  assert.equal(pbr.metallicFactor, 0, `${material.name}: çocuk karakterinde metalik yüzey beklenmiyor`);
  assert(pbr.roughnessFactor >= .15 && pbr.roughnessFactor <= 1, `${material.name}: pürüzlülük aralık dışı`);
}

let channels = 0;
for (const animation of doc.animations) {
  for (const channel of animation.channels) {
    channels++;
    assert(Number.isInteger(channel.target?.node) && doc.nodes[channel.target.node]);
    const sampler = animation.samplers[channel.sampler];
    assert(sampler, `${animation.name}: sampler eksik`);
    const times = scalars(sampler.input);
    assert(times.every(Number.isFinite));
    assert(times.every((value, i) => i === 0 || value > times[i - 1]), `${animation.name}: zamanlar artan değil`);
    const values = vectors(sampler.output);
    assert.equal(values.length, times.length);
    assert(values.flat().every(Number.isFinite), `${animation.name}: geçersiz animasyon değeri`);
    if (channel.target.path === 'rotation') {
      for (const quaternion of values) {
        const length = Math.hypot(...quaternion);
        assert(Math.abs(length - 1) < 0.002, `${animation.name}: normalize olmayan quaternion`);
      }
    }
  }
}

const source = JSON.parse(readFileSync(sourcePath, 'utf8'));
assert.equal(source.nodes.length, doc.nodes.length, 'GLB düğüm kaybı');
assert.equal(source.meshes.length, doc.meshes.length, 'GLB mesh kaybı');
assert.deepEqual(source.animations.map(a => a.name), names, 'GLB animasyon kaybı');
const rigged = (doc.skins?.length || 0) > 0;
console.log('PASS', JSON.stringify({
  gate: rigged ? 'TECHNICAL_PASS_RIG_PRESENT' : 'TECHNICAL_PASS_ART_AND_RIG_OPEN',
  bytes: file.length,
  nodes: doc.nodes.length,
  meshes: doc.meshes.length,
  materials: doc.materials.length,
  animations: names,
  channels,
  rigged,
  externalUris: 0,
}));
