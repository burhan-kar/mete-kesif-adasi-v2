import { careProps } from './careProps.js';
let props, currentAction, promptTimer;
// Pati 3D / Mete Game Studio — independent prototype, not the main game.
// Real WebGL geometry + interactive animation; replaceable with a rigged GLB.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const canvas=document.getElementById('viewport');
const stage=canvas.parentElement;
const msg=document.getElementById('message');
const soundBtn=document.getElementById('sound');
const scoreEl=document.getElementById('score');
const toolButtons=[...document.querySelectorAll('.tool')];
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false;
const counts={wash:false,feed:false,love:false};
const phrases={intro:'Bir eşya seç, sonra Pati’ye dokun!',wash:'Pati tertemiz oldu! Harikasın!',feed:'Pati çok mutlu! Afiyet olsun!',love:'Pati sevgini hissetti!',party:'Yaşasın! Pati’nin bakımı tamamlandı!',notYet:'Önce Pati’yi yıkayalım, besleyelim ve sevelim.'};
let score=0,muted=false,selected=null,renderer=null,scene=null,camera=null,dog=null;
let head=null,body=null,tail=null,leftEar=null,rightEar=null,eyes=[],paws=[],mixer=null,clips=[];
let currentMode='idle',actionUntil=0,frame=0,last=performance.now(),particles=[],activeAudio=null,nextBlink=performance.now()+2400;
try{score=Math.min(10000,Math.max(0,Number(localStorage.getItem('mete-pati3d-stars'))||0));muted=localStorage.getItem('mete-pati3d-muted')==='yes'}catch(e){}
scoreEl.textContent=score;soundBtn.textContent=muted?'🔇':'🔊';

function speak(message){if(muted||!('speechSynthesis'in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(message);u.lang='tr-TR';u.rate=.86;u.pitch=1.15;u.volume=.85;const voice=speechSynthesis.getVoices().find(v=>v.localService===true&&v.lang?.toLowerCase().startsWith('tr'));if(!voice)return;u.voice=voice;speechSynthesis.speak(u)}catch(e){}}
function setMessage(t,positive=false){msg.textContent=t;msg.classList.toggle('ok',positive)}
const perfMode=new URLSearchParams(location.search).get('perf')==='1';
const perfHud=perfMode?document.createElement('output'):null;
let perfStart=performance.now(),perfFrames=0;
if(perfHud){
 perfHud.id='pati-perf-hud';
 perfHud.setAttribute('aria-label','Yerel performans ölçümü');
 perfHud.style.cssText='position:absolute;left:10px;top:10px;z-index:4;padding:6px 9px;border:2px solid #fff;border-radius:12px;background:#42576bdd;color:#fff;font:700 12px ui-monospace,monospace;pointer-events:none';
 perfHud.value='FPS --';
 perfHud.textContent='FPS --';
 stage.append(perfHud);
}
function updatePerfHud(now){
 if(!perfHud)return;
 perfFrames++;
 const elapsed=now-perfStart;
 if(elapsed>=1000){
  const fps=Math.round(perfFrames*1000/elapsed);
  const frameMs=(1000/fps).toFixed(1);
  perfHud.value=`FPS ${fps} • ${frameMs} ms`;
  perfHud.textContent=perfHud.value;
  perfFrames=0;perfStart=now;
 }
}
function sound(kind){if(muted)return;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;activeAudio=activeAudio||new Audio();activeAudio.resume();const tones=kind==='win'?[523,659,784,1047]:kind==='error'?[300,245]:[460,560,680];const start=activeAudio.currentTime;tones.forEach((n,i)=>{const o=activeAudio.createOscillator(),g=activeAudio.createGain();o.type='sine';o.frequency.value=n;o.connect(g);g.connect(activeAudio.destination);const t=start+i*.10;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.065,t+.023);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.start(t);o.stop(t+.17)})}catch(e){}}
soundBtn.addEventListener('click',()=>{muted=!muted;soundBtn.textContent=muted?'🔇':'🔊';try{localStorage.setItem('mete-pati3d-muted',muted?'yes':'no')}catch(e){}if(muted&&'speechSynthesis'in window)speechSynthesis.cancel();else sound('tap')});
document.getElementById('speak').addEventListener('click',()=>speak(selected?'Şimdi '+({wash:'Patiyi yıka',feed:'Patiyi besle',love:'Patiyi sev',party:'Kutlama yap'})[selected]+'!':'Patiye yardım etmek için bir eşya seç!'));

