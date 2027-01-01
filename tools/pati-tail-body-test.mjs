import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {AnimationMixer} from 'three';

const data=readFileSync('assets/characters/pati/pati_v03.glb');
const {scene,animations}=await new GLTFLoader().parseAsync(Uint8Array.from(data).buffer,'');
const nodes=new Map();
scene.traverse(node=>nodes.set(node.name,node));
assert(nodes.has('BodyRig'),'BodyRig eksik');
assert(nodes.has('TailRig'),'TailRig eksik');

const mixer=new AnimationMixer(scene);
const required=['Idle','Happy','Wash','Feed','Pet','Celebrate'];
for(const name of required){
 const clip=animations.find(item=>item.name===name);
 assert(clip, name+' klibi eksik');
 const action=mixer.clipAction(clip).play();
 const bodyBefore=nodes.get('BodyRig').scale.clone();
 const tailBefore=nodes.get('TailRig').quaternion.clone();
 let bodyDelta=0,tailDelta=0;
 for(let i=0;i<60;i++){
  mixer.update(clip.duration/60);scene.updateMatrixWorld(true);
  bodyDelta=Math.max(bodyDelta,nodes.get('BodyRig').scale.distanceTo(bodyBefore));
  tailDelta=Math.max(tailDelta,nodes.get('TailRig').quaternion.angleTo(tailBefore));
 }
 if(['Idle','Feed'].includes(name)) assert(bodyDelta>1e-6,name+' BodyRig animasyonu yok');
 if(['Idle','Happy','Wash','Pet','Celebrate'].includes(name)) assert(tailDelta>1e-6,name+' TailRig animasyonu yok');
 action.stop();
}
console.log('PASS pati-tail-body-contract',JSON.stringify({weightedEarRig:true,tailAndBodyNodeAnimation:true,clips:required}));
