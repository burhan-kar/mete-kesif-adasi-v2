import { store } from './store.js';
import { duck } from './music.js';
import { getCtx, getMaster } from './audio.js';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
let voices = [];
const listeners = new Set();

function loadVoices() {
  if (!synth) return;
  voices = synth.getVoices() || [];
}
if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', loadVoices);
}

const QUALITY = /premium|enhanced|siri|natural|neural|gelişmiş/i;
const AVOID = /good news|wobble|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|eloquence|novelty|bells|bad news|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|albert|fred|junior|ralph|superstar|bahh/i;

function pickVoice(lang) {
  const list = voices.filter(v => v.localService === true &&
    v.lang.toLowerCase().split(/[-_]/)[0] === lang && !AVOID.test(v.name));
  return list.find(v => QUALITY.test(v.name)) ||
    list.find(v => /yelda|samantha/i.test(v.name)) ||
    list.find(v => /daniel/i.test(v.name)) || list[0];
}

/** Dil moduna göre seslendirilecek parçalar. word: sadece hedef kelime ({tr,en}). */
export function lines(sentence, word) {
  const mode = store.settings.lang;
  if (mode === 'tr') return [{ lang: 'tr', text: sentence.tr }];
  if (mode === 'en') return [{ lang: 'en', text: sentence.en }];
  return [{ lang: 'tr', text: sentence.tr }, { lang: 'en', text: word ? word.en : sentence.en }];
}

/** Ekranda gösterilecek metin */
export function label(obj) {
  const mode = store.settings.lang;
  return mode === 'en' ? obj.en : obj.tr;
}
export function subLabel(obj) {
  return store.settings.lang === 'both' ? obj.en : '';
}

/** Metni cümle sonlarından (. ! ? ve ardından boşluk) böler. */
export function splitSentences(text) {
  return (text.match(/.+?(?:[.!?…](?=\s)|$)/gs) || []).map(s => s.trim()).filter(Boolean);
}

/** Klip anahtarı: metinden sadeleştirilmiş, dosya adı olarak kullanılabilir kimlik */
export function clipKey(lang, text) {
  const t = text.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const slug = t.replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (Math.imul(h, 31) + text.charCodeAt(i)) | 0;
  return `${lang}-${slug}-${(h >>> 0).toString(36)}`;
}

// ---------- Klip bankası ----------
const clips = new Map();      // anahtar → AudioBuffer
let clipIndex = null;         // Set: üretilmiş klip anahtarları
let indexReady = null;
const pending = new Map();

function loadIndex() {
  if (indexReady) return indexReady;
  indexReady = fetch('voice/index.json')
    .then(r => (r.ok ? r.json() : []))
    .then(list => { clipIndex = new Set(list); })
    .catch(() => { clipIndex = new Set(); });
  return indexReady;
}
if (typeof window !== 'undefined') loadIndex();

/** Klibi (gerekirse indirerek) hazırlar; yoksa null döner. */
async function getClip(key) {
  if (!clipIndex) await loadIndex();
  if (!clipIndex.has(key)) return null;
  if (clips.has(key)) return clips.get(key);
  if (pending.has(key)) return pending.get(key);
  const ctx = getCtx();
  if (!ctx) return null;
  const job = fetch(`voice/${key}.mp3`)
    .then(r => (r.ok ? r.arrayBuffer() : Promise.reject()))
    .then(b => ctx.decodeAudioData(b))
    .then(buf => { clips.set(key, buf); pending.delete(key); return buf; })
    .catch(() => { pending.delete(key); return null; });
  pending.set(key, job);
  return job;
}

/** Klibi çalar; biten Promise döner. */
function playClip(buf) {
  const ctx = getCtx();
  const dest = getMaster();
  if (!ctx || !dest) return null;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const g = ctx.createGain();
  g.gain.value = 1;
  src.connect(g).connect(dest);
  src.start();
  return { src, done: new Promise(r => { src.onended = r; }) };
}

