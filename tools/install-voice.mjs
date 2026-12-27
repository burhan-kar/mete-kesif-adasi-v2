// Chatterbox'ın ürettiği wav'ları cilalayıp voice/ klasörüne mp3 olarak yerleştirir.
//   node tools/install-voice.mjs liste.json wav_klasörü
// Listede olmayan eski klipler silinir, voice/index.json yeniden yazılır.
import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync, statSync } from 'fs';
import { execFileSync } from 'child_process';

const [, , listFile, wavDir] = process.argv;
const OUT = 'voice';
const lines = JSON.parse(readFileSync(listFile, 'utf8'));

// Hafif cila: gürültü altı kesme, parlaklık, yumuşak kompresyon, ses eşitleme, baş/son sessizlik kırpma
const POLISH = 'highpass=f=80,treble=g=2:f=4000,acompressor=threshold=-20dB:ratio=2.5:attack=5:release=120,'
  + 'loudnorm=I=-16:TP=-1.5:LRA=11,'
  + 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
  + 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse';

/** Tek harfler ("a!") ancak tekrarlanarak üretilebildi: ilk söylenişten sonraki sessizlikte kes. */
function cutPoint(wav) {
  const r = execFileSync('sh', ['-c', 'ffmpeg -hide_banner -i "$1" -af silencedetect=n=-35dB:d=0.12 -f null - 2>&1 || true', 'sh', wav]).toString();
  const starts = [...r.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]).filter(t => t > 0.25);
  return starts.length ? starts[0] + 0.05 : null;
}

const want = new Set();
let made = 0, cut = 0;
const missing = [];
for (const { text, key } of lines) {
  const wav = `${wavDir}/${key}.wav`;
  if (!existsSync(wav)) { missing.push(key); continue; }
  want.add(key);
  const bare = text.replace(/[!.?]/g, '').trim();
  const pre = [];
  if (bare.length <= 2) {
    const t = cutPoint(wav);
    if (t) { pre.push('-t', String(t)); cut++; }
  }
  execFileSync('ffmpeg', ['-y', ...pre, '-i', wav, '-af', POLISH,
    '-codec:a', 'libmp3lame', '-b:a', '32k', '-ar', '24000', '-ac', '1', `${OUT}/${key}.mp3`], { stdio: 'pipe' });
  made++;
}
for (const f of readdirSync(OUT)) {
  if (f.endsWith('.mp3') && !want.has(f.slice(0, -4))) unlinkSync(`${OUT}/${f}`);
}
const files = readdirSync(OUT).filter(f => f.endsWith('.mp3')).sort();
const total = files.reduce((a, f) => a + statSync(`${OUT}/${f}`).size, 0);
writeFileSync(`${OUT}/index.json`, JSON.stringify(files.map(f => f.slice(0, -4))));
console.log(`yerleşti ${made} (tek harf kesilen ${cut}), wav'ı olmayan ${missing.length}`);
if (missing.length) console.log('eksik:', missing.slice(0, 10).join(', '));
console.log(`toplam ${files.length} klip, ${(total / 1024 / 1024).toFixed(2)} MB`);
