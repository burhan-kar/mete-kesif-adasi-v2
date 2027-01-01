import {build} from 'esbuild';
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const model=readFileSync('assets/characters/pati/pati_v03.glb').toString('base64');
const bundle=await build({entryPoints:['pilot-3d/pati.js'],bundle:true,format:'iife',write:false,minify:true,target:['safari15','chrome100']});
const js='window.patiData="'+model+'";'+bundle.outputFiles[0].text;
new Function(js);
const license=readFileSync('node_modules/three/LICENSE','utf8');
const html=readFileSync('pilot-3d/index.html','utf8')
.replace(/<script type="importmap">.*?<\/script>/,'')
.replace(/<a class="home".*?<\/a>/,'<button class="home" onclick="location.reload()">↻ Yenile</button>')
.replace('<script type="module" src="./pati.js"></script>',()=>'<!-- '+license+' -->\n<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>');
assert(!html.includes('cdn.jsdelivr.net')&&html.includes(model));
writeFileSync(process.argv[2],html);
console.log('Offline HTML',Buffer.byteLength(html));
