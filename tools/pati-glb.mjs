// Pati v01 uses 18 latitudes, 28 segments and a duplicated seam.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const base='assets/characters/pati/';
const g=JSON.parse(readFileSync(base+'pati_v01.gltf'));
const source=Buffer.from(g.buffers[0].uri.split(',')[1],'base64');
assert.equal(g.buffers.length,1);
assert.equal(source.length%4,0);
assert.equal(g.accessors[0].count,551);
const uv=Buffer.alloc(551*8);
for(let i=0;i<551;i++){
 const u=i%29/28,v=Math.floor(i/29)/18;
 const y=source.readFloatLE(i*12+4);
 assert(Math.abs(y-Math.cos(Math.PI*v))<1e-5);
 uv.writeFloatLE(u,i*8);
 uv.writeFloatLE(v,i*8+4);
}
const view=g.bufferViews.push({buffer:0,byteOffset:source.length,byteLength:uv.length,target:34962})-1;
const attr=g.accessors.push({bufferView:view,componentType:5126,type:'VEC2',count:551})-1;
for(const m of g.meshes)for(const p of m.primitives){
 assert.equal(p.attributes.POSITION,0);
 p.attributes.TEXCOORD_0=attr;
}
// Alın deseni başın eğimine uyar. Tasma ucu ağızdan ayrı durur.
const n=g.nodes;
Object.assign(n[26],{translation:[0,.355,.572],scale:[.165,.322,.096],rotation:[-Math.sin(.2),0,0,Math.cos(.2)]});
for(const id of [36,37,38]){
 n[id].translation[1]-=.21;
 n[id].translation[2]-=.06;
 n[id].scale=n[id].scale.map(x=>x*.79);
}
for(const id of [42,52]){
 n[id].translation[2]=.629;
 n[id+2].scale[2]=.099;
 n[id+3].translation[2]=.077;
 n[id+3].scale=[.167,.188,.072];
 n[id+4].translation[2]=.132;
 n[id+4].scale=[.126,.143,.048];
 n[id+5].translation[2]=.166;
}
const bin=Buffer.concat([source,uv]);
g.buffers=[{byteLength:bin.length}];
let json=Buffer.from(JSON.stringify(g));
json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);
const words=(...values)=>{const b=Buffer.alloc(values.length*4);values.forEach((v,i)=>b.writeUInt32LE(v,i*4));return b};
const glb=Buffer.concat([words(0x46546c67,2,28+json.length+bin.length,json.length,0x4e4f534a),json,words(bin.length,0x004e4942),bin]);
writeFileSync(base+'pati_v02.glb',glb);
console.log(glb.length,'bytes');