/** Arka planda tüm klipleri önbelleğe çeker (çevrimdışı kullanım için) */
export function prefetchClips(delay = 6000) {
  setTimeout(async () => {
    await loadIndex();
    if (!clipIndex) return;
    const keys = [...clipIndex];
    for (let i = 0; i < keys.length; i += 6) {
      await Promise.all(keys.slice(i, i + 6).map(k => fetch(`voice/${k}.mp3`).catch(() => {})));
      await new Promise(r => setTimeout(r, 120));
    }
  }, delay);
}

let token = 0;

/** Parçaları sırayla söyler; bitince çözülen Promise döner. */
export async function speak(parts) {
  // Her cümle ayrı klip: "Bu inek. Koyunu bul!" iki parçaya bölünür, böylece
  // aynı cümleler her birleşimde yeniden kullanılır ve klip sayısı küçük kalır.
  stop();
  const my = ++token;
  if (!clipIndex) await loadIndex();
  if (my !== token) return;
  parts = parts.flatMap(p => clipIndex.has(clipKey(p.lang, p.text)) ? [p] : splitSentences(p.text).map(text => ({ lang: p.lang, text })));
  if (typeof window !== 'undefined' && window.__collectVoice) {
    parts.forEach(p => window.__collectVoice({ lang: p.lang, text: p.text, key: clipKey(p.lang, p.text) }));
  }
  if (!store.settings.voice || !parts.length) return Promise.resolve();
  emit(true);
  return (async () => {
    for (const part of parts) {
      if (my !== token) return;
      const local = pickVoice(part.lang);
      const mode = store.settings.localVoice ?? 'auto';
      const preferLocal = local && (mode === true ||
        (mode === 'auto' && part.lang === 'tr' && QUALITY.test(local.name)));
      if (preferLocal) {
        const played = await speakNative(part, local);
        if (my !== token) return;
        if (played) continue;
      }
      const key = clipKey(part.lang, part.text);
      let buf = null;
      try { buf = await getClip(key); } catch { buf = null; }
      if (my !== token) return;
      if (buf) {
        const p = playClip(buf);
        if (p) {
          current = p.src;
          await p.done;
          if (my !== token) return;
          await new Promise(r => setTimeout(r, 90));
          continue;
        }
      }
      if (local && !preferLocal) await speakNative(part, local);
      if (my !== token) return;
    }
    if (my === token) emit(false);
  })();
}

let cancelSpeech = null;

function speakNative(part, voice) {
  return new Promise(resolve => {
    let settled = false;
    const guard = setTimeout(() => {
      finish(false);
      try { synth.cancel(); } catch {}
    }, 3000 + part.text.length * 200);
    function finish(ok) {
      if (settled) return;
      settled = true;
      clearTimeout(guard);
      cancelSpeech = null;
      if (ok) setTimeout(() => resolve(true), 100);
      else resolve(false);
    }
    cancelSpeech = () => finish(false);
    try {
      const u = new SpeechSynthesisUtterance(part.text);
      u.voice = voice;
      u.lang = voice.lang.replace('_', '-');
      u.rate = store.settings.rate * (part.lang === 'en' ? 0.95 : 1);
      u.pitch = 1;
      u.onend = () => finish(true);
      u.onerror = () => finish(false);
      synth.speak(u);
    } catch { finish(false); }
  });
}

export function say(sentence, word) {
  return speak(lines(sentence, word));
}

let current = null;

export function stop() {
  token++;
  cancelSpeech?.();
  emit(false);
  try { current && current.stop(); } catch { /* yok say */ }
  current = null;
  try { synth && synth.cancel(); } catch { /* yok say */ }
}

/** iOS: ilk dokunuşta konuşmayı aç */
export function unlockVoice() {
  const voice = pickVoice(store.settings.lang === 'en' ? 'en' : 'tr');
  if (!voice) return;
  try {
    const u = new SpeechSynthesisUtterance(' ');
    u.voice = voice;
    u.volume = 0;
    synth.speak(u);
  } catch { /* yok say */ }
}

export function onTalking(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function emit(on) { duck(on); listeners.forEach(fn => fn(on)); }
