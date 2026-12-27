import * as T from 'three';
import {captain} from '../src/island/captain.js';
import {launchBoat} from '../src/island/launch.js';
import {harbor} from '../src/island/harbor.js';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const scene=new T.Scene(), boat=launchBoat(), friend=captain(true);
friend.body.position.set(-.72,.54,.18);
boat.add(friend.body);scene.add(boat);
const update=harbor(scene);
const water=new T.Mesh(new T.PlaneGeometry(100,100),new T.MeshStandardMaterial({color:0x29bed0}));
water.rotation.x=-Math.PI/2;scene.add(water);
for(let i=0;i<300;i++){
 const t=i/60;
 update(t,true);friend.update(t,t%2.5,true);boat.userData.sailUpdate(t,true);
 scene.updateMatrixWorld();
 scene.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));
 const box=new T.Box3().setFromObject(boat);
 assert(box.min.x>-2.08&&box.max.x<2.08&&box.max.y<3.2);
}
console.log('300 bay poses OK');
if(process.argv[2]){
 const {GLTFExporter}=await import('three/examples/jsm/exporters/GLTFExporter.js');
 globalThis.FileReader=class{async readAsArrayBuffer(b){this.result=await b.arrayBuffer();this.onloadend()}};
 friend.update(1,.78,true);
 const bin=await new GLTFExporter().parseAsync(scene,{binary:true});
 writeFileSync(process.argv[2],Buffer.from(bin));
}
