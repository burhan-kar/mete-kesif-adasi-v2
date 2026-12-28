import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {build} from 'esbuild';
const read=f=>readFileSync(f,'utf8');
const url=(path,type)=>'data:'+type+';base64,'+readFileSync(path).toString('base64');
const assets={};
for(const dir of ['models','audio','voice']){
 for(const name of readdirSync(dir)){
  const mime={glb:'model/gltf-binary',mp3:'audio/mpeg',json:'application/json'}[name.split('.').pop()];
  const path=dir+'/'+name;
  if(mime) assets[path]=url(path,mime);
 }
}
const out=await build({entryPoints:['src/main.js'],bundle:true,format:'iife',target:['safari15','chrome100'],write:false,minify:true,legalComments:'none'});
const css=read('style.css').replace(/fonts\/[\w-]+\.woff2/g,p=>url(p,'font/woff2'));
const js='const local='+JSON.stringify(assets)+';'+
`const get=window.fetch.bind(window);
window.fetch=(arg,opts)=>{
 const path=new URL(typeof arg==='string'?arg:arg.url,location.href).pathname.split('/').slice(-2).join('/');
 return local[path]?get(local[path],opts):get(arg,opts);
};
if(!location.hash)location.hash='kaptan';
`+out.outputFiles[0].text;
const html=read('index.html').replace(/<link [^>]+>/g,'').replace('</head>',()=>'<style>'+css+'</style></head>').replace('<script type="module" src="app.js"></script>',()=>'<script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>');
writeFileSync(process.argv[2],html);
console.log('Standalone files:',Object.keys(assets).length);
