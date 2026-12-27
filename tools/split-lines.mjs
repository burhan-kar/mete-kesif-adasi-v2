// Toplanan cümle listesini cümle sonlarından böler, oyunla aynı klip anahtarını üretir.
// node tools/split-lines.mjs girdi.json [girdi2.json ...] > cikti.json
import { readFileSync } from 'fs';

function splitSentences(text) {
  return text.split(/(?<=[.!?…])\s+/).map(s => s.trim()).filter(Boolean);
}
function clipKey(lang, text) {   // src/core/voice.js ile birebir aynı
  const t = text.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const slug = t.replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (Math.imul(h, 31) + text.charCodeAt(i)) | 0;
  return `${lang}-${slug}-${(h >>> 0).toString(36)}`;
}
const out = new Map();
for (const f of process.argv.slice(2)) {
  for (const { lang, text } of JSON.parse(readFileSync(f, 'utf8'))) {
    for (const s of splitSentences(text)) out.set(clipKey(lang, s), { lang, text: s, key: clipKey(lang, s) });
  }
}
// Türkçe önce: önce oyunun ana dili hazır olsun
const arr = [...out.values()].sort((a, b) => (a.lang === b.lang ? a.key.localeCompare(b.key) : a.lang === 'tr' ? -1 : 1));
process.stdout.write(JSON.stringify(arr, null, 1));
