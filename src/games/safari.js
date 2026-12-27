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
    let locked = false, index = 0;
    const title = h('div',{class:'trail-title','aria-live':'polite'});
    function cue(line) { title.textContent=ctx.label(line); return ctx.prompt(line); }
    const cards = pets.map((pet,i)=>{
      const figure = h('span',{class:'trail-pet',style:{width:sizes[i]*100+'%'},html:animalSVG(pet.id)});
      const button = h('button',{class:'trail-card','aria-label':ctx.label(pet.name)},figure);
      actors.push(mountCreature(figure,pet.id));
      button.onclick=()=>{
        if(locked || !ctx.alive() || button.disabled) return;
        if(i!==answer[index]) {
          ctx.bad(button);
          if(memory) replay(true);
          else { cards[answer[0]].classList.add('hint'); cue(question); }
          return;
        }
        button.disabled=true;
        button.classList.add('lit');
        actors[i].play('happy');
        if(++index===answer.length) {
          locked=true;
          ctx.good(button);
          round++;
          ctx.later(next,1400);
        } else ctx.cheer(button);
      };
      return button;
    });
    const question=round%2 ? prompts.small : prompts.big;
    const repeat=h('button',{class:'trail-again','aria-label':ctx.label(prompts.retry)},'↻');
    function replay(retry=false) {
      locked=true; repeat.disabled=true; index=0;
      cards.forEach(b=>{ b.disabled=false; b.classList.remove('lit'); });
      const ticket=++version;
      const show=k=>{
        if(k===answer.length) {
          locked=false; repeat.disabled=false; cue(prompts.copy); return;
        }
        const i=answer[k];
        cards[i].classList.add('lit');
        if(!reducedMotion()) actors[i].play('happy');
        ctx.later(()=>{ cards[i].classList.remove('lit'); actors[i].idle?.(); },850);
        ctx.later(()=>show(k+1),1200);
      };
      cue(retry?prompts.retry:prompts.watch).then(()=>{
        if(ticket===version && ctx.alive()) ctx.later(()=>show(0),300);
      });
    }
    repeat.onclick=()=>{ if(!locked) replay(); };
    ctx.board.replaceChildren(h('div',{class:'trail-head'},title,memory?repeat:null),h('div',{class:'trail-row'},cards));
    if(memory) replay(); else cue(question);
  }
  next();
  return clear;
}
export const sizeGame={id:'boylar',title:{tr:'Büyük Küçük',en:'Big and Small'},theme:'meadow',start:ctx=>start(ctx,false)};
export const stepsGame={id:'izler',title:{tr:'Pati Sırası',en:'Paw Parade'},theme:'meadow',start:ctx=>start(ctx,true)};
