import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import * as T from 'three';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const data=readFileSync('assets/characters/pati/pati_v02.glb');
const {scene,animations}=await new GLTFLoader().parseAsync(Uint8Array.from(data).buffer,'');
const mixer=new T.AnimationMixer(scene);
let meshes=0;
scene.traverse(o=>{if(o.isMesh){meshes++;assert.equal(o.geometry.attributes.uv.count,551)}});
assert(meshes>20);
for(const name of ['Idle','Happy','Blink','Wash','Pet','Feed','Celebrate']){
 const clip=T.AnimationClip.findByName(animations,name);
 assert(clip.validate()&&clip.duration>0);
 const action=mixer.clipAction(clip).play();
 for(let i=0;i<60;i++){
   mixer.update(clip.duration/60);scene.updateMatrixWorld();
   scene.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));
 }
 action.stop();
}
console.log(meshes,'texturable meshes, 420 poses, 7 clips OK');
const {careProps}=await import('../pilot-3d/careProps.js');
const props=careProps(scene);
for(const k of ['wash','feed','love']){
 props.play(k);
 const group=scene.getObjectByName('care-'+k);
 for(let i=0;i<90;i++){
  props.update(1/60);scene.updateMatrixWorld();
  assert(group.matrixWorld.elements.every(Number.isFinite));
  if(i===20)assert(group.visible);
 }
 assert(!group.visible);
}
console.log('Three care objects, 270 frames OK');
