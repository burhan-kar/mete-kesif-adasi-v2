import {bayIcon} from './bayIcons.js';
import { bayRounds } from './captainText.js';
import { h } from '../core/ui.js';

export function bayQuiz({answers,heading,clue,label,say,title,reward}) {
  let session=0, round=0, locked=false, active=false, timer;
  function close(){
    session++;clearTimeout(timer);
    active=false;
    answers.replaceChildren();
  }
  function speak(line){
    clue.textContent=label(line);
    return say(line);
  }
  function show(){
    locked=false;
    const item=bayRounds[round];
    if(!item){
      heading.textContent='★ ★ ★';
      speak({tr:'Koyu keşfettin!',en:'You explored the bay!'});
      const again={tr:'Bir daha',en:'Play again'};
      answers.replaceChildren(h('button',{onclick:start},'↻ ',label(again)));
      return;
    }
    heading.textContent=label(title)+' · '+(round+1)+' / '+bayRounds.length;
    const buttons=item.options.map((option,i)=>{
      const b=h('button',{'aria-label':label(option),title:label(option),html:bayIcon(option.icon)});
      b.onclick=()=>{
        if(!active || locked || item!==bayRounds[round])return;
        if(i!==item.answer){
          buttons[item.answer].classList.add('hint');
          speak(item.question);
          return;
        }
        locked=true;
        b.classList.add('correct');
        buttons.forEach(c=>c.disabled=true);
        reward(b);
        const serial=session;
        Promise.all([speak(item.explanation),new Promise(done=>{timer=setTimeout(done,2100);})]).then(()=>{
          if(active && serial===session){round++;show();}
        });
      };
      return b;
    });
    answers.replaceChildren(...buttons);
    speak(item.question);
  }
  function start(){close();active=true;round=0;show();}
  function repeat(){
    if(!active)start();
    else if(!locked && bayRounds[round])speak(bayRounds[round].question);
  }
  return {start,repeat,close};
}
