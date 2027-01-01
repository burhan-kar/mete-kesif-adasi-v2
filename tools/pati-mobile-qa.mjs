import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync('pilot-3d/index.html', 'utf8');
const js = readFileSync('pilot-3d/pati.js', 'utf8');

assert.match(html, /name="viewport"[^>]*width=device-width/,
  'Mobil viewport meta etiketi gerekli');
assert.match(html, /viewport-fit=cover/, 'Güvenli alan desteği gerekli');
assert.match(html, /@media\(prefers-reduced-motion:reduce\)/,
  'Azaltılmış hareket CSS kapısı gerekli');
assert.match(html, /\.tool\s*\{[^}]*min-height:\s*91px/s,
  'Masaüstü bakım düğmeleri için 91px hedef alanı gerekli');
assert.match(html, /\.tool\s*\{[^}]*min-height:\s*68px/s,
  'Dar ekran bakım düğmeleri için en az 68px hedef alanı gerekli');
assert.match(html, /\.corner button\s*\{[^}]*min-width:\s*48px[^}]*min-height:\s*48px/s,
  'Ses düğmeleri için 48px dokunma hedefi gerekli');
assert.match(html, /aria-live="polite"/, 'Oyun yönergesi erişilebilir canlı bölge olmalı');
assert.match(html, /role="group"[^>]*aria-label="Bakım eşyaları"/,
  'Bakım kontrolleri etiketli grup olmalı');
assert.match(js, /addEventListener\('keydown'/,
  'Klavye ile bakım etkileşimi korunmalı');
assert.match(js, /prefers-reduced-motion/,
  'JavaScript azaltılmış hareket tercihini okumalı');
assert(!html.includes('analytics') && !js.includes('google-analytics'),
  'Çocuk verisi/izleme kodu eklenmemeli');
assert(!js.match(/https?:\/\/(?!localhost)/),
  'Pati pilotu çalışma zamanında harici ağ çağrısı yapmamalı');

console.log('PASS mobile-static-qa', JSON.stringify({
  viewport: true,
  reducedMotion: true,
  touchTargets: { controls: '>=68px', corner: '>=48px' },
  keyboard: true,
  childTracking: false,
  runtimeNetwork: false,
}));
