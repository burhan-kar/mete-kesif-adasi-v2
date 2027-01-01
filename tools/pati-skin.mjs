// Pati v02: preserve the authored node animations, bind the four ear surfaces.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {Matrix4,Vector3,Quaternion} from 'three';
const dir='assets/characters/pati/';
const src=readFileSync(dir+'pati_v02.glb');
const end=20+src.readUInt32LE(12);
const g=JSON.parse(src.subarray(20,end));
let bin=src.subarray(end+8);
assert(!g.skins);
g.skins=[];
function add(data,type,width,target){
 const bytes=Buffer.from(data.buffer);
 const bufferView=g.bufferViews.push({buffer:0,byteOffset:bin.length,byteLength:bytes.length,target})-1;
 bin=Buffer.concat([bin,bytes,Buffer.alloc((4-bytes.length%4)%4)]);
 const attr={bufferView,componentType:data instanceof Uint8Array?5121:5126,count:data.length/width,type};
 if(type==='SCALAR'){attr.min=[data[0]];attr.max=[data.at(-1)]}
 return g.accessors.push(attr)-1;
}
const n=g.nodes;
const joints=new Uint8Array(551*4);
for(let i=0;i<551;i++)joints[i*4+1]=1;
const jointIndex=add(joints,'VEC4',4,34962);
const weights=[];
const piv=.23;
for(const [side,root] of [[-1,39],[1,49]]){
 const children=n[root].children;
 const tip=n.push({name:(side<0?'Left':'Right')+'EarFlex',translation:[0,-piv,0]})-1;
 n[root].children=[tip];
 for(const [layer,id] of children.entries()){
  const node=n[id],{translation,scale}=node;
  const bind=new Matrix4().compose(new Vector3(...translation),new Quaternion(),new Vector3(1,1,1));
  const invTip=new Matrix4().makeTranslation(0,piv,0).multiply(bind);
  const inverseBindMatrices=add(new Float32Array([...bind.elements,...invTip.elements]),'MAT4',16);
  node.skin=g.skins.push({skeleton:root,joints:[root,tip],inverseBindMatrices})-1;
  if(side===-1){
   const w=new Float32Array(551*4);
   for(let i=0;i<551;i++){
    const y=translation[1]+scale[1]*bin.readFloatLE(g.bufferViews[0].byteOffset+i*12+4);
    const t=Math.max(0,Math.min(1,(-y-.08)/.46));
    w[4*i+1]=t*t*(3-2*t);w[4*i]=1-w[4*i+1];
   }
   weights.push(add(w,'VEC4',4,34962));
   const mesh=structuredClone(g.meshes[node.mesh]);
   // Bake non-uniform scaling before skinning so normals rotate correctly.
   const points=[], normals=[], size=new Vector3(...scale);
   for(let i=0;i<551;i++){
    const unit=new Vector3(...[0,4,8].map(j=>bin.readFloatLE(g.bufferViews[0].byteOffset+i*12+j)));
    points.push(...unit.clone().multiply(size).toArray());
    normals.push(...unit.divide(size).normalize().toArray());
   }
   const POSITION=add(new Float32Array(points),'VEC3',3,34962);
   const NORMAL=add(new Float32Array(normals),'VEC3',3,34962);
   Object.assign(g.accessors[POSITION],{min:scale.map(x=>-Math.fround(x)),max:scale.map(Math.fround)});
   Object.assign(mesh.primitives[0].attributes,{POSITION,NORMAL,JOINTS_0:jointIndex,WEIGHTS_0:weights[layer]});
   node.mesh=g.meshes.push(mesh)-1;
  }else node.mesh=n[40+layer].mesh;
  delete node.translation;delete node.scale;delete node.rotation;
  g.scenes[g.scene??0].nodes.push(id);
 }
 for(const a of g.animations){
  if(a.name==='Blink')continue;
  const duration=Math.max(...a.samplers.map(s=>{
   const x=g.accessors[s.input],v=g.bufferViews[x.bufferView];
   return bin.readFloatLE(v.byteOffset+(x.byteOffset||0)+4*(x.count-1));
  }));
  const times=[],rotations=[];
  const [beats,strength]=({Idle:[1,.048],Wash:[4,.37],Pet:[2,.17],Feed:[2,.13],Happy:[2,.26],Celebrate:[3,.34]})[a.name];
  for(let j=0;j<=32;j++){
   const t=j/32;
   const swing=Math.sin(2*Math.PI*t*beats)*strength*Math.sin(Math.PI*t);
   const q=new Quaternion().setFromAxisAngle(new Vector3(.65,0,side).normalize(),swing);
   times.push(t*duration);rotations.push(...q.toArray());
  }
  const input=add(new Float32Array(times),'SCALAR',1);
  const output=add(new Float32Array(rotations),'VEC4',4);
  const sampler=a.samplers.push({input,output,interpolation:'LINEAR'})-1;
  a.channels.push({sampler,target:{node:tip,path:'rotation'}});
 }
}
g.buffers[0].byteLength=bin.length;
let json=Buffer.from(JSON.stringify(g));
json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,32)]);
const words=(...items)=>Buffer.from(new Uint32Array(items).buffer);
writeFileSync(dir+'pati_v03.glb',Buffer.concat([words(0x46546c67,2,28+json.length+bin.length,json.length,0x4e4f534a),json,words(bin.length,0x004e4942),bin]));
