import assert from 'node:assert/strict';
import {task,sizeGame,stepsGame} from '../src/games/safari.js';
import {captain} from '../src/island/captain.js';
import {readFileSync} from 'node:fs';
const cap=captain();
for (let i=0;i<300;i++) {
  cap.update(i/60,i/60,i<250);cap.body.updateMatrixWorld();
  cap.body.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));
  for(const memory of [true,false]) {
    const {pets,sizes,answer}=task(memory,i%5);
    assert.equal(new Set(answer).size,answer.length);
    assert(answer.every(j=>pets[j]));
    if(memory) assert.equal(new Set(pets).size,pets.length);
    else assert.equal(sizes[answer[0]],i%5%2 ? Math.min(...sizes):Math.max(...sizes));
  }
}
class Element {
  children=[];style={};classList=new Set();
  constructor(){this.classList.remove=this.classList.delete;}
  append(child){this.children.push(child)}
  replaceChildren(...children){this.children=children}
  setAttribute(){}
  getContext(){return null}
}
globalThis.document={createElement:()=>new Element()};
globalThis.matchMedia=()=>({matches:true});
for(const game of [sizeGame,stepsGame]){
  let board=new Element(),jobs=[],stars=0,done=false,shown=[];
  const context={board,label:l=>l.tr,alive:()=>!done,progress(){},good(){stars++},cheer(){},bad(){},prompt:async()=>{},later:(fn,ms)=>jobs.push({fn,ms}),finish(){done=true}};
  const clear=game.start(context);
  for(let r=0;r<5;r++){
    const cards=board.children[1].children;
    if(game===stepsGame){
      async function watch(){
        await Promise.resolve();shown=[];
        while(jobs.length){
          const job=jobs.shift();job.fn();
          if(job.ms===850)continue;
          const card=cards.find(c=>c.classList.has('lit'));
          if(card)shown.push(card);
        }
        assert.equal(shown.length,r<3?2:3);
      }
      await watch();
      cards.find(c=>c!==shown[0]).onclick();
      await watch();
      shown.forEach(c=>c.onclick());
    }else{
      const sorted=cards.slice().sort((a,b)=>parseFloat(a.children[0].style.width)-parseFloat(b.children[0].style.width));
      sorted[r%2?sorted.length-1:0].onclick();
      sorted[r%2?0:sorted.length-1].onclick();
    }
    assert.equal(stars,r+1);
    jobs.shift().fn();
  }
  assert(done);clear();
}
for(const {id} of (await import('../src/core/art.js')).ANIMALS){
 const b=readFileSync('models/'+id+'.glb');
 const gltf=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));
 for(const name of ['idle','happy','talk'])assert(gltf.animations.some(a=>a.name===name),id+name);
}
console.log('600 tasks, 10 rounds including retries, 300 poses and 36 GLB clips OK');
