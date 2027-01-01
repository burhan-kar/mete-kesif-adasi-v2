import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Vector3,AnimationMixer} from 'three';
const load=id=>new GLTFLoader().parseAsync(Uint8Array.from(readFileSync('assets/characters/pati/pati_v0'+id+'.glb')).buffer,'');
const original=await load(2),{scene,animations}=await load(3);
const ears=[];
scene.traverse(o=>{if(o.isSkinnedMesh)ears.push(o)});
assert.equal(ears.length,4);
const point=(o,i)=>o.getVertexPosition(i,new Vector3()).applyMatrix4(o.matrixWorld);
for(const root of [original.scene,scene]){
 root.scale.setScalar(1.21);
 root.position.set(0,-.1,.4);
 root.updateMatrixWorld(true);
}
let maxError=0;
for(const ear of ears){
 const old=original.scene.getObjectByName(ear.name);
 const w=ear.geometry.attributes.skinWeight;
 for(let i=0;i<w.count;i++){
  assert(Math.abs(w.getX(i)+w.getY(i)-1)<1e-6);
  maxError=Math.max(maxError,point(old,i).distanceTo(point(ear,i)));
 }
}
assert(maxError<1e-5,'rest error '+maxError);
const mixer=new AnimationMixer(scene);
for(const clip of animations){
 const action=mixer.clipAction(clip).play();
 const delta=ears.map(()=>0);
 for(let i=0;i<60;i++){
  mixer.update(clip.duration/60);scene.updateMatrixWorld(true);
  ears.forEach((ear,j)=>{
   const local=k=>ear.skeleton.bones[0].worldToLocal(point(ear,k));
   const dist=local(0).distanceTo(local(550));
   assert(Number.isFinite(dist));
   delta[j]=Math.max(delta[j],Math.abs(dist-(j%2?.62:.92)));
  });
 }
 if(clip.name!=='Blink')assert(delta.every(x=>x>1e-6),clip.name);
 action.stop();
}
console.log('Ear weights, bending and rest shape OK. Max position error:',maxError);
