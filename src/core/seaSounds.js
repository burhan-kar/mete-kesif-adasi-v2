// Özgün kıyı efektleri. Kaynaklar bellekte bir kez üretilir, ağ veya mikrofon gerekmez.
import { getCtx, getMaster } from './audio.js';
import { store } from './store.js';

const rate = 24000;
const tau = 2 * Math.PI;
const random = () => Math.random() * 2 - 1;

// Su sesi için iki ayrı zaman ölçeğinde süzülmüş gürültü.
function waterChannel() {
  let low = 0, foam = 0, dc = 0;
  return () => {
    const n = random();
    low += .085 * (n - low);
    dc += .018 * (low - dc);
    foam += .49 * (n - foam);
    return low - dc + .22 * (foam - low);
  };
}

function shore(ctx) {
  const duration = 8;
  const buffer = ctx.createBuffer(2, rate * duration, rate);
  for (let ch = 0; ch < 2; ch++) {
    const signal = buffer.getChannelData(ch);
    const noise = waterChannel();
    let phase = 0;
    for (let i = 0; i < signal.length; i++) {
      const t = i / rate;
      const x = tau * t / duration;
      const swell = .5 + .5 * Math.sin(2*x + .5*Math.sin(x) - .38*ch);
      // Kısa sürtünme darbeleriyle tekne gövdesinin esnemesi.
      const d = t - 4.2;
      const bend = 190 + 65*Math.sin(5*d) + 7*Math.sin(43*d);
      phase += tau * bend / rate;
      const creak = d > 0 && d < .64
        ? (.016 - .006*ch) * Math.sin(Math.PI*d/.64)**2 *
          (.65 + .35*Math.sin(78*d)) * (Math.sin(phase) + .4*Math.sin(2.03*phase))
        : 0;
      const seam = Math.min(1, 80*t, 80*(duration-t));
      signal[i] = seam * (noise() * (.036 + .115*swell*swell) + creak);
    }
  }
  return buffer;
}

function spray(ctx) {
  const buffer = ctx.createBuffer(2, rate, rate);
  for (let ch = 0; ch < 2; ch++) {
    const signal = buffer.getChannelData(ch);
    const noise = waterChannel();
    for (let i = 0; i < signal.length; i++) {
      const t = i / rate;
      signal[i] = .42 * noise() * Math.min(1,t/.022) * Math.exp(-6*t);
    }
    // Farklı boylarda hava kabarcıkları yüzeye çıkarken frekansları artar.
    for (let k = 0; k < 9; k++) {
      const at = Math.floor(rate * (.06 + k*.047 + .018*random()));
      const hz = 570 + 320*random();
      for (let j = 0; j < rate*.12; j++) {
        const d = j/rate;
        signal[at+j] += .044 * Math.sin(tau*hz*d*(1+3*d)) *
          Math.min(1,d/.003) * Math.exp(-49*d);
      }
    }
  }
  return buffer;
}

export function seaSounds() {
  let waves, drops, bus, timer, last = -Infinity;
  const sources = new Set();
  function emit(buffer, loop, speed) {
    const node = getCtx().createBufferSource();
    node.buffer = buffer;
    node.loop = loop;
    node.playbackRate.value = speed;
    node.connect(bus);
    sources.add(node);
    node.onended = () => { sources.delete(node); node.disconnect(); };
    node.start();
  }
  function stop() {
    clearInterval(timer);
    if (!bus) return;
    const t = getCtx().currentTime;
    const output = bus;
    bus = null;
    last = -Infinity;
    output.gain.setTargetAtTime(0,t,.018);
    for (const src of sources) src.stop(t + .1);
    sources.clear();
    setTimeout(() => output.disconnect(),150);
  }
  function start() {
    const ctx = getCtx();
    if (!store.settings.sound) return stop();
    if (bus || !ctx || !getMaster() || ctx.state === 'closed') return;
    waves ??= shore(ctx);
    drops ??= spray(ctx);
    bus = ctx.createGain();
    bus.gain.value = 0;
    bus.connect(getMaster());
    bus.gain.setTargetAtTime(.88,ctx.currentTime,.17);
    emit(waves,true,1);
    timer = setInterval(() => {
      if (!store.settings.sound || ctx.state === 'closed') stop();
    },120);
  }
  function splash() {
    if (!store.settings.sound) return stop();
    if (!bus) return;
    const t = getCtx().currentTime;
    if (t-last < .35) return;
    last = t;
    emit(drops,false,1 + .085*random());
  }
  return { start, splash, stop };
}
