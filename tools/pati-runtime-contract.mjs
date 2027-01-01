import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pilot = readFileSync('pilot-3d/pati.js', 'utf8');
const props = readFileSync('pilot-3d/careProps.js', 'utf8');
const html = readFileSync('pilot-3d/index.html', 'utf8');

for (const [tool, clip] of Object.entries({ wash: 'Wash', feed: 'Feed', love: 'Pet' })) {
  assert.match(pilot, new RegExp(`${tool}:['"]${clip}['"]`), `${tool} -> ${clip} eşlemesi eksik`);
  assert.match(props, new RegExp(`['"]${tool}['"]`), `${tool} bakım aracı eksik`);
  assert.match(html, new RegExp(`data-tool="${tool}"`), `${tool} düğmesi eksik`);
}
assert.match(props, /['"]party['"]/, 'Kutla bakım objesi eksik');
assert.match(html, /data-tool="party"/, 'Kutla düğmesi eksik');
assert.match(pilot, /triggerAnimation\\('Celebrate'\\)/, 'Kutla -> Celebrate geçişi eksik');
assert.match(pilot, /props\\.play\\(k\\)/, 'Bakım aracı oynatma çağrısı eksik');
assert.match(pilot, /aria-pressed/, 'Seçim durumu erişilebilir etikete bağlanmamış');
assert.match(pilot, /addEventListener\\('keydown'/, 'Klavye eylemi eksik');

console.log('PASS pati-runtime-contract', JSON.stringify({
  actions: { wash: 'Wash', feed: 'Feed', love: 'Pet', party: 'Celebrate' },
  touchAndKeyboard: true,
}));