function mat(hex,roughness=.73,metalness=0){return new THREE.MeshStandardMaterial({color:hex,roughness,metalness})}
const fur=mat('#efad61'),furLight=mat('#f7c987'),furDark=mat('#c87e3c');
const cream=mat('#fff1d2'),pink=mat('#f59c9f'),eyesDark=mat('#2c232a',.19),eyesGold=mat('#78482e',.28);
const shine=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.12,emissive:'#aaaabb',emissiveIntensity:.04});
const glass=new THREE.MeshPhysicalMaterial({color:'#bcefff',transparent:true,opacity:.57,roughness:.04,metalness:.07,clearcoat:1});
const sphere=new THREE.SphereGeometry(1,32,22);
const smooth=(parent,name,m,x,y,z,sx,sy,sz)=>{
 const mesh=new THREE.Mesh(sphere,m);mesh.name=name;mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
};
function curve(parent,points,radius,material){const c=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const mesh=new THREE.Mesh(new THREE.TubeGeometry(c,18,radius,6,false),material);parent.add(mesh);return mesh}
function group(parent,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g}
function addDecor(){
 const floor=new THREE.Mesh(new THREE.CircleGeometry(5.5,72),mat('#f6d8ae'));floor.rotation.x=-Math.PI/2;floor.position.y=-.08;floor.receiveShadow=true;scene.add(floor);
 const disk=new THREE.Mesh(new THREE.CircleGeometry(3.85,80),mat('#ffeac6'));disk.rotation.x=-Math.PI/2;disk.position.y=-.07;disk.receiveShadow=true;scene.add(disk);
 // Rounded pastel walls and wooden toy shelf.
 const wall=mat('#f7e7cf'),aqua=mat('#a9dfe0'),wood=mat('#c89260');
 function box(w,h,d,x,y,z,material){const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;scene.add(q);return q}
 box(11,6,.26,0,2.1,-2.15,wall);
 box(11,.13,.32,0,.46,-1.96,aqua);
 box(11,.17,.32,0,2.53,-1.96,aqua);
 box(2.6,.15,.63,-3.47,1.63,-1.63,wood);
 box(2.6,.15,.63,3.47,1.74,-1.63,wood);
 // Friendly pastel towels and bubbles to suggest a boutique pet salon.
 ['#ffb2bb','#91dbe5','#ffe39e'].forEach((col,i)=>{
  const towel=smooth(scene,'towel'+i,mat(col),-4.20+i*.78,1.93,-1.43,.32,.22,.23);towel.rotation.z=.08-i*.08;
 });
 for(let i=0;i<5;i++){
 const toy=smooth(scene,'toy'+i,mat(['#f59eab','#9bd3d2','#ffe1a0','#c6b9e6','#c3dda5'][i]),2.8+(i%3)*.65,2.01+(i>2?.38:0),-1.36,.18,.18,.18);
 toy.scale.y=.16;
 }
 const matRug=new THREE.Mesh(new THREE.CircleGeometry(2.5,64),mat('#efb8a6'));matRug.rotation.x=-Math.PI/2;matRug.position.set(0,-.055,0.78);matRug.receiveShadow=true;scene.add(matRug);
 // Hanging stars.
 for(let i=0;i<4;i++){
  const star=new THREE.Mesh(new THREE.IcosahedronGeometry(.13,0),mat(['#ffdd70','#c4aff0','#87d5c1','#ffb2c2'][i]));
  star.position.set(-2.85+i*1.8,3.3,-1.7);scene.add(star);
 }
 // Soft elliptical contact shadow, drawn under the 3D dog.
 const shCanvas=document.createElement('canvas');shCanvas.width=128;shCanvas.height=128;
 const ctx=shCanvas.getContext('2d');const grad=ctx.createRadialGradient(64,64,9,64,64,64);
 grad.addColorStop(0,'rgba(81,73,58,0.23)');grad.addColorStop(1,'rgba(81,73,58,0)');
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 const shadow=new THREE.Mesh(new THREE.PlaneGeometry(2.95,1.7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shCanvas),transparent:true,depthWrite:false}));
 shadow.rotation.x=-Math.PI/2;shadow.position.set(0,-.036,.32);scene.add(shadow);
}
function buildDog(){
 dog=group(scene,0,.10,.50);
 // Cute plush puppy built from real mesh geometry; independent pivots enable body/face animation.
 body=group(dog,0,.78,-.22);
 smooth(body,'torso',fur,0,0,0,.81,.80,.98);
 smooth(body,'chest',cream,0,.04,.64,.60,.64,.49);
 smooth(body,'belly',furLight,0,-.37,.35,.57,.27,.58);
 // Gold fur tufts on chest and forehead.
 for(let i=-2;i<=2;i++){const tuft=new THREE.Mesh(new THREE.ConeGeometry(.085,.22,9),i%2?furLight:cream);tuft.position.set(i*.19,-.36,.91);tuft.rotation.x=Math.PI;body.add(tuft)}
 // Back paws then front paws.
 for(let x of [-.59,.59]){smooth(dog,'back leg',furDark,x,.37,-.65,.34,.45,.43);smooth(dog,'back paw',furLight,x,.18,-.35,.39,.24,.37)}
 for(let x of [-.45,.45]){
  const paw=group(dog,x,.31,.59);
  smooth(paw,'foreleg',fur,0,.13,0,.30,.44,.31);
  smooth(paw,'paw',furLight,0,-.13,.20,.38,.23,.43);
  for(let n=-1;n<=1;n++)smooth(paw,'toe',furLight,n*.17,-.18,.52,.095,.075,.11);
  paws.push(paw);
 }
 tail=group(dog,.56,1.00,-.85);
 const tailMesh=smooth(tail,'fluffy tail',fur,.15,.12,-.33,.24,.28,.66);
 tailMesh.rotation.x=-.45;tail.rotation.z=-.45;
 // Neck and head are parented to one pivot for warm, responsive gestures.
 head=group(dog,0,1.54,.50);
 smooth(head,'head',fur,0,.10,.03,.84,.77,.73);
 smooth(head,'left cheek',cream,-.48,-.21,.45,.37,.31,.36);
 smooth(head,'right cheek',cream,.48,-.21,.45,.37,.31,.36);
 smooth(head,'muzzle left',cream,-.25,-.36,.68,.35,.28,.36);
 smooth(head,'muzzle right',cream,.25,-.36,.68,.35,.28,.36);
 smooth(head,'nose',eyesDark,0,-.25,.98,.20,.12,.15);
 smooth(head,'nose sparkle',shine,-.07,-.21,1.105,.04,.025,.008);
 curve(head,[[-.01,-.38,.99],[0,-.52,.93]],.019,furDark);
 curve(head,[[0,-.51,.94],[-.12,-.61,.90],[-.27,-.57,.83]],.027,furDark);
 curve(head,[[0,-.51,.94],[.12,-.61,.90],[.27,-.57,.83]],.027,furDark);
 smooth(head,'tongue',pink,0,-.625,.91,.105,.08,.055);
 for(let sign of [-1,1]){
  const pivot=group(head,sign*.66,.63,.03);
  smooth(pivot,'ear outer',furDark,sign*.105,-.22,.02,.30,.46,.20);
  smooth(pivot,'ear inner',pink,sign*.115,-.19,.16,.16,.29,.065);
  pivot.rotation.z=sign*.22;
  if(sign===-1)leftEar=pivot;else rightEar=pivot;
  smooth(head,'eyebrow',furDark,sign*.34,.32,.60,.27,.10,.105);
  const eye=group(head,sign*.34,.06,.67);
  smooth(eye,'eye white',cream,0,0,0,.20,.245,.12);
  smooth(eye,'iris',eyesGold,-sign*.018,-.005,.103,.145,.172,.074);
  smooth(eye,'pupil',eyesDark,-sign*.018,-.01,.156,.098,.119,.052);
  smooth(eye,'eye light',shine,-sign*.018-.038,.071,.205,.037,.048,.019);
  eyes.push(eye);
  for(let dot=0;dot<3;dot++)smooth(head,'freckle',furDark,sign*(.19+dot*.075),-.36+(dot%2)*.035,.94-dot*.028,.015,.013,.018);
 }
 // Collar pendant: heart-shaped pair of glossy spheres.
 const collar=new THREE.Mesh(new THREE.TorusGeometry(.50,.09,10,40),mat('#76c8bd',.26));
 collar.position.set(0,-.48,.25);collar.rotation.x=Math.PI/2.3;head.add(collar);
 smooth(head,'heart1',mat('#ff92aa',.28),-.073,-.64,.60,.12,.12,.08);
 smooth(head,'heart2',mat('#ff92aa',.28),.073,-.64,.60,.12,.12,.08);
 const tip=new THREE.Mesh(new THREE.ConeGeometry(.21,.26,16),mat('#ff92aa',.28));tip.position.set(0,-.78,.60);tip.rotation.z=Math.PI;head.add(tip);
 return dog;
}
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight;
 if(!renderer||!camera)return;
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
 camera.position.set(0,w<570?2.48:2.78,w<570?7.9:6.9);
 camera.lookAt(0,1.18,.10);
}
function init(){
 try{
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.25;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  scene=new THREE.Scene();
  scene.background=new THREE.Color('#e4f8fb');
  scene.fog=new THREE.Fog('#e4f8fb',8,22);
  camera=new THREE.PerspectiveCamera(38,1,.1,100);
  scene.add(new THREE.HemisphereLight('#ecffff','#d8b28b',2.2));
  const key=new THREE.DirectionalLight('#fff5e6',3.0);key.position.set(-3,8,6);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-5;key.shadow.camera.right=5;key.shadow.camera.top=5;key.shadow.camera.bottom=-5;
  key.shadow.normalBias=.025;scene.add(key);
  const fill=new THREE.PointLight('#a5cfff',30,14);fill.position.set(4,3,5);scene.add(fill);
  addDecor();props=careProps(scene);buildDog();resize();window.addEventListener('resize',resize);
  const query=new URLSearchParams(location.search);
  const requested=query.get('model');
  loadRealGLB(requested||'../assets/characters/pati/pati_v03.glb',requested?[]:[
    '../assets/characters/pati/pati_v02.glb',
    '../assets/characters/pati/pati_v01.glb',
    '../assets/characters/pati/pati_v01.gltf'
  ]);
  animate();
 }catch(err){console.error('3D pilot not available',err);document.getElementById('fallback').style.display='grid';setMessage('3D açılamadı. Ana oyuna dönebilirsin.')}
}
// Small procedural fabric/fur texture. This is a runtime material enhancement,
// not a substitute for a professionally authored 3D fur groom or UV texture.
let generatedFurTexture=null;
function makeFurTexture(){
 if(generatedFurTexture)return generatedFurTexture;
 const c=document.createElement('canvas');c.width=512;c.height=512;
 const ctx=c.getContext('2d');
 ctx.fillStyle='#ffffff';ctx.fillRect(0,0,512,512);
 // Fixed pseudorandom seed makes asset appearance stable across sessions.
 let seed=839711;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
 for(let i=0;i<11000;i++){
  const x=rand()*512,y=rand()*512,len=2+rand()*10;
  ctx.strokeStyle=i%3===0?'rgba(119,79,45,.07)':i%3===1?'rgba(255,246,226,.55)':'rgba(176,135,98,.095)';
  ctx.lineWidth=.38+rand()*.8;
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+rand()*2-1,y-len*.45,x+(rand()-.5)*3,y-len);ctx.stroke();
 }
 generatedFurTexture=new THREE.CanvasTexture(c);
 generatedFurTexture.wrapS=generatedFurTexture.wrapT=THREE.RepeatWrapping;
 generatedFurTexture.repeat.set(1.8,1.8);
 generatedFurTexture.colorSpace=THREE.SRGBColorSpace;
 generatedFurTexture.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
 return generatedFurTexture;
}
function styleLoadedModel(root){
 const furTexture=makeFurTexture();
 root.traverse(obj=>{
  if(!obj.isMesh)return;
  obj.castShadow=true;obj.receiveShadow=true;
  const meshes=Array.isArray(obj.material)?obj.material:[obj.material];
  for(const material of meshes){
   if(!material)return;
   const name=(material.name||'').toLowerCase();
   if(['caramel','cream','fur2','warmshadow'].some(s=>name.includes(s))){
    material.map=furTexture;material.roughness=Math.max(.74,material.roughness);material.needsUpdate=true;
   }
  }
 });
}
function loadRealGLB(path,fallbackPaths=[],allowEmbedded=true){
 // Controlled local model slot: glTF / GLB only, no remote URLs.
 if(!path||!/\.(gltf|glb)$/i.test(path)||path.includes('://')||path.startsWith('/')||path.includes('..')&&!path.startsWith('../assets/characters/'))return;
 const loader=new GLTFLoader();
 const loaded=({scene:root,animations})=>{
  if(dog)scene.remove(dog);
  const bbox=new THREE.Box3().setFromObject(root);
  const span=new THREE.Vector3();bbox.getSize(span);
  const height=Math.max(.01,span.y);
  root.scale.multiplyScalar(2.9/height);
  const center=bbox.getCenter(new THREE.Vector3());
  root.position.set(-center.x*(2.9/height),-.1-bbox.min.y*(2.9/height),.4-center.z*(2.9/height));
  styleLoadedModel(root);
  scene.add(root);dog=root;head=null;body=null;tail=null;eyes=[];paws=[];
  clips=animations||[];mixer=clips.length?new THREE.AnimationMixer(root):null;
  const idle=THREE.AnimationClip.findByName(clips,'Idle');
  if(idle&&mixer)currentAction=mixer.clipAction(idle).play();
  mixer?.addEventListener('finished',({action})=>{
    if(action!==currentAction||!idle)return;
    const rest=mixer.clipAction(idle).reset().setLoop(THREE.LoopRepeat,Infinity);
    rest.play();
    action.crossFadeTo(rest,.18,false);
    currentAction=rest;
  });
  if(!selected)setMessage(phrases.intro,true);
 };
 const failed=()=>{
   if(fallbackPaths.length)return loadRealGLB(fallbackPaths[0],fallbackPaths.slice(1),false);
   setMessage('Pati’nin yedek modeli hazır.');
 };
 if(window.patiData&&allowEmbedded){
   const bytes=Uint8Array.from(atob(window.patiData),c=>c.charCodeAt(0));
   loader.parse(bytes.buffer,'',loaded,failed);
 }else loader.load(path,loaded,undefined,failed);
}
function triggerAnimation(name){
 const clip=mixer && THREE.AnimationClip.findByName(clips,name);
 if(clip){
   const next=mixer.clipAction(clip).reset().setLoop(THREE.LoopOnce,1);
   next.clampWhenFinished=true;
   next.play();
   if(currentAction&&next!==currentAction)currentAction.crossFadeTo(next,.14,false);
   currentAction=next;
   return;
 }
 currentMode=name.toLowerCase();actionUntil=performance.now()+1050;
}
function sprinkle(kind){
 if(!scene)return;
 const m=kind==='wash'?glass:kind==='feed'?mat('#e5a24b',.4):kind==='love'?mat('#ff89a3',.3):mat('#ffdc6e',.3);
 const count=reduced?5:18;
 if(m!==glass)m.userData.remaining=count;
 for(let i=0;i<count;i++){
  const p=new THREE.Mesh(new THREE.SphereGeometry(kind==='wash'?.07:.052,10,8),m);
  p.position.set((Math.random()-.5)*1.6,.55+Math.random()*2.0,.5+(Math.random()-.5)*.8);
  p.userData={speed:.7+Math.random()*.65,life:1.3+Math.random(),spin:(Math.random()-.5)*2};
  scene.add(p);particles.push(p);
 }
}
function refreshButtons(){
 toolButtons.forEach(btn=>{const k=btn.dataset.tool;btn.setAttribute('aria-pressed',selected===k?'true':'false');btn.classList.toggle('done',k!=='party'&&counts[k])});
}
function doAction(k){
 if(!scene)return;
 if(k==='party'){
  if(!counts.wash||!counts.feed||!counts.love){setMessage(phrases.notYet);sound('error');speak(phrases.notYet);return}
  clearTimeout(promptTimer);props.play('party');triggerAnimation('Celebrate');sprinkle('party');sound('win');setMessage(phrases.party,true);speak(phrases.party);
  score++;scoreEl.textContent=score;
  try{localStorage.setItem('mete-pati3d-stars',String(score))}catch(e){}
  Object.keys(counts).forEach(q=>{counts[q]=false});selected=null;refreshButtons();
  return;
 }
 if(counts[k]){selected=null;refreshButtons();setMessage('Bunu yaptık! Başka bir görev seçebilirsin.',true);return}
 props.play(k);counts[k]=true;selected=null;refreshButtons();
 triggerAnimation(({wash:'Wash',feed:'Feed',love:'Pet'})[k]);
 sprinkle(k);sound('tap');setMessage(phrases[k],true);speak(phrases[k]);
 if(counts.wash&&counts.feed&&counts.love){promptTimer=setTimeout(()=>{setMessage('Harika! Şimdi KUTLA düğmesine bas! 🎉',true)},1300)}
}
function selectTool(k){if(k==='party'){selected=null;refreshButtons();doAction(k);return}if(counts[k]){doAction(k);return}selected=k;refreshButtons();setMessage(({wash:'Süngeri Pati’ye götür veya ona dokun!',feed:'Havucu Pati’ye götür veya ona dokun!',love:'Kalbi Pati’ye götür veya ona dokun!',party:'Hazırsan kutlayalım! 🎉'})[k]);speak(msg.textContent)}
toolButtons.forEach(btn=>{
 const k=btn.dataset.tool;let start=null,ghost=null;
 btn.addEventListener('pointerdown',e=>{start={x:e.clientX,y:e.clientY};if(k==='party')return;btn.setPointerCapture?.(e.pointerId)});
 btn.addEventListener('pointermove',e=>{
  if(!start||k==='party')return;
  if(Math.hypot(e.clientX-start.x,e.clientY-start.y)>15){
   if(!ghost){ghost=document.createElement('span');ghost.className='drag-icon';ghost.textContent=btn.querySelector('.pict').textContent;document.body.append(ghost)}
   ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';
  }
 });
 btn.addEventListener('pointerup',e=>{
  const wasDragged=!!ghost;const rect=stage.getBoundingClientRect();
  ghost?.remove();ghost=null;start=null;
  if(wasDragged&&e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom){doAction(k)}
  else selectTool(k);
 });
 btn.addEventListener('pointercancel',()=>{ghost?.remove();ghost=null;start=null});
 btn.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectTool(k)}})
});
const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();
canvas.addEventListener('pointerup',e=>{
 if(!camera||!dog)return;
 const r=canvas.getBoundingClientRect();
 mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);
 ray.setFromCamera(mouse,camera);
 const hits=ray.intersectObject(dog,true);
 if(hits.length){doAction(selected||'love')}
});
canvas.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();doAction(selected||'love')}});
function animate(now=performance.now()){
 requestAnimationFrame(animate);
 const dt=Math.min(.045,(now-last)/1000||.016);last=now;frame++;
 if(!renderer)return;
 updatePerfHud(now);
 props?.update(dt);
 const t=now*.001;
 if(mixer){
  mixer.update(reduced?dt*.55:dt);
  if(now>nextBlink){
   nextBlink=now+2900+Math.random()*1700;
   const clip=THREE.AnimationClip.findByName(clips,'Blink');
   if(clip){const blink=mixer.clipAction(clip);blink.reset().setLoop(THREE.LoopOnce,1);blink.clampWhenFinished=false;blink.play()}
  }
 }
 if(dog&&!mixer&&head&&body){
  const hi=currentMode,active=now<actionUntil;
  const amp=reduced?.4:1;
  dog.position.y=.10+Math.sin(t*2)*.023*amp+(active&&hi==='celebrate'?Math.abs(Math.sin(t*12))*.3:0);
  body.scale.set(1+Math.sin(t*2.4)*.012*amp,1+Math.sin(t*2.4)*.02*amp,1);
  head.rotation.y=active&&hi==='pet'?Math.sin(t*9)*.28:Math.sin(t*.67)*.06*amp;
  head.rotation.z=active&&hi==='wash'?Math.sin(t*14)*.12:Math.sin(t*.8)*.045*amp;
  head.position.y=1.54+(active&&hi==='feed'?Math.sin(t*15)*.055:Math.sin(t*2)*.016);
  tail.rotation.y=Math.sin(t*(active?16:6))*(active?.9:.42)*amp;
  leftEar.rotation.z=-.24+(active?Math.sin(t*14)*.14:0);
  rightEar.rotation.z=.24-(active?Math.sin(t*14)*.14:0);
  paws.forEach((p,i)=>{p.rotation.x=active&&hi==='celebrate'?Math.sin(t*13+i*2)*.3:0});
  const blink=Math.sin(t*.91)>.995?.1:1;eyes.forEach(e=>e.scale.y=blink);
  if(!active)currentMode='idle';
 }
 particles=particles.filter(p=>{
  p.userData.life-=dt;p.position.y+=dt*p.userData.speed;p.position.x+=Math.sin(t*3+p.userData.spin)*dt*.15;
  p.scale.setScalar(Math.max(.1,p.userData.life/2));
  if(p.userData.life<=0){scene.remove(p);p.geometry.dispose();if(p.material!==glass&&!--p.material.userData.remaining)p.material.dispose();return false}
  return true;
 });
 renderer.render(scene,camera);
}
init();
