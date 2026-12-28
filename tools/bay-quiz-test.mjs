import assert from 'node:assert/strict';
import {bayQuiz} from '../src/island/bayQuiz.js';
import {bayRounds,captainTitle} from '../src/island/captainText.js';
class Element {
 classList=new Set();
 setAttribute(){}
 append(){}
 addEventListener(k,f){this['on'+k]=f}
 replaceChildren(...kids){this.kids=kids}
}
globalThis.document={createElement:()=>new Element()};
let time;
globalThis.setTimeout=f=>{time=f;return 1};
globalThis.clearTimeout=()=>{time=null};
for(const lang of ['tr','en']){
 const answers=new Element(),heading={},clue={};
 let wins=0;
 const quiz=bayQuiz({answers,heading,clue,label:x=>x[lang],say:async()=>{},title:captainTitle,reward:()=>wins++});
 quiz.repeat();
 for(const [i,r] of bayRounds.entries()){
   assert.equal(clue.textContent,r.question[lang]);
   const correct=answers.kids[r.answer];
   answers.kids[(r.answer+1)%3].onclick();
   assert(correct.classList.has('hint'));
   correct.onclick();correct.onclick();
   assert.equal(wins,i+1);assert.equal(clue.textContent,r.explanation[lang]);
   time();await new Promise(setImmediate);
 }
 assert.equal(answers.kids.length,1);
 answers.kids[0].onclick();assert.equal(answers.kids.length,3);
 answers.kids[2].onclick();time();quiz.close();await new Promise(setImmediate);
 assert.equal(answers.kids.length,0);
}
console.log('TR/EN quiz, guidance, double tap, replay and early exit OK');
