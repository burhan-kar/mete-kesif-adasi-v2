import assert from 'node:assert/strict';
import { readFileSync, statSync, unlinkSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const output = '/tmp/pati-mobile-budget.html';
const result = spawnSync(process.execPath, ['tools/pati-offline.mjs', output], {
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
});
assert.equal(result.status, 0, result.stderr || 'Çevrimdışı pilot üretilemedi');

const glbBytes = statSync('assets/characters/pati/pati_v03.glb').size;
const htmlBytes = statSync(output).size;
const html = readFileSync(output, 'utf8');
assert(glbBytes <= 128 * 1024, `Pati GLB mobil bütçeyi aşıyor: ${glbBytes}`);
assert(htmlBytes <= 900 * 1024, `Çevrimdışı pilot paket bütçeyi aşıyor: ${htmlBytes}`);
assert(html.includes('window.patiData='), 'GLB çevrimdışı pakete gömülmemiş');
assert(!html.includes('cdn.jsdelivr.net'), 'Çevrimdışı paket harici CDN çağrısı içeriyor');
unlinkSync(output);

console.log('PASS mobile-bundle-budget', JSON.stringify({
  glbBytes,
  glbBudgetBytes: 128 * 1024,
  offlineHtmlBytes: htmlBytes,
  offlineHtmlBudgetBytes: 900 * 1024,
  externalCdn: false,
}));
