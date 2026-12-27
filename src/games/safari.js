import { ANIMALS, animalSVG } from '../core/art.js';
import { h, sample, shuffle, reducedMotion } from '../core/ui.js';
import { CREATURE_MODELS, mountCreature } from '../core/creatures3d.js';

export const prompts = {
  big: {tr:'En büyük olanı bul!', en:'Find the biggest one!'},
  small: {tr:'En küçük olanı bul!', en:'Find the smallest one!'},
  watch: {tr:'İyi bak, kimler zıplıyor?', en:'Watch who jumps!'},
  copy: {tr:'Şimdi aynı sırayla dokun!', en:'Now tap in the same order!'},
  retry: {tr:'Birlikte tekrar bakalım.', en:"Watch who jumps!"},
};
const animals = ANIMALS.filter(a => CREATURE_MODELS.has(a.id));
export function task(memory, round) {
  const n = round < 2 ? 2 : 3;
  const pet = round ? sample(animals,1)[0] : animals.find(a=>a.id==='kopek');
  const sizes = memory ? Array(n).fill(1) : shuffle(n===2 ? [.54,1] : [.46,.73,1]);
  return { pets: memory ? sample(animals,n) : sizes.map(()=>pet), sizes,
    answer: memory ? sample(sizes.map((_,i)=>i),round < 3 ? 2 : 3)
      : [sizes.indexOf(round%2 ? Math.min(...sizes) : 1)] };
}
function start(ctx,memory) {
  let round = 0, actors = [], version = 0;
  function clear() { version++; actors.forEach(a=>a.dispose()); actors=[]; }
  function next() {
    if(!ctx.alive()) return;
    clear();
    ctx.progress(round,5);
    if(round===5) return ctx.finish();
    const {pets,sizes,answer} = task(memory,round);
    let locked = false, index = 0, guided = round === 0;
    const marks = [];
    const sizeWords = [{tr:'küçük',en:'small'}, {tr:'orta',en:'medium'}, {tr:'büyük',en:'large'}];
    const names = pets.map((pet,i) => {
      const name = ctx.label(pet.name);
      if(memory) return name;
      const size = sizes[i]===1 ? 2 : sizes[i]===.73 ? 1 : 0;
      return name + ', ' + ctx.label(sizeWords[size]);
    });
    const title = h('div',{class:'trail-title','aria-live':'polite'});
    function cue(line) { title.textContent=ctx.label(line); return ctx.prompt(line); }
    const cards = pets.map((pet,i)=>{
      const figure = h('span',{class:'trail-pet',style:{width:sizes[i]*100+'%'},html:animalSVG(pet.id)});
      const mark = h('span',{'aria-hidden':'true',hidden:true,style:{
        position:'absolute',top:'3%',left:'3%',zIndex:'2',background:'#134f59',color:'white',
        fontSize:'clamp(16px,4vmin,26px)',fontWeight:'700',lineHeight:'1.55',width:'1.55em',borderRadius:'50%'
      }});
      marks.push(mark);
      const button = h('button',{class:'trail-card','aria-label':names[i]},figure,mark);
      if(reducedMotion()) button.style.animation='none';
      actors.push(mountCreature(figure,pet.id));
      button.onclick=()=>{
        if(locked || !ctx.alive() || button.disabled) return;
        if(i!==answer[index]) {
          guided=true;
          if(memory) replay(true);
          else { guide(); cue(question); }
          return;
        }
        button.disabled=true;
        button.classList.remove('hint');
        button.classList.add('lit');
        markCard(i,memory ? String(index+1) : '✓');
        if(!reducedMotion()) actors[i].play('happy');
        if(++index===answer.length) {
          locked=true;
          repeat.disabled=true;
          title.textContent='✓ '+ctx.label(memory
            ? {tr:'Sırayı hatırladın!',en:'You remembered the order!'}
            : round%2 ? {tr:'En küçüğü buldun!',en:'You found the smallest!'}
            : {tr:'En büyüğü buldun!',en:'You found the biggest!'});
          ctx.good(button);
          round++;
          ctx.later(next,1400);
        } else {
          ctx.cheer(button);
          guide();
        }
      };
      return button;
    });
    const question=round%2 ? prompts.small : prompts.big;
    const repeat=h('button',{class:'trail-again','aria-label':ctx.label(prompts.retry)},'↻');
    function markCard(i,value) {
      marks[i].textContent=value;
      marks[i].hidden=!value;
      cards[i].setAttribute('aria-label',value ? value+' · '+names[i] : names[i]);
    }
    // İlk tur ve yeniden denemelerde sadece sıradaki adımı göster.
    function guide() {
      if(!guided) return;
      const i=answer[index];
      cards[i].classList.add('hint');
      markCard(i,memory ? String(index+1) : '↓');
    }
    function replay(retry=false) {
      locked=true; repeat.disabled=true; index=0;
      cards.forEach((b,i)=>{
        b.disabled=true;
        b.classList.remove('lit');
        b.classList.remove('hint');
        markCard(i,'');
        actors[i].idle?.();
      });
      const ticket=++version;
      const show=k=>{
        if(k===answer.length) {
          cards.forEach(b=>{b.disabled=false;});
          locked=false; repeat.disabled=false;
          guide();
          cue(prompts.copy); return;
        }
        const i=answer[k];
        markCard(i,String(k+1));
        cards[i].classList.add('lit');
        if(!reducedMotion()) actors[i].play('happy');
        ctx.later(()=>{
          markCard(i,'');
          cards[i].classList.remove('lit');
          actors[i].idle?.();
        },guided ? 1150 : 850);
        ctx.later(()=>show(k+1),guided ? 1550 : 1200);
      };
      cue(retry?prompts.retry:prompts.watch).then(()=>{
        if(ticket===version && ctx.alive()) ctx.later(()=>show(0),300);
      });
    }
    repeat.onclick=()=>{ if(!locked) { guided=true; replay(); } };
    ctx.board.replaceChildren(h('div',{class:'trail-head'},title,memory?repeat:null),h('div',{class:'trail-row'},cards));
    if(memory) replay(); else { guide(); cue(question); }
  }
  next();
  return clear;
}
export const sizeGame={id:'boylar',title:{tr:'Büyük Küçük',en:'Big and Small'},theme:'meadow',start:ctx=>start(ctx,false)};
export const stepsGame={id:'izler',title:{tr:'Pati Sırası',en:'Paw Parade'},theme:'meadow',start:ctx=>start(ctx,true)};
