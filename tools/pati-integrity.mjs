import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, statSync } from 'node:fs';

const manifest = JSON.parse(readFileSync('docs/licenses/PATI-SHA256.json', 'utf8'));
for (const [path, expected] of Object.entries(manifest.assets)) {
  const bytes = readFileSync(path);
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  assert.equal(bytes.length, expected.bytes, `${path}: boyut manifest ile uyuşmuyor`);
  assert.equal(sha256, expected.sha256, `${path}: SHA-256 manifest ile uyuşmuyor`);
  assert.equal(statSync(path).size, expected.bytes, `${path}: dosya stat boyutu uyuşmuyor`);
}
console.log('PASS pati-integrity', JSON.stringify(manifest.assets));
