import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const input = process.argv[2] || 'assets/characters/pati/pati_v01.gltf';
const output = process.argv[3] || 'assets/characters/pati/pati_v01.glb';
const doc = JSON.parse(readFileSync(input, 'utf8'));

assert.equal(doc.asset?.version, '2.0', 'glTF 2.0 gerekli');
assert.equal(doc.buffers?.length, 1, 'Pati paketleyici tek gömülü tampon bekler');
const match = /^data:application\/(?:octet-stream|gltf-buffer);base64,(.+)$/s.exec(doc.buffers[0].uri || '');
assert(match, 'Tampon yerel base64 data URI olmalı');
const binary = Buffer.from(match[1], 'base64');
assert.equal(binary.length, doc.buffers[0].byteLength, 'Gömülü tampon boyutu uyuşmuyor');
delete doc.buffers[0].uri;

for (const image of doc.images || []) {
  assert(!image.uri || image.uri.startsWith('data:'), 'Harici görsel GLB paketine alınamaz');
}

const pad = (buffer, fill = 0) => Buffer.concat([
  buffer,
  Buffer.alloc((4 - buffer.length % 4) % 4, fill),
]);
const json = pad(Buffer.from(JSON.stringify(doc)), 0x20);
const bin = pad(binary);
const header = Buffer.alloc(12);
header.write('glTF', 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(json.length, 0);
jsonHeader.write('JSON', 4);
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(bin.length, 0);
binHeader.write('BIN\0', 4);

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, Buffer.concat([header, jsonHeader, json, binHeader, bin]));
console.log(JSON.stringify({
  output,
  bytes: readFileSync(output).length,
  binaryBytes: binary.length,
  nodes: doc.nodes?.length || 0,
  meshes: doc.meshes?.length || 0,
  animations: (doc.animations || []).map(animation => animation.name),
}));
