import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=readFileSync('pilot-3d/pati.js','utf8');
assert.match(source,/new URLSearchParams\(location\.search\)/,'Performans HUD sorgu anahtarı eksik');
assert.match(source,/pati-perf-hud/,'Yerel performans HUD düğümü eksik');
assert.match(source,/FPS \$\{fps\}/,'FPS çıktısı eksik');
assert.match(source,/frameMs/,'Kare süresi çıktısı eksik');
assert.match(source,/updatePerfHud\(now\)/,'Animasyon döngüsü ölçüme bağlı değil');
assert(!/fetch\(|sendBeacon|XMLHttpRequest/.test(source),'Performans ölçümü veri göndermemeli');
console.log('PASS pati-performance-hud',JSON.stringify({query:'?perf=1',network:false,fpsAndFrameMs:true}));
