import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { store } from '../src/core/store.js';
import { unlockAudio } from '../src/core/audio.js';

const index = JSON.parse(readFileSync('voice/index.json'));
for (const key of index) assert(statSync('voice/' + key + '.mp3').size > 0);
const log = [];
let fail = false, hold = false, change;
const remote = { name: 'Premium', localService: false, lang: 'tr-TR' };
let voices = [remote];
globalThis.fetch = async path => ({
  ok: true, json: () => index, arrayBuffer: () => path
});
globalThis.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
globalThis.window = {
  speechSynthesis: {
    getVoices: () => voices, addEventListener: (_, fn) => change = fn, cancel() {},
    speak(u) {
      log.push(u.voice.name);
      if (!hold) queueMicrotask(() => fail ? u.onerror() : u.onend());
    }
  },
  AudioContext: class {
    createGain() { return { gain: {}, connect: x => x }; }
    createDynamicsCompressor() { return { threshold: {}, ratio: {}, attack: {}, release: {}, connect() {} }; }
    decodeAudioData(path) { return Promise.resolve(path); }
    createBufferSource() {
      return { connect: x => x, start() { log.push(this.buffer.slice(6,8)); queueMicrotask(() => this.onended()); } };
    }
  }
};
unlockAudio();
const { say, stop, splitSentences, clipKey } = await import('../src/core/voice.js');
const hello = { tr: 'Merhaba! Ben Pofi. Adada bir yere dokun, oyuna başlayalım!', en: "Hi! I'm Pofi. Tap a place on the island to play!" };
const s = store.settings;
s.lang = 'both';
assert.deepEqual(splitSentences(hello.tr), ['Merhaba!', 'Ben Pofi.', 'Adada bir yere dokun, oyuna başlayalım!']);
function repeats(v) {
  const lang = ({ Yelda: 'tr', Samantha: 'en' })[v] || v;
  return Array(index.includes(clipKey(lang, hello[lang])) ? 1 : 3).fill(v);
}
const fallback = (a, b) => repeats(b).flatMap(() => [a,b]);
async function check(...expected) {
  await say(hello);
  assert.deepEqual(log.splice(0), expected);
}
s.localVoice = true;
await check(...repeats('tr'), ...repeats('en'));
voices.push({ name: 'Yelda', lang: 'tr_TR', localService: true },
  { name: 'Samantha', lang: 'en-US', localService: true });
change();
await check(...repeats('Yelda'), ...repeats('Samantha'));
fail = true;
await check(...fallback('Yelda', 'tr'), ...fallback('Samantha', 'en'));
fail = false;
hold = true;
const pending = say(hello);
stop();
await pending;
assert.deepEqual(log.splice(0), ['Yelda']);
hold = false;
s.localVoice = false;
await check(...repeats('tr'), ...repeats('en'));
s.voice = false;
await check();
console.log(index.length, 'clips, local selection, bilingual order, fallback, stop, revert and mute OK');
s.voice=true;
s.localVoice='auto';
voices.push({name:'Yelda Enhanced', lang:'tr-TR', localService:true});
change();
await check('Yelda Enhanced',...repeats('en'));
console.log('Enhanced Turkish automatic selection OK');
