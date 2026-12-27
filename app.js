var Df={tr:"Kaptan K\xF6p\xFCk",en:"Captain Bubble"},ur=[{tr:"Ekrana dokun, sana el sallayay\u0131m!",en:"Tap the screen and I\u2019ll wave!"},{tr:"Deniz fenerini g\xF6r\xFCyor musun?",en:"Can you spot the lighthouse?"},{tr:"G\xF6kte ka\xE7 mart\u0131 var?",en:"How many gulls are in the sky?"},{tr:"Yelken ne renk?",en:"What color is the sail?"}];var xe="#3B2C5A",_e=`stroke="${xe}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`,Pt=`stroke="${xe}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`,Lt=(i,e="0 0 120 120",t="")=>`<svg viewBox="${e}" xmlns="http://www.w3.org/2000/svg" class="art"${t?` role="img" aria-label="${t}"`:' aria-hidden="true"'}>${i}</svg>`,Ff=(i,e,t=6.5)=>`<ellipse cx="${i}" cy="${e}" rx="${t}" ry="${(t*1.15).toFixed(1)}" fill="${xe}"/><circle cx="${i+2}" cy="${e-t*.42}" r="${(t*.38).toFixed(1)}" fill="#fff"/>`,Jn=(i,e=44,t=76,n=6.5)=>`<g class="blink">${Ff(e,i,n)}${Ff(t,i,n)}</g>`,ss=(i,e=34,t=86,n="#FF8FA3")=>`<ellipse cx="${e}" cy="${i}" rx="7" ry="4.5" fill="${n}" opacity=".6"/><ellipse cx="${t}" cy="${i}" rx="7" ry="4.5" fill="${n}" opacity=".6"/>`,Dh=i=>`<path d="M60 ${i} v4 M60 ${i+4} q-5 5 -10 1 M60 ${i+4} q5 5 10 1" fill="none" ${_e}/>`;function Ga(i,e,t,n,s,r=-Math.PI/2){let o=[];for(let a=0;a<t*2;a++){let l=a%2?s:n,c=r+a*Math.PI/t;o.push(`${(i+l*Math.cos(c)).toFixed(1)},${(e+l*Math.sin(c)).toFixed(1)}`)}return o.join(" ")}var Pg={kedi:()=>`
    <path class="ear-l" d="M24 52 L27 12 L55 34 Z" fill="#FF9F45" ${_e}/><path class="ear-r" d="M96 52 L93 12 L65 34 Z" fill="#FF9F45" ${_e}/>
    <path d="M31 40 L32 23 L45 33Z" fill="#FFC1CC"/><path d="M89 40 L88 23 L75 33Z" fill="#FFC1CC"/>
    <ellipse cx="60" cy="68" rx="42" ry="36" fill="#FF9F45" ${_e}/>
    <path d="M60 35 v9 M49 37 l2 8 M71 37 l-2 8" stroke="#E07B1F" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="60" cy="83" rx="17" ry="11" fill="#FFE3C2"/>
    ${Jn(64)}${ss(80,32,88)}
    <path d="M55 76 h10 l-5 6 z" fill="#FF6F91" ${Pt}/>
    <path d="M60 82 q-5 6 -10 2 M60 82 q5 6 10 2" fill="none" ${Pt}/>
    <path d="M30 80 L12 76 M30 86 L12 90 M90 80 L108 76 M90 86 L108 90" ${Pt}/>`,kopek:()=>`
    <ellipse cx="60" cy="64" rx="38" ry="38" fill="#F2C48D" ${_e}/>
    <ellipse cx="77" cy="57" rx="12" ry="11" fill="#D99A5B"/>
    <ellipse class="ear-l" cx="22" cy="64" rx="13" ry="27" fill="#8A5A3B" ${_e} transform="rotate(18 22 64)"/>
    <ellipse class="ear-r" cx="98" cy="64" rx="13" ry="27" fill="#8A5A3B" ${_e} transform="rotate(-18 98 64)"/>
    <ellipse cx="60" cy="83" rx="21" ry="15" fill="#FFF1DE"/>
    ${Jn(58,45,76)}
    <path d="M54 88 q6 12 12 0 z" fill="#FF6F91" ${Pt}/>
    <path d="M60 80 v6 M60 86 q-6 5 -11 1 M60 86 q6 5 11 1" fill="none" ${Pt}/>
    <ellipse cx="60" cy="76" rx="9" ry="6.5" fill="${xe}"/><ellipse cx="57" cy="74" rx="3" ry="1.8" fill="#fff" opacity=".7"/>`,inek:()=>`
    <path d="M36 34 q-9 -12 -3 -22 q5 11 13 15z" fill="#FFF1DE" ${_e}/><path d="M84 34 q9 -12 3 -22 q-5 11 -13 15z" fill="#FFF1DE" ${_e}/>
    <ellipse class="ear-l" cx="18" cy="52" rx="15" ry="8" fill="#fff" ${_e} transform="rotate(-15 18 52)"/>
    <ellipse class="ear-r" cx="102" cy="52" rx="15" ry="8" fill="#fff" ${_e} transform="rotate(15 102 52)"/>
    <ellipse cx="60" cy="60" rx="37" ry="37" fill="#fff" ${_e}/>
    <path d="M30 50 q6 -18 22 -14 q6 12 -6 18 q-12 5 -16 -4z" fill="${xe}" opacity=".85"/>
    <ellipse cx="84" cy="66" rx="8" ry="6" fill="${xe}" opacity=".85"/>
    ${Jn(58,46,75)}
    <ellipse cx="60" cy="88" rx="27" ry="17" fill="#FFB3C1" ${_e}/>
    <ellipse cx="50" cy="88" rx="3.5" ry="5" fill="${xe}"/><ellipse cx="70" cy="88" rx="3.5" ry="5" fill="${xe}"/>`,koyun:()=>{let i=[];for(let n=0;n<11;n++){let s=n/11*Math.PI*2;i.push([60+Math.cos(s)*36,58+Math.sin(s)*33])}let e=[[48,44],[60,40],[72,44]],t=(n,s,r)=>n.map(([o,a])=>`<circle cx="${o.toFixed(1)}" cy="${a.toFixed(1)}" r="${s}" fill="#FFF8EC" ${r}/>`).join("");return`
      ${t(i,15,_e)}<circle cx="60" cy="58" r="36" fill="#FFF8EC"/>${t(i,15,"")}
      <ellipse cx="24" cy="70" rx="13" ry="7" fill="#6B5566" ${_e} transform="rotate(25 24 70)"/>
      <ellipse cx="96" cy="70" rx="13" ry="7" fill="#6B5566" ${_e} transform="rotate(-25 96 70)"/>
      <ellipse cx="60" cy="72" rx="24" ry="28" fill="#F6D7C3" ${_e}/>
      ${t(e,10,_e)}${t(e,10,"")}
      ${Jn(70,51,69,5.5)}${ss(83,44,76)}
      <path d="M55 86 q5 5 10 0" fill="none" ${_e}/>`},aslan:()=>`
    <polygon class="mane" points="${Ga(60,62,14,54,42)}" fill="#E8781E" ${_e}/>
    <circle cx="36" cy="38" r="10" fill="#FFC85C" ${_e}/><circle cx="84" cy="38" r="10" fill="#FFC85C" ${_e}/>
    <circle cx="36" cy="38" r="5" fill="#F7A73C"/><circle cx="84" cy="38" r="5" fill="#F7A73C"/>
    <circle cx="60" cy="64" r="32" fill="#FFC85C" ${_e}/>
    <ellipse cx="52" cy="81" rx="10" ry="8" fill="#FFF1DE"/><ellipse cx="68" cy="81" rx="10" ry="8" fill="#FFF1DE"/>
    ${Jn(60,48,72,6)}
    <path d="M53 72 h14 l-7 7z" fill="#8A4B2A" ${Pt}/>
    ${Dh(79)}`,fil:()=>`
    <ellipse class="ear-l" cx="24" cy="60" rx="22" ry="29" fill="#A9BED3" ${_e}/><ellipse class="ear-r" cx="96" cy="60" rx="22" ry="29" fill="#A9BED3" ${_e}/>
    <ellipse cx="26" cy="62" rx="13" ry="19" fill="#F5B7C6"/><ellipse cx="94" cy="62" rx="13" ry="19" fill="#F5B7C6"/>
    <ellipse cx="60" cy="56" rx="31" ry="33" fill="#A9BED3" ${_e}/>
    <path d="M60 70 q0 26 16 28" fill="none" stroke="${xe}" stroke-width="22" stroke-linecap="round"/>
    <path d="M60 70 q0 26 16 28" fill="none" stroke="#A9BED3" stroke-width="15" stroke-linecap="round"/>
    <path d="M55 84 h10 M57 91 h10" stroke="#7F97AE" stroke-width="2.5" stroke-linecap="round"/>
    ${Jn(54,47,73)}${ss(68,38,82)}`,kurbaga:()=>`
    <circle class="ear-l" cx="36" cy="38" r="17" fill="#7ACB5A" ${_e}/><circle class="ear-r" cx="84" cy="38" r="17" fill="#7ACB5A" ${_e}/>
    <ellipse cx="60" cy="70" rx="47" ry="32" fill="#7ACB5A" ${_e}/>
    <circle cx="36" cy="38" r="17" fill="#7ACB5A"/><circle cx="84" cy="38" r="17" fill="#7ACB5A"/>
    <ellipse cx="60" cy="72" rx="44" ry="28" fill="#7ACB5A"/>
    <circle cx="36" cy="36" r="11" fill="#fff" ${Pt}/><circle cx="84" cy="36" r="11" fill="#fff" ${Pt}/>
    ${Jn(37,37,83,5.5)}
    <circle cx="54" cy="60" r="2" fill="${xe}"/><circle cx="66" cy="60" r="2" fill="${xe}"/>
    <path d="M28 70 q32 26 64 0" fill="none" ${_e}/>
    ${ss(74,24,96)}`,ayi:()=>`
    <circle class="ear-l" cx="28" cy="32" r="14" fill="#A86B45" ${_e}/><circle class="ear-r" cx="92" cy="32" r="14" fill="#A86B45" ${_e}/>
    <circle cx="28" cy="32" r="7" fill="#E7B48A"/><circle cx="92" cy="32" r="7" fill="#E7B48A"/>
    <ellipse cx="60" cy="64" rx="41" ry="37" fill="#A86B45" ${_e}/>
    <ellipse cx="60" cy="81" rx="19" ry="14" fill="#E7C29A"/>
    ${Jn(60)}${ss(76,30,90)}
    <ellipse cx="60" cy="74" rx="8.5" ry="5.5" fill="${xe}"/>
    ${Dh(79)}`,tavsan:()=>`
    <ellipse class="ear-l" cx="43" cy="28" rx="11" ry="27" fill="#F4F1F6" ${_e} transform="rotate(-8 43 28)"/>
    <ellipse class="ear-r" cx="77" cy="28" rx="11" ry="27" fill="#F4F1F6" ${_e} transform="rotate(8 77 28)"/>
    <ellipse cx="43" cy="30" rx="5" ry="18" fill="#FFC1CC" transform="rotate(-8 43 30)"/>
    <ellipse cx="77" cy="30" rx="5" ry="18" fill="#FFC1CC" transform="rotate(8 77 30)"/>
    <ellipse cx="60" cy="74" rx="37" ry="32" fill="#F4F1F6" ${_e}/>
    ${Jn(70,47,73,6)}${ss(84,36,84)}
    <rect x="55.5" y="88" width="9" height="8" rx="2" fill="#fff" ${Pt}/>
    <ellipse cx="60" cy="81" rx="5.5" ry="3.8" fill="#FF6F91"/>
    <path d="M60 84 v3 M60 87 q-4 3 -8 0 M60 87 q4 3 8 0" fill="none" ${Pt}/>`,ordek:()=>`
    <path d="M56 26 q-8 -14 4 -16 q-3 8 7 13" fill="#FFD43B" ${_e}/>
    <circle cx="60" cy="62" r="38" fill="#FFD43B" ${_e}/>
    ${Jn(56,46,74)}${ss(72,32,88)}
    <path class="beak" d="M34 78 q26 -14 52 0 q-26 20 -52 0 z" fill="#FF9A3C" ${_e}/>
    <path d="M38 79 q22 5 44 0" fill="none" ${Pt}/>`,maymun:()=>`
    <circle class="ear-l" cx="20" cy="62" r="14" fill="#9A5F3A" ${_e}/><circle class="ear-r" cx="100" cy="62" r="14" fill="#9A5F3A" ${_e}/>
    <circle cx="20" cy="62" r="8" fill="#F2C9A0"/><circle cx="100" cy="62" r="8" fill="#F2C9A0"/>
    <circle cx="60" cy="60" r="38" fill="#9A5F3A" ${_e}/>
    <circle cx="47" cy="58" r="15" fill="#F2C9A0"/><circle cx="73" cy="58" r="15" fill="#F2C9A0"/>
    <ellipse cx="60" cy="79" rx="26" ry="17" fill="#F2C9A0"/>
    <path d="M50 24 q10 -12 16 2" fill="none" ${_e}/>
    ${Jn(58,47,73,6)}
    <circle cx="56" cy="73" r="2" fill="${xe}"/><circle cx="64" cy="73" r="2" fill="${xe}"/>
    <path d="M47 82 q13 11 26 0" fill="none" ${_e}/>`,panda:()=>`
    <circle class="ear-l" cx="28" cy="32" r="13" fill="${xe}"/><circle class="ear-r" cx="92" cy="32" r="13" fill="${xe}"/>
    <ellipse cx="60" cy="64" rx="41" ry="37" fill="#fff" ${_e}/>
    <ellipse cx="44" cy="62" rx="11" ry="14" fill="${xe}" transform="rotate(30 44 62)"/>
    <ellipse cx="76" cy="62" rx="11" ry="14" fill="${xe}" transform="rotate(-30 76 62)"/>
    <g class="blink"><circle cx="45" cy="60" r="5" fill="#fff"/><circle cx="75" cy="60" r="5" fill="#fff"/>
    <circle cx="46" cy="61" r="2.8" fill="${xe}"/><circle cx="74" cy="61" r="2.8" fill="${xe}"/></g>
    ${ss(80,32,88)}
    <ellipse cx="60" cy="76" rx="6.5" ry="4.5" fill="${xe}"/>
    ${Dh(80)}`},$t=[{id:"kedi",name:{tr:"Kedi",en:"Cat"},acc:{tr:"Kediyi",en:"the cat"},sound:{tr:"Miyav!",en:"Meow!"},color:"#FFE0C2"},{id:"kopek",name:{tr:"K\xF6pek",en:"Dog"},acc:{tr:"K\xF6pe\u011Fi",en:"the dog"},sound:{tr:"Hav hav!",en:"Woof woof!"},color:"#FCE6CD"},{id:"inek",name:{tr:"\u0130nek",en:"Cow"},acc:{tr:"\u0130ne\u011Fi",en:"the cow"},sound:{tr:"M\xF6\xF6!",en:"Moo!"},color:"#E8F5DB"},{id:"koyun",name:{tr:"Koyun",en:"Sheep"},acc:{tr:"Koyunu",en:"the sheep"},sound:{tr:"Mee!",en:"Baa!"},color:"#E6F1FA"},{id:"aslan",name:{tr:"Aslan",en:"Lion"},acc:{tr:"Aslan\u0131",en:"the lion"},sound:{tr:"Roarrr!",en:"Roar!"},color:"#FFE9B8"},{id:"fil",name:{tr:"Fil",en:"Elephant"},acc:{tr:"Fili",en:"the elephant"},sound:{tr:"P\u0131r\u0131\u0131\u0131\u0131!",en:"Toot!"},color:"#E3ECF6"},{id:"kurbaga",name:{tr:"Kurba\u011Fa",en:"Frog"},acc:{tr:"Kurba\u011Fay\u0131",en:"the frog"},sound:{tr:"Vrak vrak!",en:"Ribbit!"},color:"#DFF5D3"},{id:"ayi",name:{tr:"Ay\u0131",en:"Bear"},acc:{tr:"Ay\u0131y\u0131",en:"the bear"},sound:{tr:"H\u0131mmm!",en:"Grrr!"},color:"#F3E1D2"},{id:"tavsan",name:{tr:"Tav\u015Fan",en:"Rabbit"},acc:{tr:"Tav\u015Fan\u0131",en:"the rabbit"},sound:{tr:"Hop hop!",en:"Hop hop!"},color:"#FBE4EC"},{id:"ordek",name:{tr:"\xD6rdek",en:"Duck"},acc:{tr:"\xD6rde\u011Fi",en:"the duck"},sound:{tr:"Vak vak!",en:"Quack quack!"},color:"#DDF2F7"},{id:"maymun",name:{tr:"Maymun",en:"Monkey"},acc:{tr:"Maymunu",en:"the monkey"},sound:{tr:"Uu uu aa aa!",en:"Ooh ooh aah aah!"},color:"#F5E5D3"},{id:"panda",name:{tr:"Panda",en:"Panda"},acc:{tr:"Panday\u0131",en:"the panda"},sound:{tr:"H\u0131mm, bambu!",en:"Mmm, bamboo!"},color:"#E9F3E4"}];function Wt(i,e=""){return Lt(`<g class="creature">${Pg[i]()}</g>`,"0 0 120 120",e)}var Lg={elma:`<path d="M40 22 C56 12 72 24 70 44 C68 64 52 74 40 68 C28 74 12 64 10 44 C8 24 24 12 40 22Z" fill="#FF5A4E" ${_e}/>
    <path d="M40 22 q0 -10 4 -14" fill="none" ${_e}/><path d="M44 14 q12 -8 18 2 q-10 6 -18 -2z" fill="#5BBA6F" ${Pt}/>
    <ellipse cx="25" cy="36" rx="4.5" ry="8" fill="#fff" opacity=".5" transform="rotate(20 25 36)"/>`,portakal:`<circle cx="40" cy="45" r="26" fill="#FFA23A" ${_e}/>
    <path d="M40 19 q10 -11 19 -3 q-9 9 -19 3z" fill="#5BBA6F" ${Pt}/>
    <circle cx="50" cy="38" r="1.6" fill="#E07B1F"/><circle cx="32" cy="54" r="1.6" fill="#E07B1F"/><circle cx="48" cy="58" r="1.6" fill="#E07B1F"/>
    <ellipse cx="28" cy="37" rx="4" ry="7" fill="#fff" opacity=".45" transform="rotate(25 28 37)"/>`,cilek:`<path d="M40 72 C20 60 11 40 17 29 C25 18 55 18 63 29 C69 40 60 60 40 72Z" fill="#FF4F6D" ${_e}/>
    <g fill="#FFE08A"><ellipse cx="30" cy="36" rx="1.8" ry="2.6"/><ellipse cx="44" cy="34" rx="1.8" ry="2.6"/><ellipse cx="54" cy="40" rx="1.8" ry="2.6"/>
    <ellipse cx="36" cy="48" rx="1.8" ry="2.6"/><ellipse cx="48" cy="52" rx="1.8" ry="2.6"/><ellipse cx="40" cy="62" rx="1.8" ry="2.6"/><ellipse cx="26" cy="46" rx="1.8" ry="2.6"/></g>
    <path d="M24 25 l8 -10 l8 7 l8 -7 l8 10 q-16 6 -32 0z" fill="#5BBA6F" ${Pt}/>`,armut:`<path d="M40 14 C49 14 48 27 53 34 C67 44 65 71 40 71 C15 71 13 44 27 34 C32 27 31 14 40 14Z" fill="#B5D334" ${_e}/>
    <path d="M40 15 q1 -8 5 -11" fill="none" ${_e}/>
    <ellipse cx="28" cy="50" rx="4" ry="8" fill="#fff" opacity=".45" transform="rotate(15 28 50)"/>`,kiraz:`<path d="M27 46 q6 -24 20 -36 M53 48 q-2 -22 -6 -38" fill="none" stroke="#5E8C3A" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M47 10 q12 -6 18 4 q-10 6 -18 -4z" fill="#5BBA6F" ${Pt}/>
    <circle cx="27" cy="57" r="13" fill="#E8334A" ${_e}/><circle cx="53" cy="59" r="13" fill="#E8334A" ${_e}/>
    <circle cx="23" cy="53" r="3" fill="#fff" opacity=".5"/><circle cx="49" cy="55" r="3" fill="#fff" opacity=".5"/>`,muz:`<path d="M12 26 q4 40 46 38 q12 -1 16 -9 q-32 6 -48 -30 q-8 -6 -14 1z" fill="#FFD43B" ${_e}/>
    <path d="M12 26 l-3 -6" ${_e} stroke="#7A5530"/><path d="M26 30 q10 22 34 26" fill="none" stroke="#E8B923" stroke-width="2.5" stroke-linecap="round"/>`},jn=[{id:"elma",name:{tr:"elma",en:"apples"}},{id:"portakal",name:{tr:"portakal",en:"oranges"}},{id:"cilek",name:{tr:"\xE7ilek",en:"strawberries"}},{id:"armut",name:{tr:"armut",en:"pears"}},{id:"kiraz",name:{tr:"kiraz",en:"cherries"}},{id:"muz",name:{tr:"muz",en:"bananas"}}],Fi=i=>Lt(Lg[i],"0 0 80 80"),xo=[{id:"daire",name:{tr:"Daire",en:"Circle"},color:"#FF6F59"},{id:"kare",name:{tr:"Kare",en:"Square"},color:"#3FA7D6"},{id:"ucgen",name:{tr:"\xDC\xE7gen",en:"Triangle"},color:"#FFC93C"},{id:"yildiz",name:{tr:"Y\u0131ld\u0131z",en:"Star"},color:"#9B6DD6"},{id:"kalp",name:{tr:"Kalp",en:"Heart"},color:"#FF5C8A"},{id:"dikdortgen",name:{tr:"Dikd\xF6rtgen",en:"Rectangle"},color:"#5BBA6F"}],Dg={daire:'<circle cx="50" cy="50" r="38"/>',kare:'<rect x="14" y="14" width="72" height="72" rx="8"/>',ucgen:'<path d="M50 10 L90 84 H10 Z"/>',yildiz:`<polygon points="${Ga(50,53,5,42,19)}"/>`,kalp:'<path d="M50 86 C20 66 8 48 12 32 C16 16 40 12 50 30 C60 12 84 16 88 32 C92 48 80 66 50 86Z"/>',dikdortgen:'<rect x="8" y="26" width="84" height="48" rx="8"/>'};function dr(i,e,t="solid"){let n=t==="hole"?`fill="rgba(59,44,90,.10)" stroke="${xe}" stroke-width="4" stroke-dasharray="9 8" stroke-linejoin="round"`:`fill="${e}" stroke="${xe}" stroke-width="4" stroke-linejoin="round"`,s=t==="solid"?'<ellipse cx="34" cy="34" rx="8" ry="5" fill="#fff" opacity=".35" transform="rotate(-30 34 34)"/>':"";return Lt(`<g ${n}>${Dg[i]}</g>${s}`,"0 0 100 100")}function Fh(i){return Lt(`
    <path d="M50 118 q-6 14 4 26 q8 10 -2 22" fill="none" stroke="${xe}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M50 8 C76 8 92 30 90 56 C88 86 66 108 50 110 C34 108 12 86 10 56 C8 30 24 8 50 8Z" fill="${i}" ${_e}/>
    <path d="M44 109 h12 l-3 9 h-6z" fill="${i}" ${Pt}/>
    <ellipse cx="32" cy="38" rx="8" ry="15" fill="#fff" opacity=".45" transform="rotate(22 32 38)"/>`,"0 0 100 170")}function Va(){return Lt(`
    <ellipse class="foot" cx="58" cy="156" rx="15" ry="8" fill="#E85D44" ${_e}/>
    <ellipse class="foot" cx="102" cy="156" rx="15" ry="8" fill="#E85D44" ${_e}/>
    <ellipse class="arm arm-l" cx="22" cy="106" rx="9" ry="13" fill="#FF7A5C" ${_e} transform="rotate(35 22 106)"/>
    <ellipse class="arm arm-r" cx="138" cy="106" rx="9" ry="13" fill="#FF7A5C" ${_e} transform="rotate(-35 138 106)"/>
    <path d="M80 38 C118 38 140 64 140 100 C140 136 112 156 80 156 C48 156 20 136 20 100 C20 64 42 38 80 38Z" fill="#FF7A5C" ${_e}/>
    <ellipse cx="80" cy="122" rx="34" ry="24" fill="#FFC2A8"/>
    <g class="sprout">
      <path d="M80 40 q-2 -14 4 -22" fill="none" stroke="${xe}" stroke-width="4" stroke-linecap="round"/>
      <path d="M84 19 q18 -14 30 0 q-14 12 -30 0z" fill="#5BBA6F" ${_e}/>
      <path d="M82 23 q-16 -12 -27 2 q12 10 27 -2z" fill="#7ACB5A" ${_e}/>
    </g>
    <g class="blink">
      <ellipse cx="60" cy="86" rx="14" ry="16" fill="#fff" ${_e}/><ellipse cx="100" cy="86" rx="14" ry="16" fill="#fff" ${_e}/>
      <ellipse class="pupil" cx="61" cy="89" rx="7.5" ry="9" fill="${xe}"/><ellipse class="pupil" cx="101" cy="89" rx="7.5" ry="9" fill="${xe}"/>
      <circle cx="64.5" cy="84.5" r="2.8" fill="#fff"/><circle cx="104.5" cy="84.5" r="2.8" fill="#fff"/>
    </g>
    <g class="brows"><path d="M48 62 q12 -7 24 -2" fill="none" stroke="${xe}" stroke-width="4" stroke-linecap="round"/><path d="M112 60 q-12 -7 -24 -2" fill="none" stroke="${xe}" stroke-width="4" stroke-linecap="round"/></g>
    <ellipse cx="44" cy="110" rx="9" ry="5.5" fill="#FF4F6D" opacity=".35"/><ellipse cx="116" cy="110" rx="9" ry="5.5" fill="#FF4F6D" opacity=".35"/>
    <path class="mouth-smile" d="M68 108 q12 13 24 0" fill="none" stroke="${xe}" stroke-width="4" stroke-linecap="round"/>
    <ellipse class="mouth-open" cx="80" cy="112" rx="9" ry="7.5" fill="#8E2C48" ${Pt}/>`,"0 0 160 170","Pofi")}var rn={home:Lt(`<path d="M14 46 L50 16 L86 46" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 44 V82 H76 V44" fill="none" stroke="currentColor" stroke-width="9" stroke-linejoin="round"/>
    <rect x="42" y="58" width="16" height="24" rx="3" fill="currentColor"/>`,"0 0 100 100"),speaker:Lt(`<path d="M16 38 H32 L52 20 V80 L32 62 H16 Z" fill="currentColor" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>
    <path d="M64 36 q10 14 0 28 M74 26 q18 24 0 48" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>`,"0 0 100 100"),star:Lt(`<polygon points="${Ga(50,54,5,44,21)}" fill="#FFC93C" stroke="${xe}" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="38" cy="40" rx="6" ry="4" fill="#fff" opacity=".6" transform="rotate(-30 38 40)"/>`,"0 0 100 100"),album:Lt(`<rect x="16" y="14" width="68" height="74" rx="10" fill="#5BBA6F" stroke="${xe}" stroke-width="5"/>
    <rect x="16" y="14" width="14" height="74" rx="6" fill="#3E9B57" stroke="${xe}" stroke-width="5"/>
    <circle cx="58" cy="44" r="13" fill="#FFC93C" stroke="${xe}" stroke-width="4"/><path d="M42 72 h32" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,"0 0 100 100"),gear:Lt(`<g fill="currentColor"><circle cx="50" cy="50" r="26"/>${[0,45,90,135,180,225,270,315].map(i=>`<rect x="43" y="10" width="14" height="20" rx="4" transform="rotate(${i} 50 50)"/>`).join("")}</g>
    <circle cx="50" cy="50" r="11" fill="#fff"/>`,"0 0 100 100"),play:Lt('<path d="M34 20 L82 50 L34 80 Z" fill="currentColor" stroke="currentColor" stroke-width="10" stroke-linejoin="round"/>',"0 0 100 100"),close:Lt('<path d="M24 24 L76 76 M76 24 L24 76" stroke="currentColor" stroke-width="12" stroke-linecap="round"/>',"0 0 100 100"),lock:Lt('<rect x="22" y="44" width="56" height="44" rx="8" fill="currentColor"/><path d="M34 46 V32 a16 16 0 0 1 32 0 V46" fill="none" stroke="currentColor" stroke-width="9"/>',"0 0 100 100")},fr={hayvanlar:Wt("kedi"),balonlar:Lt(`<path d="M50 74 q-4 10 2 18" fill="none" stroke="${xe}" stroke-width="3" stroke-linecap="round"/>
    <path d="M50 10 C70 10 80 26 78 42 C76 62 60 72 50 74 C40 72 24 62 22 42 C20 26 30 10 50 10Z" fill="#FF6F59" ${_e}/>
    <ellipse cx="38" cy="30" rx="5" ry="10" fill="#fff" opacity=".5" transform="rotate(22 38 30)"/>`,"0 0 100 100"),sayilar:Lt(`<circle cx="50" cy="52" r="40" fill="#FFC93C" ${_e}/><text x="50" y="66" text-anchor="middle" font-family="Fredoka, system-ui" font-weight="700" font-size="40" fill="${xe}">123</text>`,"0 0 100 100"),sekiller:Lt(`<path d="M30 14 L54 54 H6 Z" fill="#FFC93C" ${_e}/><circle cx="70" cy="34" r="20" fill="#3FA7D6" ${_e}/>
    <rect x="34" y="56" width="34" height="34" rx="5" fill="#FF6F59" ${_e}/>`,"0 0 100 100"),hafiza:Lt(`<rect x="10" y="22" width="44" height="60" rx="8" fill="#9B6DD6" ${_e} transform="rotate(-10 32 52)"/>
    <rect x="44" y="18" width="44" height="60" rx="8" fill="#fff" ${_e} transform="rotate(8 66 48)"/>
    <polygon points="${Ga(66,50,5,14,6)}" fill="#FFC93C" ${Pt} transform="rotate(8 66 48)"/>`,"0 0 100 100"),muzik:Lt(`<path d="M38 74 V22 L80 12 V64" fill="none" stroke="${xe}" stroke-width="7" stroke-linejoin="round"/>
    <ellipse cx="28" cy="76" rx="14" ry="11" fill="#FF5C8A" ${_e}/><ellipse cx="70" cy="66" rx="14" ry="11" fill="#3FA7D6" ${_e}/>`,"0 0 100 100")},Fg={elma:"apple",portakal:"orange",cilek:"strawberry",armut:"pear",kiraz:"cherry",muz:"banana"};jn.forEach(i=>{i.en1=Fg[i.id]});rn.check=Lt('<path d="M18 52 L40 74 L84 28" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>',"0 0 100 100");Object.assign(fr,{boyama:Lt(`<path d="M50 10 C80 10 94 32 92 52 C90 70 74 72 66 64 C59 57 51 62 54 73 C57 85 44 92 31 87 C13 80 6 62 10 43 C14 24 30 10 50 10Z" fill="#FFE3B3" ${_e}/>
    <circle cx="33" cy="34" r="8" fill="#FF4B4B" ${Pt}/><circle cx="53" cy="26" r="8" fill="#FFD43B" ${Pt}/>
    <circle cx="72" cy="37" r="8" fill="#3FA7D6" ${Pt}/><circle cx="26" cy="57" r="8" fill="#5BBA6F" ${Pt}/>`,"0 0 100 100"),harfler:Lt(`<rect x="8" y="40" width="44" height="44" rx="8" fill="#FF6F59" ${_e}/><rect x="50" y="20" width="44" height="44" rx="8" fill="#3FA7D6" ${_e} transform="rotate(10 72 42)"/>
    <text x="30" y="75" text-anchor="middle" font-family="Fredoka, system-ui" font-weight="700" font-size="32" fill="#fff" stroke="${xe}" stroke-width="2">A</text>
    <text x="72" y="55" text-anchor="middle" font-family="Fredoka, system-ui" font-weight="700" font-size="32" fill="#fff" stroke="${xe}" stroke-width="2" transform="rotate(10 72 42)">B</text>`,"0 0 100 100"),yapboz:Lt(`<path d="M16 34 H38 a11 11 0 1 1 22 0 H82 V52 a11 11 0 1 1 0 22 V90 H16 Z" fill="#FFC93C" ${_e}/>
    <circle cx="40" cy="64" r="8" fill="#fff" opacity=".5"/>`,"0 0 100 100"),oruntu:Lt(`<path d="M6 54 H94" stroke="${xe}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="20" cy="54" r="12" fill="#FF6F59" ${_e}/><rect x="37" y="42" width="24" height="24" rx="5" fill="#3FA7D6" ${_e}/>
    <circle cx="78" cy="54" r="12" fill="#FF6F59" ${_e}/>
    <text x="50" y="30" text-anchor="middle" font-family="Fredoka, system-ui" font-weight="700" font-size="22" fill="${xe}">?</text>`,"0 0 100 100"),besle:Lt(`<circle cx="37" cy="40" r="15" fill="#FF5A4E" ${_e}/><path d="M37 26 q2 -8 6 -10" fill="none" ${Pt}/>
    <circle cx="63" cy="40" r="14" fill="#FFA23A" ${_e}/>
    <path d="M12 50 H88 C86 76 70 88 50 88 C30 88 14 76 12 50Z" fill="#3FA7D6" ${_e}/>
    <path d="M22 62 q28 10 56 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`,"0 0 100 100"),saklambac:Lt(`<circle cx="30" cy="24" r="8" fill="#A86B45" ${Pt}/><circle cx="70" cy="24" r="8" fill="#A86B45" ${Pt}/>
    <circle cx="50" cy="50" r="28" fill="#A86B45" ${_e}/>
    <circle cx="40" cy="44" r="4.5" fill="${xe}"/><circle cx="60" cy="44" r="4.5" fill="${xe}"/>
    <ellipse cx="50" cy="56" rx="6" ry="4.5" fill="#FF6F91"/>
    <path d="M6 72 Q50 50 94 72 V94 H6Z" fill="#8A5A3B" ${_e}/>`,"0 0 100 100")});Object.assign(fr,{duygular:Lt(`<circle cx="50" cy="50" r="38" fill="#FFD98E" ${_e}/>
    <path d="M30 40 q7 -7 14 0 M56 40 q7 -7 14 0" fill="none" ${_e}/>
    <ellipse cx="37" cy="46" rx="5" ry="6" fill="${xe}"/><ellipse cx="63" cy="46" rx="5" ry="6" fill="${xe}"/>
    <path d="M32 62 q18 18 36 0 q-18 7 -36 0z" fill="#B3345A" ${Pt}/>`,"0 0 100 100"),araclar:Lt(`<path d="M22 54 L32 38 H64 L78 54 Z" fill="#8FD6F5" ${Pt}/>
    <path d="M10 72 q0 -18 14 -20 h52 q14 2 14 20 v6 q0 5 -6 5 H16 q-6 0 -6 -5z" fill="#FF5A4E" ${_e}/>
    <circle cx="28" cy="82" r="10" fill="${xe}"/><circle cx="72" cy="82" r="10" fill="${xe}"/>
    <circle cx="28" cy="82" r="4" fill="#E8E4F0"/><circle cx="72" cy="82" r="4" fill="#E8E4F0"/>`,"0 0 100 100"),hava:Lt(`<g>${[0,45,90,135,180,225,270,315].map(i=>`<rect x="46" y="4" width="8" height="14" rx="4" fill="#FFC93C" ${Pt} transform="rotate(${i} 50 44)"/>`).join("")}</g>
    <circle cx="50" cy="44" r="24" fill="#FFD43B" ${_e}/>
    <path d="M30 88 a14 14 0 0 1 4 -27 a18 18 0 0 1 34 -2 a13 13 0 0 1 2 29z" fill="#F2F4FA" ${_e}/>`,"0 0 100 100")});Object.assign(fr,{boylar:Wt("kopek"),izler:Wt("tavsan")});var Nf="macera.v1",Uf=()=>({stars:0,stickers:[],plays:{},settings:{lang:"tr",sound:!0,music:!0,voice:!0,haptics:!0,rate:.95}});function Ng(){let i=Uf();try{let e=JSON.parse(localStorage.getItem(Nf)||"{}");return{...i,...e,settings:{...i.settings,...e.settings||{}}}}catch{return i}}var ct=Ng();function Fs(){try{localStorage.setItem(Nf,JSON.stringify(ct))}catch{}}function Wa(i){ct.stars+=i,Fs()}function Of(i){ct.plays[i]=(ct.plays[i]||0)+1,Fs()}function Bf(){let i=ct.settings;Object.assign(ct,Uf(),{settings:i}),Fs()}var Zt=null,_o=null,Qn=null,pr=null,Mo=new Map,$a=null,Ug=!1;var mi=()=>Zt,Ns=()=>pr;function kf(){try{if(!Zt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Zt=new i,_o=Zt.createGain(),_o.gain.value=.85;let e=Zt.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=3,e.attack.value=.004,e.release.value=.16,_o.connect(e).connect(Zt.destination),pr=Zt.createGain(),pr.gain.value=.9,pr.connect(_o),Qn=Zt.createGain(),Qn.gain.value=0,Qn.connect(_o),Bg()}Zt.state==="suspended"&&Zt.resume()}catch{}}var Og=["tap","pop","correct","wrong","star","flip","whoosh","snap","fanfare","paint","chomp","boing","rise","chirp","note0","note1","note2","note3","note4","note5","note6","note7","music-island","music-play"];function Bg(){return $a||($a=Promise.all(Og.map(async i=>{try{let e=await fetch(`audio/${i}.mp3`);if(!e.ok)throw new Error(String(e.status));let t=await Zt.decodeAudioData(await e.arrayBuffer());Mo.set(i,t)}catch{}})).then(()=>{Ug=Mo.size>0,vo&&Za(vo,!0)}),$a)}var Nh=i=>Mo.has(i);function Ya(i,{vol:e=1,rate:t=1,delay:n=0}={}){if(!Zt||!pr||!ct.settings.sound)return!1;let s=Mo.get(i);if(!s)return!1;let r=Zt.createBufferSource();r.buffer=s,r.playbackRate.value=t;let o=Zt.createGain();return o.gain.value=e,r.connect(o).connect(pr),r.start(Zt.currentTime+n),!0}var Xa=null,bo=null,vo=null,kg={"music-island":.34,"music-play":.22};function Za(i,e=!1){if(!Zt){vo=i;return}if(i===bo&&!e)return;bo=i,vo=null;let t=Zt.currentTime;if(Xa){let o=Xa,a=o._gain;a.gain.cancelScheduledValues(t),a.gain.setValueAtTime(a.gain.value,t),a.gain.linearRampToValueAtTime(0,t+.5);try{o.stop(t+.55)}catch{}Xa=null}if(!i||!ct.settings.music){Qn.gain.cancelScheduledValues(t),Qn.gain.setTargetAtTime(0,t,.2);return}let n=Mo.get(i);if(!n){vo=i;return}Qn.gain.cancelScheduledValues(t),Qn.gain.setValueAtTime(1,t);let s=Zt.createBufferSource();s.buffer=n,s.loop=!0;let r=Zt.createGain();r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(kg[i]??.3,t+.9),s._gain=r,s.connect(r).connect(Qn),s.start(t),Xa=s}function zf(){let i=bo;bo=null,Za(i)}function Hf(i){!Zt||!Qn||!bo||!ct.settings.music||(Qn.gain.cancelScheduledValues(Zt.currentTime),Qn.gain.setTargetAtTime(i?.34:1,Zt.currentTime,.18))}var qa=null;function Gf(){Uh();let i=()=>{ct.settings.sound&&Ya("chirp",{vol:.5,rate:.9+Math.random()*.3}),qa=setTimeout(i,7e3+Math.random()*11e3)};qa=setTimeout(i,4e3)}function Uh(){clearTimeout(qa),qa=null}function Vf(i){if(ct.settings.haptics)try{navigator.vibrate&&navigator.vibrate(i)}catch{}}var Wf={tap:10,good:[0,18,40,24],bad:[0,50],pop:12,big:[0,25,50,25,50,45]};var zg={island:"music-island",play:"music-play"};function Ka(i){Za(i?zg[i]||i:null)}var $f=zf,Xf=Hf,Ja=Gf,Oh=Uh,gi=Vf,yi=Wf;var Ui=typeof window<"u"?window.speechSynthesis:null,Zf=[],zh=new Set;function qf(){Ui&&(Zf=Ui.getVoices()||[])}Ui&&(qf(),Ui.addEventListener?.("voiceschanged",qf));var Kf=/premium|enhanced|siri|natural|neural|gelişmiş/i,Hg=/good news|wobble|eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|eloquence|novelty|bells|bad news|boing|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|albert|fred|junior|ralph|superstar|bahh/i;function Jf(i){let e=Zf.filter(t=>t.localService===!0&&t.lang.toLowerCase().split(/[-_]/)[0]===i&&!Hg.test(t.name));return e.find(t=>Kf.test(t.name))||e.find(t=>/yelda|samantha/i.test(t.name))||e.find(t=>/daniel/i.test(t.name))||e[0]}function Gg(i,e){let t=ct.settings.lang;return t==="tr"?[{lang:"tr",text:i.tr}]:t==="en"?[{lang:"en",text:i.en}]:[{lang:"tr",text:i.tr},{lang:"en",text:e?e.en:i.en}]}function Ht(i){return ct.settings.lang==="en"?i.en:i.tr}function Vh(i){return ct.settings.lang==="both"?i.en:""}function Vg(i){return(i.match(/.+?(?:[.!?…](?=\s)|$)/gs)||[]).map(e=>e.trim()).filter(Boolean)}function Bh(i,e){let n=e.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,48),s=0;for(let r=0;r<e.length;r++)s=Math.imul(s,31)+e.charCodeAt(r)|0;return`${i}-${n}-${(s>>>0).toString(36)}`}var kh=new Map,rs=null,ja=null,So=new Map;function el(){return ja||(ja=fetch("voice/index.json").then(i=>i.ok?i.json():[]).then(i=>{rs=new Set(i)}).catch(()=>{rs=new Set}),ja)}typeof window<"u"&&el();async function Wg(i){if(rs||await el(),!rs.has(i))return null;if(kh.has(i))return kh.get(i);if(So.has(i))return So.get(i);let e=mi();if(!e)return null;let t=fetch(`voice/${i}.mp3`).then(n=>n.ok?n.arrayBuffer():Promise.reject()).then(n=>e.decodeAudioData(n)).then(n=>(kh.set(i,n),So.delete(i),n)).catch(()=>(So.delete(i),null));return So.set(i,t),t}function $g(i){let e=mi(),t=Ns();if(!e||!t)return null;let n=e.createBufferSource();n.buffer=i;let s=e.createGain();return s.gain.value=1,n.connect(s).connect(t),n.start(),{src:n,done:new Promise(r=>{n.onended=r})}}function jf(i=6e3){setTimeout(async()=>{if(await el(),!rs)return;let e=[...rs];for(let t=0;t<e.length;t+=6)await Promise.all(e.slice(t,t+6).map(n=>fetch(`voice/${n}.mp3`).catch(()=>{}))),await new Promise(n=>setTimeout(n,120))},i)}var Ni=0;async function Xg(i){Us();let e=++Ni;if(rs||await el(),e===Ni)return i=i.flatMap(t=>rs.has(Bh(t.lang,t.text))?[t]:Vg(t.text).map(n=>({lang:t.lang,text:n}))),typeof window<"u"&&window.__collectVoice&&i.forEach(t=>window.__collectVoice({lang:t.lang,text:t.text,key:Bh(t.lang,t.text)})),!ct.settings.voice||!i.length?Promise.resolve():(Gh(!0),(async()=>{for(let t of i){if(e!==Ni)return;let n=Jf(t.lang),s=ct.settings.localVoice??"auto",r=n&&(s===!0||s==="auto"&&t.lang==="tr"&&Kf.test(n.name));if(r){let l=await Yf(t,n);if(e!==Ni)return;if(l)continue}let o=Bh(t.lang,t.text),a=null;try{a=await Wg(o)}catch{a=null}if(e!==Ni)return;if(a){let l=$g(a);if(l){if(Qa=l.src,await l.done,e!==Ni)return;await new Promise(c=>setTimeout(c,90));continue}}if(n&&!r&&await Yf(t,n),e!==Ni)return}e===Ni&&Gh(!1)})())}var Hh=null;function Yf(i,e){return new Promise(t=>{let n=!1,s=setTimeout(()=>{r(!1);try{Ui.cancel()}catch{}},3e3+i.text.length*200);function r(o){n||(n=!0,clearTimeout(s),Hh=null,o?setTimeout(()=>t(!0),100):t(!1))}Hh=()=>r(!1);try{let o=new SpeechSynthesisUtterance(i.text);o.voice=e,o.lang=e.lang.replace("_","-"),o.rate=ct.settings.rate*(i.lang==="en"?.95:1),o.pitch=1,o.onend=()=>r(!0),o.onerror=()=>r(!1),Ui.speak(o)}catch{r(!1)}})}function _n(i,e){return Xg(Gg(i,e))}var Qa=null;function Us(){Ni++,Hh?.(),Gh(!1);try{Qa&&Qa.stop()}catch{}Qa=null;try{Ui&&Ui.cancel()}catch{}}function Qf(){let i=Jf(ct.settings.lang==="en"?"en":"tr");if(i)try{let e=new SpeechSynthesisUtterance(" ");e.voice=i,e.volume=0,Ui.speak(e)}catch{}}function tl(i){return zh.add(i),()=>zh.delete(i)}function Gh(i){Xf(i),zh.forEach(e=>e(i))}var ei=null,Wh=null;function np(){kf(),ei=mi(),Wh=Ns()}var ip=()=>ct.settings.sound;function En(i,{type:e="sine",at:t=0,dur:n=.2,vol:s=.4,attack:r=.005,slideTo:o=null}={}){let a=ei.currentTime+t,l=ei.createOscillator(),c=ei.createGain();l.type=e,l.frequency.setValueAtTime(i,a),o&&l.frequency.exponentialRampToValueAtTime(o,a+n),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(s,a+r),c.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c).connect(Wh),l.start(a),l.stop(a+n+.05)}var nl=null;function Eo({at:i=0,dur:e=.15,vol:t=.3,freq:n=1200,q:s=1,sweepTo:r=null,type:o="bandpass"}={}){if(!nl){nl=ei.createBuffer(1,ei.sampleRate*.6,ei.sampleRate);let u=nl.getChannelData(0);for(let d=0;d<u.length;d++)u[d]=Math.random()*2-1}let a=ei.currentTime+i,l=ei.createBufferSource();l.buffer=nl;let c=ei.createBiquadFilter();c.type=o,c.frequency.setValueAtTime(n,a),r&&c.frequency.exponentialRampToValueAtTime(r,a+e),c.Q.value=s;let h=ei.createGain();h.gain.setValueAtTime(t,a),h.gain.exponentialRampToValueAtTime(1e-4,a+e),l.connect(c).connect(h).connect(Wh),l.start(a),l.stop(a+e+.05)}var ep=[523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5],tp={tap(){En(720,{dur:.07,vol:.18,type:"triangle"})},pop(){Eo({dur:.12,vol:.5,freq:1800,q:.8,sweepTo:400}),En(900,{dur:.1,vol:.2,slideTo:300})},correct(){[783.99,987.77,1318.5].forEach((i,e)=>En(i,{type:"triangle",at:e*.08,dur:.28,vol:.28}))},wrong(){En(330,{type:"sine",dur:.32,vol:.3,slideTo:196})},star(){[1568,2093,2637].forEach((i,e)=>En(i,{at:e*.05,dur:.35,vol:.12}))},flip(){Eo({dur:.1,vol:.18,freq:2600,q:.6,sweepTo:5e3,type:"highpass"})},whoosh(){Eo({dur:.45,vol:.22,freq:300,q:.9,sweepTo:2400})},snap(){En(520,{dur:.06,vol:.3,type:"square"}),En(1040,{at:.04,dur:.12,vol:.18,type:"triangle"})},fanfare(){let i=[523.25,659.25,783.99,1046.5];i.forEach((e,t)=>En(e,{type:"triangle",at:t*.12,dur:.35,vol:.28})),i.forEach(e=>En(e,{type:"triangle",at:.5,dur:1.1,vol:.14}))},paint(){Eo({dur:.2,vol:.4,freq:700,q:.7,sweepTo:180,type:"lowpass"}),En(420,{dur:.14,vol:.12,slideTo:760})},chomp(){[0,.13,.26].forEach(i=>Eo({at:i,dur:.08,vol:.4,freq:900,q:1.2,sweepTo:300}))},boing(){En(260,{type:"triangle",dur:.3,vol:.3,slideTo:720})},rise(){En(330,{type:"sine",dur:.12,vol:.08,slideTo:520})}},wo=()=>.97+Math.random()*.06;function Dn(i,e){if(ip()){if(Nh(i)){Ya(i,e);return}tp[i]&&tp[i]()}}var qe={tap:()=>Dn("tap",{vol:.75,rate:wo()}),pop:()=>Dn("pop",{vol:.95,rate:.92+Math.random()*.22}),correct:()=>Dn("correct",{vol:.95,rate:wo()}),wrong:()=>Dn("wrong",{vol:.8}),star:()=>Dn("star",{vol:.8,rate:wo()}),flip:()=>Dn("flip",{vol:.85,rate:.95+Math.random()*.14}),whoosh:()=>Dn("whoosh",{vol:.8,rate:wo()}),snap:()=>Dn("snap",{vol:.9,rate:wo()}),fanfare:()=>Dn("fanfare",{vol:1}),paint:()=>Dn("paint",{vol:.75,rate:.9+Math.random()*.3}),chomp:()=>Dn("chomp",{vol:.9,rate:.94+Math.random()*.14}),boing:()=>Dn("boing",{vol:.9,rate:.92+Math.random()*.2}),rise:()=>Dn("rise",{vol:.6,rate:.9+Math.random()*.25}),note(i){if(!ip())return;if(Nh(`note${i}`)){Ya(`note${i}`,{vol:.95});return}let e=ep[i]||ep[0];En(e,{type:"sine",dur:.9,vol:.45,attack:.003}),En(e*4,{type:"sine",dur:.12,vol:.12,attack:.002})}};function U(i,e={},...t){let n=document.createElement(i);for(let[s,r]of Object.entries(e))if(!(r==null||r===!1))if(s==="class")n.className=r;else if(s==="html")n.innerHTML=r;else if(s.startsWith("on"))n.addEventListener(s.slice(2),r);else if(s==="style"&&typeof r=="object")for(let[o,a]of Object.entries(r))o.startsWith("--")?n.style.setProperty(o,a):n.style[o]=a;else n.setAttribute(s,r===!0?"":r);for(let s of t.flat())s!=null&&n.append(s);return n}var Mt=i=>new Promise(e=>setTimeout(e,i)),ht=i=>{i=[...i];for(let e=i.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[i[e],i[t]]=[i[t],i[e]]}return i},Nt=(i,e)=>ht(i).slice(0,e),wn=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function To(i=""){return U("div",{class:`mascot ${i}`,html:Va()})}tl(i=>document.querySelectorAll(".mascot").forEach(e=>e.classList.toggle("talking",i)));function as(i,e){i&&(i.classList.remove("happy","oops"),i.offsetWidth,i.classList.add(e),clearTimeout(i._moodT),i._moodT=setTimeout(()=>i.classList.remove(e),1e3))}function op(){let i=document.getElementById("fx");return i||(i=U("div",{id:"fx","aria-hidden":"true"}),document.body.append(i)),i}var sp=["#FF6F59","#FFC93C","#5BBA6F","#3FA7D6","#9B6DD6","#FF5C8A"];function xi(i,e,t=22){wn()&&(t=6);let n=op();for(let s=0;s<t;s++){let r=Math.random()*Math.PI*2,o=60+Math.random()*120,a=U("i",{class:"confetto"});a.style.left=i+"px",a.style.top=e+"px",a.style.background=sp[s%sp.length],a.style.setProperty("--dx",`${Math.cos(r)*o}px`),a.style.setProperty("--dy",`${Math.sin(r)*o-40}px`),a.style.setProperty("--r",`${Math.random()*720-360|0}deg`),s%3===0&&(a.style.borderRadius="50%"),n.append(a),setTimeout(()=>a.remove(),1100)}}function un(i){let e=i.getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2]}var Oi=null;function $h(){return Oi||(Oi=U("div",{class:"stars-hud","aria-live":"polite"},U("span",{class:"ico",html:rn.star}),U("b",{},String(ct.stars)))),Oi}function il(){Oi&&(Oi.querySelector("b").textContent=String(ct.stars))}function sl(i){let[e,t]=Array.isArray(i)?i:un(i),n=Oi?.querySelector(".ico"),s=U("div",{class:"flying-star",html:rn.star});s.style.left=e+"px",s.style.top=t+"px",op().append(s);let[r,o]=n?un(n):[innerWidth-40,30];requestAnimationFrame(()=>{s.style.transform=`translate(${r-e}px, ${o-t}px) scale(.5) rotate(200deg)`,s.style.opacity="0.9"}),setTimeout(()=>{s.remove(),qe.star(),il(),Oi?.classList.remove("bump"),Oi?.offsetWidth,Oi?.classList.add("bump")},700)}var rp=[{tr:"Harikas\u0131n!",en:"You are amazing!"},{tr:"S\xFCper i\u015F!",en:"Super job!"},{tr:"Bravo, ba\u015Fard\u0131n!",en:"Well done!"},{tr:"Muhte\u015Fem!",en:"Awesome!"}];function qg(){let i=$t.filter(t=>!ct.stickers.includes(t.id));if(!i.length)return null;let e=i[Math.random()*i.length|0];return ct.stickers.push(e.id),Fs(),e}function ap(){return new Promise(i=>{let e=qg(),t=rp[Math.random()*rp.length|0],n=To("big cheer"),s=U("button",{class:"btn btn-big btn-sun","aria-label":"Tekrar oyna",html:rn.play}),r=U("button",{class:"btn btn-big btn-sea","aria-label":"Adaya d\xF6n",html:rn.home}),o=U("div",{class:"cele-stars"},[0,1,2].map(d=>U("span",{style:{animationDelay:`${.35+d*.18}s`},html:rn.star}))),a=U("div",{class:"cele-card",role:"dialog","aria-modal":"true"},n,U("h2",{},Ht(t)),o,e&&U("div",{class:"cele-sticker"},U("div",{class:"sticker",style:{background:e.color},html:Wt(e.id)}),U("p",{},Ht({tr:"Yeni \xE7\u0131kartma!",en:"New sticker!"}))),U("div",{class:"cele-actions"},r,s)),l=U("div",{class:"overlay cele"},a);document.body.append(l),qe.fanfare();let[c,h]=[innerWidth/2,innerHeight*.32];xi(c,h,40),setTimeout(()=>xi(c-120,h+40,24),300),setTimeout(()=>xi(c+120,h+40,24),500),_n(e?{tr:`${t.tr} Sana yeni bir ${e.name.tr} \xE7\u0131kartmas\u0131!`,en:`${t.en} Here is a new ${e.name.en} sticker!`}:t,e?e.name:void 0);let u=d=>{qe.tap(),l.classList.add("out"),setTimeout(()=>l.remove(),250),i(d)};s.onclick=()=>u("again"),r.onclick=()=>u("home"),setTimeout(()=>s.focus({preventScroll:!0}),50)})}function lp(i,e,t){let n=null,s=o=>{o.preventDefault(),i.classList.add("holding"),i.style.setProperty("--hold",`${e}ms`),n=setTimeout(()=>{i.classList.remove("holding"),t()},e)},r=()=>{clearTimeout(n),i.classList.remove("holding")};i.addEventListener("pointerdown",s),["pointerup","pointerleave","pointercancel"].forEach(o=>i.addEventListener(o,r)),i.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&t()})}var os=null;function mr(i,{targets:e,onDrop:t,tap:n}){let s=0,r=0,o=!1,a=null,l=()=>{i.style.transition="transform .35s cubic-bezier(.3,1.5,.5,1)",i.style.transform="",i.classList.remove("lifted")},c=u=>{os=null;let d=t(i,u);return d||l(),d};i.addEventListener("pointerdown",u=>{if(!i.dataset.done){u.preventDefault(),a=u.pointerId;try{i.setPointerCapture(a)}catch{}s=u.clientX,r=u.clientY,o=!1,i.style.transition="none",i.classList.add("lifted"),os&&os!==i&&(os.classList.remove("lifted"),os.style.transform="",os=null)}}),i.addEventListener("pointermove",u=>{if(u.pointerId!==a)return;let d=u.clientX-s,f=u.clientY-r;Math.hypot(d,f)>8&&(o=!0),o&&(i.style.transform=`translate(${d}px, ${f}px) scale(1.08)`)});let h=u=>{if(u.pointerId!==a)return;if(a=null,!o){if(n){l(),n(i);return}qe.tap(),os=i,i.style.transform="scale(1.08)";return}i.style.visibility="hidden";let d=document.elementFromPoint(u.clientX,u.clientY);i.style.visibility="";let f=e(),m=f.find(_=>d&&_.contains(d));if(!m){let[_,g]=un(i),p=1/0;f.forEach(x=>{let[M,y]=un(x),b=Math.hypot(M-_,y-g);b<p&&b<Math.max(x.clientWidth,70)*.75&&(p=b,m=x)})}m?c(m):l()};i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h),n||e().forEach(u=>u.addEventListener("click",()=>{os===i&&c(u)}))}function ls(i,e,{ms:t=280,scale:n=.9}={}){let[s,r]=un(e),[o,a]=un(i),l;try{l=new DOMMatrix(getComputedStyle(i).transform)}catch{l={m41:0,m42:0}}return i.style.transition=`transform ${t}ms cubic-bezier(.3,1.2,.5,1)`,i.style.transform=`translate(${l.m41+s-o}px, ${l.m42+r-a}px) scale(${n})`,Mt(t)}var bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},em=0,Lu=1,tm=2;var ba=1,fc=2,eo=3,Ri=0,an=1,Sn=2,Ci=0,to=1,Du=2,Fu=3,Nu=4,nm=5;var nr=100,im=101,sm=102,rm=103,om=104,am=200,lm=201,cm=202,hm=203,Uu=204,Ou=205,um=206,dm=207,fm=208,pm=209,mm=210,gm=211,ym=212,xm=213,_m=214,Nl=0,Ul=1,Ol=2,Pr=3,Bl=4,kl=5,zl=6,Hl=7,Bu=0,vm=1,Mm=2,ai=0,ku=1,zu=2,Hu=3,Gu=4,Vu=5,Wu=6,$u=7,_u="attached",bm="detached",Xu=300,Es=301,ir=302,pc=303,mc=304,Sa=306,gs=1e3,Vn=1001,Lr=1002,Yt=1003,gc=1004;var sr=1005;var Qt=1006,no=1007;var li=1008;var Pn=1009,qu=1010,Yu=1011,io=1012,yc=1013,ci=1014,kn=1015,hi=1016,xc=1017,_c=1018,so=1020,Zu=35902,Ku=35899,Ju=1021,ju=1022,zn=1023,Mi=1026,ws=1027,vc=1028,Mc=1029,Ts=1030,bc=1031;var Sc=1033,Ea=33776,wa=33777,Ta=33778,Aa=33779,Ec=35840,wc=35841,Tc=35842,Ac=35843,Rc=36196,Cc=37492,Ic=37496,Pc=37488,Lc=37489,Ra=37490,Dc=37491,Fc=37808,Nc=37809,Uc=37810,Oc=37811,Bc=37812,kc=37813,zc=37814,Hc=37815,Gc=37816,Vc=37817,Wc=37818,$c=37819,Xc=37820,qc=37821,Yc=36492,Zc=36494,Kc=36495,Jc=36283,jc=36284,Ca=36285,Qc=36286,ro=2200,As=2201,Sm=2202,$s=2300,Xs=2301,Ll=2302,vu=2303,Hs=2400,Gs=2401,zo=2402,eh=2500,Em=2501,Qu=0,Ia=1,oo=2,wm=3200;var th=0,Tm=1,Qi="",kt="srgb",Mn="srgb-linear",Ho="linear",Et="srgb";var Dl=7680;var Am=519,Rm=512,Cm=513,Im=514,nh=515,Pm=516,Lm=517,ih=518,Dm=519,ed=35044;var td="300 es",ri=2e3,Dr=2001;function Yg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fm(){let i=Fr("canvas");return i.style.display="block",i}var cp={},Nr=null;function Go(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function Nm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Nm(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=Nm(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ws(...i){let e=i.join(" ");e in cp||(cp[e]=!0,ze(...i))}function Um(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Om={[Nl]:Ul,[Ol]:zl,[Bl]:Hl,[Pr]:kl,[Ul]:Nl,[zl]:Ol,[Hl]:Bl,[kl]:Pr},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hp=1234567,Uo=Math.PI/180,qs=180/Math.PI;function Wn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function nd(i,e){return(i%e+e)%e}function Kg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Jg(i,e,t){return i!==e?(t-i)/(e-i):0}function Oo(i,e,t){return(1-t)*i+t*e}function jg(i,e,t,n){return Oo(i,e,1-Math.exp(-t*n))}function Qg(i,e=1){return e-Math.abs(nd(i,e*2)-e)}function ey(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ty(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ny(i,e){return i+Math.floor(Math.random()*(e-i+1))}function iy(i,e){return i+Math.random()*(e-i)}function sy(i){return i*(.5-Math.random())}function ry(i){i!==void 0&&(hp=i);let e=hp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function oy(i){return i*Uo}function ay(i){return i*qs}function ly(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hy(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function uy(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Rs={DEG2RAD:Uo,RAD2DEG:qs,generateUUID:Wn,clamp:rt,euclideanModulo:nd,mapLinear:Kg,inverseLerp:Jg,lerp:Oo,damp:jg,pingpong:Qg,smoothstep:ey,smootherstep:ty,randInt:ny,randFloat:iy,randFloatSpread:sy,seededRandom:ry,degToRad:oy,radToDeg:ay,isPowerOfTwo:ly,ceilPowerOfTwo:cy,floorPowerOfTwo:hy,setQuaternionFromProperEuler:uy,normalize:Tt,denormalize:si},ld=class ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ld.prototype.isVector2=!0;var he=ld,qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),M=Math.sin(x);p=Math.sin(p*x)/M,a=Math.sin(a*x)/M,l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+_*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+m*a,u=u*p+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-a*f,e[t+2]=c*m+h*f+a*d-l*u,e[t+3]=h*m-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cd=class cd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(up.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(up.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xh.copy(this).projectOnVector(e),this.sub(Xh)}reflect(e){return this.sub(Xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cd.prototype.isVector3=!0;var I=cd,Xh=new I,up=new qt,hd=class hd{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],x=s[1],M=s[4],y=s[7],b=s[2],S=s[5],T=s[8];return r[0]=o*_+a*x+l*b,r[3]=o*g+a*M+l*S,r[6]=o*p+a*y+l*T,r[1]=c*_+h*x+u*b,r[4]=c*g+h*M+u*S,r[7]=c*p+h*y+u*T,r[2]=d*_+f*x+m*b,r[5]=d*g+f*M+m*S,r[8]=d*p+f*y+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(e,t)),this}rotate(e){return Ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-e)),this}translate(e,t){return Ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hd.prototype.isMatrix3=!0;var et=hd,qh=new et,dp=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fp=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dy(){let i={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ws("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ws("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mn]:{primaries:e,whitePoint:n,transfer:Ho,toXYZ:dp,fromXYZ:fp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:dp,fromXYZ:fp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var dt=dy();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Fr("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fy=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yh(s[o].image)):r.push(Yh(s[o]))}else r=Yh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var py=0,Zh=new I,on=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Qt,o=li,a=zn,l=Pn,c=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=Wn(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Xu;on.DEFAULT_ANISOTROPY=1;var ud=class ud{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,b=(p+1)/2,S=(h+d)/4,T=(u+_)/4,v=(m+g)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=T/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=v/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=T/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ud.prototype.isVector4=!0;var At=ud,Vl=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new on(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vo=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dc=class dc{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,_,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,m=a*h,_=a*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(my,e,gy)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),cs.crossVectors(n,Fn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),cs.crossVectors(n,Fn)),cs.normalize(),rl.crossVectors(Fn,cs),s[0]=cs.x,s[4]=rl.x,s[8]=Fn.x,s[1]=cs.y,s[5]=rl.y,s[9]=Fn.y,s[2]=cs.z,s[6]=rl.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],M=n[7],y=n[11],b=n[15],S=s[0],T=s[4],v=s[8],A=s[12],R=s[1],L=s[5],P=s[9],z=s[13],F=s[2],H=s[6],Y=s[10],Z=s[14],ce=s[3],Q=s[7],ie=s[11],ae=s[15];return r[0]=o*S+a*R+l*F+c*ce,r[4]=o*T+a*L+l*H+c*Q,r[8]=o*v+a*P+l*Y+c*ie,r[12]=o*A+a*z+l*Z+c*ae,r[1]=h*S+u*R+d*F+f*ce,r[5]=h*T+u*L+d*H+f*Q,r[9]=h*v+u*P+d*Y+f*ie,r[13]=h*A+u*z+d*Z+f*ae,r[2]=m*S+_*R+g*F+p*ce,r[6]=m*T+_*L+g*H+p*Q,r[10]=m*v+_*P+g*Y+p*ie,r[14]=m*A+_*z+g*Z+p*ae,r[3]=x*S+M*R+y*F+b*ce,r[7]=x*T+M*L+y*H+b*Q,r[11]=x*v+M*P+y*Y+b*ie,r[15]=x*A+M*z+y*Z+b*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],x=l*f-c*d,M=a*f-c*u,y=a*d-l*u,b=o*f-c*h,S=o*d-l*h,T=o*u-a*h;return t*(_*x-g*M+p*y)-n*(m*x-g*b+p*S)+s*(m*M-_*b+p*T)-r*(m*y-_*S+g*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=t*a-n*o,M=t*l-s*o,y=t*c-r*o,b=n*l-s*a,S=n*c-r*a,T=s*c-r*l,v=h*_-u*m,A=h*g-d*m,R=h*p-f*m,L=u*g-d*_,P=u*p-f*_,z=d*p-f*g,F=x*z-M*P+y*L+b*R-S*A+T*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return e[0]=(a*z-l*P+c*L)*H,e[1]=(s*P-n*z-r*L)*H,e[2]=(_*T-g*S+p*b)*H,e[3]=(d*S-u*T-f*b)*H,e[4]=(l*R-o*z-c*A)*H,e[5]=(t*z-s*R+r*A)*H,e[6]=(g*y-m*T-p*M)*H,e[7]=(h*T-d*y+f*M)*H,e[8]=(o*P-a*R+c*v)*H,e[9]=(n*R-t*P-r*v)*H,e[10]=(m*S-_*y+p*x)*H,e[11]=(u*y-h*S-f*x)*H,e[12]=(a*A-o*L-l*v)*H,e[13]=(t*L-n*A+s*v)*H,e[14]=(_*M-m*b-g*x)*H,e[15]=(h*b-u*M+d*x)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,x=l*c,M=l*h,y=l*u,b=n.x,S=n.y,T=n.z;return s[0]=(1-(_+p))*b,s[1]=(f+y)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(m+M)*T,s[9]=(g-x)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=yr.set(s[0],s[1],s[2]).length(),a=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let c=1/o,h=1/a,u=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===ri)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Dr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===ri)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Dr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};dc.prototype.isMatrix4=!0;var it=dc,yr=new I,ti=new it,my=new I(0,0,0),gy=new I(1,1,1),cs=new I,rl=new I,Fn=new I,pp=new it,mp=new qt,$i=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mp.setFromEuler(this),this.setFromQuaternion(mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yy=0,gp=new I,xr=new qt,Bi=new it,ol=new I,Ao=new I,xy=new I,_y=new qt,yp=new I(1,0,0),xp=new I(0,1,0),_p=new I(0,0,1),vp={type:"added"},vy={type:"removed"},_r={type:"childadded",child:null},Kh={type:"childremoved",child:null},Vt=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new $i,n=new qt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new et}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(yp,e)}rotateY(e){return this.rotateOnAxis(xp,e)}rotateZ(e){return this.rotateOnAxis(_p,e)}translateOnAxis(e,t){return gp.copy(e).applyQuaternion(this.quaternion),this.position.add(gp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yp,e)}translateY(e){return this.translateOnAxis(xp,e)}translateZ(e){return this.translateOnAxis(_p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ol.copy(e):ol.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ao,ol,this.up):Bi.lookAt(ol,Ao,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Bi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),_r.child=e,this.dispatchEvent(_r),_r.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vy),Kh.child=e,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,xy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,_y,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new I(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oe=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},My={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(My)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},al={h:0,s:0,l:0};function Jh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=nd(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jh(o,r,e+1/3),this.g=Jh(o,r,e),this.b=Jh(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=Bm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return dt.workingToColorSpace(gn.copy(this),e),Math.round(rt(gn.r*255,0,255))*65536+Math.round(rt(gn.g*255,0,255))*256+Math.round(rt(gn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=kt){dt.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(al);let n=Oo(hs.h,al.h,t),s=Oo(hs.s,al.s,t),r=Oo(hs.l,al.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Ue;Ue.NAMES=Bm;var Wo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ni=new I,ki=new I,jh=new I,zi=new I,vr=new I,Mr=new I,Mp=new I,Qh=new I,eu=new I,tu=new I,nu=new At,iu=new At,su=new At,ms=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),ki.subVectors(n,t),jh.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(ki),l=ni.dot(jh),c=ki.dot(ki),h=ki.dot(jh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(e,t),iu.fromBufferAttribute(e,n),su.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nu,r.x),o.addScaledVector(iu,r.y),o.addScaledVector(su,r.z),o}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),ki.subVectors(e,t),ni.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ni.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),Mr.subVectors(r,n),Qh.subVectors(e,n);let l=vr.dot(Qh),c=Mr.dot(Qh);if(l<=0&&c<=0)return t.copy(n);eu.subVectors(e,s);let h=vr.dot(eu),u=Mr.dot(eu);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(vr,o);tu.subVectors(e,r);let f=vr.dot(tu),m=Mr.dot(tu);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Mr,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Mp.subVectors(r,s),a=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Mp,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(vr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ll.copy(n.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ro),cl.subVectors(this.max,Ro),br.subVectors(e.a,Ro),Sr.subVectors(e.b,Ro),Er.subVectors(e.c,Ro),us.subVectors(Sr,br),ds.subVectors(Er,Sr),Os.subVectors(br,Er);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Os.z,Os.y,us.z,0,-us.x,ds.z,0,-ds.x,Os.z,0,-Os.x,-us.y,us.x,0,-ds.y,ds.x,0,-Os.y,Os.x,0];return!ru(t,br,Sr,Er,cl)||(t=[1,0,0,0,1,0,0,0,1],!ru(t,br,Sr,Er,cl))?!1:(hl.crossVectors(us,ds),t=[hl.x,hl.y,hl.z],ru(t,br,Sr,Er,cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new I,new I,new I,new I,new I,new I,new I,new I],ii=new I,ll=new bn,br=new I,Sr=new I,Er=new I,us=new I,ds=new I,Os=new I,Ro=new I,cl=new I,hl=new I,Bs=new I;function ru(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new I,ul=new he,by=0,Gt=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:by++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ed,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var $o=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xo=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sy=new bn,Co=new I,ou=new I,An=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sy.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);let t=Co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Co,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(ou)),this.expandByPoint(Co.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ey=0,Gn=new it,au=new Vt,wr=new I,Nn=new bn,Io=new bn,dn=new I,wt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ey++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yg(e)?Xo:$o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Nn.min,Io.min),Nn.expandByPoint(dn),dn.addVectors(Nn.max,Io.max),Nn.expandByPoint(dn)):(Nn.expandByPoint(Io.min),Nn.expandByPoint(Io.max))}Nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),dn.add(wr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new I,l[v]=new I;let c=new I,h=new I,u=new I,d=new he,f=new he,m=new he,_=new I,g=new I;function p(v,A,R){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),d.fromBufferAttribute(r,v),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[v].add(_),a[A].add(_),a[R].add(_),l[v].add(g),l[A].add(g),l[R].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let v=0,A=x.length;v<A;++v){let R=x[v],L=R.start,P=R.count;for(let z=L,F=L+P;z<F;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new I,y=new I,b=new I,S=new I;function T(v){b.fromBufferAttribute(s,v),S.copy(b);let A=a[v];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),y.crossVectors(S,A);let L=y.dot(l[v])<0?-1:1;o.setXYZW(v,M.x,M.y,M.z,L)}for(let v=0,A=x.length;v<A;++v){let R=x[v],L=R.start,P=R.count;for(let z=L,F=L+P;z<F;z+=3)T(e.getX(z+0)),T(e.getX(z+1)),T(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Gt(d,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ed,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},vn=new I,zr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lu=new I,wy=new I,Ty=new et,Un=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lu.subVectors(n,t).cross(wy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ty.getNormalMatrix(e),s=this.coplanarPoint(lu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ay=0,Rn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=to,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=Ou,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gi=new I,cu=new I,dl=new I,fl=new I,bi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cu.copy(e).add(t).multiplyScalar(.5),dl.copy(t).sub(e).normalize(),fl.copy(this.origin).sub(cu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(dl),a=fl.dot(this.direction),l=-fl.dot(dl),c=fl.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cu).addScaledVector(dl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,p=n.x-o.x,x=n.y-o.y,M=n.z-o.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(h),T,v,A,R,L,P,z,F,H,Y,Z,ce;if(y>=b&&y>=S?(A=l,P=u,H=m,ce=p,l>=0?(T=c,v=h,R=d,L=f,z=_,F=g,Y=x,Z=M):(T=h,v=c,R=f,L=d,z=g,F=_,Y=M,Z=x)):b>=S?(A=c,P=d,H=_,ce=x,c>=0?(T=h,v=l,R=f,L=u,z=g,F=m,Y=M,Z=p):(T=l,v=h,R=u,L=f,z=m,F=g,Y=p,Z=M)):(A=h,P=f,H=g,ce=M,h>=0?(T=l,v=c,R=u,L=d,z=m,F=_,Y=p,Z=x):(T=c,v=l,R=d,L=u,z=_,F=m,Y=x,Z=p)),A===0)return null;let Q=T/A,ie=v/A,ae=1/A,Be=R-Q*P,ge=L-ie*P,at=z-Q*H,ot=F-ie*H,mt=Y-Q*ce,te=Z-ie*ce,ee=mt*ot-te*at,be=Be*te-ge*mt,Ye=at*ge-ot*Be;if(s){if(ee<0||be<0||Ye<0)return null}else if((ee<0||be<0||Ye<0)&&(ee>0||be>0||Ye>0))return null;let Re=ee+be+Ye;if(Re===0)return null;let Ze=ae*(ee*P+be*H+Ye*ce);return(Re>0?Ze<0:Ze>0)?null:this.at(Ze/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bp=new it,ks=new bi,pl=new An,Sp=new I,ml=new I,gl=new I,yl=new I,hu=new I,xl=new I,Ep=new I,_l=new I,tt=class extends Vt{constructor(e=new wt,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(hu.fromBufferAttribute(u,e),o?xl.addScaledVector(hu,h):xl.addScaledVector(hu.sub(t),h))}t.add(xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(pl.containsPoint(ks.origin)===!1&&(ks.intersectSphere(pl,Sp)===null||ks.origin.distanceToSquared(Sp)>(e.far-e.near)**2))&&(bp.copy(r).invert(),ks.copy(e.ray).applyMatrix4(bp),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,b=M;y<b;y+=3){let S=a.getX(y),T=a.getX(y+1),v=a.getX(y+2);s=vl(this,p,e,n,c,h,u,S,T,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=vl(this,o,e,n,c,h,u,x,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,b=M;y<b;y+=3){let S=y,T=y+1,v=y+2;s=vl(this,p,e,n,c,h,u,S,T,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=g,M=g+1,y=g+2;s=vl(this,o,e,n,c,h,u,x,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ry(i,e,t,n,s,r,o,a){let l;if(e.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ri,a),l===null)return null;_l.copy(a),_l.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_l);return c<t.near||c>t.far?null:{distance:c,point:_l.clone(),object:i}}function vl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ml),i.getVertexPosition(l,gl),i.getVertexPosition(c,yl);let h=Ry(i,e,t,n,ml,gl,yl,Ep);if(h){let u=new I;ms.getBarycoord(Ep,ml,gl,yl,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,l,c,u,new he)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,l,c,u,new he)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};ms.getNormal(ml,gl,yl,d.normal),h.face=d,h.barycoord=u}return h}var Po=new At,wp=new At,Tp=new At,Cy=new At,Ap=new it,Ml=new I,uu=new An,Rp=new it,du=new bi,qo=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingBox.expandByPoint(Ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ml),this.boundingSphere.expandByPoint(Ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(s),e.ray.intersectsSphere(uu)!==!1&&(Rp.copy(s).invert(),du.copy(e.ray).applyMatrix4(Rp),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,du)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;wp.fromBufferAttribute(s.attributes.skinIndex,e),Tp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Po.copy(t),t.set(0,0,0,0)):(Po.set(...t,1),t.set(0,0,0)),Po.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Tp.getComponent(r);if(o!==0){let a=wp.getComponent(r);Ap.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cy.copy(Po).applyMatrix4(Ap),o)}}return t.isVector4&&(t.w=Po.w),t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Gr=class extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Yt,h=Yt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cp=new it,Iy=new it,Yo=class i{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Iy;Cp.multiplyMatrices(a,t[r]),Cp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Gr(t,e,e,zn,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(ze("Skeleton: No bone found with UUID:",r),o=new Hr),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Xi=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new it,Ip=new it,bl=[],Pp=new bn,Py=new it,Lo=new tt,Do=new An,Zo=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Py)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Pp.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Do.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Do)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(n),e.ray.intersectsSphere(Do)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Ip.multiplyMatrices(n,Tr),Lo.matrixWorld=Ip,Lo.raycast(e,bl);for(let o=0,a=bl.length;o<a;o++){let l=bl[o];l.instanceId=r,l.object=this,t.push(l)}bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,vc,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zs=new An,Ly=new he(.5,.5),Sl=new I,Vr=class{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,p-m,b-x).normalize(),s[1].setComponents(c+o,f+h,p+m,b+x).normalize(),s[2].setComponents(c+a,f+u,p+_,b+M).normalize(),s[3].setComponents(c-a,f-u,p-_,b-M).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,p-g,b-y).normalize();else if(s[4].setComponents(c-l,f-d,p-g,b-y).normalize(),t===ri)s[5].setComponents(c+l,f+d,p+g,b+y).normalize();else if(t===Dr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=Ly.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sl.x=s.normal.x>0?e.max.x:e.min.x,Sl.y=s.normal.y>0?e.max.y:e.min.y,Sl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xs=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$l=new I,Xl=new I,Lp=new it,Fo=new bi,El=new An,fu=new I,Dp=new I,qi=class extends Vt{constructor(e=new wt,t=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$l.fromBufferAttribute(t,s-1),Xl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$l.distanceTo(Xl);e.setAttribute("lineDistance",new je(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(s),El.radius+=r,e.ray.intersectsSphere(El)===!1)return;Lp.copy(s).invert(),Fo.copy(e.ray).applyMatrix4(Lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=h.getX(_),x=h.getX(_+1),M=wl(this,e,Fo,l,p,x,_);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=wl(this,e,Fo,l,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=wl(this,e,Fo,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=wl(this,e,Fo,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if($l.fromBufferAttribute(a,s),Xl.fromBufferAttribute(a,r),t.distanceSqToSegment($l,Xl,fu,Dp)>n)return;fu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fu);if(!(c<e.near||c>e.far))return{distance:c,point:Dp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Fp=new I,Np=new I,Ko=class extends qi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fp.fromBufferAttribute(t,s),Np.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fp.distanceTo(Np);e.setAttribute("lineDistance",new je(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jo=class extends qi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Up=new it,Mu=new bi,Tl=new An,Al=new I,jo=class extends Vt{constructor(e=new wt,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),Tl.radius+=r,e.ray.intersectsSphere(Tl)===!1)return;Up.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(Up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);Al.fromBufferAttribute(u,g),Op(Al,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Al.fromBufferAttribute(u,m),Op(Al,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Op(i,e,t,n,s,r,o){let a=Mu.distanceSqToPoint(i);if(a<t){let l=new I;Mu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qo=class extends on{constructor(e=[],t=Es,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ys=class extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _s=class extends on{constructor(e,t,n=ci,s,r,o,a=Yt,l=Yt,c,h=Mi,u=1){if(h!==Mi&&h!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ql=class extends _s{constructor(e,t=ci,n=Es,s,r,o=Yt,a=Yt,l,c=Mi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ea=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nt=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function m(_,g,p,x,M,y,b,S,T,v,A){let R=y/T,L=b/v,P=y/2,z=b/2,F=S/2,H=T+1,Y=v+1,Z=0,ce=0,Q=new I;for(let ie=0;ie<Y;ie++){let ae=ie*L-z;for(let Be=0;Be<H;Be++){let ge=Be*R-P;Q[_]=ge*x,Q[g]=ae*M,Q[p]=F,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[g]=0,Q[p]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Be/T),u.push(1-ie/v),Z+=1}}for(let ie=0;ie<v;ie++)for(let ae=0;ae<T;ae++){let Be=d+ae+H*ie,ge=d+ae+H*(ie+1),at=d+(ae+1)+H*(ie+1),ot=d+(ae+1)+H*ie;l.push(Be,ge,ot),l.push(ge,at,ot),ce+=6}a.addGroup(f,ce,A),f+=ce,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $r=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},st=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,_=[],g=n/2,p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function x(){let y=new I,b=new I,S=0,T=(t-e)/n;for(let v=0;v<=r;v++){let A=[],R=v/r,L=R*(t-e)+e;for(let P=0;P<=s;P++){let z=P/s,F=z*l+a,H=Math.sin(F),Y=Math.cos(F);b.x=L*H,b.y=-R*n+g,b.z=L*Y,u.push(b.x,b.y,b.z),y.set(H,T,Y).normalize(),d.push(y.x,y.y,y.z),f.push(z,1-R),A.push(m++)}_.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let R=_[A][v],L=_[A+1][v],P=_[A+1][v+1],z=_[A][v+1];(e>0||A!==0)&&(h.push(R,L,z),S+=3),(t>0||A!==r-1)&&(h.push(L,P,z),S+=3)}c.addGroup(p,S,0),p+=S}function M(y){let b=m,S=new he,T=new I,v=0,A=y===!0?e:t,R=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),m++;let L=m;for(let P=0;P<=s;P++){let F=P/s*l+a,H=Math.cos(F),Y=Math.sin(F);T.x=A*Y,T.y=g*R,T.z=A*H,u.push(T.x,T.y,T.z),d.push(0,R,0),S.x=H*.5+.5,S.y=Y*.5*R+.5,f.push(S.x,S.y),m++}for(let P=0;P<s;P++){let z=b+P,F=L+P;y===!0?h.push(F,F+1,z):h.push(F+1,F,z),v+=3}c.addGroup(p,v,y===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xn=class i extends st{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xr=class i extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new I,y=new I,b=new I;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],y),f(t[S+2],b),l(M,y,b,x)}function l(x,M,y,b){let S=b+1,T=[];for(let v=0;v<=S;v++){T[v]=[];let A=x.clone().lerp(y,v/S),R=M.clone().lerp(y,v/S),L=S-v;for(let P=0;P<=L;P++)P===0&&v===S?T[v][P]=A:T[v][P]=A.clone().lerp(R,P/L)}for(let v=0;v<S;v++)for(let A=0;A<2*(S-v)-1;A++){let R=Math.floor(A/2);A%2===0?(d(T[v][R+1]),d(T[v+1][R]),d(T[v][R])):(d(T[v][R+1]),d(T[v+1][R+1]),d(T[v+1][R]))}}function c(x){let M=new I;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let x=new I;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=g(x)/2/Math.PI+.5,b=p(x)/Math.PI+.5;o.push(y,1-b)}m(),u()}function u(){for(let x=0;x<o.length;x+=6){let M=o[x+0],y=o[x+2],b=o[x+4],S=Math.max(M,y,b),T=Math.min(M,y,b);S>.9&&T<.1&&(M<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,M){let y=x*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let x=new I,M=new I,y=new I,b=new I,S=new he,T=new he,v=new he;for(let A=0,R=0;A<r.length;A+=9,R+=6){x.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),S.set(o[R+0],o[R+1]),T.set(o[R+2],o[R+3]),v.set(o[R+4],o[R+5]),b.copy(x).add(M).add(y).divideScalar(3);let L=g(b);_(S,R+0,x,L),_(T,R+2,M,L),_(v,R+4,y,L)}}function _(x,M,y,b){b<0&&x.x===1&&(o[M]=x.x-1),y.x===0&&y.z===0&&(o[M]=b/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Zs=class i extends Xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new it;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},qr=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yl=class extends qr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function id(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Bp=new I,kp=new I,pu=new id,mu=new id,gu=new id,Yr=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(kp.subVectors(s[0],s[1]).add(s[0]),c=kp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),pu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,_,g),mu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,_,g),gu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),mu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(pu.calc(l),mu.calc(l),gu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zp(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Dy(i,e){let t=1-i;return t*t*e}function Fy(i,e){return 2*(1-i)*i*e}function Ny(i,e){return i*i*e}function Bo(i,e,t,n){return Dy(i,e)+Fy(i,t)+Ny(i,n)}function Uy(i,e){let t=1-i;return t*t*t*e}function Oy(i,e){let t=1-i;return 3*t*t*i*e}function By(i,e){return 3*(1-i)*i*i*e}function ky(i,e){return i*i*i*e}function ko(i,e,t,n,s){return Uy(i,e)+Oy(i,t)+By(i,n)+ky(i,s)}var ta=class extends On{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends On{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ko(e,s.x,r.x,o.x,a.x),ko(e,s.y,r.y,o.y,a.y),ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},na=class extends On{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends On{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends On{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Bo(e,s.x,r.x,o.x),Bo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends On{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Bo(e,s.x,r.x,o.x),Bo(e,s.y,r.y,o.y),Bo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(zp(a,l.x,c.x,h.x,u.x),zp(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Jl=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:Yr,CubicBezierCurve:ta,CubicBezierCurve3:Zl,EllipseCurve:qr,LineCurve:na,LineCurve3:Kl,QuadraticBezierCurve:ia,QuadraticBezierCurve3:sa,SplineCurve:ra}),jl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jl[s.type]().fromJSON(s))}return this}},oa=class extends jl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new na(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ia(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ta(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new qr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zr=class extends oa{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new oa().fromJSON(s))}return this}};function zy(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=km(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$y(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return aa(r,o,t,a,l,c,0),o}function km(i,e,t,n,s){let r;if(s===nx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Hp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Hp(o/n|0,i[o],i[o+1],r);return r&&Kr(r,r.next)&&(ca(r),r=r.next),r}function Ks(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Kr(t,t.next)||Xt(t.prev,t,t.next)===0)){if(ca(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function aa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ky(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gy(i,n,s,r):Hy(i)){e.push(l.i,i.i,c.i),ca(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vy(Ks(i),e),aa(i,e,t,n,s,r,2)):o===2&&Wy(i,e,t,n,s,r):aa(Ks(i),e,t,n,s,r,1);break}}}function Hy(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&No(s,a,r,l,o,c,m.x,m.y)&&Xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Gy(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Xt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(h,u,d),_=Math.max(a,l,c),g=Math.max(h,u,d),p=bu(f,m,e,t,n),x=bu(_,g,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&No(a,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&No(a,h,l,u,c,d,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&No(a,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&No(a,h,l,u,c,d,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vy(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Kr(n,s)&&Hm(n,t,t.next,s)&&la(n,s)&&la(s,n)&&(e.push(n.i,t.i,s.i),ca(t),ca(t.next),t=i=s),t=t.next}while(t!==i);return Ks(t)}function Wy(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qy(o,a)){let l=Gm(o,a);o=Ks(o,o.next),l=Ks(l,l.next),aa(o,e,t,n,s,r,0),aa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $y(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=km(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jy(c))}s.sort(Xy);for(let r=0;r<s.length;r++)t=qy(s[r],t);return t}function Xy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qy(i,e){let t=Yy(i,e);if(!t)return e;let n=Gm(t,i);return Ks(n,n.next),Ks(t,t.next)}function Yy(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Kr(i,t))return t;do{if(Kr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&zm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);la(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Zy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Zy(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function Ky(i,e,t,n){let s=i;do s.z===0&&(s.z=bu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jy(s)}function Jy(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function bu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function No(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&zm(i,e,t,n,s,r,o,a)}function Qy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ex(i,e)&&(la(i,e)&&la(e,i)&&tx(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||Kr(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Kr(i,e){return i.x===e.x&&i.y===e.y}function Hm(i,e,t,n){let s=Cl(Xt(i,e,t)),r=Cl(Xt(i,e,n)),o=Cl(Xt(t,n,i)),a=Cl(Xt(t,n,e));return!!(s!==r&&o!==a||s===0&&Rl(i,t,e)||r===0&&Rl(i,n,e)||o===0&&Rl(t,i,n)||a===0&&Rl(t,e,n))}function Rl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Cl(i){return i>0?1:i<0?-1:0}function ex(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Hm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function la(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function tx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Gm(i,e){let t=Su(i.i,i.x,i.y),n=Su(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hp(i,e,t,n){let s=Su(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ca(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Su(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Eu=class{static triangulate(e,t,n=2){return zy(e,t,n)}},Vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gp(e),Vp(n,e);let o=e.length;t.forEach(Gp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vp(n,t[l]);let a=Eu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Gp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ha=class i extends wt{constructor(e=new Zr([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:ix,M,y=!1,b,S,T,v;if(p){M=p.getSpacedPoints(h),y=!0,d=!1;let oe=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,oe),S=new I,T=new I,v=new I}d||(g=0,f=0,m=0,_=0);let A=a.extractPoints(c),R=A.shape,L=A.holes;if(!Vs.isClockWise(R)){R=R.reverse();for(let oe=0,de=L.length;oe<de;oe++){let ye=L[oe];Vs.isClockWise(ye)&&(L[oe]=ye.reverse())}}function z(oe){let ye=10000000000000001e-36,fe=oe[0];for(let ve=1;ve<=oe.length;ve++){let Ve=ve%oe.length,Ge=oe[Ve],Xe=Ge.x-fe.x,Je=Ge.y-fe.y,N=Xe*Xe+Je*Je,xt=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(fe.x),Math.abs(fe.y)),Qe=ye*xt*xt;if(N<=Qe){oe.splice(Ve,1),ve--;continue}fe=Ge}}z(R),L.forEach(z);let F=L.length,H=R;for(let oe=0;oe<F;oe++){let de=L[oe];R=R.concat(de)}function Y(oe,de,ye){return de||Ke("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(de,ye)}let Z=R.length;function ce(oe,de,ye){let fe,ve,Ve,Ge=oe.x-de.x,Xe=oe.y-de.y,Je=ye.x-oe.x,N=ye.y-oe.y,xt=Ge*Ge+Xe*Xe,Qe=Ge*N-Xe*Je;if(Math.abs(Qe)>Number.EPSILON){let C=Math.sqrt(xt),E=Math.sqrt(Je*Je+N*N),G=de.x-Xe/C,q=de.y+Ge/C,D=ye.x-N/E,O=ye.y+Je/E,j=((D-G)*N-(O-q)*Je)/(Ge*N-Xe*Je);fe=G+Ge*j-oe.x,ve=q+Xe*j-oe.y;let V=fe*fe+ve*ve;if(V<=2)return new he(fe,ve);Ve=Math.sqrt(V/2)}else{let C=!1;Ge>Number.EPSILON?Je>Number.EPSILON&&(C=!0):Ge<-Number.EPSILON?Je<-Number.EPSILON&&(C=!0):Math.sign(Xe)===Math.sign(N)&&(C=!0),C?(fe=-Xe,ve=Ge,Ve=Math.sqrt(xt)):(fe=Ge,ve=Xe,Ve=Math.sqrt(xt/2))}return new he(fe/Ve,ve/Ve)}let Q=[];for(let oe=0,de=H.length,ye=de-1,fe=oe+1;oe<de;oe++,ye++,fe++)ye===de&&(ye=0),fe===de&&(fe=0),Q[oe]=ce(H[oe],H[ye],H[fe]);let ie=[],ae,Be=Q.concat();for(let oe=0,de=F;oe<de;oe++){let ye=L[oe];ae=[];for(let fe=0,ve=ye.length,Ve=ve-1,Ge=fe+1;fe<ve;fe++,Ve++,Ge++)Ve===ve&&(Ve=0),Ge===ve&&(Ge=0),ae[fe]=ce(ye[fe],ye[Ve],ye[Ge]);ie.push(ae),Be=Be.concat(ae)}let ge;if(g===0)ge=Vs.triangulateShape(H,L);else{let oe=[],de=[];for(let ye=0;ye<g;ye++){let fe=ye/g,ve=f*Math.cos(fe*Math.PI/2),Ve=m*Math.sin(fe*Math.PI/2)+_;for(let Ge=0,Xe=H.length;Ge<Xe;Ge++){let Je=Y(H[Ge],Q[Ge],Ve);be(Je.x,Je.y,-ve),fe===0&&oe.push(Je)}for(let Ge=0,Xe=F;Ge<Xe;Ge++){let Je=L[Ge];ae=ie[Ge];let N=[];for(let xt=0,Qe=Je.length;xt<Qe;xt++){let C=Y(Je[xt],ae[xt],Ve);be(C.x,C.y,-ve),fe===0&&N.push(C)}fe===0&&de.push(N)}}ge=Vs.triangulateShape(oe,de)}let at=ge.length,ot=m+_;for(let oe=0;oe<Z;oe++){let de=d?Y(R[oe],Be[oe],ot):R[oe];y?(T.copy(b.normals[0]).multiplyScalar(de.x),S.copy(b.binormals[0]).multiplyScalar(de.y),v.copy(M[0]).add(T).add(S),be(v.x,v.y,v.z)):be(de.x,de.y,0)}for(let oe=1;oe<=h;oe++)for(let de=0;de<Z;de++){let ye=d?Y(R[de],Be[de],ot):R[de];y?(T.copy(b.normals[oe]).multiplyScalar(ye.x),S.copy(b.binormals[oe]).multiplyScalar(ye.y),v.copy(M[oe]).add(T).add(S),be(v.x,v.y,v.z)):be(ye.x,ye.y,u/h*oe)}for(let oe=g-1;oe>=0;oe--){let de=oe/g,ye=f*Math.cos(de*Math.PI/2),fe=m*Math.sin(de*Math.PI/2)+_;for(let ve=0,Ve=H.length;ve<Ve;ve++){let Ge=Y(H[ve],Q[ve],fe);be(Ge.x,Ge.y,u+ye)}for(let ve=0,Ve=L.length;ve<Ve;ve++){let Ge=L[ve];ae=ie[ve];for(let Xe=0,Je=Ge.length;Xe<Je;Xe++){let N=Y(Ge[Xe],ae[Xe],fe);y?be(N.x,N.y+M[h-1].y,M[h-1].x+ye):be(N.x,N.y,u+ye)}}}mt(),te();function mt(){let oe=s.length/3;if(d){let de=0,ye=Z*de;for(let fe=0;fe<at;fe++){let ve=ge[fe];Ye(ve[2]+ye,ve[1]+ye,ve[0]+ye)}de=h+g*2,ye=Z*de;for(let fe=0;fe<at;fe++){let ve=ge[fe];Ye(ve[0]+ye,ve[1]+ye,ve[2]+ye)}}else{for(let de=0;de<at;de++){let ye=ge[de];Ye(ye[2],ye[1],ye[0])}for(let de=0;de<at;de++){let ye=ge[de];Ye(ye[0]+Z*h,ye[1]+Z*h,ye[2]+Z*h)}}n.addGroup(oe,s.length/3-oe,0)}function te(){let oe=s.length/3,de=0;ee(H,de),de+=H.length;for(let ye=0,fe=L.length;ye<fe;ye++){let ve=L[ye];ee(ve,de),de+=ve.length}n.addGroup(oe,s.length/3-oe,1)}function ee(oe,de){let ye=oe.length;for(;--ye>=0;){let fe=ye,ve=ye-1;ve<0&&(ve=oe.length-1);for(let Ve=0,Ge=h+g*2;Ve<Ge;Ve++){let Xe=Z*Ve,Je=Z*(Ve+1),N=de+fe+Xe,xt=de+ve+Xe,Qe=de+ve+Je,C=de+fe+Je;Re(N,xt,Qe,C)}}}function be(oe,de,ye){l.push(oe),l.push(de),l.push(ye)}function Ye(oe,de,ye){Ze(oe),Ze(de),Ze(ye);let fe=s.length/3,ve=x.generateTopUV(n,s,fe-3,fe-2,fe-1);yt(ve[0]),yt(ve[1]),yt(ve[2])}function Re(oe,de,ye,fe){Ze(oe),Ze(de),Ze(fe),Ze(de),Ze(ye),Ze(fe);let ve=s.length/3,Ve=x.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);yt(Ve[0]),yt(Ve[1]),yt(Ve[3]),yt(Ve[1]),yt(Ve[2]),yt(Ve[3])}function Ze(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function yt(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return sx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jl[s.type]().fromJSON(s)),new i(n,e.options)}},ix={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-u),new he(d,1-m),new he(_,1-p)]:[new he(a,1-l),new he(h,1-u),new he(f,1-m),new he(g,1-p)]}};function sx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Rt=class i extends Xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ua=class i extends wt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new I,d=new he,f=new I,m=new I,_=new I,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let x=0;x<=t;x++){let M=n+x*h*s,y=Math.sin(M),b=Math.cos(M);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*b,o.push(u.x,u.y,u.z),d.x=x/t,d.y=S/(e.length-1),a.push(d.x,d.y);let T=l[3*S+0]*y,v=l[3*S+1],A=l[3*S+0]*b;c.push(T,v,A)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let y=M+x*e.length,b=y,S=y+e.length,T=y+e.length+1,v=y+1;r.push(b,S,v),r.push(T,v,S)}this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Jr=class i extends Xr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qn=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let x=p*d-o;for(let M=0;M<c;M++){let y=M*u-r;m.push(y,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let M=x+c*p,y=x+c*(p+1),b=x+1+c*(p+1),S=x+1+c*p;f.push(M,y,S),f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Js=class i extends wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new I,m=new he;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let x=p+g,M=x,y=x+n+1,b=x+n+2,S=x+1;a.push(M,y,S),a.push(y,b,S)}}this.setIndex(a),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Jt=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let x=[],M=p/n,y=o+M*a,b=e*Math.cos(y),S=Math.sqrt(e*e-b*b),T=0;p===0&&o===0?T=.5/t:p===n&&l===Math.PI&&(T=-.5/t);for(let v=0;v<=t;v++){let A=v/t,R=s+A*r;u.x=-S*Math.cos(R),u.y=b,u.z=S*Math.sin(R),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(A+T,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let M=h[p][x+1],y=h[p][x],b=h[p+1][x],S=h[p+1][x+1];(p!==0||o>0)&&f.push(M,y,S),(p!==n-1||l<Math.PI)&&f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oi=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,m=new I;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,M=(s+1)*(_-1)+g,y=(s+1)*_+g;l.push(p,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var da=class i extends wt{constructor(e=new sa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new he,h=new I,u=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function _(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),x(),p()}function g(M){h=e.getPointAt(M/t,h);let y=o.normals[M],b=o.binormals[M];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,v=Math.sin(T),A=-Math.cos(T);l.x=A*y.x+v*b.x,l.y=A*y.y+v*b.y,l.z=A*y.z+v*b.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let b=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),T=(s+1)*M+y,v=(s+1)*(M-1)+y;m.push(b,S,v),m.push(S,T,v)}}function x(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wp(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let s in n)e[s]=n[s]}return e}function Wp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Vm={clone:rr,merge:yn},ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ox,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=rx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ql=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends sn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ec=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function lx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function $p(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function cx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Si=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nc=class extends Si{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hs,endingEnd:Hs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gs:r=e,a=2*t-n;break;case zo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gs:o=e,l=2*n-t;break;case zo:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+x*o[c+b]+M*o[l+b]+y*o[u+b];return r}},fa=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ic=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sc=class extends Si{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],p=f*d+m*2,x=u[p],M=u[p+1],y=e*d+m*2,b=h[y],S=h[y+1],T=ux(n,t,x,b,s);r[m]=Wm(T,_,M,S,g)}return r}};function Wm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ux(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Wm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=hx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fl(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Xs:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth;break;case vu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Xs;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return vu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fl(this.settings)&&(Xp(this.settings.inTangents,e),Xp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Zg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Xs;var Yi=class extends In{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=$s;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";var Zi=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Zi.prototype.ValueTypeName="number";var rc=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ki=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends In{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=$s;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};vs.prototype.ValueTypeName="vector";var js=class{constructor(e="",t=-1,n=[],s=eh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(fx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(In.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=lx(l);l=$p(l,1,h),c=$p(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function dx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return vs;case"color":return pa;case"quaternion":return Ki;case"bool":case"boolean":return Yi;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function fx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=dx(i.type);if(i.times===void 0){let n=[],s=[];cx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Fl(i.settings)&&(t.settings={inTangents:ps(i.settings.inTangents,Float32Array),outTangents:ps(i.settings.outTangents,Float32Array)}),t}var vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var oc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$m=new oc,Ei=class{constructor(e){this.manager=e!==void 0?e:$m,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi={},wu=class extends Error{constructor(e,t){super(e),this.response=t}},jr=class extends Ei{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Vi[e]!==void 0){Vi[e].push({onLoad:t,onProgress:n,onError:s});return}Vi[e]=[],Vi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Vi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(p){x();function x(){u.read().then(({done:M,value:y})=>{if(M)p.close();else{_+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let S=0,T=h.length;S<T;S++){let v=h[S];v.onProgress&&v.onProgress(b)}p.enqueue(y),x()}},M=>{p.error(M)})}}});return new Response(g)}else throw new wu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{vi.add(`file:${e}`,c);let h=Vi[e];delete Vi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Vi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Vi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=new WeakMap,ac=class extends Ei{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=vi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ar.get(o);u===void 0&&(u=[],Ar.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Fr("img");function l(){h(),t&&t(this);let u=Ar.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ar.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),vi.remove(`image:${e}`);let d=Ar.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ma=class extends Ei{constructor(e){super(e)}load(e,t,n,s){let r=new on,o=new ac(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Qs=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ms=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yu=new it,Yp=new I,Zp=new I,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yp),Zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Il=new I,Pl=new qt,_i=new I,ga=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Pl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Pl,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Il,Pl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Pl,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new I,Kp=new he,Jp=new he,Kt=class extends ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Kp,Jp),t.subVectors(Jp,Kp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tu=class extends Qr{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ya=class extends Qs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Au=class extends Qr{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},xa=class extends Qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wi=class extends ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ru=class extends Qr{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ti=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xu=new WeakMap,_a=class extends Ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=vi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{xu.has(o)===!0?(s&&s(xu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),xu.set(l,c),vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});vi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=-90,Cr=1,lc=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Rr,Cr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Rr,Cr,e,t);r.layers=this.layers,this.add(r);let o=new Kt(Rr,Cr,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Rr,Cr,e,t);a.layers=this.layers,this.add(a);let l=new Kt(Rr,Cr,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Rr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},cc=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var hc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){qt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;qt.multiplyQuaternionsFlat(e,o,e,t,e,n),qt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},rd="\\[\\]\\.:\\/",px=new RegExp("["+rd+"]","g"),od="[^"+rd+"]",mx="[^"+rd.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",od),yx=/(WCOD+)?/.source.replace("WCOD",mx),xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),vx=new RegExp("^"+gx+yx+xx+_x+"$"),Mx=["material","materials","bones","map"],Cu=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(px,"")}static parseTrackName(e){let t=vx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Cu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Hs,endingEnd:Hs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=As,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Em:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case eh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Sm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===ro){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Gs,s.endingEnd=Gs):(e?s.endingStart=this.zeroSlopeAtStart?Gs:Hs:s.endingStart=zo,t?s.endingEnd=this.zeroSlopeAtEnd?Gs:Hs:s.endingEnd=zo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},bx=new Float32Array(1),er=class extends $n{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,m=h[f];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;m=new hc(Dt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new fa(new Float32Array(2),new Float32Array(2),1,bx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?js.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=eh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new uc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?js.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var jp=new it,va=class{constructor(e,t,n=0,s=1/0){this.ray=new bi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jp),this}intersectObject(e,t=!0,n=[]){return Iu(e,this,n,t),n.sort(Qp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Iu(e[s],this,n,t);return n.sort(Qp),n}};function Qp(i,e){return i.distance-e.distance}function Iu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Iu(r[o],e,t,!0)}}var tr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Ai=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dd=class dd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};dd.prototype.isMatrix2=!0;var Pu=dd;var Ma=class extends $n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ad(i,e,t,n){let s=Sx(n);switch(t){case Ju:return i*e;case vc:return i*e/s.components*s.byteLength;case Mc:return i*e/s.components*s.byteLength;case Ts:return i*e*2/s.components*s.byteLength;case bc:return i*e*2/s.components*s.byteLength;case ju:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Sc:return i*e*4/s.components*s.byteLength;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:case Ac:return Math.max(i,16)*Math.max(e,8)/4;case Ec:case Tc:return Math.max(i,8)*Math.max(e,8)/2;case Rc:case Cc:case Pc:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Ra:case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yc:case Zc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sx(i){switch(i){case Pn:case qu:return{byteLength:1,components:1};case io:case Yu:case hi:return{byteLength:2,components:1};case xc:case _c:return{byteLength:2,components:4};case ci:case yc:case kn:return{byteLength:4,components:1};case Zu:case Ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function f0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wx(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ax=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,a_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,x_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,__=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,E_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,w_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R_=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,V_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,K_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Av=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Nv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$v=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ut={alphahash_fragment:Tx,alphahash_pars_fragment:Ax,alphamap_fragment:Rx,alphamap_pars_fragment:Cx,alphatest_fragment:Ix,alphatest_pars_fragment:Px,aomap_fragment:Lx,aomap_pars_fragment:Dx,batching_pars_vertex:Fx,batching_vertex:Nx,begin_vertex:Ux,beginnormal_vertex:Ox,bsdfs:Bx,iridescence_fragment:kx,bumpmap_pars_fragment:zx,clipping_planes_fragment:Hx,clipping_planes_pars_fragment:Gx,clipping_planes_pars_vertex:Vx,clipping_planes_vertex:Wx,color_fragment:$x,color_pars_fragment:Xx,color_pars_vertex:qx,color_vertex:Yx,common:Zx,cube_uv_reflection_fragment:Kx,defaultnormal_vertex:Jx,displacementmap_pars_vertex:jx,displacementmap_vertex:Qx,emissivemap_fragment:e_,emissivemap_pars_fragment:t_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:s_,envmap_common_pars_fragment:r_,envmap_pars_fragment:o_,envmap_pars_vertex:a_,envmap_physical_pars_fragment:x_,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:h_,fog_fragment:u_,fog_pars_fragment:d_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:y_,lights_toon_fragment:__,lights_toon_pars_fragment:v_,lights_phong_fragment:M_,lights_phong_pars_fragment:b_,lights_physical_fragment:S_,lights_physical_pars_fragment:E_,lights_fragment_begin:w_,lights_fragment_maps:T_,lights_fragment_end:A_,lightprobes_pars_fragment:R_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:I_,logdepthbuf_pars_vertex:P_,logdepthbuf_vertex:L_,map_fragment:D_,map_pars_fragment:F_,map_particle_fragment:N_,map_particle_pars_fragment:U_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:B_,morphinstance_vertex:k_,morphcolor_vertex:z_,morphnormal_vertex:H_,morphtarget_pars_vertex:G_,morphtarget_vertex:V_,normal_fragment_begin:W_,normal_fragment_maps:$_,normal_pars_fragment:X_,normal_pars_vertex:q_,normal_vertex:Y_,normalmap_pars_fragment:Z_,clearcoat_normal_fragment_begin:K_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:j_,iridescence_pars_fragment:Q_,opaque_fragment:ev,packing:tv,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:sv,dithering_pars_fragment:rv,roughnessmap_fragment:ov,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:cv,shadowmap_vertex:hv,shadowmask_pars_fragment:uv,skinbase_vertex:dv,skinning_pars_vertex:fv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:yv,tonemapping_fragment:xv,tonemapping_pars_fragment:_v,transmission_fragment:vv,transmission_pars_fragment:Mv,uv_pars_fragment:bv,uv_pars_vertex:Sv,uv_vertex:Ev,worldpos_vertex:wv,background_vert:Tv,background_frag:Av,backgroundCube_vert:Rv,backgroundCube_frag:Cv,cube_vert:Iv,cube_frag:Pv,depth_vert:Lv,depth_frag:Dv,distance_vert:Fv,distance_frag:Nv,equirect_vert:Uv,equirect_frag:Ov,linedashed_vert:Bv,linedashed_frag:kv,meshbasic_vert:zv,meshbasic_frag:Hv,meshlambert_vert:Gv,meshlambert_frag:Vv,meshmatcap_vert:Wv,meshmatcap_frag:$v,meshnormal_vert:Xv,meshnormal_frag:qv,meshphong_vert:Yv,meshphong_frag:Zv,meshphysical_vert:Kv,meshphysical_frag:Jv,meshtoon_vert:jv,meshtoon_frag:Qv,points_vert:eM,points_frag:tM,shadow_vert:nM,shadow_frag:iM,sprite_vert:sM,sprite_frag:rM},we={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new I},probesMax:{value:new I},probesResolution:{value:new I}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Pi={basic:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:yn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:yn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:yn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:yn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:yn([we.points,we.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:yn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:yn([we.common,we.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:yn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:yn([we.sprite,we.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:yn([we.common,we.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:yn([we.lights,we.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Pi.physical={uniforms:yn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var sh={r:0,b:0,g:0},oM=new it,p0=new et;p0.set(-1,0,0,0,1,0,0,0,1);function aM(i,e,t,n,s,r){let o=new Ue(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(x){let M=!1,y=f(x);y===null?g(o,a):y&&y.isColor&&(g(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,M){let y=f(M);y&&(y.isCubeTexture||y.mapping===Sa)?(c===void 0&&(c=new tt(new nt(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:rr(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(oM.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(p0),c.material.toneMapped=dt.getTransfer(y.colorSpace)!==Et,(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new tt(new qn(2,2),new Bn({name:"BackgroundMaterial",uniforms:rr(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,M){x.getRGB(sh,sd(i)),t.buffers.color.setClear(sh.r,sh.g,sh.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:m,addToRenderList:_,dispose:p}}function lM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,P,z,F,H){let Y=!1,Z=u(L,F,z,P);r!==Z&&(r=Z,c(r.object)),Y=f(L,F,z,H),Y&&m(L,F,z,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(L,P,z,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,P,z,F){let H=F.wireframe===!0,Y=n[P.id];Y===void 0&&(Y={},n[P.id]=Y);let Z=L.isInstancedMesh===!0?L.id:0,ce=Y[Z];ce===void 0&&(ce={},Y[Z]=ce);let Q=ce[z.id];Q===void 0&&(Q={},ce[z.id]=Q);let ie=Q[H];return ie===void 0&&(ie=d(l()),Q[H]=ie),ie}function d(L){let P=[],z=[],F=[];for(let H=0;H<t;H++)P[H]=0,z[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:F,object:L,attributes:{},index:null}}function f(L,P,z,F){let H=r.attributes,Y=P.attributes,Z=0,ce=z.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let ae=H[Q],Be=Y[Q];if(Be===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(Be=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(Be=L.instanceColor)),ae===void 0||ae.attribute!==Be||Be&&ae.data!==Be.data)return!0;Z++}return r.attributesNum!==Z||r.index!==F}function m(L,P,z,F){let H={},Y=P.attributes,Z=0,ce=z.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let ae=Y[Q];ae===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor));let Be={};Be.attribute=ae,ae&&ae.data&&(Be.data=ae.data),H[Q]=Be,Z++}r.attributes=H,r.attributesNum=Z,r.index=F}function _(){let L=r.newAttributes;for(let P=0,z=L.length;P<z;P++)L[P]=0}function g(L){p(L,0)}function p(L,P){let z=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;z[L]=1,F[L]===0&&(i.enableVertexAttribArray(L),F[L]=1),H[L]!==P&&(i.vertexAttribDivisor(L,P),H[L]=P)}function x(){let L=r.newAttributes,P=r.enabledAttributes;for(let z=0,F=P.length;z<F;z++)P[z]!==L[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function M(L,P,z,F,H,Y,Z){Z===!0?i.vertexAttribIPointer(L,P,z,H,Y):i.vertexAttribPointer(L,P,z,F,H,Y)}function y(L,P,z,F){_();let H=F.attributes,Y=z.getAttributes(),Z=P.defaultAttributeValues;for(let ce in Y){let Q=Y[ce];if(Q.location>=0){let ie=H[ce];if(ie===void 0&&(ce==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),ce==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor)),ie!==void 0){let ae=ie.normalized,Be=ie.itemSize,ge=e.get(ie);if(ge===void 0)continue;let at=ge.buffer,ot=ge.type,mt=ge.bytesPerElement,te=ot===i.INT||ot===i.UNSIGNED_INT||ie.gpuType===yc;if(ie.isInterleavedBufferAttribute){let ee=ie.data,be=ee.stride,Ye=ie.offset;if(ee.isInstancedInterleavedBuffer){for(let Re=0;Re<Q.locationSize;Re++)p(Q.location+Re,ee.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Re=0;Re<Q.locationSize;Re++)g(Q.location+Re);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Re=0;Re<Q.locationSize;Re++)M(Q.location+Re,Be/Q.locationSize,ot,ae,be*mt,(Ye+Be/Q.locationSize*Re)*mt,te)}else{if(ie.isInstancedBufferAttribute){for(let ee=0;ee<Q.locationSize;ee++)p(Q.location+ee,ie.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ee=0;ee<Q.locationSize;ee++)g(Q.location+ee);i.bindBuffer(i.ARRAY_BUFFER,at);for(let ee=0;ee<Q.locationSize;ee++)M(Q.location+ee,Be/Q.locationSize,ot,ae,Be*mt,Be/Q.locationSize*ee*mt,te)}}else if(Z!==void 0){let ae=Z[ce];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(Q.location,ae);break;case 3:i.vertexAttrib3fv(Q.location,ae);break;case 4:i.vertexAttrib4fv(Q.location,ae);break;default:i.vertexAttrib1fv(Q.location,ae)}}}}x()}function b(){A();for(let L in n){let P=n[L];for(let z in P){let F=P[z];for(let H in F){let Y=F[H];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete F[H]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let z in P){let F=P[z];for(let H in F){let Y=F[H];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete F[H]}}delete n[L.id]}function T(L){for(let P in n){let z=n[P];for(let F in z){let H=z[F];if(H[L.id]===void 0)continue;let Y=H[L.id];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete H[L.id]}}}function v(L){for(let P in n){let z=n[P],F=L.isInstancedMesh===!0?L.id:0,H=z[F];if(H!==void 0){for(let Y in H){let Z=H[Y];for(let ce in Z)h(Z[ce].object),delete Z[ce];delete H[Y]}delete z[F],Object.keys(z).length===0&&delete n[P]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function cM(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let v=T===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Pn&&T!==kn&&!v&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:S}}function uM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Un,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,M=x*4,y=p.clippingState||null;l.value=y,y=h(m,d,M,f);for(let b=0;b!==M;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==_;++M,y+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var lo=4,dM=6,fM=20,pM=256,Pa=new wi,Xm=new Ue,fd=null,pd=0,md=0,gd=!1,mM=new I,or=new I,oh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mM}=r;fd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(fd,pd,md),this._renderer.xr.enabled=gd,e.scissorTest=!1,ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fd=this._renderer.getRenderTarget(),pd=this._renderer.getActiveCubeFace(),md=this._renderer.getActiveMipmapLevel(),gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:hi,format:zn,colorSpace:Mn,depthBuffer:!1},s=qm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qm(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=gM(r)),this._blurMaterial=xM(r,e,t),this._ggxMaterial=yM(r,e,t)}return s}_compileMaterial(e){let t=new tt(new wt,e);this._renderer.compile(t,Pa)}_sceneToCubeUV(e,t,n,s,r){let l=new Kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xm),u.toneMapping=ai,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new tt(new nt,new zt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,g=_.material,p=!1,x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,p=!0):(g.color.copy(Xm),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let b=this._cubeSize;ao(s,y*b,M>2?b:0,b,b),u.setRenderTarget(s),p&&u.render(_,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Es||e.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ym());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ao(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Pa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=c*1.25,f=u*d,{_lodMax:m}=this,_=this._sizeLods[n],g=3*_*(n>m-lo?n-m+lo:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,ao(r,g,p,3*_,2*_),s.setRenderTarget(r),s.render(a,Pa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,ao(e,g,p,3*_,2*_),s.setRenderTarget(e),s.render(a,Pa)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],u=3*h*(s>this._lodMax-lo?s-this._lodMax+lo:0),d=4*(this._cubeSize-h);ao(t,u,d,3*h,2*h),o.setRenderTarget(t),o.render(l,Pa)}};function gM(i){let e=[],t=[],n=i,s=i-lo+1+dM;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,d=6,f=3,m=new Float32Array(f*d*u),_=new Float32Array(f*d*u);for(let p=0;p<u;p++){let x=p%3*2/3-1,M=p>2?0:-1,y=[x,M,0,x+2/3,M,0,x+2/3,M+1,0,x,M,0,x+2/3,M+1,0,x,M+1,0];m.set(y,f*d*p);for(let b=0;b<d;b++){let S=h[b*2]*2-1,T=h[b*2+1]*2-1;p===0?or.set(1,T,S):p===1?or.set(-S,1,-T):p===2?or.set(-S,T,1):p===3?or.set(-1,T,-S):p===4?or.set(-S,-1,T):or.set(S,T,-1),or.toArray(_,(p*d+b)*f)}}let g=new wt;g.setAttribute("position",new Gt(m,f)),g.setAttribute("outputDirection",new Gt(_,f)),t.push(new tt(g,null)),n>lo&&n--}return{lodMeshes:t,sizeLods:e}}function qm(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=Sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ao(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function yM(i,e,t){return new Bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:pM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:lh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function xM(i,e,t){return new Bn({name:"SphericalGaussianBlur",defines:{SAMPLES:fM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:lh(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ym(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Zm(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function lh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ah=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new nt(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ci});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=Qt),new lc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function _M(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===pc||f===mc)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new ah(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,m=f===pc||f===mc,_=f===Es||f===ir;if(m||_){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new oh(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new oh(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===pc?d.mapping=Es:f===mc&&(d.mapping=ir),d}function l(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){let f=d.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function vM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ws("WebGLRenderer: "+n+" extension not supported."),s}}}function MM(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,_=0;if(m===void 0)return;if(f!==null){let x=f.array;_=f.version;for(let M=0,y=x.length;M<y;M+=3){let b=x[M+0],S=x[M+1],T=x[M+2];d.push(b,S,S,T,T,b)}}else{let x=m.array;_=m.version;for(let M=0,y=x.length/3-1;M<y;M+=3){let b=M+0,S=M+1,T=M+2;d.push(b,S,S,T,T,b)}}let g=new(m.count>=65535?Xo:$o)(d,1);g.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function bM(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function SM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function EM(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let A=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*u),T=new Vo(S,y,b,u);T.type=kn,T.needsUpdate=!0;let v=M*4;for(let R=0;R<u;R++){let L=g[R],P=p[R],z=x[R],F=y*b*4*R;for(let H=0;H<L.count;H++){let Y=H*v;f===!0&&(s.fromBufferAttribute(L,H),S[F+Y+0]=s.x,S[F+Y+1]=s.y,S[F+Y+2]=s.z,S[F+Y+3]=0),m===!0&&(s.fromBufferAttribute(P,H),S[F+Y+4]=s.x,S[F+Y+5]=s.y,S[F+Y+6]=s.z,S[F+Y+7]=0),_===!0&&(s.fromBufferAttribute(z,H),S[F+Y+8]=s.x,S[F+Y+9]=s.y,S[F+Y+10]=s.z,S[F+Y+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new he(y,b)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function wM(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var TM={[ku]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[Hu]:"CINEON_TONE_MAPPING",[Gu]:"ACES_FILMIC_TONE_MAPPING",[Wu]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[Vu]:"CUSTOM_TONE_MAPPING"};function AM(i,e,t,n,s,r){let o=new Tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new wt;c.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new je([0,2,0,0,2,0],2));let h=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new tt(c,h),d=new wi(-1,1,1,-1,0,1),f=null,m=null,_=!1,g,p=null,x=[],M=!1;this.setSize=function(y,b){o.setSize(y,b),a!==null&&a.setSize(y,b),l!==null&&l.setSize(y,b);for(let S=0;S<x.length;S++){let T=x[S];T.setSize&&T.setSize(y,b)}},this.setEffects=function(y){x=y,M=x.length>0&&x[0].isRenderPass===!0;let b=o.width,S=o.height;x.length>0&&a===null&&(a=new Tn(b,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(b,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<x.length;T++){let v=x[T];v.setSize&&v.setSize(b,S)}},this.begin=function(y,b){if(_||y.toneMapping===ai&&x.length===0)return!1;if(p=b,b!==null){let S=b.width,T=b.height;(o.width!==S||o.height!==T)&&this.setSize(S,T)}return M===!1&&y.setRenderTarget(o),g=y.toneMapping,y.toneMapping=ai,!0},this.hasRenderPass=function(){return M},this.end=function(y,b){y.toneMapping=g,_=!0;let S=o,T=a;for(let v=0;v<x.length;v++){let A=x[v];A.enabled!==!1&&(A.render(y,T,S,b),A.needsSwap!==!1&&(S=T,T=T===a?l:a))}if(f!==y.outputColorSpace||m!==y.toneMapping){f=y.outputColorSpace,m=y.toneMapping,h.defines={},dt.getTransfer(f)===Et&&(h.defines.SRGB_TRANSFER="");let v=TM[m];v&&(h.defines[v]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(p),y.render(u,d),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var m0=new on,_d=new _s(1,1),g0=new Vo,y0=new Wl,x0=new Qo,Km=[],Jm=[],jm=new Float32Array(16),Qm=new Float32Array(9),e0=new Float32Array(4);function uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Km[s];if(r===void 0&&(r=new Float32Array(s),Km[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ch(i,e){let t=Jm[e];t===void 0&&(t=new Int32Array(e),Jm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function RM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function LM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;e0.set(n),i.uniformMatrix2fv(this.addr,!1,e0),cn(t,n)}}function DM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Qm.set(n),i.uniformMatrix3fv(this.addr,!1,Qm),cn(t,n)}}function FM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;jm.set(n),i.uniformMatrix4fv(this.addr,!1,jm),cn(t,n)}}function NM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function kM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function GM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function VM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_d.compareFunction=t.isReversedDepthBuffer()?ih:nh,r=_d):r=m0,t.setTexture2D(e||r,s)}function WM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||y0,s)}function $M(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||x0,s)}function XM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||g0,s)}function qM(i){switch(i){case 5126:return RM;case 35664:return CM;case 35665:return IM;case 35666:return PM;case 35674:return LM;case 35675:return DM;case 35676:return FM;case 5124:case 35670:return NM;case 35667:case 35671:return UM;case 35668:case 35672:return OM;case 35669:case 35673:return BM;case 5125:return kM;case 36294:return zM;case 36295:return HM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return XM}}function YM(i,e){i.uniform1fv(this.addr,e)}function ZM(i,e){let t=uo(e,this.size,2);i.uniform2fv(this.addr,t)}function KM(i,e){let t=uo(e,this.size,3);i.uniform3fv(this.addr,t)}function JM(i,e){let t=uo(e,this.size,4);i.uniform4fv(this.addr,t)}function jM(i,e){let t=uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function QM(i,e){let t=uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function e1(i,e){let t=uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function t1(i,e){i.uniform1iv(this.addr,e)}function n1(i,e){i.uniform2iv(this.addr,e)}function i1(i,e){i.uniform3iv(this.addr,e)}function s1(i,e){i.uniform4iv(this.addr,e)}function r1(i,e){i.uniform1uiv(this.addr,e)}function o1(i,e){i.uniform2uiv(this.addr,e)}function a1(i,e){i.uniform3uiv(this.addr,e)}function l1(i,e){i.uniform4uiv(this.addr,e)}function c1(i,e,t){let n=this.cache,s=e.length,r=ch(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_d:o=m0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function h1(i,e,t){let n=this.cache,s=e.length,r=ch(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||y0,r[o])}function u1(i,e,t){let n=this.cache,s=e.length,r=ch(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||x0,r[o])}function d1(i,e,t){let n=this.cache,s=e.length,r=ch(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||g0,r[o])}function f1(i){switch(i){case 5126:return YM;case 35664:return ZM;case 35665:return KM;case 35666:return JM;case 35674:return jM;case 35675:return QM;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return d1}}var vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qM(t.type)}},Md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f1(t.type)}},bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},yd=/(\w+)(\])?(\[|\.)?/g;function t0(i,e){i.seq.push(e),i.map[e.id]=e}function p1(i,e,t){let n=i.name,s=n.length;for(yd.lastIndex=0;;){let r=yd.exec(n),o=yd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){t0(t,c===void 0?new vd(a,i,e):new Md(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new bd(a),t0(t,u)),t=u}}}var co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);p1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function n0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var m1=37297,g1=0;function y1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var i0=new et;function x1(i){dt._getMatrix(i0,dt.workingColorSpace,i);let e=`mat3( ${i0.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Ho:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function s0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+y1(i.getShaderSource(e),a)}else return r}function _1(i,e){let t=x1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var v1={[ku]:"Linear",[zu]:"Reinhard",[Hu]:"Cineon",[Gu]:"ACESFilmic",[Wu]:"AgX",[$u]:"Neutral",[Vu]:"Custom"};function M1(i,e){let t=v1[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rh=new I;function b1(){dt.getLuminanceCoefficients(rh);let i=rh.x.toFixed(4),e=rh.y.toFixed(4),t=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function E1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Da(i){return i!==""}function r0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function o0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var T1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(i){return i.replace(T1,R1)}var A1=new Map;function R1(i,e){let t=ut[e];if(t===void 0){let n=A1.get(e);if(n!==void 0)t=ut[n],ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Sd(t)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(i){return i.replace(C1,I1)}function I1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function l0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var P1={[ba]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function L1(i){return P1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D1={[Es]:"ENVMAP_TYPE_CUBE",[ir]:"ENVMAP_TYPE_CUBE",[Sa]:"ENVMAP_TYPE_CUBE_UV"};function F1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":D1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var N1={[ir]:"ENVMAP_MODE_REFRACTION"};function U1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O1={[Bu]:"ENVMAP_BLENDING_MULTIPLY",[vm]:"ENVMAP_BLENDING_MIX",[Mm]:"ENVMAP_BLENDING_ADD"};function B1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O1[i.combine]||"ENVMAP_BLENDING_NONE"}function k1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=L1(t),c=F1(t),h=U1(t),u=B1(t),d=k1(t),f=S1(t),m=E1(r),_=s.createProgram(),g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Da).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(g=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?ut.tonemapping_pars_fragment:"",t.toneMapping!==ai?M1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,_1("linearToOutputTexel",t.outputColorSpace),b1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),o=Sd(o),o=r0(o,t),o=o0(o,t),a=Sd(a),a=r0(a,t),a=o0(a,t),o=a0(o),a=a0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+g+o,y=x+p+a,b=n0(s,s.VERTEX_SHADER,M),S=n0(s,s.FRAGMENT_SHADER,y);s.attachShader(_,b),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(L){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(S)||"",H=P.trim(),Y=z.trim(),Z=F.trim(),ce=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ce=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,S);else{let ie=s0(s,b,"vertex"),ae=s0(s,S,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+ie+`
`+ae)}else H!==""?ze("WebGLProgram: Program Info Log:",H):(Y===""||Z==="")&&(Q=!1);Q&&(L.diagnostics={runnable:ce,programLog:H,vertexShader:{log:Y,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(b),s.deleteShader(S),v=new co(s,_),A=w1(s,_)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,m1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=S,this}var H1=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wd(e),t.set(e,n)),n}},wd=class{constructor(e){this.id=H1++,this.code=e,this.usedTimes=0}};function G1(i){return i===Ts||i===Ra||i===Ca}function V1(i,e,t,n,s,r){let o=new Or,a=new Ed,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,A,R,L,P,z){let F=L.fog,H=P.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ce=e.get(v.envMap||Y,Z),Q=ce&&ce.mapping===Sa?ce.image.height:null,ie=f[v.type];v.precision!==null&&(d=n.getMaxPrecision(v.precision),d!==v.precision&&ze("WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let ae=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Be=ae!==void 0?ae.length:0,ge=0;H.morphAttributes.position!==void 0&&(ge=1),H.morphAttributes.normal!==void 0&&(ge=2),H.morphAttributes.color!==void 0&&(ge=3);let at,ot,mt,te;if(ie){let Ut=Pi[ie];at=Ut.vertexShader,ot=Ut.fragmentShader}else{at=v.vertexShader,ot=v.fragmentShader;let Ut=a.getVertexShaderStage(v),bt=a.getFragmentShaderStage(v);a.update(v,Ut,bt),mt=Ut.id,te=bt.id}let ee=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ye=P.isInstancedMesh===!0,Re=P.isBatchedMesh===!0,Ze=!!v.map,yt=!!v.matcap,oe=!!ce,de=!!v.aoMap,ye=!!v.lightMap,fe=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,Ve=!!v.displacementMap,Ge=!!v.emissiveMap,Xe=!!v.metalnessMap,Je=!!v.roughnessMap,N=v.anisotropy>0,xt=v.clearcoat>0,Qe=v.dispersion>0,C=v.retroreflectivity>0,E=v.iridescence>0,G=v.sheen>0,q=v.transmission>0,D=N&&!!v.anisotropyMap,O=xt&&!!v.clearcoatMap,j=xt&&!!v.clearcoatNormalMap,V=xt&&!!v.clearcoatRoughnessMap,K=E&&!!v.iridescenceMap,le=E&&!!v.iridescenceThicknessMap,Me=G&&!!v.sheenColorMap,me=G&&!!v.sheenRoughnessMap,ne=!!v.specularMap,pe=!!v.specularColorMap,Ie=!!v.specularIntensityMap,$e=q&&!!v.transmissionMap,B=q&&!!v.thicknessMap,Se=!!v.gradientMap,se=!!v.alphaMap,Ee=v.alphaTest>0,Ce=!!v.alphaHash,ue=!!v.extensions,We=ai;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(We=i.toneMapping);let ke={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:ot,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Re,batchingColor:Re&&P._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&P.instanceColor!==null,instancingMorph:Ye&&P.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ze,matcap:yt,envMap:oe,envMapMode:oe&&ce.mapping,envMapCubeUVHeight:Q,aoMap:de,lightMap:ye,bumpMap:fe,normalMap:ve,displacementMap:Ve,emissiveMap:Ge,normalMapObjectSpace:ve&&v.normalMapType===Tm,normalMapTangentSpace:ve&&v.normalMapType===th,packedNormalMap:ve&&v.normalMapType===th&&G1(v.normalMap.format),metalnessMap:Xe,roughnessMap:Je,anisotropy:N,anisotropyMap:D,clearcoat:xt,clearcoatMap:O,clearcoatNormalMap:j,clearcoatRoughnessMap:V,dispersion:Qe,retroreflection:C,iridescence:E,iridescenceMap:K,iridescenceThicknessMap:le,sheen:G,sheenColorMap:Me,sheenRoughnessMap:me,specularMap:ne,specularColorMap:pe,specularIntensityMap:Ie,transmission:q,transmissionMap:$e,thicknessMap:B,gradientMap:Se,opaque:v.transparent===!1&&v.blending===to&&v.alphaToCoverage===!1,alphaMap:se,alphaTest:Ee,alphaHash:Ce,combine:v.combine,mapUv:Ze&&m(v.map.channel),aoMapUv:de&&m(v.aoMap.channel),lightMapUv:ye&&m(v.lightMap.channel),bumpMapUv:fe&&m(v.bumpMap.channel),normalMapUv:ve&&m(v.normalMap.channel),displacementMapUv:Ve&&m(v.displacementMap.channel),emissiveMapUv:Ge&&m(v.emissiveMap.channel),metalnessMapUv:Xe&&m(v.metalnessMap.channel),roughnessMapUv:Je&&m(v.roughnessMap.channel),anisotropyMapUv:D&&m(v.anisotropyMap.channel),clearcoatMapUv:O&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:j&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:me&&m(v.sheenRoughnessMap.channel),specularMapUv:ne&&m(v.specularMap.channel),specularColorMapUv:pe&&m(v.specularColorMap.channel),specularIntensityMapUv:Ie&&m(v.specularIntensityMap.channel),transmissionMapUv:$e&&m(v.transmissionMap.channel),thicknessMapUv:B&&m(v.thicknessMap.channel),alphaMapUv:se&&m(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ve||N),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!H.attributes.uv&&(Ze||se),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:ge,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:Ze&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===Et,decodeVideoTextureEmissive:Ge&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===Et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Sn,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ue&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&v.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function g(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)A.push(R),A.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(A,v),x(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function p(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapCubeUVHeight),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.morphAttributeCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function x(v,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function M(v){let A=f[v.type],R;if(A){let L=Pi[A];R=Vm.clone(L.uniforms)}else R=v.uniforms;return R}function y(v,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new z1(i,A,v,s),c.push(R),h.set(A,R)),R}function b(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function T(){a.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:M,acquireProgram:y,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:T}}function W1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function c0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function h0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,g,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function l(d,f,m,_,g,p,x){x.reversedDepth===!0&&(g=-g);let M=a(d,f,m,_,g,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(d,f,m,_,g,p){let x=a(d,f,m,_,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||$1),n.length>1&&n.sort(f||c0),s.length>1&&s.sort(f||c0)}function u(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function X1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new h0,i.set(n,[o])):s>=r.length?(o=new h0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ue};break;case"SpotLight":t={position:new I,direction:new I,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Y1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z1=0;function K1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J1(i){let e=new q1,t=Y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new it,o=new it;function a(c){let h=0,u=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,M=0,y=0,b=0,S=0,T=0,v=0,A=0,R=0;c.sort(K1);for(let P=0,z=c.length;P<z;P++){let F=c[P],H=F.color,Y=F.intensity,Z=F.distance,ce=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ts?ce=F.shadow.map.texture:ce=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=H.r*Y,u+=H.g*Y,d+=H.b*Y;else if(F.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(F.sh.coefficients[Q],Y);R++}else if(F.isSunLight){let Q=e.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ie=F.shadow,ae=t.get(F);ae.shadowIntensity=ie.intensity,ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),n.sunShadow[m]=ae,n.sunShadowMap[m]=ce;let Be=ie.getViewportCount();for(let ge=0;ge<Be;ge++)n.sunShadowMatrix[_+ge]=ie.getMatrix(ge),n.sunShadowCascade[_+ge]=ie._cascadeData[ge];_+=Be,m++}n.sun[f]=Q,f++}else if(F.isDirectionalLight){let Q=e.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ie=F.shadow,ae=t.get(F);ae.shadowIntensity=ie.intensity,ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,n.directionalShadow[g]=ae,n.directionalShadowMap[g]=ce,n.directionalShadowMatrix[g]=F.shadow.matrix,b++}n.directional[g]=Q,g++}else if(F.isSpotLight){let Q=e.get(F);Q.position.setFromMatrixPosition(F.matrixWorld),Q.color.copy(H).multiplyScalar(Y),Q.distance=Z,Q.coneCos=Math.cos(F.angle),Q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Q.decay=F.decay,n.spot[x]=Q;let ie=F.shadow;if(F.map&&(n.spotLightMap[v]=F.map,v++,ie.updateMatrices(F),F.castShadow&&A++),n.spotLightMatrix[x]=ie.matrix,F.castShadow){let ae=t.get(F);ae.shadowIntensity=ie.intensity,ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,n.spotShadow[x]=ae,n.spotShadowMap[x]=ce,T++}x++}else if(F.isRectAreaLight){let Q=e.get(F);Q.color.copy(H).multiplyScalar(Y),Q.halfWidth.set(F.width*.5,0,0),Q.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=Q,M++}else if(F.isPointLight){let Q=e.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),Q.distance=F.distance,Q.decay=F.decay,F.castShadow){let ie=F.shadow,ae=t.get(F);ae.shadowIntensity=ie.intensity,ae.shadowBias=ie.bias,ae.shadowNormalBias=ie.normalBias,ae.shadowRadius=ie.radius,ae.shadowMapSize=ie.mapSize,ae.shadowCameraNear=ie.camera.near,ae.shadowCameraFar=ie.camera.far,n.pointShadow[p]=ae,n.pointShadowMap[p]=ce,n.pointShadowMatrix[p]=F.shadow.matrix,S++}n.point[p]=Q,p++}else if(F.isHemisphereLight){let Q=e.get(F);Q.skyColor.copy(F.color).multiplyScalar(Y),Q.groundColor.copy(F.groundColor).multiplyScalar(Y),n.hemi[y]=Q,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==x||L.rectAreaLength!==M||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==b||L.numPointShadows!==S||L.numSpotShadows!==T||L.numSpotMaps!==v||L.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=M,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.sunLength=f,L.directionalLength=g,L.pointLength=p,L.spotLength=x,L.rectAreaLength=M,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=b,L.numPointShadows=S,L.numSpotShadows=T,L.numSpotMaps=v,L.numLightProbes=R,n.version=Z1++)}function l(c,h){let u=0,d=0,f=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function u0(i){let e=new J1(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){t.push(d)}function a(d){n.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function h(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function j1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new u0(i),e.set(s,[a])):r>=o.length?(a=new u0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Q1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,tb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],nb=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],d0=new it,La=new I,xd=new I;function ib(i,e,t){let n=new Vr,s=new he,r=new he,o=new At,a=new ec,l=new tc,c={},h=t.maxTextureSize,u={[Ri]:an,[an]:Ri,[Sn]:Sn},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Q1,fragmentShader:eb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new wt;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let p=this.type;this.render=function(S,T,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===fc&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ba);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ci),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let z=p!==this.type;z&&T.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=S.length;F<H;F++){let Y=S[F],Z=Y.shadow;if(Z===void 0){ze("WebGLShadowMap:",Y,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ce=Z.getFrameExtents();s.multiply(ce),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,Z.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=Q,Z.map===null||z===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===eo){if(Y.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Tn(s.x,s.y,{format:Ts,type:hi,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),Z.map.texture.name=Y.name+".shadowMap",Z.map.depthTexture=new _s(s.x,s.y,kn),Z.map.depthTexture.name=Y.name+".shadowMapDepth",Z.map.depthTexture.format=Mi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Yt,Z.map.depthTexture.magFilter=Yt}else Y.isPointLight?(Z.map=new ah(s.x),Z.map.depthTexture=new ql(s.x,ci)):(Z.map=new Tn(s.x,s.y),Z.map.depthTexture=new _s(s.x,s.y,ci)),Z.map.depthTexture.name=Y.name+".shadowMap",Z.map.depthTexture.format=Mi,this.type===ba?(Z.map.depthTexture.compareFunction=Q?ih:nh,Z.map.depthTexture.minFilter=Qt,Z.map.depthTexture.magFilter=Qt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Yt,Z.map.depthTexture.magFilter=Yt);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ie=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();Y.isPointLight!==!0&&Z.updateMatrices(Y,v);for(let ae=0;ae<ie;ae++){let Be=Z.getCamera(ae);if(Y.isPointLight){let ge=Z.camera,at=Z.matrix,ot=Y.distance||ge.far;ot!==ge.far&&(ge.far=ot,ge.updateProjectionMatrix()),La.setFromMatrixPosition(Y.matrixWorld),ge.position.copy(La),xd.copy(ge.position),xd.add(tb[ae]),ge.up.copy(nb[ae]),ge.lookAt(xd),ge.updateMatrixWorld(),at.makeTranslation(-La.x,-La.y,-La.z),d0.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(d0,ge.coordinateSystem,ge.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(Z.map),i.clear());let ge=Z.getViewport(ae);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),P.viewport(o)}n=Z.getFrustum(ae),y(T,v,Be,Y,this.type)}Z.isPointLightShadow!==!0&&this.type===eo&&x(Z,v),Z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(A,R,L)};function x(S,T){let v=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Tn(s.x,s.y,{format:Ts,type:hi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,v,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,v,f,_,null)}function M(S,T,v,A){let R=null,L=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)R=L;else if(R=v.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let P=R.uuid,z=T.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let H=F[z];H===void 0&&(H=R.clone(),F[z]=H,T.addEventListener("dispose",b)),R=H}if(R.visible=T.visible,R.wireframe=T.wireframe,A===eo?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:u[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=i.properties.get(R);P.light=v}return R}function y(S,T,v,A,R){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===eo)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let z=e.update(S),F=S.material;if(Array.isArray(F)){let H=z.groups;for(let Y=0,Z=H.length;Y<Z;Y++){let ce=H[Y],Q=F[ce.materialIndex];if(Q&&Q.visible){let ie=M(S,Q,A,R);S.onBeforeShadow(i,S,T,v,z,ie,ce),i.renderBufferDirect(v,null,z,ie,S,ce),S.onAfterShadow(i,S,T,v,z,ie,ce)}}}else if(F.visible){let H=M(S,F,A,R);S.onBeforeShadow(i,S,T,v,z,H,null),i.renderBufferDirect(v,null,z,H,S,null),S.onAfterShadow(i,S,T,v,z,H,null)}}let P=S.children;for(let z=0,F=P.length;z<F;z++)y(P[z],T,v,A,R)}function b(S){S.target.removeEventListener("dispose",b);for(let v in c){let A=c[v],R=S.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function sb(i,e){function t(){let B=!1,Se=new At,se=null,Ee=new At(0,0,0,0);return{setMask:function(Ce){se!==Ce&&!B&&(i.colorMask(Ce,Ce,Ce,Ce),se=Ce)},setLocked:function(Ce){B=Ce},setClear:function(Ce,ue,We,ke,Ut){Ut===!0&&(Ce*=ke,ue*=ke,We*=ke),Se.set(Ce,ue,We,ke),Ee.equals(Se)===!1&&(i.clearColor(Ce,ue,We,ke),Ee.copy(Se))},reset:function(){B=!1,se=null,Ee.set(-1,0,0,0)}}}function n(){let B=!1,Se=!1,se=null,Ee=null,Ce=null;return{setReversed:function(ue){if(Se!==ue){let We=e.get("EXT_clip_control");ue?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Se=ue;let ke=Ce;Ce=null,this.setClear(ke)}},getReversed:function(){return Se},setTest:function(ue){ue?ee(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(ue){se!==ue&&!B&&(i.depthMask(ue),se=ue)},setFunc:function(ue){if(Se&&(ue=Om[ue]),Ee!==ue){switch(ue){case Nl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case Bl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case zl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=ue}},setLocked:function(ue){B=ue},setClear:function(ue){Ce!==ue&&(Ce=ue,Se&&(ue=1-ue),i.clearDepth(ue))},reset:function(){B=!1,se=null,Ee=null,Ce=null,Se=!1}}}function s(){let B=!1,Se=null,se=null,Ee=null,Ce=null,ue=null,We=null,ke=null,Ut=null;return{setTest:function(bt){B||(bt?ee(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(bt){Se!==bt&&!B&&(i.stencilMask(bt),Se=bt)},setFunc:function(bt,Kn,fi){(se!==bt||Ee!==Kn||Ce!==fi)&&(i.stencilFunc(bt,Kn,fi),se=bt,Ee=Kn,Ce=fi)},setOp:function(bt,Kn,fi){(ue!==bt||We!==Kn||ke!==fi)&&(i.stencilOp(bt,Kn,fi),ue=bt,We=Kn,ke=fi)},setLocked:function(bt){B=bt},setClear:function(bt){Ut!==bt&&(i.clearStencil(bt),Ut=bt)},reset:function(){B=!1,Se=null,se=null,Ee=null,Ce=null,ue=null,We=null,ke=null,Ut=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,x=null,M=null,y=null,b=null,S=null,T=null,v=new Ue(0,0,0),A=0,R=!1,L=null,P=null,z=null,F=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ce=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=ce>=1):Q.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=ce>=2);let ie=null,ae={},Be=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),at=new At().fromArray(Be),ot=new At().fromArray(ge);function mt(B,Se,se,Ee){let Ce=new Uint8Array(4),ue=i.createTexture();i.bindTexture(B,ue),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<se;We++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Se+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return ue}let te={};te[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Pr),fe(!1),ve(Lu),ee(i.CULL_FACE),de(Ci);function ee(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function be(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ye(B,Se){return d[B]!==Se?(i.bindFramebuffer(B,Se),d[B]=Se,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Se),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function Re(B,Se){let se=m,Ee=!1;if(B){se=f.get(Se),se===void 0&&(se=[],f.set(Se,se));let Ce=B.textures;if(se.length!==Ce.length||se[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,We=Ce.length;ue<We;ue++)se[ue]=i.COLOR_ATTACHMENT0+ue;se.length=Ce.length,Ee=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(se)}function Ze(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let yt={[nr]:i.FUNC_ADD,[im]:i.FUNC_SUBTRACT,[sm]:i.FUNC_REVERSE_SUBTRACT};yt[rm]=i.MIN,yt[om]=i.MAX;let oe={[am]:i.ZERO,[lm]:i.ONE,[cm]:i.SRC_COLOR,[Uu]:i.SRC_ALPHA,[mm]:i.SRC_ALPHA_SATURATE,[fm]:i.DST_COLOR,[um]:i.DST_ALPHA,[hm]:i.ONE_MINUS_SRC_COLOR,[Ou]:i.ONE_MINUS_SRC_ALPHA,[pm]:i.ONE_MINUS_DST_COLOR,[dm]:i.ONE_MINUS_DST_ALPHA,[gm]:i.CONSTANT_COLOR,[ym]:i.ONE_MINUS_CONSTANT_COLOR,[xm]:i.CONSTANT_ALPHA,[_m]:i.ONE_MINUS_CONSTANT_ALPHA};function de(B,Se,se,Ee,Ce,ue,We,ke,Ut,bt){if(B===Ci){g===!0&&(be(i.BLEND),g=!1);return}if(g===!1&&(ee(i.BLEND),g=!0),B!==nm){if(B!==p||bt!==R){if((x!==nr||b!==nr)&&(i.blendEquation(i.FUNC_ADD),x=nr,b=nr),bt)switch(B){case to:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Du:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",B);break}else switch(B){case to:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Du:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nu:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",B);break}M=null,y=null,S=null,T=null,v.set(0,0,0),A=0,p=B,R=bt}return}Ce=Ce||Se,ue=ue||se,We=We||Ee,(Se!==x||Ce!==b)&&(i.blendEquationSeparate(yt[Se],yt[Ce]),x=Se,b=Ce),(se!==M||Ee!==y||ue!==S||We!==T)&&(i.blendFuncSeparate(oe[se],oe[Ee],oe[ue],oe[We]),M=se,y=Ee,S=ue,T=We),(ke.equals(v)===!1||Ut!==A)&&(i.blendColor(ke.r,ke.g,ke.b,Ut),v.copy(ke),A=Ut),p=B,R=!1}function ye(B,Se){B.side===Sn?be(i.CULL_FACE):ee(i.CULL_FACE);let se=B.side===an;Se&&(se=!se),fe(se),B.blending===to&&B.transparent===!1?de(Ci):de(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ee=B.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ge(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function ve(B){B!==em?(ee(i.CULL_FACE),B!==P&&(B===Lu?i.cullFace(i.BACK):B===tm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),P=B}function Ve(B){B!==z&&(Z&&i.lineWidth(B),z=B)}function Ge(B,Se,se){B?(ee(i.POLYGON_OFFSET_FILL),(F!==Se||H!==se)&&(F=Se,H=se,o.getReversed()&&(Se=-Se),i.polygonOffset(Se,se))):be(i.POLYGON_OFFSET_FILL)}function Xe(B){B?ee(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function Je(B){B===void 0&&(B=i.TEXTURE0+Y-1),ie!==B&&(i.activeTexture(B),ie=B)}function N(B,Se,se){se===void 0&&(ie===null?se=i.TEXTURE0+Y-1:se=ie);let Ee=ae[se];Ee===void 0&&(Ee={type:void 0,texture:void 0},ae[se]=Ee),(Ee.type!==B||Ee.texture!==Se)&&(ie!==se&&(i.activeTexture(se),ie=se),i.bindTexture(B,Se||te[B]),Ee.type=B,Ee.texture=Se)}function xt(){let B=ae[ie];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function E(){try{i.texSubImage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function G(){try{i.texSubImage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function D(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function O(){try{i.texStorage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function j(){try{i.texStorage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function V(){try{i.texImage2D(...arguments)}catch(B){Ke("WebGLState:",B)}}function K(){try{i.texImage3D(...arguments)}catch(B){Ke("WebGLState:",B)}}function le(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function Me(B,Se){u[B]!==Se&&(i.pixelStorei(B,Se),u[B]=Se)}function me(B){at.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),at.copy(B))}function ne(B){ot.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ot.copy(B))}function pe(B,Se){let se=c.get(Se);se===void 0&&(se=new WeakMap,c.set(Se,se));let Ee=se.get(B);Ee===void 0&&(Ee=i.getUniformBlockIndex(Se,B.name),se.set(B,Ee))}function Ie(B,Se){let Ee=c.get(Se).get(B);l.get(Se)!==Ee&&(i.uniformBlockBinding(Se,Ee,B.__bindingPointIndex),l.set(Se,Ee))}function $e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ie=null,ae={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,x=null,M=null,y=null,b=null,S=null,T=null,v=new Ue(0,0,0),A=0,R=!1,L=null,P=null,z=null,F=null,H=null,at.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:be,bindFramebuffer:Ye,drawBuffers:Re,useProgram:Ze,setBlending:de,setMaterial:ye,setFlipSided:fe,setCullFace:ve,setLineWidth:Ve,setPolygonOffset:Ge,setScissorTest:Xe,activeTexture:Je,bindTexture:N,unbindTexture:xt,compressedTexImage2D:Qe,compressedTexImage3D:C,texImage2D:V,texImage3D:K,pixelStorei:Me,getParameter:le,updateUBOMapping:pe,uniformBlockBinding:Ie,texStorage2D:O,texStorage3D:j,texSubImage2D:E,texSubImage3D:G,compressedTexSubImage2D:q,compressedTexSubImage3D:D,scissor:me,viewport:ne,reset:$e}}function rb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,E){return m?new OffscreenCanvas(C,E):Fr("canvas")}function g(C,E,G){let q=1,D=Qe(C);if((D.width>G||D.height>G)&&(q=G/Math.max(D.width,D.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let O=Math.floor(q*D.width),j=Math.floor(q*D.height);d===void 0&&(d=_(O,j));let V=E?_(O,j):d;return V.width=O,V.height=j,V.getContext("2d").drawImage(C,0,0,O,j),ze("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+O+"x"+j+")."),V}else return"data"in C&&ze("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),C;return C}function p(C){return C.generateMipmaps}function x(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,E,G,q,D,O=!1){if(C!==null){if(i[C]!==void 0)return i[C];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j;q&&(j=e.get("EXT_texture_norm16"),j||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=E;if(E===i.RED&&(G===i.FLOAT&&(V=i.R32F),G===i.HALF_FLOAT&&(V=i.R16F),G===i.UNSIGNED_BYTE&&(V=i.R8),G===i.UNSIGNED_SHORT&&j&&(V=j.R16_EXT),G===i.SHORT&&j&&(V=j.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(V=i.R8UI),G===i.UNSIGNED_SHORT&&(V=i.R16UI),G===i.UNSIGNED_INT&&(V=i.R32UI),G===i.BYTE&&(V=i.R8I),G===i.SHORT&&(V=i.R16I),G===i.INT&&(V=i.R32I)),E===i.RG&&(G===i.FLOAT&&(V=i.RG32F),G===i.HALF_FLOAT&&(V=i.RG16F),G===i.UNSIGNED_BYTE&&(V=i.RG8),G===i.UNSIGNED_SHORT&&j&&(V=j.RG16_EXT),G===i.SHORT&&j&&(V=j.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(V=i.RG8UI),G===i.UNSIGNED_SHORT&&(V=i.RG16UI),G===i.UNSIGNED_INT&&(V=i.RG32UI),G===i.BYTE&&(V=i.RG8I),G===i.SHORT&&(V=i.RG16I),G===i.INT&&(V=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(V=i.RGB8UI),G===i.UNSIGNED_SHORT&&(V=i.RGB16UI),G===i.UNSIGNED_INT&&(V=i.RGB32UI),G===i.BYTE&&(V=i.RGB8I),G===i.SHORT&&(V=i.RGB16I),G===i.INT&&(V=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),G===i.UNSIGNED_INT&&(V=i.RGBA32UI),G===i.BYTE&&(V=i.RGBA8I),G===i.SHORT&&(V=i.RGBA16I),G===i.INT&&(V=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&j&&(V=j.RGB16_EXT),G===i.SHORT&&j&&(V=j.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),E===i.RGBA){let K=O?Ho:dt.getTransfer(D);G===i.FLOAT&&(V=i.RGBA32F),G===i.HALF_FLOAT&&(V=i.RGBA16F),G===i.UNSIGNED_BYTE&&(V=K===Et?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&j&&(V=j.RGBA16_EXT),G===i.SHORT&&j&&(V=j.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function b(C,E){let G;return C?E===null||E===ci||E===so?G=i.DEPTH24_STENCIL8:E===kn?G=i.DEPTH32F_STENCIL8:E===io&&(G=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ci||E===so?G=i.DEPTH_COMPONENT24:E===kn?G=i.DEPTH_COMPONENT32F:E===io&&(G=i.DEPTH_COMPONENT16),G}function S(C,E){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Yt&&C.minFilter!==Qt?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function T(C){let E=C.target;E.removeEventListener("dispose",T),A(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function v(C){let E=C.target;E.removeEventListener("dispose",v),L(E)}function A(C){let E=n.get(C);if(E.__webglInit===void 0)return;let G=C.source,q=f.get(G);if(q){let D=q[E.__cacheKey];D.usedTimes--,D.usedTimes===0&&R(C),Object.keys(q).length===0&&f.delete(G)}n.remove(C)}function R(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let G=C.source,q=f.get(G);delete q[E.__cacheKey],o.memory.textures--}function L(C){let E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let D=0;D<E.__webglFramebuffer[q].length;D++)i.deleteFramebuffer(E.__webglFramebuffer[q][D]);else i.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)i.deleteFramebuffer(E.__webglFramebuffer[q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=C.textures;for(let q=0,D=G.length;q<D;q++){let O=n.get(G[q]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(G[q])}n.remove(C)}let P=0;function z(){P=0}function F(){return P}function H(C){P=C}function Y(){let C=P;return C>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function Z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function ce(C,E){let G=n.get(C);if(C.isVideoTexture&&N(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let q=C.image;if(q===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{be(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function Q(C,E){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){be(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function ie(C,E){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){be(G,C,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function ae(C,E){let G=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&G.__version!==C.version){Ye(G,C,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Be={[gs]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Lr]:i.MIRRORED_REPEAT},ge={[Yt]:i.NEAREST,[gc]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},at={[Rm]:i.NEVER,[Dm]:i.ALWAYS,[Cm]:i.LESS,[nh]:i.LEQUAL,[Im]:i.EQUAL,[ih]:i.GEQUAL,[Pm]:i.GREATER,[Lm]:i.NOTEQUAL};function ot(C,E){if(E.type===kn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Qt||E.magFilter===no||E.magFilter===sr||E.magFilter===li||E.minFilter===Qt||E.minFilter===no||E.minFilter===sr||E.minFilter===li)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Be[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Be[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Be[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ge[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ge[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yt||E.minFilter!==sr&&E.minFilter!==li||E.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function mt(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",T));let q=E.source,D=f.get(q);D===void 0&&(D={},f.set(q,D));let O=Z(E);if(O!==C.__cacheKey){D[O]===void 0&&(D[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),D[O].usedTimes++;let j=D[C.__cacheKey];j!==void 0&&(D[C.__cacheKey].usedTimes--,j.usedTimes===0&&R(E)),C.__cacheKey=O,C.__webglTexture=D[O].texture}return G}function te(C,E,G){return Math.floor(Math.floor(C/G)/E)}function ee(C,E,G,q){let O=C.updateRanges;if(O.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,q,E.data);else{O.sort((Me,me)=>Me.start-me.start);let j=0;for(let Me=1;Me<O.length;Me++){let me=O[j],ne=O[Me],pe=me.start+me.count,Ie=te(ne.start,E.width,4),$e=te(me.start,E.width,4);ne.start<=pe+1&&Ie===$e&&te(ne.start+ne.count-1,E.width,4)===Ie?me.count=Math.max(me.count,ne.start+ne.count-me.start):(++j,O[j]=ne)}O.length=j+1;let V=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Me=0,me=O.length;Me<me;Me++){let ne=O[Me],pe=Math.floor(ne.start/4),Ie=Math.ceil(ne.count/4),$e=pe%E.width,B=Math.floor(pe/E.width),Se=Ie,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,$e),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,$e,B,Se,se,G,q,E.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,V),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function be(C,E,G){let q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=i.TEXTURE_3D);let D=mt(C,E),O=E.source;t.bindTexture(q,C.__webglTexture,i.TEXTURE0+G);let j=n.get(O);if(O.version!==j.__version||D===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let se=dt.getPrimaries(dt.workingColorSpace),Ee=E.colorSpace===Qi?null:dt.getPrimaries(E.colorSpace),Ce=E.colorSpace===Qi||se===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=g(E.image,!1,s.maxTextureSize);K=xt(E,K);let le=r.convert(E.format,E.colorSpace),Me=r.convert(E.type),me=y(E.internalFormat,le,Me,E.normalized,E.colorSpace,E.isVideoTexture);ot(q,E);let ne,pe=E.mipmaps,Ie=E.isVideoTexture!==!0,$e=j.__version===void 0||D===!0,B=O.dataReady,Se=S(E,K);if(E.isDepthTexture)me=b(E.format===ws,E.type),$e&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,me,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,me,K.width,K.height,0,le,Me,null));else if(E.isDataTexture)if(pe.length>0){Ie&&$e&&t.texStorage2D(i.TEXTURE_2D,Se,me,pe[0].width,pe[0].height);for(let se=0,Ee=pe.length;se<Ee;se++)ne=pe[se],Ie?B&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ne.width,ne.height,le,Me,ne.data):t.texImage2D(i.TEXTURE_2D,se,me,ne.width,ne.height,0,le,Me,ne.data);E.generateMipmaps=!1}else Ie?($e&&t.texStorage2D(i.TEXTURE_2D,Se,me,K.width,K.height),B&&ee(E,K,le,Me)):t.texImage2D(i.TEXTURE_2D,0,me,K.width,K.height,0,le,Me,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ie&&$e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,me,pe[0].width,pe[0].height,K.depth);for(let se=0,Ee=pe.length;se<Ee;se++)if(ne=pe[se],E.format!==zn)if(le!==null)if(Ie){if(B)if(E.layerUpdates.size>0){let Ce=ad(ne.width,ne.height,E.format,E.type);for(let ue of E.layerUpdates){let We=ne.data.subarray(ue*Ce/ne.data.BYTES_PER_ELEMENT,(ue+1)*Ce/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ue,ne.width,ne.height,1,le,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ne.width,ne.height,K.depth,le,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,me,ne.width,ne.height,K.depth,0,ne.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,ne.width,ne.height,K.depth,le,Me,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,me,ne.width,ne.height,K.depth,0,le,Me,ne.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ie&&$e&&t.texStorage2D(i.TEXTURE_2D,Se,me,pe[0].width,pe[0].height);for(let se=0,Ee=pe.length;se<Ee;se++)ne=pe[se],E.format!==zn?le!==null?Ie?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,ne.width,ne.height,le,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,se,me,ne.width,ne.height,0,ne.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?B&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ne.width,ne.height,le,Me,ne.data):t.texImage2D(i.TEXTURE_2D,se,me,ne.width,ne.height,0,le,Me,ne.data)}else if(E.isDataArrayTexture)if(Ie){if($e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,me,K.width,K.height,K.depth),B)if(E.layerUpdates.size>0){let se=ad(K.width,K.height,E.format,E.type);for(let Ee of E.layerUpdates){let Ce=K.data.subarray(Ee*se/K.data.BYTES_PER_ELEMENT,(Ee+1)*se/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,K.width,K.height,1,le,Me,Ce)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,le,Me,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,K.width,K.height,K.depth,0,le,Me,K.data);else if(E.isData3DTexture)Ie?($e&&t.texStorage3D(i.TEXTURE_3D,Se,me,K.width,K.height,K.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,le,Me,K.data)):t.texImage3D(i.TEXTURE_3D,0,me,K.width,K.height,K.depth,0,le,Me,K.data);else if(E.isFramebufferTexture){if($e)if(Ie)t.texStorage2D(i.TEXTURE_2D,Se,me,K.width,K.height);else{let se=K.width,Ee=K.height;for(let Ce=0;Ce<Se;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,me,se,Ee,0,le,Me,null),se>>=1,Ee>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),K.parentNode!==se){se.appendChild(K),u.add(E),se.onpaint=Ee=>{let Ce=Ee.changedElements;for(let ue of u)Ce.includes(ue.image)&&(ue.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let Ce=i.RGBA,ue=i.RGBA,We=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ce,ue,We,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(Ie&&$e){let se=Qe(pe[0]);t.texStorage2D(i.TEXTURE_2D,Se,me,se.width,se.height)}for(let se=0,Ee=pe.length;se<Ee;se++)ne=pe[se],Ie?B&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,le,Me,ne):t.texImage2D(i.TEXTURE_2D,se,me,le,Me,ne);E.generateMipmaps=!1}else if(Ie){if($e){let se=Qe(K);t.texStorage2D(i.TEXTURE_2D,Se,me,se.width,se.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,Me,K)}else t.texImage2D(i.TEXTURE_2D,0,me,le,Me,K);p(E)&&x(q),j.__version=O.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ye(C,E,G){if(E.image.length!==6)return;let q=mt(C,E),D=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let O=n.get(D);if(D.version!==O.__version||q===!0){t.activeTexture(i.TEXTURE0+G);let j=dt.getPrimaries(dt.workingColorSpace),V=E.colorSpace===Qi?null:dt.getPrimaries(E.colorSpace),K=E.colorSpace===Qi||j===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let le=E.isCompressedTexture||E.image[0].isCompressedTexture,Me=E.image[0]&&E.image[0].isDataTexture,me=[];for(let ue=0;ue<6;ue++)!le&&!Me?me[ue]=g(E.image[ue],!0,s.maxCubemapSize):me[ue]=Me?E.image[ue].image:E.image[ue],me[ue]=xt(E,me[ue]);let ne=me[0],pe=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),$e=y(E.internalFormat,pe,Ie,E.normalized,E.colorSpace),B=E.isVideoTexture!==!0,Se=O.__version===void 0||q===!0,se=D.dataReady,Ee=S(E,ne);ot(i.TEXTURE_CUBE_MAP,E);let Ce;if(le){B&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,$e,ne.width,ne.height);for(let ue=0;ue<6;ue++){Ce=me[ue].mipmaps;for(let We=0;We<Ce.length;We++){let ke=Ce[We];E.format!==zn?pe!==null?B?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,0,0,ke.width,ke.height,pe,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,$e,ke.width,ke.height,0,ke.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,0,0,ke.width,ke.height,pe,Ie,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We,$e,ke.width,ke.height,0,pe,Ie,ke.data)}}}else{if(Ce=E.mipmaps,B&&Se){Ce.length>0&&Ee++;let ue=Qe(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,$e,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Me){B?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,me[ue].width,me[ue].height,pe,Ie,me[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,$e,me[ue].width,me[ue].height,0,pe,Ie,me[ue].data);for(let We=0;We<Ce.length;We++){let Ut=Ce[We].image[ue].image;B?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,0,0,Ut.width,Ut.height,pe,Ie,Ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,$e,Ut.width,Ut.height,0,pe,Ie,Ut.data)}}else{B?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,pe,Ie,me[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,$e,pe,Ie,me[ue]);for(let We=0;We<Ce.length;We++){let ke=Ce[We];B?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,0,0,pe,Ie,ke.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,We+1,$e,pe,Ie,ke.image[ue])}}}p(E)&&x(i.TEXTURE_CUBE_MAP),O.__version=D.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Re(C,E,G,q,D,O){let j=r.convert(G.format,G.colorSpace),V=r.convert(G.type),K=y(G.internalFormat,j,V,G.normalized,G.colorSpace),le=n.get(E),Me=n.get(G);if(Me.__renderTarget=E,!le.__hasExternalTextures){let me=Math.max(1,E.width>>O),ne=Math.max(1,E.height>>O);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,O,K,me,ne,E.depth,0,j,V,null):t.texImage2D(D,O,K,me,ne,0,j,V,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Je(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,D,Me.__webglTexture,0,Xe(E)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,D,Me.__webglTexture,O),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(C,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let q=E.depthTexture,D=q&&q.isDepthTexture?q.type:null,O=b(E.stencilBuffer,D),j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Je(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(E),O,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(E),O,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,O,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,C)}else{let q=E.textures;for(let D=0;D<q.length;D++){let O=q[D],j=r.convert(O.format,O.colorSpace),V=r.convert(O.type),K=y(O.internalFormat,j,V,O.normalized,O.colorSpace);Je(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(E),K,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(C,E,G){let q=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=n.get(E.depthTexture);if(D.__renderTarget=E,(!D.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),q){if(D.__webglInit===void 0&&(D.__webglInit=!0,E.depthTexture.addEventListener("dispose",T)),D.__webglTexture===void 0){D.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),ot(i.TEXTURE_CUBE_MAP,E.depthTexture);let le=r.convert(E.depthTexture.format),Me=r.convert(E.depthTexture.type),me;E.depthTexture.format===Mi?me=i.DEPTH_COMPONENT24:E.depthTexture.format===ws&&(me=i.DEPTH24_STENCIL8);for(let ne=0;ne<6;ne++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,me,E.width,E.height,0,le,Me,null)}}else ce(E.depthTexture,0);let O=D.__webglTexture,j=Xe(E),V=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,K=E.depthTexture.format===ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Mi)Je(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,V,O,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,K,V,O,0);else if(E.depthTexture.format===ws)Je(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,V,O,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,K,V,O,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(C){let E=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){let D=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",D)};q.addEventListener("dispose",D),E.__depthDisposeCallback=D}E.__boundDepthTexture=q}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let q=0;q<6;q++)yt(E.__webglFramebuffer[q],C,q);else{let q=C.texture.mipmaps;q&&q.length>0?yt(E.__webglFramebuffer[0],C,0):yt(E.__webglFramebuffer,C,0)}else if(G){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=i.createRenderbuffer(),Ze(E.__webglDepthbuffer[q],C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=E.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,O)}}else{let q=C.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ze(E.__webglDepthbuffer,C,!1);else{let D=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,O)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(C,E,G){let q=n.get(C);E!==void 0&&Re(q.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&oe(C)}function ye(C){let E=C.texture,G=n.get(C),q=n.get(E);C.addEventListener("dispose",v);let D=C.textures,O=C.isWebGLCubeRenderTarget===!0,j=D.length>1;if(j||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=E.version,o.memory.textures++),O){G.__webglFramebuffer=[];for(let V=0;V<6;V++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[V]=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[V][K]=i.createFramebuffer()}else G.__webglFramebuffer[V]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let V=0;V<E.mipmaps.length;V++)G.__webglFramebuffer[V]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(j)for(let V=0,K=D.length;V<K;V++){let le=n.get(D[V]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Je(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let V=0;V<D.length;V++){let K=D[V];G.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[V]);let le=r.convert(K.format,K.colorSpace),Me=r.convert(K.type),me=y(K.internalFormat,le,Me,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),ne=Xe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,me,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,G.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ot(i.TEXTURE_CUBE_MAP,E);for(let V=0;V<6;V++)if(E.mipmaps&&E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Re(G.__webglFramebuffer[V][K],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,K);else Re(G.__webglFramebuffer[V],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);p(E)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(j){for(let V=0,K=D.length;V<K;V++){let le=D[V],Me=n.get(le),me=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(me=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Me.__webglTexture),ot(me,le),Re(G.__webglFramebuffer,C,le,i.COLOR_ATTACHMENT0+V,me,0),p(le)&&x(me)}t.unbindTexture()}else{let V=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(V=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,q.__webglTexture),ot(V,E),E.mipmaps&&E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Re(G.__webglFramebuffer[K],C,E,i.COLOR_ATTACHMENT0,V,K);else Re(G.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,V,0);p(E)&&x(V),t.unbindTexture()}C.depthBuffer&&oe(C)}function fe(C){let E=C.textures;for(let G=0,q=E.length;G<q;G++){let D=E[G];if(p(D)){let O=M(C),j=n.get(D).__webglTexture;t.bindTexture(O,j),x(O),t.unbindTexture()}}}let ve=[],Ve=[];function Ge(C){if(C.samples>0){if(Je(C)===!1){let E=C.textures,G=C.width,q=C.height,D=i.COLOR_BUFFER_BIT,O=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(C),V=E.length>1;if(V)for(let le=0;le<E.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer);let K=C.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let le=0;le<E.length;le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[le]);let Me=n.get(E[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,G,q,0,0,G,q,D,i.NEAREST),l===!0&&(ve.length=0,Ve.length=0,ve.push(i.COLOR_ATTACHMENT0+le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(ve.push(O),Ve.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let le=0;le<E.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,j.__webglColorRenderbuffer[le]);let Me=n.get(E[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Xe(C){return Math.min(s.maxSamples,C.samples)}function Je(C){let E=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function N(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function xt(C,E){let G=C.colorSpace,q=C.format,D=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Mn&&G!==Qi&&(dt.getTransfer(G)===Et?(q!==zn||D!==Pn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",G)),E}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=z,this.getTextureUnits=F,this.setTextureUnits=H,this.setTexture2D=ce,this.setTexture2DArray=Q,this.setTexture3D=ie,this.setTextureCube=ae,this.rebindTextures=de,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ob(i,e){function t(n,s=Qi){let r,o=dt.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qu)return i.BYTE;if(n===Yu)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===yc)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===Ju)return i.ALPHA;if(n===ju)return i.RGB;if(n===zn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Ea||n===wa||n===Ta||n===Aa)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===wc||n===Tc||n===Ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Ra||n===Dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Cc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pc)return r.COMPRESSED_R11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fc||n===Nc||n===Uc||n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===$c||n===Xc||n===qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===Zc||n===Kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yc)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===jc||n===Ca||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ab=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:ab,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ad=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Td,p={},x=t.getContextAttributes(),M=null,y=null,b=[],S=[],T=new he,v=null,A=null,R=new Kt;R.viewport=new At;let L=new Kt;L.viewport=new At;let P=[R,L],z=new cc,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ee=b[te];return ee===void 0&&(ee=new Br,b[te]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(te){let ee=b[te];return ee===void 0&&(ee=new Br,b[te]=ee),ee.getGripSpace()},this.getHand=function(te){let ee=b[te];return ee===void 0&&(ee=new Br,b[te]=ee),ee.getHandSpace()};function Y(te){let ee=S.indexOf(te.inputSource);if(ee===-1)return;let be=b[ee];be!==void 0&&(be.update(te.inputSource,te.frame,c||o),be.dispatchEvent({type:te.type,data:te.inputSource}))}function Z(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ce);for(let te=0;te<b.length;te++){let ee=S[te];ee!==null&&(S[te]=null,b[te].disconnect(ee))}F=null,H=null,g.reset();for(let te in p)delete p[te];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,mt.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(T.width,T.height,!1),A!==null){let te=A.camera;te.fov=A.fov,te.zoom=A.zoom,te.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ce),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ye=null,Re=null;x.depth&&(Re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=x.stencil?ws:Mi,Ye=x.stencil?so:ci);let Ze={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ze),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Tn(d.textureWidth,d.textureHeight,{format:zn,type:Pn,depthTexture:new _s(d.textureWidth,d.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let be={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Tn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),mt.setContext(s),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(te){for(let ee=0;ee<te.removed.length;ee++){let be=te.removed[ee],Ye=S.indexOf(be);Ye>=0&&(S[Ye]=null,b[Ye].disconnect(be))}for(let ee=0;ee<te.added.length;ee++){let be=te.added[ee],Ye=S.indexOf(be);if(Ye===-1){for(let Ze=0;Ze<b.length;Ze++)if(Ze>=S.length){S.push(be),Ye=Ze;break}else if(S[Ze]===null){S[Ze]=be,Ye=Ze;break}if(Ye===-1)break}let Re=b[Ye];Re&&Re.connect(be)}}let Q=new I,ie=new I;function ae(te,ee,be){Q.setFromMatrixPosition(ee.matrixWorld),ie.setFromMatrixPosition(be.matrixWorld);let Ye=Q.distanceTo(ie),Re=ee.projectionMatrix.elements,Ze=be.projectionMatrix.elements,yt=Re[14]/(Re[10]-1),oe=Re[14]/(Re[10]+1),de=(Re[9]+1)/Re[5],ye=(Re[9]-1)/Re[5],fe=(Re[8]-1)/Re[0],ve=(Ze[8]+1)/Ze[0],Ve=yt*fe,Ge=yt*ve,Xe=Ye/(-fe+ve),Je=Xe*-fe;if(ee.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Je),te.translateZ(Xe),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Re[10]===-1)te.projectionMatrix.copy(ee.projectionMatrix),te.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let N=yt+Xe,xt=oe+Xe,Qe=Ve-Je,C=Ge+(Ye-Je),E=de*oe/xt*N,G=ye*oe/xt*N;te.projectionMatrix.makePerspective(Qe,C,E,G,N,xt),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function Be(te,ee){ee===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ee.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ee=te.near,be=te.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(be=g.depthFar)),z.near=L.near=R.near=ee,z.far=L.far=R.far=be,(F!==z.near||H!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),F=z.near,H=z.far),z.layers.mask=te.layers.mask|6,R.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let Ye=te.parent,Re=z.cameras;Be(z,Ye);for(let Ze=0;Ze<Re.length;Ze++)Be(Re[Ze],Ye);Re.length===2?ae(z,R,L):z.projectionMatrix.copy(R.projectionMatrix),A===null&&te.isPerspectiveCamera&&(A={camera:te,fov:te.fov,zoom:te.zoom}),ge(te,z,Ye)};function ge(te,ee,be){be===null?te.matrix.copy(ee.matrixWorld):(te.matrix.copy(be.matrixWorld),te.matrix.invert(),te.matrix.multiply(ee.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ee.projectionMatrix),te.projectionMatrixInverse.copy(ee.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=qs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(te){return p[te]};let at=null;function ot(te,ee){if(h=ee.getViewerPose(c||o),m=ee,h!==null){let be=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ye=!1;be.length!==z.cameras.length&&(z.cameras.length=0,Ye=!0);for(let oe=0;oe<be.length;oe++){let de=be[oe],ye=null;if(f!==null)ye=f.getViewport(de);else{let ve=u.getViewSubImage(d,de);ye=ve.viewport,oe===0&&(e.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(y))}let fe=P[oe];fe===void 0&&(fe=new Kt,fe.layers.enable(oe),fe.viewport=new At,P[oe]=fe),fe.matrix.fromArray(de.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(de.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(ye.x,ye.y,ye.width,ye.height),oe===0&&(z.matrix.copy(fe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ye===!0&&z.cameras.push(fe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let oe=u.getDepthInformation(be[0]);oe&&oe.isValid&&oe.texture&&g.init(oe,s.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let oe=0;oe<be.length;oe++){let de=be[oe].camera;if(de){let ye=p[de];ye||(ye=new ea,p[de]=ye);let fe=u.getCameraImage(de);ye.sourceTexture=fe}}}}for(let be=0;be<b.length;be++){let Ye=S[be],Re=b[be];Ye!==null&&Re!==void 0&&Re.update(Ye,ee,c||o)}at&&at(te,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),m=null}let mt=new f0;mt.setAnimationLoop(ot),this.setAnimationLoop=function(te){at=te},this.dispose=function(){}}},cb=new it,_0=new et;_0.set(-1,0,0,0,1,0,0,0,1);function hb(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,sd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===an&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===an&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),M=x.envMap,y=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ub(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let S=b.program;n.uniformBlockBinding(y,S)}function c(y,b){let S=s[y.id];S===void 0&&(g(y),S=h(y),s[y.id]=S,y.addEventListener("dispose",x));let T=b.program;n.updateUBOMapping(y,T);let v=e.render.frame;r[y.id]!==v&&(d(y),r[y.id]=v)}function h(y){let b=u();y.__bindingPointIndex=b;let S=i.createBuffer(),T=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,S),S}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let b=s[y.id],S=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,A=S.length;v<A;v++){let R=S[v];if(Array.isArray(R))for(let L=0,P=R.length;L<P;L++)f(R[L],v,L,T);else f(R,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,b,S,T){if(_(y,b,S,T)===!0){let v=y.__offset,A=y.value;if(Array.isArray(A)){let R=0;for(let L=0;L<A.length;L++){let P=A[L],z=p(P);m(P,y.__data,R),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(R+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function m(y,b,S){typeof y=="number"||typeof y=="boolean"?b[0]=y:y.isMatrix3?(b[0]=y.elements[0],b[1]=y.elements[1],b[2]=y.elements[2],b[3]=0,b[4]=y.elements[3],b[5]=y.elements[4],b[6]=y.elements[5],b[7]=0,b[8]=y.elements[6],b[9]=y.elements[7],b[10]=y.elements[8],b[11]=0):ArrayBuffer.isView(y)?b.set(new y.constructor(y.buffer,y.byteOffset,b.length)):y.toArray(b,S)}function _(y,b,S,T){let v=y.value,A=b+"_"+S;if(T[A]===void 0)return typeof v=="number"||typeof v=="boolean"?T[A]=v:ArrayBuffer.isView(v)?T[A]=v.slice():T[A]=v.clone(),!0;{let R=T[A];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return T[A]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(y){let b=y.uniforms,S=0,T=16;for(let A=0,R=b.length;A<R;A++){let L=Array.isArray(b[A])?b[A]:[b[A]];for(let P=0,z=L.length;P<z;P++){let F=L[P],H=Array.isArray(F.value)?F.value:[F.value];for(let Y=0,Z=H.length;Y<Z;Y++){let ce=H[Y],Q=p(ce),ie=S%T,ae=ie%Q.boundary,Be=ie+ae;S+=ae,Be!==0&&T-Be<Q.storage&&(S+=T-Be),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=S,S+=Q.storage}}}let v=S%T;return v>0&&(S+=T-v),y.__size=S,y.__cache={},this}function p(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),b}function x(y){let b=y.target;b.removeEventListener("dispose",x);let S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function M(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:M}}var db=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function fb(){return Ii===null&&(Ii=new Gr(db,16,16,Ts,hi),Ii.name="DFG_LUT",Ii.minFilter=Qt,Ii.magFilter=Qt,Ii.wrapS=Vn,Ii.wrapT=Vn,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var ho=class{constructor(e={}){let{canvas:t=Fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,g=new Set([Sc,bc,Mc]),p=new Set([Pn,ci,io,so,xc,_c]),x=new Uint32Array(4),M=new Int32Array(4),y=new I,b=null,S=null,T=[],v=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,P=null,z=null,F=null,H=null;this._outputColorSpace=kt;let Y=0,Z=0,ce=null,Q=-1,ie=null,ae=new At,Be=new At,ge=null,at=new Ue(0),ot=0,mt=t.width,te=t.height,ee=1,be=null,Ye=null,Re=new At(0,0,mt,te),Ze=new At(0,0,mt,te),yt=!1,oe=new Vr,de=!1,ye=!1,fe=new it,ve=new I,Ve=new At,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Je(){return ce===null?ee:1}let N=n;function xt(w,k){return t.getContext(w,k)}let Qe,C,E,G,q,D,O,j,V,K,le,Me,me,ne,pe,Ie,$e,B,Se,se,Ee,Ce,ue;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ut,!1),t.addEventListener("webglcontextrestored",bt,!1),t.addEventListener("webglcontextcreationerror",Kn,!1),N===null){let k="webgl2";if(N=xt(k,w),N===null)throw xt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(w){throw t.removeEventListener("webglcontextlost",Ut,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",Kn,!1),Ke("WebGLRenderer: "+w.message),w}function We(){Qe=new vM(N),Qe.init(),Ee=new ob(N,Qe),C=new hM(N,Qe,e,Ee),E=new sb(N,Qe),C.reversedDepthBuffer&&d&&E.buffers.depth.setReversed(!0),z=N.createFramebuffer(),F=N.createFramebuffer(),H=N.createFramebuffer(),G=new SM(N),q=new W1,D=new rb(N,Qe,E,q,C,Ee,G),O=new _M(R),j=new wx(N),Ce=new lM(N,j),V=new MM(N,j,G,Ce),K=new wM(N,V,j,Ce,G),B=new EM(N,C,D),pe=new uM(q),le=new V1(R,O,Qe,C,Ce,pe),Me=new hb(R,q),me=new X1,ne=new j1(Qe),$e=new aM(R,O,E,K,m,l),Ie=new ib(R,K,C),ue=new ub(N,G,C,E),Se=new cM(N,Qe,G),se=new bM(N,Qe,G),G.programs=le.programs,R.capabilities=C,R.extensions=Qe,R.properties=q,R.renderLists=me,R.shadowMap=Ie,R.state=E,R.info=G}_!==Pn&&(A=new AM(_,t.width,t.height,a,s,r));let ke=new Ad(R,N);this.xr=ke,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(w){w!==void 0&&(ee=w,this.setSize(mt,te,!1))},this.getSize=function(w){return w.set(mt,te)},this.setSize=function(w,k,J=!0){if(ke.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=w,te=k,t.width=Math.floor(w*ee),t.height=Math.floor(k*ee),J===!0&&(t.style.width=w+"px",t.style.height=k+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(mt*ee,te*ee).floor()},this.setDrawingBufferSize=function(w,k,J){mt=w,te=k,ee=J,t.width=Math.floor(w*J),t.height=Math.floor(k*J),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(_===Pn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ae)},this.getViewport=function(w){return w.copy(Re)},this.setViewport=function(w,k,J,$){w.isVector4?Re.set(w.x,w.y,w.z,w.w):Re.set(w,k,J,$),E.viewport(ae.copy(Re).multiplyScalar(ee).round())},this.getScissor=function(w){return w.copy(Ze)},this.setScissor=function(w,k,J,$){w.isVector4?Ze.set(w.x,w.y,w.z,w.w):Ze.set(w,k,J,$),E.scissor(Be.copy(Ze).multiplyScalar(ee).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(w){E.setScissorTest(yt=w)},this.setOpaqueSort=function(w){be=w},this.setTransparentSort=function(w){Ye=w},this.getClearColor=function(w){return w.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,J=!0){let $=0;if(w){let X=!1;if(ce!==null){let Ae=ce.texture.format;X=g.has(Ae)}if(X){let Ae=ce.texture.type,Le=p.has(Ae),Te=$e.getClearColor(),Fe=$e.getClearAlpha(),He=Te.r,lt=Te.g,pt=Te.b;Le?(x[0]=He,x[1]=lt,x[2]=pt,x[3]=Fe,N.clearBufferuiv(N.COLOR,0,x)):(M[0]=He,M[1]=lt,M[2]=pt,M[3]=Fe,N.clearBufferiv(N.COLOR,0,M))}else $|=N.COLOR_BUFFER_BIT}k&&($|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ut,!1),t.removeEventListener("webglcontextrestored",bt,!1),t.removeEventListener("webglcontextcreationerror",Kn,!1),$e.dispose(),me.dispose(),ne.dispose(),q.dispose(),O.dispose(),K.dispose(),Ce.dispose(),ue.dispose(),le.dispose(),ke.dispose(),ke.removeEventListener("sessionstart",Ef),ke.removeEventListener("sessionend",wf),Ds.stop()};function Ut(w){w.preventDefault(),Go("WebGLRenderer: Context Lost."),L=!0}function bt(){Go("WebGLRenderer: Context Restored."),L=!1;let w=G.autoReset,k=Ie.enabled,J=Ie.autoUpdate,$=Ie.needsUpdate,X=Ie.type;We(),G.autoReset=w,Ie.enabled=k,Ie.autoUpdate=J,Ie.needsUpdate=$,Ie.type=X}function Kn(w){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function fi(w){let k=w.target;k.removeEventListener("dispose",fi),Eg(k)}function Eg(w){wg(w),q.remove(w)}function wg(w){let k=q.get(w).programs;k!==void 0&&(k.forEach(function(J){le.releaseProgram(J)}),w.isShaderMaterial&&le.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,J,$,X,Ae){k===null&&(k=Ge);let Le=X.isMesh&&X.matrixWorld.determinantAffine()<0,Te=Rg(w,k,J,$,X);E.setMaterial($,Le);let Fe=J.index,He=1;if($.wireframe===!0){if(Fe=V.getWireframeAttribute(J),Fe===void 0)return;He=2}let lt=J.drawRange,pt=J.attributes.position,Ne=lt.start*He,St=(lt.start+lt.count)*He;Ae!==null&&(Ne=Math.max(Ne,Ae.start*He),St=Math.min(St,(Ae.start+Ae.count)*He)),Fe!==null?(Ne=Math.max(Ne,0),St=Math.min(St,Fe.count)):pt!=null&&(Ne=Math.max(Ne,0),St=Math.min(St,pt.count));let tn=St-Ne;if(tn<0||tn===1/0)return;Ce.setup(X,$,Te,J,Fe);let Bt,Ft=Se;if(Fe!==null&&(Bt=j.get(Fe),Ft=se,Ft.setIndex(Bt)),X.isMesh)$.wireframe===!0?(E.setLineWidth($.wireframeLinewidth*Je()),Ft.setMode(N.LINES)):Ft.setMode(N.TRIANGLES);else if(X.isLine){let pn=$.linewidth;pn===void 0&&(pn=1),E.setLineWidth(pn*Je()),X.isLineSegments?Ft.setMode(N.LINES):X.isLineLoop?Ft.setMode(N.LINE_LOOP):Ft.setMode(N.LINE_STRIP)}else X.isPoints?Ft.setMode(N.POINTS):X.isSprite&&Ft.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let pn=X._multiDrawStarts,Pe=X._multiDrawCounts,xn=X._multiDrawCount,_t=Fe?j.get(Fe).bytesPerElement:1,Hn=q.get($).currentProgram.getUniforms();for(let pi=0;pi<xn;pi++)Hn.setValue(N,"_gl_DrawID",pi),Ft.render(pn[pi]/_t,Pe[pi])}else if(X.isInstancedMesh)Ft.renderInstances(Ne,tn,X.count);else if(J.isInstancedBufferGeometry){let pn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pe=Math.min(J.instanceCount,pn);Ft.renderInstances(Ne,tn,Pe)}else Ft.render(Ne,tn)};function Sf(w,k,J,$){P!==null&&w.isNodeMaterial&&P.setObject($,w),de===!0&&pe.setState(w,J,!1),w.transparent===!0&&w.side===Sn&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,Ha(w,k,$),w.side=Ri,w.needsUpdate=!0,Ha(w,k,$),w.side=Sn):Ha(w,k,$)}this.compile=function(w,k,J=null){J===null&&(J=w),P!==null&&P.renderStart(w,k,J),S=ne.get(J),S.init(k),v.push(S),J.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),w!==J&&w.traverseVisible(function(X){X.isLight&&X.layers.test(k.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),ye=this.localClippingEnabled,de=pe.init(this.clippingPlanes,ye),de===!0&&pe.setGlobalState(this.clippingPlanes,k),P!==null&&Ie.render(S.state.shadowsArray,J,k);let $=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ae=X.material;if(Ae)if(Array.isArray(Ae))for(let Le=0;Le<Ae.length;Le++){let Te=Ae[Le];Sf(Te,J,k,X),$.add(Te)}else Sf(Ae,J,k,X),$.add(Ae)}),S=v.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(w,k,J=null){let $=this.compile(w,k,J);return new Promise(X=>{function Ae(){if($.forEach(function(Le){let Fe=q.get(Le).currentProgram;(Fe===void 0||Fe.isReady())&&$.delete(Le)}),$.size===0){X(w);return}setTimeout(Ae,10)}Qe.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ph=null;function Tg(w){Ph&&Ph(w)}function Ef(){Ds.stop()}function wf(){Ds.start()}let Ds=new f0;Ds.setAnimationLoop(Tg),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(w){Ph=w,ke.setAnimationLoop(w),w===null?Ds.stop():Ds.start()},ke.addEventListener("sessionstart",Ef),ke.addEventListener("sessionend",wf),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(w,k);let J=ke.enabled===!0&&ke.isPresenting===!0,$=A!==null&&(ce===null||J)&&A.begin(R,ce);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ke.enabled===!0&&ke.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ke.cameraAutoUpdate===!0&&ke.updateCamera(k),k=ke.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,k,ce),S=ne.get(w,v.length),S.init(k),S.state.textureUnits=D.getTextureUnits(),v.push(S),fe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),oe.setFromProjectionMatrix(fe,ri,k.reversedDepth),ye=this.localClippingEnabled,de=pe.init(this.clippingPlanes,ye),b=me.get(w,T.length),b.init(),T.push(b),ke.enabled===!0&&ke.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&Lh(Le,k,-1/0,R.sortObjects)}Lh(w,k,0,R.sortObjects),b.finish(),P!==null&&P.updateLights(S.state.lightsArray),R.sortObjects===!0&&b.sort(be,Ye),Xe=ke.enabled===!1||ke.isPresenting===!1||ke.hasDepthSensing()===!1,Xe&&$e.addToRenderList(b,w),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),de===!0&&pe.beginShadows();let X=S.state.shadowsArray;if(Ie.render(X,w,k),de===!0&&pe.endShadows(),($&&A.hasRenderPass())===!1){let Le=b.opaque,Te=b.transmissive;if(S.setupLights(),k.isArrayCamera){let Fe=k.cameras;if(Te.length>0)for(let He=0,lt=Fe.length;He<lt;He++){let pt=Fe[He];Af(Le,Te,w,pt)}Xe&&$e.render(w);for(let He=0,lt=Fe.length;He<lt;He++){let pt=Fe[He];Tf(b,w,pt,pt.viewport)}}else Te.length>0&&Af(Le,Te,w,k),Xe&&$e.render(w),Tf(b,w,k)}ce!==null&&Z===0&&(D.updateMultisampleRenderTarget(ce),D.updateRenderTargetMipmap(ce)),$&&A.end(R),w.isScene===!0&&w.onAfterRender(R,w,k),Ce.resetDefaultState(),Q=-1,ie=null,v.pop(),v.length>0?(S=v[v.length-1],D.setTextureUnits(S.state.textureUnits),de===!0&&pe.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,T.pop(),T.length>0?b=T[T.length-1]:b=null,P!==null&&P.renderEnd()};function Lh(w,k,J,$){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLightProbeGrid)S.pushLightProbeGrid(w);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(oe)){$&&Ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(fe);let Le=K.update(w),Te=w.material;Te.visible&&b.push(w,Le,Te,J,Ve.z,null,k)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||w.intersectsFrustum(oe))){let Le=K.update(w),Te=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ve.copy(w.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ve.copy(Le.boundingSphere.center)),Ve.applyMatrix4(w.matrixWorld).applyMatrix4(fe)),Array.isArray(Te)){let Fe=Le.groups;for(let He=0,lt=Fe.length;He<lt;He++){let pt=Fe[He],Ne=Te[pt.materialIndex];Ne&&Ne.visible&&b.push(w,Le,Ne,J,Ve.z,pt,k)}}else Te.visible&&b.push(w,Le,Te,J,Ve.z,null,k)}}let Ae=w.children;for(let Le=0,Te=Ae.length;Le<Te;Le++)Lh(Ae[Le],k,J,$)}function Tf(w,k,J,$){let{opaque:X,transmissive:Ae,transparent:Le}=w;S.setupLightsView(J),de===!0&&pe.setGlobalState(R.clippingPlanes,J),$&&E.viewport(ae.copy($)),X.length>0&&za(X,k,J),Ae.length>0&&za(Ae,k,J),Le.length>0&&za(Le,k,J),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function Af(w,k,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Ne=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Tn(1,1,{generateMipmaps:!0,type:Ne?hi:Pn,minFilter:li,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[$.id],Le=$.viewport||ae;Ae.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),Fe=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(at),ot=R.getClearAlpha(),ot<1&&R.setClearColor(16777215,.5),R.clear(),Xe&&$e.render(J);let lt=R.toneMapping;R.toneMapping=ai;let pt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),de===!0&&pe.setGlobalState(R.clippingPlanes,$),za(w,J,$),D.updateMultisampleRenderTarget(Ae),D.updateRenderTargetMipmap(Ae),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let St=0,tn=k.length;St<tn;St++){let Bt=k[St],{object:Ft,geometry:pn,material:Pe,group:xn}=Bt;if(Pe.side===Sn&&Ft.layers.test($.layers)){let _t=Pe.side;Pe.side=an,Pe.needsUpdate=!0,Rf(Ft,J,$,pn,Pe,xn),Pe.side=_t,Pe.needsUpdate=!0,Ne=!0}}Ne===!0&&(D.updateMultisampleRenderTarget(Ae),D.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Te,Fe,He),R.setClearColor(at,ot),pt!==void 0&&($.viewport=pt),R.toneMapping=lt}function za(w,k,J){let $=k.isScene===!0?k.overrideMaterial:null;for(let X=0,Ae=w.length;X<Ae;X++){let Le=w[X],{object:Te,geometry:Fe,group:He}=Le,lt=Le.material;lt.allowOverride===!0&&$!==null&&(lt=$),Te.layers.test(J.layers)&&Rf(Te,k,J,Fe,lt,He)}}function Rf(w,k,J,$,X,Ae){P!==null&&X.isNodeMaterial&&P.setObject(w,X),w.onBeforeRender(R,k,J,$,X,Ae),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(R,k,J,$,w,Ae),X.transparent===!0&&X.side===Sn&&X.forceSinglePass===!1?(X.side=an,X.needsUpdate=!0,R.renderBufferDirect(J,k,$,X,w,Ae),X.side=Ri,X.needsUpdate=!0,R.renderBufferDirect(J,k,$,X,w,Ae),X.side=Sn):R.renderBufferDirect(J,k,$,X,w,Ae),w.onAfterRender(R,k,J,$,X,Ae)}function Ha(w,k,J){k.isScene!==!0&&(k=Ge);let $=q.get(w),X=S.state.lights,Ae=S.state.shadowsArray,Le=X.state.version,Te=le.getParameters(w,X.state,Ae,k,J,S.state.lightProbeGridArray),Fe=le.getProgramCacheKey(Te),He=$.programs;$.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let lt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;$.envMap=O.get(w.envMap||$.environment,lt),$.envMapRotation=$.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,He===void 0&&(w.addEventListener("dispose",fi),He=new Map,$.programs=He);let pt=He.get(Fe);if(pt!==void 0){if($.currentProgram===pt&&$.lightsStateVersion===Le)return If(w,Te),pt}else Te.uniforms=le.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,J,Te),w.onBeforeCompile(Te,R),pt=le.acquireProgram(Te,Fe),He.set(Fe,pt),$.uniforms=Te.uniforms;let Ne=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=pe.uniform),If(w,Te),$.needsLights=Ig(w),$.lightsStateVersion=Le,$.needsLights&&(Ne.ambientLightColor.value=X.state.ambient,Ne.lightProbe.value=X.state.probe,Ne.sunLights.value=X.state.sun,Ne.sunLightShadows.value=X.state.sunShadow,Ne.directionalLights.value=X.state.directional,Ne.directionalLightShadows.value=X.state.directionalShadow,Ne.spotLights.value=X.state.spot,Ne.spotLightShadows.value=X.state.spotShadow,Ne.rectAreaLights.value=X.state.rectArea,Ne.ltc_1.value=X.state.rectAreaLTC1,Ne.ltc_2.value=X.state.rectAreaLTC2,Ne.pointLights.value=X.state.point,Ne.pointLightShadows.value=X.state.pointShadow,Ne.hemisphereLights.value=X.state.hemi,Ne.sunShadowMatrix.value=X.state.sunShadowMatrix,Ne.sunShadowCascade.value=X.state.sunShadowCascade,Ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ne.spotLightMatrix.value=X.state.spotLightMatrix,Ne.spotLightMap.value=X.state.spotLightMap,Ne.pointShadowMatrix.value=X.state.pointShadowMatrix),$.lightProbeGrid=S.state.lightProbeGridArray.length>0,$.currentProgram=pt,$.uniformsList=null,pt}function Cf(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=co.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function If(w,k){let J=q.get(w);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Ag(w,k){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;y.setFromMatrixPosition(k.matrixWorld);for(let J=0,$=w.length;J<$;J++){let X=w[J];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function Rg(w,k,J,$,X){k.isScene!==!0&&(k=Ge),D.resetTextureUnits();let Ae=k.fog,Le=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,Te=ce===null?R.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:dt.workingColorSpace,Fe=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,He=O.get($.envMap||Le,Fe),lt=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pt=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!J.morphAttributes.position,St=!!J.morphAttributes.normal,tn=!!J.morphAttributes.color,Bt=ai;$.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Bt=R.toneMapping);let Ft=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,pn=Ft!==void 0?Ft.length:0,Pe=q.get($),xn=S.state.lights;if(de===!0&&(ye===!0||w!==ie)){let Ot=w===ie&&$.id===Q;pe.setState($,w,Ot)}let _t=!1;$.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==xn.state.version||Pe.outputColorSpace!==Te||X.isBatchedMesh&&Pe.batching===!1||!X.isBatchedMesh&&Pe.batching===!0||X.isBatchedMesh&&Pe.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pe.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pe.instancing===!1||!X.isInstancedMesh&&Pe.instancing===!0||X.isSkinnedMesh&&Pe.skinning===!1||!X.isSkinnedMesh&&Pe.skinning===!0||X.isInstancedMesh&&Pe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pe.instancingMorph===!1&&X.morphTexture!==null||Pe.envMap!==He||$.fog===!0&&Pe.fog!==Ae||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==pe.numPlanes||Pe.numIntersection!==pe.numIntersection)||Pe.vertexAlphas!==lt||Pe.vertexTangents!==pt||Pe.morphTargets!==Ne||Pe.morphNormals!==St||Pe.morphColors!==tn||Pe.toneMapping!==Bt||Pe.morphTargetsCount!==pn||!!Pe.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(_t=!0):(_t=!0,Pe.__version=$.version);let Hn=Pe.currentProgram;_t===!0&&(Hn=Ha($,k,X),P&&$.isNodeMaterial&&P.onUpdateProgram($,Hn,Pe));let pi=!1,ts=!1,cr=!1,It=Hn.getUniforms(),jt=Pe.uniforms;if(E.useProgram(Hn.program)&&(pi=!0,ts=!0,cr=!0),$.id!==Q&&(Q=$.id,ts=!0),Pe.needsLights){let Ot=Ag(S.state.lightProbeGridArray,X);Pe.lightProbeGrid!==Ot&&(Pe.lightProbeGrid=Ot,ts=!0)}if(pi||ie!==w){E.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),It.setValue(N,"projectionMatrix",w.projectionMatrix),It.setValue(N,"viewMatrix",w.matrixWorldInverse);let is=It.map.cameraPosition;is!==void 0&&is.setValue(N,ve.setFromMatrixPosition(w.matrixWorld)),C.logarithmicDepthBuffer&&It.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&It.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),ie!==w&&(ie=w,ts=!0,cr=!0)}if(Pe.needsLights&&(xn.state.sunShadowMap.length>0&&It.setValue(N,"sunShadowMap",xn.state.sunShadowMap,D),xn.state.directionalShadowMap.length>0&&It.setValue(N,"directionalShadowMap",xn.state.directionalShadowMap,D),xn.state.spotShadowMap.length>0&&It.setValue(N,"spotShadowMap",xn.state.spotShadowMap,D),xn.state.pointShadowMap.length>0&&It.setValue(N,"pointShadowMap",xn.state.pointShadowMap,D)),X.isSkinnedMesh){It.setOptional(N,X,"bindMatrix"),It.setOptional(N,X,"bindMatrixInverse");let Ot=X.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),It.setValue(N,"boneTexture",Ot.boneTexture,D))}X.isBatchedMesh&&(It.setOptional(N,X,"batchingTexture"),It.setValue(N,"batchingTexture",X._matricesTexture,D),It.setOptional(N,X,"batchingIdTexture"),It.setValue(N,"batchingIdTexture",X._indirectTexture,D),It.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&It.setValue(N,"batchingColorTexture",X._colorsTexture,D));let ns=J.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&B.update(X,J,Hn),(ts||Pe.receiveShadow!==X.receiveShadow)&&(Pe.receiveShadow=X.receiveShadow,It.setValue(N,"receiveShadow",X.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(jt.envMapIntensity.value=k.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=fb()),ts){if(It.setValue(N,"toneMappingExposure",R.toneMappingExposure),Pe.needsLights&&Cg(jt,cr),Ae&&$.fog===!0&&Me.refreshFogUniforms(jt,Ae),Me.refreshMaterialUniforms(jt,$,ee,te,S.state.transmissionRenderTarget[w.id]),Pe.needsLights&&Pe.lightProbeGrid){let Ot=Pe.lightProbeGrid;jt.probesSH.value=Ot.texture,jt.probesMin.value.copy(Ot.boundingBox.min),jt.probesMax.value.copy(Ot.boundingBox.max),jt.probesResolution.value.copy(Ot.resolution)}co.upload(N,Cf(Pe),jt,D)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(co.upload(N,Cf(Pe),jt,D),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&It.setValue(N,"center",X.center),It.setValue(N,"modelViewMatrix",X.modelViewMatrix),It.setValue(N,"normalMatrix",X.normalMatrix),It.setValue(N,"modelMatrix",X.matrixWorld),$.uniformsGroups!==void 0){let Ot=$.uniformsGroups;for(let is=0,hr=Ot.length;is<hr;is++){let Lf=Ot[is];ue.update(Lf,Hn),ue.bind(Lf,Hn)}}return Hn}function Cg(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Ig(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(w,k,J){let $=q.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),q.get(w.texture).__webglTexture=k,q.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let J=q.get(w);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,J=0){ce=w,Y=k,Z=J;let $=null,X=!1,Ae=!1;if(w){let Te=q.get(w);if(Te.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(N.FRAMEBUFFER,Te.__webglFramebuffer),ae.copy(w.viewport),Be.copy(w.scissor),ge=w.scissorTest,E.viewport(ae),E.scissor(Be),E.setScissorTest(ge),Q=-1;return}else if(Te.__webglFramebuffer===void 0)D.setupRenderTarget(w);else if(Te.__hasExternalTextures)D.rebindTextures(w,q.get(w.texture).__webglTexture,q.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let lt=w.depthTexture;if(Te.__boundDepthTexture!==lt){if(lt!==null&&q.has(lt)&&(w.width!==lt.image.width||w.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(w)}}let Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ae=!0);let He=q.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(He[k])?$=He[k][J]:$=He[k],X=!0):w.samples>0&&D.useMultisampledRTT(w)===!1?$=q.get(w).__webglMultisampledFramebuffer:Array.isArray(He)?$=He[J]:$=He,ae.copy(w.viewport),Be.copy(w.scissor),ge=w.scissorTest}else ae.copy(Re).multiplyScalar(ee).floor(),Be.copy(Ze).multiplyScalar(ee).floor(),ge=yt;if(J!==0&&($=z),E.bindFramebuffer(N.FRAMEBUFFER,$)&&E.drawBuffers(w,$),E.viewport(ae),E.scissor(Be),E.setScissorTest(ge),X){let Te=q.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Te.__webglTexture,J)}else if(Ae){let Te=k;for(let Fe=0;Fe<w.textures.length;Fe++){let He=q.get(w.textures[Fe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Fe,He.__webglTexture,J,Te)}}else if(w!==null&&J!==0){let Te=q.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Te.__webglTexture,J)}Q=-1};function Pf(w){let k=q.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=C.textureFormatReadable(w.format),k.__typeReadable=C.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,J,$,X,Ae,Le,Te=0){if(!(w&&w.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){E.bindFramebuffer(N.FRAMEBUFFER,Fe);try{let He=w.textures[Te],lt=He.format,pt=He.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);let Ne=Pf(He);if(Ne.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-$&&J>=0&&J<=w.height-X&&N.readPixels(k,J,$,X,Ee.convert(lt),Ee.convert(pt),Ae)}finally{let He=ce!==null?q.get(ce).__webglFramebuffer:null;E.bindFramebuffer(N.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(w,k,J,$,X,Ae,Le,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe)if(k>=0&&k<=w.width-$&&J>=0&&J<=w.height-X){E.bindFramebuffer(N.FRAMEBUFFER,Fe);let He=w.textures[Te],lt=He.format,pt=He.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Te);let Ne=Pf(He);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.bufferData(N.PIXEL_PACK_BUFFER,Ae.byteLength,N.STREAM_READ),N.readPixels(k,J,$,X,Ee.convert(lt),Ee.convert(pt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let tn=ce!==null?q.get(ce).__webglFramebuffer:null;E.bindFramebuffer(N.FRAMEBUFFER,tn);let Bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Um(N,Bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,St),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ae),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(St),N.deleteSync(Bt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,J=0){let $=Math.pow(2,-J),X=Math.floor(w.image.width*$),Ae=Math.floor(w.image.height*$),Le=k!==null?k.x:0,Te=k!==null?k.y:0;D.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Le,Te,X,Ae),E.unbindTexture()},this.copyTextureToTexture=function(w,k,J=null,$=null,X=0,Ae=0){let Le,Te,Fe,He,lt,pt,Ne,St,tn,Bt=w.isCompressedTexture?w.mipmaps[Ae]:w.image;if(J!==null)Le=J.max.x-J.min.x,Te=J.max.y-J.min.y,Fe=J.isBox3?J.max.z-J.min.z:1,He=J.min.x,lt=J.min.y,pt=J.isBox3?J.min.z:0;else{let jt=Math.pow(2,-X);Le=Math.floor(Bt.width*jt),Te=Math.floor(Bt.height*jt),w.isDataArrayTexture?Fe=Bt.depth:w.isData3DTexture?Fe=Math.floor(Bt.depth*jt):Fe=1,He=0,lt=0,pt=0}$!==null?(Ne=$.x,St=$.y,tn=$.z):(Ne=0,St=0,tn=0);let Ft=Ee.convert(k.format),pn=Ee.convert(k.type),Pe;k.isData3DTexture?(D.setTexture3D(k,0),Pe=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(D.setTexture2DArray(k,0),Pe=N.TEXTURE_2D_ARRAY):(D.setTexture2D(k,0),Pe=N.TEXTURE_2D),E.activeTexture(N.TEXTURE0),E.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),E.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),E.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let xn=E.getParameter(N.UNPACK_ROW_LENGTH),_t=E.getParameter(N.UNPACK_IMAGE_HEIGHT),Hn=E.getParameter(N.UNPACK_SKIP_PIXELS),pi=E.getParameter(N.UNPACK_SKIP_ROWS),ts=E.getParameter(N.UNPACK_SKIP_IMAGES);E.pixelStorei(N.UNPACK_ROW_LENGTH,Bt.width),E.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Bt.height),E.pixelStorei(N.UNPACK_SKIP_PIXELS,He),E.pixelStorei(N.UNPACK_SKIP_ROWS,lt),E.pixelStorei(N.UNPACK_SKIP_IMAGES,pt);let cr=w.isDataArrayTexture||w.isData3DTexture,It=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let jt=q.get(w),ns=q.get(k),Ot=q.get(jt.__renderTarget),is=q.get(ns.__renderTarget);E.bindFramebuffer(N.READ_FRAMEBUFFER,Ot.__webglFramebuffer),E.bindFramebuffer(N.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let hr=0;hr<Fe;hr++)cr&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,q.get(w).__webglTexture,X,pt+hr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,q.get(k).__webglTexture,Ae,tn+hr)),N.blitFramebuffer(He,lt,Le,Te,Ne,St,Le,Te,N.DEPTH_BUFFER_BIT,N.NEAREST);E.bindFramebuffer(N.READ_FRAMEBUFFER,null),E.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||q.has(w)){let jt=q.get(w),ns=q.get(k);E.bindFramebuffer(N.READ_FRAMEBUFFER,F),E.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let Ot=0;Ot<Fe;Ot++)cr?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,jt.__webglTexture,X,pt+Ot):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,jt.__webglTexture,X),It?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ns.__webglTexture,Ae,tn+Ot):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ns.__webglTexture,Ae),X!==0?N.blitFramebuffer(He,lt,Le,Te,Ne,St,Le,Te,N.COLOR_BUFFER_BIT,N.NEAREST):It?N.copyTexSubImage3D(Pe,Ae,Ne,St,tn+Ot,He,lt,Le,Te):N.copyTexSubImage2D(Pe,Ae,Ne,St,He,lt,Le,Te);E.bindFramebuffer(N.READ_FRAMEBUFFER,null),E.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else It?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Pe,Ae,Ne,St,tn,Le,Te,Fe,Ft,pn,Bt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Pe,Ae,Ne,St,tn,Le,Te,Fe,Ft,Bt.data):N.texSubImage3D(Pe,Ae,Ne,St,tn,Le,Te,Fe,Ft,pn,Bt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ae,Ne,St,Le,Te,Ft,pn,Bt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ae,Ne,St,Bt.width,Bt.height,Ft,Bt.data):N.texSubImage2D(N.TEXTURE_2D,Ae,Ne,St,Le,Te,Ft,pn,Bt);E.pixelStorei(N.UNPACK_ROW_LENGTH,xn),E.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t),E.pixelStorei(N.UNPACK_SKIP_PIXELS,Hn),E.pixelStorei(N.UNPACK_SKIP_ROWS,pi),E.pixelStorei(N.UNPACK_SKIP_IMAGES,ts),Ae===0&&k.generateMipmaps&&N.generateMipmap(Pe),E.unbindTexture()},this.initRenderTarget=function(w){q.get(w).__webglFramebuffer===void 0&&D.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?D.setTextureCube(w,0):w.isData3DTexture?D.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?D.setTexture2DArray(w,0):D.setTexture2D(w,0),E.unbindTexture()},this.resetState=function(){Y=0,Z=0,ce=null,E.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Fa(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new wt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=v0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let m=v0(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function v0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Gt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function M0(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let x=0,M=a.length;x<M;x++){let y=a[x],b=i.attributes[y];l[y]=new b.constructor(new b.array.constructor(b.count*b.itemSize),b.itemSize,b.normalized);let S=i.morphAttributes[y];S&&(c[y]||(c[y]=[]),S.forEach((T,v)=>{let A=new T.array.constructor(T.count*T.itemSize);c[y][v]=new T.constructor(A,T.itemSize,T.normalized)}))}let f=e*.5,m=Math.log10(1/e),_=Math.pow(10,m),g=f*_;for(let x=0;x<r;x++){let M=n?n.getX(x):x,y="";for(let b=0,S=a.length;b<S;b++){let T=a[b],v=i.getAttribute(T),A=v.itemSize;for(let R=0;R<A;R++)y+=`${Math.trunc(v[u[R]](M)*_+g)},`}if(y in t)h.push(t[y]);else{for(let b=0,S=a.length;b<S;b++){let T=a[b],v=i.getAttribute(T),A=i.morphAttributes[T],R=v.itemSize,L=l[T],P=c[T];for(let z=0;z<R;z++){let F=u[z],H=d[z];if(L[H](o,v[F](M)),A)for(let Y=0,Z=A.length;Y<Z;Y++)P[Y][H](o,A[Y][F](M))}}t[y]=o,h.push(o),o++}}let p=i.clone();for(let x in i.attributes){let M=l[x];if(p.setAttribute(x,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),x in c)for(let y=0;y<c[x].length;y++){let b=c[x][y];p.morphAttributes[x][y]=new b.constructor(b.array.slice(0,o*b.itemSize),b.itemSize,b.normalized)}}return p.setIndex(h),p}function Rd(i,e){if(e===Qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===oo||e===Ia){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===oo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function b0(i){let e=new Map,t=new Map,n=i.clone();return S0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function S0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)S0(i.children[n],e.children[n],t)}var mo=class extends Ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new hh(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new hh(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ji.extractUrlBase(e);o=ji.resolveURL(c,this.path)}else o=ji.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new jr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===R0){try{o[ft.KHR_BINARY_GLTF]=new Zd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new nf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:o[u]=new Dd;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[u]=new Kd(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[u]=new Jd;break;case ft.KHR_MESH_QUANTIZATION:o[u]=new jd;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function pb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ld=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Mn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ti(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new xa(h),c.distance=u;break;case"spot":c=new ya(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Li(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Dd=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Mn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Nd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(r,r)}return Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Mn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(r[0],r[1],r[2],Mn),Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(r[0],r[1],r[2],Mn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},$d=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Xd=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},qd=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},hh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Yd=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let _=new it,g=new I,p=new qt,x=new I(1,1,1),M=new Zo(m.geometry,m.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&x.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,_.compose(g,p,x));let y=null;for(let b in l)if(b==="_COLOR_0"){let S=l[b];M.instanceColor=new Xi(S.array,S.itemSize,S.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(y===null){let T=M.geometry;y=new wt,y.name=T.name;for(let v in T.attributes)y.setAttribute(v,T.attributes[v]);for(let v in T.morphAttributes)y.morphAttributes[v]=T.morphAttributes[v];T.index!==null&&y.setIndex(T.index),y.morphTargetsRelative=T.morphTargetsRelative;for(let v of T.groups)y.addGroup(v.start,v.count,v.materialIndex);T.boundingBox!==null&&(y.boundingBox=T.boundingBox.clone()),T.boundingSphere!==null&&(y.boundingSphere=T.boundingSphere.clone()),y.drawRange.start=T.drawRange.start,y.drawRange.count=T.drawRange.count,y.userData=Object.assign({},T.userData),M.geometry=y}let S=l[b];y.setAttribute(b,new Xi(S.array,S.itemSize,S.normalized))}Vt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},R0="glTF",Na=12,E0={JSON:1313821514,BIN:5130562},Zd=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Na),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==R0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Na,r=new DataView(e,Na),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===E0.JSON){let c=new Uint8Array(e,Na+o,a);this.content=n.decode(c)}else if(l===E0.BIN){let c=Na+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=ef[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ef[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=po[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let m in f.attributes){let _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}u(f)},a,c,Mn,d)})})}},Jd=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},jd=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},uh=class extends Si{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,_=m-c,g=-2*f+3*d,p=f-d,x=1-g,M=p-d+u;for(let y=0;y!==a;y++){let b=o[_+y+a],S=o[_+y+l]*h,T=o[m+y+a],v=o[m+y]*h;r[y]=x*b+M*S+g*T+p*v}return r}},mb=new qt,Qd=class extends uh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return mb.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},w0={9728:Yt,9729:Qt,9984:gc,9985:no,9986:sr,9987:li},T0={33071:Vn,33648:Lr,10497:gs},Cd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ef={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},gb={CUBICSPLINE:void 0,LINEAR:Xs,STEP:$s},Id={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),i.DefaultMaterial}function ar(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Li(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xb(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function _b(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function vb(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Pd(t.attributes):e=i.indices+":"+Pd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Pd(i.targets[n]);return e}function Pd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function tf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Mb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var bb=new it,nf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ma(this.options.manager):this.textureLoader=new _a(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ar(r,a,s),Li(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ji.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Cd[s.type],a=po[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Gt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Cd[s.type],c=po[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(f&&f!==u){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(x);M||(_=new c(a,p*f,s.count*f/h),M=new kr(_,f/h),t.cache.add(x,M)),g=new zr(M,l,d%f/h,m)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),g=new Gt(_,l,m);if(s.sparse!==void 0){let p=Cd.SCALAR,x=po[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,b=new x(o[1],M,s.sparse.count*p),S=new c(o[2],y,s.sparse.count*l);a!==null&&(g=new Gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,v=b.length;T<v;T++){let A=b[T];if(g.setX(A,S[T*l]),l>=2&&g.setY(A,S[T*l+1]),l>=3&&g.setZ(A,S[T*l+2]),l>=4&&g.setW(A,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=w0[d.magFilter]||Qt,h.minFilter=w0[d.minFilter]||li,h.wrapS=T0[d.wrapS]||gs,h.wrapT=T0[d.wrapT]||gs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Yt&&h.minFilter!==Qt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){let g=new on(_);g.needsUpdate=!0,d(g)}),t.load(ji.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Li(u,o),u.userData.mimeType=o.mimeType||Mb(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wr,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new xs,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return sn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let u=s[ft.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Mn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,kt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Sn);let h=r.alphaMode||Id.OPAQUE;if(h===Id.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Id.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==zt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==zt){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],Mn)}return r.emissiveTexture!==void 0&&o!==zt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Li(u,r),t.associations.set(u,{materials:e}),r.extensions&&ar(s,u,r),u})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return A0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=vb(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=A0(new wt,c,t),c.mode===Yn.TRIANGLE_STRIP?d=d.then(f=>Rd(f,Ia)):c.mode===Yn.TRIANGLE_FAN&&(d=d.then(f=>Rd(f,oo))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?yb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let _=h[f],g=o[f],p,x=c[f];if(g.mode===Yn.TRIANGLES||g.mode===Yn.TRIANGLE_STRIP||g.mode===Yn.TRIANGLE_FAN||g.mode===void 0){let M=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=M&&y?new qo(_,x):new tt(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Yn.LINES)p=new Ko(_,x);else if(g.mode===Yn.LINE_STRIP)p=new qi(_,x);else if(g.mode===Yn.LINE_LOOP)p=new Jo(_,x);else if(g.mode===Yn.POINTS)p=new jo(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&_b(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Li(p,r),g.extensions&&ar(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ar(s,u[0],r),u[0];let d=new Oe;r.extensions&&ar(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(Rs.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new wi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Li(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new it;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Yo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],m=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let M=0,y=d.length;M<y;M++){let b=d[M],S=f[M],T=m[M],v=_[M],A=g[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let R=n._createAnimationTracks(b,S,T,v,A);if(R)for(let L=0;L<R.length;L++)p.push(R[L])}let x=new js(r,void 0,p);return Li(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,bb)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,m=u[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Hr:c.length>1?h=new Oe:c.length===1?h=c[0]:h=new Vt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Li(h,r),r.extensions&&ar(n,h,r),r.matrix!==void 0){let u=new it;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Oe;n.name&&(r.name=s.createUniqueName(n.name)),Li(r,n),n.extensions&&ar(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(b0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Rn||d instanceof on)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Cs[r.path]===Cs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Cs[r.path]){case Cs.weights:h=Zi;break;case Cs.rotation:h=Ki;break;case Cs.translation:case Cs.scale:h=vs;break;default:n.itemSize===1?h=Zi:h=vs;break}let u=s.interpolation!==void 0?gb[s.interpolation]:Xs,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){let _=new h(l[f]+"."+Cs[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=tf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ki?Qd:uh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Sb(i,e,t){let n=e.attributes,s=new bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=tf(po[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=tf(po[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new An;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function A0(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=ef[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Li(i,e),Sb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?xb(i,e.targets,t):i})}var ph=new Set(["kedi","kopek","inek","koyun","aslan","fil","kurbaga","ayi","tavsan","ordek","maymun","panda"]),Eb=/^(body|head|ear_|arm|paw|foot|eye_|muzzle|snout|tail|trunk|mane|horn|beak|wool)/,wb=3877978;function Tb(i){let e=new zt({color:wb,side:an});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`
      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      mvPosition.xyz += normalize(normalMatrix * normal) * ${i.toFixed(4)};
      gl_Position = projectionMatrix * mvPosition;`)},e}var ui=null,Ua=!1,sf=new Map,Oa=new Set,fh=0,C0=new tr;function Ab(){if(ui||Ua)return ui;try{let i=document.createElement("canvas");ui=new ho({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),ui.setClearColor(0,0),ui.outputColorSpace=kt,i.addEventListener("webglcontextlost",e=>{e.preventDefault(),Ua=!0,Oa.forEach(t=>t.fallback())})}catch{Ua=!0,ui=null}return ui}function I0(i){return sf.has(i)||sf.set(i,new Promise((e,t)=>new mo().load(`models/${i}.glb`,e,void 0,t))),sf.get(i)}function P0(){if(fh=0,!Oa.size||Ua)return;let i=Math.min(C0.getDelta(),.1);for(let e of Oa)e.draw(i);fh=requestAnimationFrame(P0)}function Rb(){fh||(C0.getDelta(),fh=requestAnimationFrame(P0))}function dh(i){i.getObjectByName("smile")?.scale.setScalar(1);for(let e of["mouth","tongue"])i.getObjectByName(e)?.scale.setScalar(.01)}function mh(i,e){let t={ready:!1,play:()=>Promise.resolve(),dispose(){}};if(!ph.has(e)||!Ab())return t;let n=document.createElement("canvas");n.className="art art3d",n.setAttribute("aria-hidden","true");let s=n.getContext("2d"),r=!1,o,a=0,l,c,h,u,d={},f=null,m=null,_={fallback(){n.remove(),i.classList.remove("has-3d")},draw(p){if(!u)return;wn()&&m&&t.idle();let x=n.clientWidth,M=n.clientHeight;if(!x||!M)return;let y=Math.min(window.devicePixelRatio||1,2),b=Math.round(x*y),S=Math.round(M*y);if((n.width!==b||n.height!==S)&&(n.width=b,n.height=S),h.update(wn()?0:p),a+=p,wn())o.position.y=0,o.rotation.set(0,-.32,0);else{let T=f===d.happy&&f?Math.sin(Math.PI*Math.min(1,f.time/f.getClip().duration)):0;o.rotation.y=-.32+.16*Math.sin(a*1.7)+T*.42,o.rotation.z=.045*Math.sin(a*2)*T,o.position.y=.09*T}ui.setPixelRatio(1),ui.setSize(b,S,!1),c.aspect=b/S,c.updateProjectionMatrix(),ui.render(l,c),s.clearRect(0,0,b,S),s.drawImage(ui.domElement,0,0,b,S)}};I0(e).then(p=>{if(r||Ua)return;l=new ys,l.add(new Ms(16777215,14207152,1.9));let x=new Ti(16777215,2);x.position.set(2.5,4,5),l.add(x),u=p.scene.clone(!0);let M=new bn().setFromObject(u),y=M.getSize(new I),b=2/Math.max(y.y,y.x*.9);u.scale.setScalar(b),M.setFromObject(u);let S=M.getCenter(new I);u.position.set(-S.x,-M.min.y,-S.z);let T=Tb(.022),v=[];u.traverse(A=>{A.isMesh&&Eb.test(A.name)&&v.push(A)}),v.forEach(A=>A.add(new tt(A.geometry,T))),dh(u),o=new Oe,o.add(u),o.rotation.y=-.32,l.add(o),c=new Kt(30,1,.1,50),c.position.set(0,1.2,4.9),c.lookAt(0,1,0),h=new er(u);for(let A of p.animations)d[A.name]=h.clipAction(A);h.addEventListener("finished",A=>{if(A.action!==f)return;dh(u),g();let R=m;m=null,R&&R()}),g(),i.append(n),i.classList.add("has-3d"),t.ready=!0,Oa.add(_),Rb()}).catch(()=>{});function g(){let p=d.idle;p&&(p.reset().setLoop(As,1/0),f||(p.time=Math.random()*p.getClip().duration),f&&f!==p&&f.crossFadeTo(p,.2,!1),p.play(),f=p)}return t.play=(p,{loop:x=!1}={})=>{let M=d[p];return!M||r||wn()?Promise.resolve():(m&&(m(),m=null),M.reset(),M.setLoop(x?As:ro,x?1/0:1),M.clampWhenFinished=!1,f&&f!==M&&f.crossFadeTo(M,.15,!1),M.play(),f=M,p!=="talk"&&dh(u),x?Promise.resolve():new Promise(y=>{m=y}))},t.idle=()=>{m?.(),m=null,u&&(dh(u),g())},t.dispose=()=>{r=!0,Oa.delete(_),h?.stopAllAction(),m&&(m(),m=null),n.remove()},t}function L0(i){i.filter(e=>ph.has(e)).forEach(e=>I0(e).catch(()=>{}))}var go={big:{tr:"En b\xFCy\xFCk olan\u0131 bul!",en:"Find the biggest one!"},small:{tr:"En k\xFC\xE7\xFCk olan\u0131 bul!",en:"Find the smallest one!"},watch:{tr:"\u0130yi bak, kimler z\u0131pl\u0131yor?",en:"Watch who jumps!"},copy:{tr:"\u015Eimdi ayn\u0131 s\u0131rayla dokun!",en:"Now tap in the same order!"},retry:{tr:"Birlikte tekrar bakal\u0131m.",en:"Watch who jumps!"}},rf=$t.filter(i=>ph.has(i.id));function Cb(i,e){let t=e<2?2:3,n=e?Nt(rf,1)[0]:rf.find(r=>r.id==="kopek"),s=i?Array(t).fill(1):ht(t===2?[.54,1]:[.46,.73,1]);return{pets:i?Nt(rf,t):s.map(()=>n),sizes:s,answer:i?Nt(s.map((r,o)=>o),e<3?2:3):[s.indexOf(e%2?Math.min(...s):1)]}}function D0(i,e){let t=0,n=[],s=0;function r(){s++,n.forEach(a=>a.dispose()),n=[]}function o(){if(!i.alive())return;if(r(),i.progress(t,5),t===5)return i.finish();let{pets:a,sizes:l,answer:c}=Cb(e,t),h=!1,u=0,d=t===0,f=[],m=[{tr:"k\xFC\xE7\xFCk",en:"small"},{tr:"orta",en:"medium"},{tr:"b\xFCy\xFCk",en:"large"}],_=a.map((v,A)=>{let R=i.label(v.name);if(e)return R;let L=l[A]===1?2:l[A]===.73?1:0;return R+", "+i.label(m[L])}),g=U("div",{class:"trail-title","aria-live":"polite"});function p(v){return g.textContent=i.label(v),i.prompt(v)}let x=a.map((v,A)=>{let R=U("span",{class:"trail-pet",style:{width:l[A]*100+"%"},html:Wt(v.id)}),L=U("span",{"aria-hidden":"true",hidden:!0,style:{position:"absolute",top:"3%",left:"3%",zIndex:"2",background:"#134f59",color:"white",fontSize:"clamp(16px,4vmin,26px)",fontWeight:"700",lineHeight:"1.55",width:"1.55em",borderRadius:"50%"}});f.push(L);let P=U("button",{class:"trail-card","aria-label":_[A]},R,L);return wn()&&(P.style.animation="none"),n.push(mh(R,v.id)),P.onclick=()=>{if(!(h||!i.alive()||P.disabled)){if(A!==c[u]){d=!0,e?T(!0):(S(),p(M));return}P.disabled=!0,P.classList.remove("hint"),P.classList.add("lit"),b(A,e?String(u+1):"\u2713"),wn()||n[A].play("happy"),++u===c.length?(h=!0,y.disabled=!0,g.textContent="\u2713 "+i.label(e?{tr:"S\u0131ray\u0131 hat\u0131rlad\u0131n!",en:"You remembered the order!"}:t%2?{tr:"En k\xFC\xE7\xFC\u011F\xFC buldun!",en:"You found the smallest!"}:{tr:"En b\xFCy\xFC\u011F\xFC buldun!",en:"You found the biggest!"}),i.good(P),t++,i.later(o,1400)):(i.cheer(P),S())}},P}),M=t%2?go.small:go.big,y=U("button",{class:"trail-again","aria-label":i.label(go.retry)},"\u21BB");function b(v,A){f[v].textContent=A,f[v].hidden=!A,x[v].setAttribute("aria-label",A?A+" \xB7 "+_[v]:_[v])}function S(){if(!d)return;let v=c[u];x[v].classList.add("hint"),b(v,e?String(u+1):"\u2193")}function T(v=!1){h=!0,y.disabled=!0,u=0,x.forEach((L,P)=>{L.disabled=!0,L.classList.remove("lit"),L.classList.remove("hint"),b(P,""),n[P].idle?.()});let A=++s,R=L=>{if(L===c.length){x.forEach(z=>{z.disabled=!1}),h=!1,y.disabled=!1,S(),p(go.copy);return}let P=c[L];b(P,String(L+1)),x[P].classList.add("lit"),wn()||n[P].play("happy"),i.later(()=>{b(P,""),x[P].classList.remove("lit"),n[P].idle?.()},d?1150:850),i.later(()=>R(L+1),d?1550:1200)};p(v?go.retry:go.watch).then(()=>{A===s&&i.alive()&&i.later(()=>R(0),300)})}y.onclick=()=>{h||(d=!0,T())},i.board.replaceChildren(U("div",{class:"trail-head"},g,e?y:null),U("div",{class:"trail-row"},x)),e?T():(S(),p(M))}return o(),r}var of={id:"boylar",title:{tr:"B\xFCy\xFCk K\xFC\xE7\xFCk",en:"Big and Small"},theme:"meadow",start:i=>D0(i,!1)},af={id:"izler",title:{tr:"Pati S\u0131ras\u0131",en:"Paw Parade"},theme:"meadow",start:i=>D0(i,!0)};function F0(i){let e=new Oe;e.name="K\xF6p\xFCk Koyu",i.add(e);let t=new qn(80,12),n=new Ue(4766458),s=new Ue(16773330);t.setAttribute("color",new je([n,n,s,s].flatMap(R=>R.toArray()),3));let r=new tt(t,new zt({vertexColors:!0}));r.position.set(0,5.99,-14),e.add(r);let o=[];function a(R,L,P,z,F){let H=R.index?R.toNonIndexed():R;H.translate(P,z,F);let Y=new Ue(L),Z=new Float32Array(H.attributes.position.count*3);for(let ce=0;ce<Z.length;ce+=3)Y.toArray(Z,ce);H.setAttribute("color",new Gt(Z,3)),o.push(H)}let l=new Jt(1,12,8),c=(R,L,P,z,F,H,Y)=>a(l.clone().scale(F,H,Y),R,L,P,z),h=new Zs(1,0),u=[6715276,10003364,8624028,12694691],d=13434869;for(let[R,L,P]of[[1.51,-10.9,1],[-2.85,-11.9,.8],[3.85,-12.7,.65]]){c(d,R,.005,L,1.01*P,.014,.78*P),c(7308690,R,.03,L,.81*P,.34*P,.65*P),c(9031305,R,.26*P,L,.67*P,.14*P,.49*P);for(let z=0;z<13;z++){let F=z*2*Math.PI/13,H=(.13+.1*Math.sin(z*4)**2)*P;a(h.clone().rotateY(F).scale(H*1.2,H,H),u[z%4],R+.72*P*Math.sin(F),.04,L+.49*P*Math.cos(F))}for(let z of[-1,1])c(4960654,R+.46*P*z,.36*P,L,.16*P,.18*P,.15*P),c(10804851,R+.35*P*z,.36*P,L+.14,.13*P,.1*P,.15*P)}let f=15030339,m=16774364,_=2640231,g=(R,L,P,z,F=z)=>a(new st(z,F,P,16),R,1.51,L,-10.9);g(_,.4,.09,.29),g(m,.59,.3,.22,.26),g(f,.86,.24,.19,.22),g(m,1.11,.26,.16,.19),g(_,1.26,.065,.25),g(16765537,1.405,.23,.148);for(let R of[-1,1])for(let L of[-1,1])a(new st(.015,.015,.24,6),_,1.51+R*.108,1.405,-10.9+L*.108);g(f,1.61,.2,.035,.24),c(_,1.51,1.74,-10.9,.05,.06,.05),c(_,1.51,.52,-10.665,.077,.14,.04),c(_,1.51,1.09,-10.73,.049,.075,.03);let p=new tt(Fa(o),new sn({vertexColors:!0,roughness:.9}));e.add(p);let x=new tt(l,new zt({color:16771734,transparent:!0,depthWrite:!1}));x.position.set(1.51,1.41,-10.88),x.scale.setScalar(.23),e.add(x);let M=Fa([l.clone().scale(.91,.14,.18),l.clone().scale(.32,.28,.25).translate(-.26,.11,0),l.clone().scale(.38,.39,.34).translate(.16,.16,0),l.clone().scale(.32,.23,.22).translate(.45,.06,0)]),y=new zt({color:16776435}),b=[[-1.45,1.93,.9],[1.1,3.13,1.12],[-3.5,1.19,.74],[3.55,1.5,.98],[-.9,4.76,1.32]].map(([R,L,P])=>{let z=new tt(M,y);return z.scale.setScalar(P),z.position.set(R,L,-13.1),e.add(z),{c:z,x:R}}),S=l.clone().scale(.16,.027,.063).translate(.14,0,0),T=new zt({color:3431289}),v=[1,.73,.57].map((R,L)=>{let P=new Oe;P.scale.setScalar(R);let z=new tt(l,y);z.scale.set(.061,.045,.123),P.add(z);let F=[1,-1].map(H=>{let Y=new tt(S,T);return Y.rotation.y=H===1?0:Math.PI,P.add(Y),Y});return e.add(P),{body:P,wings:F,phase:L*.68}});function A(R,L){let P=L?R:0;x.material.opacity=.3+.14*Math.sin(P*1.5),b.forEach(({c:z,x:F},H)=>{z.position.x=F+.29*Math.sin(.15*P+H)}),v.forEach(({body:z,wings:F,phase:H})=>{let Y=P*.39+H;z.position.set(-.54+1.05*Math.sin(Y),1.54+.12*Math.sin(2*Y)+H*.45,-10.4+.5*Math.cos(Y)),z.rotation.z=.16*Math.cos(Y);let Z=.24+.5*Math.sin(5*P+H*3);F[0].rotation.z=Z,F[1].rotation.z=Z})}return A(0,!1),A}function N0(){let i=new Oe;i.name="Mercan";let e=[],t=10179638,n=15707488,s=16774878,r=555675;function o(p,x,M=0,y=0,b=0){let S=new Ue(x),T=new Float32Array(p.attributes.position.count*3);for(let v=0;v<T.length;v+=3)S.toArray(T,v);p.setAttribute("color",new Gt(T,3)),p.translate(M,y,b),e.push(p)}function a(p,...x){let M=new ua(x.map(([b,S])=>new he(b,S)),48),y=M.attributes.position;for(let b=0;b<y.count;b++){let S=y.getX(b);y.setXYZ(b,1.74*S,y.getY(b)+.19*S*S,.68*y.getZ(b))}M.computeVertexNormals(),o(M,p)}a(r,[0,-.25],[.64,-.22],[.81,.06]),a(s,[.81,.06],[.845,.13]),a(14434879,[.845,.13],[.913,.29]),a(16739149,[.91,.29],[.98,.48]),a(t,[.98,.48],[1,.51],[.93,.51]),a(n,[1,.51],[1.01,.57],[.98,.59],[.92,.59],[.92,.53],[0,.53]);let l=(p,x,M,y)=>{let b=new I(...p),S=new I(...x),T=b.clone().lerp(S,.5),v=S.sub(b),A=new qt().setFromUnitVectors(new I(0,1,0),v.normalize());o(new st(M,M,b.distanceTo(new I(...x)),10).applyQuaternion(A),y,T.x,T.y,T.z)};l([.09,.5,0],[.09,2.79,0],.054,t),l([.09,.87,0],[1.48,.87,0],.041,n),l([.09,2.47,-.04],[1.64,.74,-.04],.012,t),l([.09,2.47,-.04],[-1.62,.74,-.04],.012,t),o(new Jt(.078,12,8),16760372,.09,2.79,0);for(let p of[-1.08,-.56,.56,1.08]){let x=.32+.08*p*p,M=.635*Math.sqrt(1-(p/1.61)**2);o(new st(.095,.095,.065,20).rotateX(Math.PI/2),1397108,p,x,M),o(new oi(.1,.021,6,20),16763745,p,x,M+.035),o(new Jt(.023,8,6),s,p-.027,x+.032,M+.038)}o(new oi(.192,.059,8,32),s,0,.415,.709);for(let p=0;p<4;p++)o(new oi(.192,.062,8,6,.78).rotateZ(p*Math.PI/2-.39),16531508,0,.415,.709);let c=new sn({vertexColors:!0,roughness:.65,side:Sn});i.add(new tt(Fa(e),c)),e.forEach(p=>p.dispose());let h=new qn(1,1,16,24),u=h.attributes.position,d=h.attributes.uv,f=[];for(let p=0;p<u.count;p++){let x=d.getX(p),M=d.getY(p);u.setXYZ(p,.15+x*(1.25-1.2*M),.915+1.52*M,.045);let y=M<=.042||M>=.25&&M<=.3334;f.push(...new Ue(y?r:M>.91?16758054:s).toArray())}h.setAttribute("color",new je(f,3)),i.add(new tt(h,c));let m=new wt;m.setAttribute("position",new je([0,0,0,-.56,-.12,0,0,-.24,0],3)),m.computeVertexNormals();let _=new tt(m,new sn({color:16731203,side:Sn}));_.position.set(.09,2.72,0),i.add(_);let g=-1/0;return i.userData.sailUpdate=(p,x)=>{let M=x?p:0;if(!(Math.abs(M-g)<1/30)){g=M,_.rotation.y=.24*Math.sin(M*4),_.rotation.z=.08*Math.sin(M*3);for(let y=0;y<u.count;y++){let b=d.getX(y),S=d.getY(y),T=Math.sin(Math.PI*b)*Math.sin(Math.PI*S);u.setZ(y,.045+T*(.25+.055*Math.sin(M*2.6-b*3-S)))}u.needsUpdate=!0,h.computeVertexNormals()}},i.userData.sailUpdate(0,!1),i}var Di=24e3,lf=2*Math.PI,gh=()=>Math.random()*2-1;function U0(){let i=0,e=0,t=0;return()=>{let n=gh();return i+=.085*(n-i),t+=.018*(i-t),e+=.49*(n-e),i-t+.22*(e-i)}}function Ib(i){let t=i.createBuffer(2,Di*8,Di);for(let n=0;n<2;n++){let s=t.getChannelData(n),r=U0(),o=0;for(let a=0;a<s.length;a++){let l=a/Di,c=lf*l/8,h=.5+.5*Math.sin(2*c+.5*Math.sin(c)-.38*n),u=l-4.2,d=190+65*Math.sin(5*u)+7*Math.sin(43*u);o+=lf*d/Di;let f=u>0&&u<.64?(.016-.006*n)*Math.sin(Math.PI*u/.64)**2*(.65+.35*Math.sin(78*u))*(Math.sin(o)+.4*Math.sin(2.03*o)):0,m=Math.min(1,80*l,80*(8-l));s[a]=m*(r()*(.036+.115*h*h)+f)}}return t}function Pb(i){let e=i.createBuffer(2,Di,Di);for(let t=0;t<2;t++){let n=e.getChannelData(t),s=U0();for(let r=0;r<n.length;r++){let o=r/Di;n[r]=.42*s()*Math.min(1,o/.022)*Math.exp(-6*o)}for(let r=0;r<9;r++){let o=Math.floor(Di*(.06+r*.047+.018*gh())),a=570+320*gh();for(let l=0;l<Di*.12;l++){let c=l/Di;n[o+l]+=.044*Math.sin(lf*a*c*(1+3*c))*Math.min(1,c/.003)*Math.exp(-49*c)}}}return e}function O0(){let i,e,t,n,s=-1/0,r=new Set;function o(h,u,d){let f=mi().createBufferSource();f.buffer=h,f.loop=u,f.playbackRate.value=d,f.connect(t),r.add(f),f.onended=()=>{r.delete(f),f.disconnect()},f.start()}function a(){if(clearInterval(n),!t)return;let h=mi().currentTime,u=t;t=null,s=-1/0,u.gain.setTargetAtTime(0,h,.018);for(let d of r)d.stop(h+.1);r.clear(),setTimeout(()=>u.disconnect(),150)}function l(){let h=mi();if(!ct.settings.sound)return a();t||!h||!Ns()||h.state==="closed"||(i??=Ib(h),e??=Pb(h),t=h.createGain(),t.gain.value=0,t.connect(Ns()),t.gain.setTargetAtTime(.88,h.currentTime,.17),o(i,!0,1),n=setInterval(()=>{(!ct.settings.sound||h.state==="closed")&&a()},120))}function c(){if(!ct.settings.sound)return a();if(!t)return;let h=mi().currentTime;h-s<.35||(s=h,o(e,!1,1+.085*gh()))}return{start:l,splash:c,stop:a}}function cf(i=!1){let e=new Oe,t=new Oe,n=new Oe,s=new Jt(1,i?32:16,i?20:12),r=new Map,o=9916984,a=16768941,l=2694194,c=1474201,h=16775655;function u(g,p,x,M,y,b,S,T){r.has(p)||r.set(p,new sn({color:p,roughness:p===l?.21:.74}));let v=new tt(s,r.get(p));return v.position.set(x,M,y),v.scale.set(b,S,T),g.add(v),v}e.add(t,n),t.position.y=.83,u(e,o,0,.34,0,.41,.5,.35),u(e,a,0,.3,.18,.32,.41,.19),u(e,c,0,.53,0,.45,.11,.41),u(e,c,-.24,.39,.32,.09,.22,.065).rotation.z=-.5,n.position.set(.32,.44,0),u(n,o,0,.23,0,.128,.34,.14),u(e,o,-.39,.31,.08,.13,.3,.14).rotation.z=-.32,u(t,o,0,.16,0,.61,.54,.48);let d=[],f=[];for(let g of[-1,1]){f.push(u(t,o,.49*g,.47,0,.17,.18,.12)),u(t,a,.49*g,.47,.06,.105,.11,.08);let p=new Oe;t.add(p),p.position.set(.235*g,.21,.44),d.push(p),u(p,l,0,0,0,.071,.09,.048),u(p,h,-.018,.035,.035,.022,.022,.015),u(t,15437428,g*.36,.07,.365,.086,.042,.04),u(t,a,g*.113,.018,.426,.18,.144,.101)}u(t,l,0,.105,.517,.1,.059,.052),u(t,l,0,-.083,.435,.095,.08,.043);let m=u(t,16746392,0,-.12,.461,.064,.033,.022);u(t,c,0,.63,0,.38,.084,.38),u(t,h,0,.72,0,.42,.15,.42),u(t,16758308,0,.7,.4,.069,.068,.025);let _=new Oe;if(n.add(_),_.position.y=.49,i){let g=(p,x,M,y)=>{let b=new Yr(x.map(T=>new I(...T))),S=new tt(new da(b,12,M,5,!1),r.get(y));p.add(S)};u(_,o,0,.02,0,.144,.164,.135),u(_,a,0,.006,.119,.074,.068,.024);for(let p=-1;p<=1;p++)u(_,a,.071*p,.095-.022*Math.abs(p),.095,.029,.035,.024);for(let p of[-1,1]){u(t,h,p*.251,.177,.483,.009,.009,.009);for(let x=0;x<3;x++){let M=.06-x*.045;g(t,[[.17*p,M,.518],[.36*p,M-.02,.521],[.55*p,M+.058-x*.055,.46]],.0045,l)}g(t,[[.168*p,.345,.43],[.226*p,.378,.413],[.299*p,.352,.395]],.013,l)}g(t,[[0,.747,.472],[0,.705,.479],[0,.661,.472]],.009,c),g(t,[[-.042,.696,.474],[0,.666,.475],[.042,.696,.474]],.009,c),g(e,[[-.29,.5,.314],[0,.495,.397],[.29,.5,.314]],.012,h),u(e,16758308,-.19,.49,.375,.078,.074,.056)}return{body:e,update(g,p,x){let M=Math.max(0,p),y=T=>{let v=Math.max(0,Math.min(1,T));return v*v*(3-2*v)},b=x?y(M/.32)*(1-y((M-1.72)/.48)):0;n.rotation.z=-2.75+b*(1.94+.29*Math.sin(M*11)),_.rotation.z=b*.36*Math.sin(M*11-.7);let S=x?Math.sin(g*2.45):0;t.position.y=.83+.013*S,t.rotation.z=.048*S+.085*b,t.rotation.y=x?.11*Math.sin(g*1.24)*(1-b):0,t.rotation.x=.035*S+.078*b*Math.cos(M*6),m.position.y=-.12-.016*b,f.forEach((T,v)=>T.rotation.z=(v?1:-1)*.16*b*Math.sin(M*12));for(let T of d)T.scale.y=x?1-.94*Math.max(0,1-Math.abs(g%4-2)*9):1}}}var B0={type:"change"},uf={type:"start"},z0={type:"end"},yh=new bi,k0=new Un,Lb=Math.cos(70*Rs.DEG2RAD),hn=new I,Ln=2*Math.PI,Ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hf=1e-6,xh=class extends Ma{constructor(e,t=null){super(e,t),this.state=Ct.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bs.ROTATE,MIDDLE:bs.DOLLY,RIGHT:bs.PAN},this.touches={ONE:Ss.ROTATE,TWO:Ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new qt,this._lastTargetPosition=new I,this._quat=new qt().setFromUnitVectors(e.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ai,this._sphericalDelta=new Ai,this._scale=1,this._panOffset=new I,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new I,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Fb.bind(this),this._onPointerDown=Db.bind(this),this._onPointerUp=Nb.bind(this),this._onContextMenu=Gb.bind(this),this._onMouseWheel=Bb.bind(this),this._onKeyDown=kb.bind(this),this._onTouchStart=zb.bind(this),this._onTouchMove=Hb.bind(this),this._onMouseDown=Ub.bind(this),this._onMouseMove=Ob.bind(this),this._interceptControlDown=Vb.bind(this),this._interceptControlUp=Wb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ct.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let e=this.domElement.getRootNode();e.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),e.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(B0),this.update(),this.state=Ct.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;hn.copy(t).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),s<-Math.PI?s+=Ln:s>Math.PI&&(s-=Ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),t.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=hn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(yh.origin.copy(this.object.position),yh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yh.direction))<Lb?this.object.lookAt(this.target):(k0.setFromNormalAndCoplanarPoint(this.object.up,this.target),yh.intersectPlane(k0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hf||this._lastTargetPosition.distanceToSquared(this.target)>hf?(this.dispatchEvent(B0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){hn.setFromMatrixColumn(t,0),hn.multiplyScalar(-e),this._panOffset.add(hn)}_panUp(e,t){this.screenSpacePanning===!0?hn.setFromMatrixColumn(t,1):(hn.setFromMatrixColumn(t,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(e),this._panOffset.add(hn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Db(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Fb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Nb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(z0),this.state=Ct.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ub(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ct.DOLLY;break;case bs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ct.ROTATE}break;case bs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ct.PAN}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(uf)}function Ob(i){switch(this.state){case Ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ct.NONE||(i.preventDefault(),this.dispatchEvent(uf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(z0))}function kb(i){this.enabled!==!1&&this._handleKeyDown(i)}function zb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ss.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ct.TOUCH_ROTATE;break;case Ss.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ct.TOUCH_PAN;break;default:this.state=Ct.NONE}break;case 2:switch(this.touches.TWO){case Ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ct.TOUCH_DOLLY_PAN;break;case Ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ct.TOUCH_DOLLY_ROTATE;break;default:this.state=Ct.NONE}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(uf)}function Hb(i){switch(this._trackPointer(i),this.state){case Ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ct.NONE}}function Gb(i){this.enabled!==!1&&i.preventDefault()}function Vb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $b=["idle","wave","jump","talk"],Xb=/^(body|arm|foot|eye|leaf)/,H0=new zt({color:3877978,side:an});H0.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <project_vertex>",`
    vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
    mvPosition.xyz += normalize(normalMatrix * normal) * 0.055;
    gl_Position = projectionMatrix * mvPosition;`)};function G0(i,{position:e=[0,0,0],scale:t=.55,onReady:n}={}){let s=new Oe;s.position.set(...e),s.rotation.order="YXZ",s.rotation.x=-.62,i.add(s);let r={group:s,ready:!1,play(){},update(){},talk(){}};return new mo().load("models/pofi.glb",o=>{let a=o.scene;a.scale.setScalar(t),a.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0,m.material&&(m.material.flatShading=!1))});let l=[];a.traverse(m=>{m.isMesh&&Xb.test(m.name)&&l.push(m)}),l.forEach(m=>m.add(new tt(m.geometry,H0))),s.add(a),a.getObjectByName("smile")?.scale.setScalar(1);for(let m of["mouth","tongue"])a.getObjectByName(m)?.scale.setScalar(.01);let c=new er(a),h={};for(let m of $b){let _=o.animations.find(p=>p.name===m);if(!_)continue;let g=c.clipAction(_);h[m]=g}let u=null,d=null;function f(m,{once:_=!1,fade:g=.25}={}){let p=h[m];if(!p||u===m)return;let x=u&&h[u];if(p.reset(),p.setLoop(_?ro:As,_?1:1/0),p.clampWhenFinished=_,p.enabled=!0,p.setEffectiveWeight(1),p.fadeIn(g).play(),x&&x.fadeOut(g),u=m,_){let M=y=>{y.action===p&&(c.removeEventListener("finished",M),u===m&&f("idle",{fade:.3}))};c.addEventListener("finished",M)}}h.talk&&(d=h.talk,d.setLoop(As,1/0),d.setEffectiveWeight(0),d.play()),r.ready=!0,r.state=()=>({current:u,weights:Object.fromEntries(Object.entries(h).map(([m,_])=>[m,_.isRunning()||_.paused?+_.getEffectiveWeight().toFixed(2):0])),arm:+a.getObjectByName("arm_r").quaternion.angleTo(new qt).toFixed(2),mouth:+a.getObjectByName("mouth").scale.y.toFixed(2),smile:a.getObjectByName("smile").visible?1:0}),r.play=f,r.talk=m=>{if(!d)return;let _=a.getObjectByName("smile");_&&(_.visible=!m),d.setEffectiveWeight(m?1:0),m&&d.reset().play()},r.update=m=>c.update(m),f("idle",{fade:0}),n&&n(r)},void 0,()=>{}),r}function V0(i,e,t){let n=e.position.x-i.position.x,s=e.position.z-i.position.z,o=Math.atan2(n,s)-i.rotation.y;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;i.rotation.y+=o*Math.min(1,t*3.2)}var W={sand:"#FFD89C",sandPad:"#FFE9C4",grass:"#7CCB5E",grass2:"#5FB552",sea:"#1D9CAE",shallow:"#62D9D2",trunk:"#9A6A44",leaf:"#4FB063",leaf2:"#7DD164",leaf3:"#3E9B57",rock:"#B9B0C9",cream:"#FFF8EC",coral:"#FF6F59",sun:"#FFC93C",plum:"#3B2C5A",blue:"#3FA7D6",purple:"#9B6DD6",pink:"#FF5C8A",red:"#E8504A",redDark:"#A8323A",wood:"#C98A55",woodDark:"#8A5A3B",orange:"#FF9A2E",gold:"#FFC93C",white:"#FFFFFF"},df=new Map;function qb(i,e={}){let t=i+JSON.stringify(e);return df.has(t)||df.set(t,new sn({color:i,flatShading:!0,roughness:.82,metalness:0,...e})),df.get(t)}var re=(i,e,t)=>new tt(i,qb(e,t));function Yb(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Is=Yb(20261027),fn=(i,e)=>i+Is()*(e-i);function W0(i,e,t=!1){i.deleteAttribute("normal"),i.deleteAttribute("uv");let n=M0(i),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r);if(Math.hypot(o,l)<.001)continue;let h=1+fn(-e,e);s.setX(r,o*h),s.setZ(r,l*h),t||s.setY(r,a+fn(-e,e)*.6)}return n.computeVertexNormals(),n}function Zb(i){let e=re(W0(new st(19.6,21.6,1.5,44,1),.06),W.sand);i.add(e);let t=re(W0(new st(17.2,18.1,1,44,1),.05,!0),W.grass);t.position.y=1.1,i.add(t),[].forEach(([s,r,o])=>{let a=re(new Rt(o,1),W.grass2);a.scale.set(1.6,.45,1.6),a.position.set(s,1.5,r),i.add(a)});let n=new tt(new Js(21,28,64),new zt({color:W.shallow,transparent:!0,opacity:.5,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.y=.16,n.userData.noShadow=!0,i.add(n)}function Kb(i){let e=new qn(240,240,72,72);e.rotateX(-Math.PI/2);let t=new tt(e,new sn({color:W.sea,flatShading:!0,roughness:.35,metalness:.05}));t.receiveShadow=!0,t.userData.noShadow=!0,i.add(t);let n=e.attributes.position.array.slice();return s=>{let r=e.attributes.position.array;for(let o=0;o<r.length;o+=3){let a=n[o],l=n[o+2];r[o+1]=Math.sin(a*.22+s*.9)*.14+Math.cos(l*.27+s*1.15)*.12}e.attributes.position.needsUpdate=!0}}function Jb(i=4){let e=new Oe,t=6,n=0;for(let o=0;o<t;o++){let a=re(new st(.2-o*.015,.26-o*.015,i/t+.05,6),o%2?W.trunk:W.woodDark);n+=.09*o,a.position.set(n,(o+.5)*(i/t),0),a.rotation.z=-.06*o,e.add(a)}let s=new I(n+.1,i,0);for(let o=0;o<6;o++){let a=re(new Xn(.42,2.3,4),o%2?W.leaf:W.leaf2);a.scale.set(1,1,.28),a.geometry.translate(0,1.15,0),a.position.copy(s),a.rotation.set(0,o/6*Math.PI*2,0),a.rotateZ(Math.PI/2+.55),e.add(a)}let r=re(new Rt(.2,0),W.woodDark);return r.position.copy(s).add(new I(.15,-.25,.15)),e.add(r),e}function jb(i=1,e=W.leaf){let t=new Oe,n=re(new st(.16,.24,1,6),W.trunk);n.position.y=.5;let s=re(new Rt(.85,0),e);return s.position.y=1.55,s.scale.set(1,1.15,1),t.add(n,s),t.scale.setScalar(i),t}function Qb(i){let e=re(new Zs(i,0),W.rock);return e.scale.y=.6,e.rotation.set(Is(),Is()*6,Is()),e}function eS(){let i=new Oe,e=new sn({color:"#ffffff",flatShading:!0,roughness:1,emissive:"#ffffff",emissiveIntensity:.25}),t=3+(Is()*3|0);for(let n=0;n<t;n++){let s=new tt(new Rt(fn(1,1.8),0),e);s.position.set(n*1.5-t*.7,fn(-.3,.5),fn(-.6,.6)),i.add(s)}return i.userData.noShadow=!0,i}function tS(){let i=new Oe,e=re(new st(.9,.55,.6,4,1),W.coral);e.rotation.y=Math.PI/4,e.scale.set(1.9,1,.8),e.position.y=.25;let t=re(new st(.06,.06,2.4,5),W.woodDark);t.position.y=1.5;let n=re(new Xn(.9,1.9,3),W.cream);n.scale.z=.1,n.position.set(.45,1.6,0);let s=re(new nt(.4,.22,.03),W.sun);return s.position.set(.22,2.6,0),i.add(e,t,n,s),i}function nS(){let i=new Oe,e=re(new st(.6,1,4.4,7),W.trunk);e.position.y=2.2,i.add(e),[[-1,.4,.4,.9],[.9,.2,-.5,-.8]].forEach(([c,h,u,d])=>{let f=re(new st(.15,.35,1.4,5),W.trunk);f.position.set(c,h,u),f.rotation.z=d,i.add(f)});let t=re(new st(2.1,2.1,.25,8),W.wood);t.position.y=3.9;let n=re(new nt(1.8,1.4,1.6),W.sun);n.position.set(.1,4.75,.1);let s=re(new Xn(1.6,1.2,4),W.coral);s.rotation.y=Math.PI/4,s.position.set(.1,6.05,.1);let r=re(new nt(.55,.9,.05),W.plum);r.position.set(.1,4.5,.93);let o=re(new $r(.24,10),W.cream);o.position.set(.95,4.95,.3),o.rotation.y=Math.PI/2,i.add(t,n,s,r,o);for(let c=0;c<12;c++){let h=c/12*Math.PI*2;if(Math.abs(Math.sin(h))>.95&&Math.cos(h)<0)continue;let u=re(new nt(.1,.45,.1),W.woodDark);u.position.set(Math.cos(h)*2,4.25,Math.sin(h)*2),i.add(u)}for(let c=0;c<6;c++){let h=re(new nt(.8,.08,.1),W.woodDark);h.position.set(.1,.6+c*.6,1.05),i.add(h)}[-.3,.5].forEach(c=>{let h=re(new nt(.08,3.8,.08),W.woodDark);h.position.set(c,1.95,1.05),i.add(h)}),[[0,7.4,0,2.2,W.leaf],[-1.7,6.7,-.6,1.6,W.leaf2],[1.7,6.9,-.8,1.7,W.leaf3],[.4,7.2,-1.8,1.5,W.leaf2]].forEach(([c,h,u,d,f])=>{let m=re(new Rt(d,0),f);m.position.set(c,h,u),i.add(m)});let a=re(new st(.04,.04,1.4,5),W.cream);a.position.set(.1,9.1,0);let l=re(new Xn(.35,.8,3),W.coral);return l.rotation.z=-Math.PI/2,l.scale.z=.2,l.position.set(.5,9.55,0),i.add(a,l),i.userData.flag=l,i}var vh={hayvanlar(){let i=new Oe,e=re(new nt(2.4,1.7,2),W.red);e.position.y=.85;let t=re(new st(1.55,1.55,2.25,3),W.redDark);t.rotation.x=-Math.PI/2,t.position.y=1.7+.77;let n=re(new nt(.9,1.1,.06),W.cream);n.position.set(0,.55,1.02);let s=re(new nt(1.2,.1,.04),W.redDark);s.rotation.z=.88,s.position.set(0,.55,1.06);let r=re(new nt(.5,.45,.06),W.cream);r.position.set(0,1.95,.6+.5),i.add(e,t,n,s,r);let o=new Oe,a=re(new Rt(.48,0),W.cream);a.scale.set(1.2,.95,1),a.position.y=.62;let l=re(new nt(.3,.32,.3),W.plum);l.position.set(.55,.78,0),o.add(a,l),[[-.25,-.2],[.25,-.2],[-.25,.2],[.25,.2]].forEach(([h,u])=>{let d=re(new nt(.1,.35,.1),W.plum);d.position.set(h,.18,u),o.add(d)}),o.position.set(1.9,0,1),o.rotation.y=-.6,i.add(o),i.userData.sheep=o;for(let h=0;h<4;h++){let u=re(new nt(.12,.6,.12),W.cream);u.position.set(-1.9+h*.01,.3,-.8+h*.6),i.add(u)}let c=re(new nt(.06,.1,1.9),W.cream);return c.position.set(-1.9,.42,.1),i.add(c),i},balonlar(){let i=new Oe,e=re(new nt(1.2,.6,.8),W.blue);e.position.y=.45,i.add(e),[-.4,.4].forEach(s=>{let r=re(new st(.22,.22,.1,10),W.plum);r.rotation.x=Math.PI/2,r.position.set(s,.18,.42),i.add(r)});let t=new I(0,.8,0),n=[];return[[W.coral,-.75,2.6,.1],[W.sun,.05,3.15,-.15],[W.purple,.8,2.55,.15],[W.pink,.35,2.2,.55]].forEach(([s,r,o,a],l)=>{let c=re(new Jt(.5,12,10),s,{roughness:.4});c.scale.set(1,1.18,1),c.position.set(r,o,a);let h=new wt().setFromPoints([t,new I(r,o-.6,a)]),u=new qi(h,new xs({color:W.plum}));i.add(c,u),n.push({b:c,line:u,base:new I(r,o,a),phase:l*1.3})}),i.userData.balloons=n,i.userData.anchor=t,i},sayilar(){let i=new Oe,e=re(new st(.25,.38,1.7,6),W.trunk);e.position.y=.85;let t=re(new Rt(1.35,1),W.leaf);t.position.y=2.45,i.add(e,t),[[.5,.2,.85],[-.6,.4,.7],[.9,-.1,.1],[-.2,-.3,.95],[.1,.7,.7],[-.9,-.1,.3],[.6,.6,-.4]].forEach(r=>{let o=new I(...r).normalize().multiplyScalar(1.3),a=re(new Rt(.2,1),W.orange,{roughness:.5});a.position.set(o.x,2.45+o.y,o.z),i.add(a)});let s=re(new st(.55,.4,.45,10),W.wood);return s.position.set(1.3,.23,.8),i.add(s),[[1.15,.85],[1.45,.75],[1.3,.95]].forEach(([r,o],a)=>{let l=re(new Rt(.2,1),W.orange,{roughness:.5});l.position.set(r,.55+(a===2?.15:0),o),i.add(l)}),i},sekiller(){let i=new Oe,e=re(new nt(.9,.9,.9),W.blue);e.position.set(-.7,.45,0),e.rotation.y=.4;let t=re(new Xn(.55,1.2,4),W.sun);t.position.set(.75,.6,-.3);let n=re(new Rt(.48,1),W.coral,{roughness:.5});n.position.set(.3,.48,.75);let s=re(new oi(.38,.15,6,14),W.leaf2);s.position.set(-.7,1.32,0),s.rotation.y=.4;let r=re(new Jr(.35,0),W.purple);return r.position.set(.75,1.6,-.3),i.add(e,t,n,s,r),i.userData.spin=[s,r],i},hafiza(){let i=new Oe,e=re(new nt(1.7,.85,1.1),W.woodDark);e.position.y=.43,i.add(e),[-.55,.55].forEach(s=>{let r=re(new nt(.14,.88,1.14),W.gold,{roughness:.35,metalness:.3});r.position.set(s,.43,0),i.add(r)});let t=new Oe;t.position.set(0,.86,-.55);let n=re(new nt(1.7,.3,1.1),W.woodDark);return n.position.set(0,.15,.55),t.add(n),t.rotation.x=-1.05,i.add(t),[[-.4,W.gold],[0,W.pink],[.4,W.blue],[-.15,W.gold],[.2,W.gold]].forEach(([s,r],o)=>{let a=re(o<3?new Jr(.17,0):new st(.15,.15,.06,10),r,{roughness:.25,metalness:.4,emissive:r,emissiveIntensity:.25});a.position.set(s,.92+o%2*.06,o<3?.1:-.15),i.add(a)}),[[1.35,W.purple,-.25],[1.75,W.cream,.2]].forEach(([s,r,o])=>{let a=re(new nt(.6,.85,.06),r);a.position.set(s,.42,.45),a.rotation.set(-.2,o,o*.5),i.add(a)}),i.userData.lid=t,i},muzik(){let i=new Oe,e=re(new st(.75,.75,.85,14),W.red);e.position.y=.43;let t=re(new st(.78,.78,.06,14),W.cream);t.position.y=.88;let n=re(new st(.79,.79,.08,14),W.sun);n.position.y=.06,i.add(e,t,n),[.4,-.4].forEach((a,l)=>{let c=re(new st(.04,.04,1,5),W.wood);c.position.set(l?-.15:.15,1.15,0),c.rotation.z=a,i.add(c)});let s=new Oe;[W.coral,W.orange,W.sun,W.leaf2,W.blue,W.purple].forEach((a,l)=>{let c=re(new nt(.22,.1,.9-l*.08),a);c.position.set(l*.26,.42,0),s.add(c)});let r=re(new nt(1.6,.35,.12),W.woodDark);r.position.set(.65,.2,0),s.add(r),s.position.set(-2.1,0,.6),s.rotation.y=.3,i.add(s);let o=[];return[[W.pink,-.6,2.2],[W.blue,.7,2.6]].forEach(([a,l,c],h)=>{let u=new Oe,d=re(new Jt(.22,10,8),a);d.scale.set(1.25,.9,.8);let f=re(new nt(.06,.75,.06),W.plum);f.position.set(.22,.36,0),u.add(d,f),u.position.set(l,c,.2),i.add(u),o.push({n:u,y:c,phase:h*1.7})}),i.userData.notes=o,i}};function X0({canvas:i,badgeLayer:e,zones:t,onSelect:n,onTreehouse:s,onPofi:r,onCaptain:o}){let a=new ho({canvas:i,antialias:!0,powerPreference:"high-performance"});a.setPixelRatio(Math.min(devicePixelRatio||1,2)),a.shadowMap.enabled=!0,a.shadowMap.type=fc;let l=new ys,c=document.createElement("canvas");c.width=4,c.height=256;let h=c.getContext("2d"),u=h.createLinearGradient(0,0,0,256);u.addColorStop(0,"#5EC3E6"),u.addColorStop(.55,"#A9E4EE"),u.addColorStop(1,"#FFE6BE"),h.fillStyle=u,h.fillRect(0,0,4,256);let d=new Ys(c);d.colorSpace=kt,l.background=d,l.fog=new Wo("#CDEFF0",90,210);let f=new Kt(40,1,.1,400);l.add(new Ms("#D6F4FF","#FFD9A8",1.35));let m=new Ti("#FFF1D6",2.1);m.position.set(14,22,10),m.castShadow=!0,m.shadow.mapSize.set(1536,1536),Object.assign(m.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:90}),m.shadow.bias=-.0015,l.add(m);let _=new tt(new $r(6,28),new zt({color:"#FFE38A",fog:!1}));_.position.set(70,48,-120),l.add(_),Zb(l);let g=Kb(l),p=G0(l,{position:[0,1.62,15.6],scale:1.8}),x=nS();x.position.y=1.55,l.add(x),[[5.4,34],[11.9,60]].forEach(([D,O])=>{for(let j=0;j<O;j++){let V=j/O*Math.PI*2,K=re(new st(.32,.36,.1,6),W.cream);K.position.set(Math.sin(V)*D,1.63,Math.cos(V)*D),K.rotation.y=Is()*3,l.add(K)}});let M=t.map((D,O)=>{let j=O/t.length*Math.PI*2,V=O%2?14.4:9.4,K=new Oe,le=re(new st(2,2.15,.14,24),W.sandPad);le.position.y=.04,K.add(le);let Me=vh[D.id]();return Me.scale.setScalar(.9),K.add(Me),K.position.set(Math.sin(j)*V,1.55,Math.cos(j)*V),K.rotation.y=j,K.userData.zone=D.id,l.add(K),{...D,group:K,lm:Me,angle:j,anchor:new I(Math.sin(j)*V,1.55+(O%2?3.9:2.7),Math.cos(j)*V)}});for(let D=0;D<11;D++){let O=D/11*Math.PI*2+.3,j=Jb(fn(3.4,4.6)),V=fn(18.4,19.4);j.position.set(Math.sin(O)*V,.65,Math.cos(O)*V),j.rotation.y=-O+Math.PI/2,l.add(j)}for(let D=0;D<12;D++){let O=D/12*Math.PI*2+Math.PI/12+fn(-.06,.06),j=jb(fn(.7,1.1),[W.leaf,W.leaf2,W.leaf3][D%3]),V=D%2?fn(11.9,12.5):fn(3.4,4);j.position.set(Math.sin(O)*V,1.55,Math.cos(O)*V),l.add(j)}for(let D=0;D<18;D++){let O=Is()*Math.PI*2,j=fn(19.6,22),V=Qb(fn(.3,.75));V.position.set(Math.sin(O)*j,.5,Math.cos(O)*j),l.add(V)}let y=[W.pink,W.sun,W.cream,W.purple];for(let D=0;D<70;D++){let O=Is()*Math.PI*2,j=fn(2.8,17);if(M.some(le=>Math.hypot(Math.sin(O)*j-le.group.position.x,Math.cos(O)*j-le.group.position.z)<2.8)||Math.abs(j-5)<.6)continue;let K=re(new Rt(.13,0),y[D%4]);K.position.set(Math.sin(O)*j,1.62,Math.cos(O)*j),l.add(K)}let b=[];for(let D=0;D<6;D++){let O=eS(),j=D/6*Math.PI*2,V=fn(30,48);O.position.set(Math.sin(j)*V,fn(9,14),Math.cos(j)*V),O.userData.a=j,O.userData.r=V,O.userData.s=fn(.012,.03),l.add(O),b.push(O)}let S=tS(),T=cf();T.body.position.set(-.69,.51,0),S.add(T.body),l.add(S);let v=!1,A=0,R=new ys;R.background=new Ue(9560831);let L=new wi(-2,2,2,-2,.1,100);L.position.set(0,7.15,40),L.lookAt(0,1.35,0);let P=new qn(100,100,1,64),z=[];for(let D=0;D<P.attributes.position.count;D++){let O=Rs.clamp((P.attributes.position.getY(D)+26)/40,0,1);z.push(...new Ue(616092).lerp(new Ue(3724741),O).toArray())}P.setAttribute("color",new je(z,3));let F=re(P,16777215,{vertexColors:!0});F.rotation.x=-Math.PI/2,R.add(F);let H=new Ti(16773079,2.3);H.position.set(4,6,5),R.add(H,new Ms(16777215,14995199,2));let Y=F0(R),Z=O0(),ce=N0(),Q=cf(!0);Q.body.position.set(-.72,.54,.18),ce.add(Q.body),R.add(ce);let ie=new tt(new Js(.96,1,56),new zt({color:15073279,transparent:!0,depthWrite:!1}));ie.rotation.x=-Math.PI/2,ie.position.y=.036,R.add(ie);let ae=[],Be=new Jt(1,8,5);for(let D=0;D<32;D++){let O=re(Be,12581367);O.scale.set(.12+D%4*.055,.016,.06),O.position.set((D*7%19-9)*.55,.015,(D*13%29-16)*.33),O.userData={home:O.position.x,width:O.scale.x},ae.push(O),R.add(O)}l.traverse(D=>{if(D.isMesh){let O=D,j=!1;for(;O;)O.userData.noShadow&&(j=!0),O=O.parent;j||(D.castShadow=!0,D.receiveShadow=!0)}});let ge=new xh(f,i);ge.enableDamping=!0,ge.dampingFactor=.08,ge.enablePan=!1,ge.rotateSpeed=.55,ge.zoomSpeed=.6,ge.autoRotate=!0,ge.autoRotateSpeed=.45,ge.target.set(0,2.6,0);let at={dist:26,polar:1.02};function ot(){let D=i.clientWidth||innerWidth,O=i.clientHeight||innerHeight;a.setSize(D,O,!1);let j=D/O,V=j<.85;f.fov=V?50:40,f.aspect=j,f.updateProjectionMatrix();let K=Math.tan(Rs.degToRad(f.fov/2)),le=(V?35:39)/(2*K*j),Me=(V?25.5:31)/(2*K);at={dist:Math.max(le,Me),polar:V?.6:.95},ge.minDistance=at.dist*.62,ge.maxDistance=at.dist*1.2,ge.minPolarAngle=.42,ge.maxPolarAngle=1.22}let mt=new Ai;function te(D,O,j,V=ge.target){mt.set(D,O,j),f.position.setFromSpherical(mt).add(V),f.lookAt(V)}let ee=null;function be({dist:D,polar:O,az:j,target:V,ms:K=900,done:le}){let Me=ge.target.clone(),me=f.position.clone().sub(Me),ne=new Ai().setFromVector3(me),pe=j-ne.theta;for(;pe>Math.PI;)pe-=Math.PI*2;for(;pe<-Math.PI;)pe+=Math.PI*2;ee={t0:performance.now(),ms:K,s0:ne,dist:D,polar:O,dAz:pe,fromT:Me,toT:V||Me,done:le}}function Ye(D){if(!ee)return!1;let O=Math.min(1,(D-ee.t0)/ee.ms),j=O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2,V=ee.fromT.clone().lerp(ee.toT,j);if(ge.target.copy(V),te(ee.s0.radius+(ee.dist-ee.s0.radius)*j,ee.s0.phi+(ee.polar-ee.s0.phi)*j,ee.s0.theta+ee.dAz*j,V),O>=1){let K=ee.done;ee=null,K&&K()}return!0}let Re=M.map(D=>{let O=document.createElement("button");return O.className="zone-badge",O.setAttribute("aria-label",D.title.tr),O.innerHTML=`<span class="zb-ico">${D.icon}</span><span class="zb-name">${D.titleText()}</span>`,O.addEventListener("click",()=>Ge(D.id)),e.append(O),{z:D,b:O}});function Ze(){Re.forEach(({z:D,b:O})=>{O.querySelector(".zb-name").textContent=D.titleText(),O.setAttribute("aria-label",D.titleText())})}let yt=new I;function oe(){let D=i.clientWidth,O=i.clientHeight,j=new he(f.position.x,f.position.z).normalize(),V=null,K=-2;Re.forEach(({z:le,b:Me})=>{yt.copy(le.anchor).project(f);let me=(yt.x*.5+.5)*D,ne=(-yt.y*.5+.5)*O,pe=new he(le.anchor.x,le.anchor.z).normalize().dot(j);Me.style.transform=`translate(${me.toFixed(1)}px, ${ne.toFixed(1)}px) translate(-50%, -100%) scale(${(.72+.28*(pe+1)/2).toFixed(2)})`,Me.classList.toggle("behind",pe<-.25),Me.style.zIndex=String(Math.round((pe+1)*100)),Me.style.visibility=yt.z>1?"hidden":"visible",pe>K&&yt.z<=1&&(K=pe,V=Me)}),Re.forEach(({b:le})=>le.classList.toggle("far",le!==V))}let de=new va,ye=new he,fe=null;i.addEventListener("pointerdown",D=>{fe={x:D.clientX,y:D.clientY,t:performance.now()}}),i.addEventListener("pointerup",D=>{if(v){fe&&Math.hypot(D.clientX-fe.x,D.clientY-fe.y)<15&&(A=xt.getElapsedTime(),Z.splash(),o?.()),fe=null;return}if(!fe)return;let O=Math.hypot(D.clientX-fe.x,D.clientY-fe.y),j=performance.now()-fe.t<450;if(fe=null,O>10||!j||Ve)return;let V=i.getBoundingClientRect();ye.set((D.clientX-V.left)/V.width*2-1,-((D.clientY-V.top)/V.height)*2+1),de.setFromCamera(ye,f);let K=de.intersectObjects([x,S,p.group,...M.map(Me=>Me.group)],!0);if(!K.length)return;let le=K[0].object;for(;le&&!le.userData.zone&&le!==S&&le!==x&&le!==p.group;)le=le.parent;le===S?(S.userData.splash=xt.getElapsedTime(),p.ready&&p.play("wave",{once:!0})):le===p.group?(p.play("wave",{once:!0}),(r||s)&&(r||s)()):le===x?s&&s():le&&Ge(le.userData.zone)});let ve=null;ge.addEventListener("start",()=>{ge.autoRotate=!1,clearTimeout(ve)}),ge.addEventListener("end",()=>{clearTimeout(ve),ve=setTimeout(()=>ge.autoRotate=!0,7e3)});let Ve=!1;function Ge(D){if(Ve)return;let O=M.find(V=>V.id===D);if(!O)return;Ve=!0,ge.enabled=!1,ge.autoRotate=!1;let j=O.group.position.clone().add(new I(0,1.3,0));n(D,"start"),be({dist:9,polar:1.05,az:O.angle,target:j,ms:850,done:()=>n(D,"enter")})}let Xe=!1,Je=0,N=0,xt=new tr,Qe=matchMedia("(prefers-reduced-motion: reduce)"),C=new tt(new Js(.91,1,40),new zt({color:16777215,transparent:!0,depthWrite:!1}));C.rotation.x=-Math.PI/2,l.add(C);function E(D){if(!Xe)return;Je=requestAnimationFrame(E);let O=xt.getElapsedTime(),j=Math.min(.05,(D-N)/1e3||.016);if(N=D,v){let me=i.clientWidth/Math.max(1,i.clientHeight),ne=Math.max(2.45,2.08/me);Object.assign(L,{left:-ne*me,right:ne*me,top:ne,bottom:-ne}),L.updateProjectionMatrix();let pe=O-A;Y(O,!Qe.matches),ce.userData.sailUpdate(O,!Qe.matches),Q.update(O,pe,!Qe.matches);let Ie=Qe.matches?0:O;ae.forEach(($e,B)=>{$e.position.x=$e.userData.home+.16*Math.sin(Ie*.8+B),$e.scale.x=$e.userData.width*(1+.32*Math.sin(Ie*1.7+B))}),ie.visible=pe<1.35&&!Qe.matches,ie.visible&&(ie.scale.set(1.2+pe*.85,.5+pe*.7,1),ie.material.opacity=.72*(1-pe/1.35)),ce.rotation.z=Qe.matches?0:.045*Math.sin(O*2),ce.position.y=Qe.matches?0:.065*Math.sin(O*2.3),a.render(R,L);return}g(O),Ye(D)||ge.update(j),b.forEach(me=>{me.userData.a+=me.userData.s*j,me.position.x=Math.sin(me.userData.a)*me.userData.r,me.position.z=Math.cos(me.userData.a)*me.userData.r});let K=O*.06;S.position.set(Math.sin(K)*29,Math.sin(O*1.4)*.12,Math.cos(K)*21);let le=O-(S.userData.splash??-10),Me=!Qe.matches;if(Me&&le<1&&(S.position.y+=Math.sin(le*Math.PI)*.9),C.visible=le<1.5,C.visible&&(C.position.set(S.position.x,.09,S.position.z),C.scale.setScalar(Me?1+le*2:2),C.material.opacity=.9*(1-le/1.5)),S.rotation.y=K+Math.PI,T.body.rotation.y=Math.atan2(f.position.x-S.position.x,f.position.z-S.position.z)-S.rotation.y,T.update(O,le,Me),S.rotation.z=Math.sin(O*1.2)*.06,x.userData.flag.rotation.x=Math.sin(O*3)*.25,p.ready){let me=Math.atan2(f.position.x-ge.target.x,f.position.z-ge.target.z),ne=15.6;p.group.position.set(Math.sin(me)*ne,1.62,Math.cos(me)*ne),p.update(j),V0(p.group,f,j)}_.lookAt(f.position),M.forEach(me=>{let ne=me.lm.userData;if(ne.sprouts&&Me&&ne.sprouts.forEach((pe,Ie)=>{pe.rotation.z=.09*Math.sin(O*2+Ie),me.id==="izler"&&(pe.position.y=.4*Math.max(0,Math.sin(3*O-Ie*2)))}),ne.balloons&&ne.balloons.forEach(({b:pe,line:Ie,base:$e,phase:B})=>{pe.position.set($e.x+Math.sin(O*.8+B)*.12,$e.y+Math.sin(O*1.3+B)*.15,$e.z),Ie.geometry.setFromPoints([ne.anchor,new I(pe.position.x,pe.position.y-.6,pe.position.z)])}),ne.notes&&ne.notes.forEach(({n:pe,y:Ie,phase:$e})=>{pe.position.y=Ie+Math.sin(O*2+$e)*.2,pe.rotation.z=Math.sin(O*1.5+$e)*.25}),ne.spin&&ne.spin.forEach((pe,Ie)=>pe.rotation.y=O*(Ie?1.4:.9)),ne.lid&&(ne.lid.rotation.x=-1.05+Math.sin(O*1.6)*.12),ne.sheep&&(ne.sheep.position.y=Math.abs(Math.sin(O*2.2))*.12),ne.moles&&ne.moles.forEach((pe,Ie)=>{pe.position.y=-.35+Math.max(0,Math.sin(O*1.8+Ie*2.1))*.55}),ne.bear&&(ne.bear.rotation.z=Math.sin(O*1.6)*.07),ne.brush&&(ne.brush.rotation.z=.5+Math.sin(O*3)*.25),ne.beads&&ne.beads.forEach((pe,Ie)=>{pe.position.x=pe.userData.x+Math.sin(O*1.2+Ie*.7)*.08}),ne.heart){let pe=1+Math.sin(O*3)*.12;ne.heart.scale.setScalar(pe),ne.heart.position.y=2.5+Math.sin(O*1.4)*.12}ne.car&&(ne.car.position.x=Math.sin(O*.55)*1.5,ne.car.rotation.y=Math.cos(O*.55)>0?.2:Math.PI+.2),ne.vane&&(ne.vane.rotation.y=O*.9),ne.cloudPuff&&(ne.cloudPuff.position.x=1.4+Math.sin(O*.7)*.18),ne.drops&&ne.drops.forEach(pe=>{let Ie=(O*1.3+pe.userData.ph)%1;pe.position.y=pe.userData.y0-Ie*1.7,pe.visible=Ie>.05})}),a.render(l,f),oe()}function G(){ot()}addEventListener("resize",G),ot(),te(at.dist*1.9,.55,-1.4);let q=!0;return{visit(D){v=D,D?Z.start():Z.stop(),A=xt.getElapsedTime(),ge.enabled=!D&&!ee&&!Ve},start(){Xe||(Xe=!0,ot(),N=performance.now(),Je=requestAnimationFrame(E),q&&(q=!1,ge.enabled=!1,be({dist:at.dist,polar:at.polar,az:.35,ms:2600,done:()=>{ge.enabled=!0}})))},stop(){Z.stop(),Xe=!1,cancelAnimationFrame(Je)},pofiState(){let D=p.group.position.clone();return D.y+=1.4,D.project(f),p.ready?{...p.state(),x:(D.x+1)/2,y:(1-D.y)/2}:null},debug(){let D=new I(0,1.5,0).project(f);return{c:[D.x,D.y],cam:f.position.toArray().map(O=>+O.toFixed(1)),t:ge.target.toArray(),fov:f.fov,aspect:f.aspect}},back(){Ve=!1,ge.enabled=!1;let D=f.position.clone().sub(ge.target),O=new Ai().setFromVector3(D).theta;be({dist:at.dist,polar:at.polar,az:O,target:new I(0,2.6,0),ms:900,done:()=>{ge.enabled=!0,ve=setTimeout(()=>ge.autoRotate=!0,5e3)}})},refreshBadgeNames:Ze,select:Ge,pofiPlay(D,O){p.ready&&p.play(D,O)},pofiTalk(D){p.ready&&p.talk(D)}}}function iS(i,e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle=e,n.fillRect(0,0,128,128),n.strokeStyle=W.plum,n.lineWidth=10,n.strokeRect(5,5,118,118),n.font="700 84px Fredoka, system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.lineWidth=8,n.strokeText(i,64,70),n.fillStyle="#fff",n.fillText(i,64,70);let s=new Ys(t);return s.colorSpace=kt,s}function _h(i,e,t=1){let n=new sn({map:iS(i,e),roughness:.75});return new tt(new nt(t,t,t),n)}function ff(i,e=1){let t=new Zr;t.moveTo(-1,-1),t.lineTo(1,-1),t.lineTo(1,-.32),t.absarc(1,0,.32,-Math.PI/2,Math.PI/2,!1),t.lineTo(1,1),t.lineTo(.32,1),t.absarc(0,1,.32,0,Math.PI,!1),t.lineTo(-1,1),t.lineTo(-1,-1);let n=new ha(t,{depth:.3,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:1,curveSegments:8});n.center();let s=re(n,i);return s.scale.setScalar(e),s}function sS(){let i=document.createElement("canvas");i.width=i.height=64;let e=i.getContext("2d");for(let n=0;n<8;n++)for(let s=0;s<8;s++)e.fillStyle=(s+n)%2?"#FFFFFF":"#FF6F59",e.fillRect(s*8,n*8,8,8);let t=new Ys(i);return t.colorSpace=kt,t.magFilter=Yt,t}Object.assign(vh,{boyama(){let i=new Oe;[[-.55,.25],[.55,.25],[0,-.5]].forEach(([r,o],a)=>{let l=re(new nt(.1,2.6,.1),W.woodDark);l.position.set(r*.8,1.2,o*.8),l.rotation.set(o>0?-.18:.3,0,-r*.22),i.add(l)});let e=re(new nt(1.8,1.4,.08),W.cream);e.position.set(0,1.75,.3),e.rotation.x=-.18,i.add(e),[[W.red,-.45,1.95,.32],[W.sun,.2,2.05,.28],[W.blue,.45,1.55,.25],[W.leaf2,-.2,1.5,.3],[W.purple,.05,1.75,.22]].forEach(([r,o,a,l])=>{let c=re(new Rt(l,0),r);c.scale.z=.15,c.position.set(o,a,.37),c.rotation.x=-.18,i.add(c)}),[[W.red,1.3,.6],[W.sun,1.55,.05],[W.blue,1.1,-.35]].forEach(([r,o,a])=>{let l=re(new st(.25,.22,.34,10),W.cream);l.position.set(o,.17,a);let c=re(new st(.22,.22,.05,10),r);c.position.set(o,.33,a),i.add(l,c)});let t=new Oe,n=re(new st(.05,.05,1.1,6),W.wood),s=re(new Xn(.09,.26,6),W.coral);return s.position.y=.66,t.add(n,s),t.position.set(1.3,.9,.6),i.add(t),i.userData.brush=t,i},harfler(){let i=new Oe,e=_h("A",W.coral,1.1);e.position.set(-.6,.55,0),e.rotation.y=.25;let t=_h("B",W.blue,1.1);t.position.set(.6,.55,.1),t.rotation.y=-.2;let n=_h("C",W.leaf,1);n.position.set(0,1.6,.05),n.rotation.y=.1;let s=_h("\xC7",W.sun,.8);return s.position.set(1.35,.4,.9),s.rotation.y=-.6,i.add(e,t,n,s),i},yapboz(){let i=new Oe,e=ff(W.coral,.85);e.position.set(-.2,1.05,0),e.rotation.set(-.15,.2,.08);let t=ff(W.sun,.55);t.rotation.x=-Math.PI/2,t.position.set(1.1,.12,.7);let n=ff(W.blue,.55);return n.rotation.set(-Math.PI/2,0,1.2),n.position.set(-1.3,.12,.8),i.add(e,t,n),i},oruntu(){let i=new Oe;[-1.1,1.1].forEach(r=>{let o=re(new nt(.16,2.2,.16),W.woodDark);o.position.set(r,1.1,0),i.add(o)});let e=re(new nt(2.5,.16,.2),W.woodDark);e.position.y=2.2;let t=re(new nt(2.7,.18,.7),W.wood);t.position.y=.09,i.add(e,t);let n=[],s=[[W.coral,W.sun],[W.blue,W.blue,W.pink],[W.leaf2,W.purple,W.sun]];return[.65,1.2,1.75].forEach((r,o)=>{let a=re(new st(.03,.03,2.2,5),W.cream);a.rotation.z=Math.PI/2,a.position.y=r,i.add(a);for(let l=0;l<6;l++){let c=re(new Jt(.17,10,8),s[o][l%s[o].length],{roughness:.4});c.scale.x=.8;let h=-.85+l*.3;c.position.set(h,r,0),c.userData.x=h,i.add(c),n.push(c)}}),i.userData.beads=n,i},besle(){let i=new Oe,e=new tt(new nt(2.8,.05,2.2),new sn({map:sS(),roughness:.9}));e.position.y=.03,e.rotation.y=.25,i.add(e);let t=new Oe,n=re(new Rt(.62,1),"#A86B45");n.scale.set(1,1.1,.9),n.position.y=.62;let s=re(new Rt(.4,1),"#E7C29A");s.scale.set(1,1.1,.5),s.position.set(0,.58,.38);let r=re(new Rt(.45,1),"#A86B45");r.position.y=1.45;let o=re(new Rt(.2,1),"#E7C29A");o.scale.z=.7,o.position.set(0,1.38,.38);let a=re(new Rt(.07,0),W.plum);a.position.set(0,1.44,.53),t.add(n,s,r,o,a),[-.32,.32].forEach(d=>{let f=re(new Rt(.15,0),"#A86B45");f.position.set(d,1.8,0);let m=re(new Rt(.05,0),W.plum);m.position.set(d*.45,1.55,.4);let _=re(new Rt(.17,0),"#A86B45");_.position.set(d*1.5,.15,.4),t.add(f,m,_)}),t.position.set(-.4,.05,-.2),i.add(t),i.userData.bear=t;let l=re(new st(.45,.35,.4,10),W.wood);l.position.set(.9,.25,.4);let c=re(new Rt(.18,1),W.red,{roughness:.5});c.position.set(.85,.55,.4);let h=re(new Rt(.16,1),"#B5D334",{roughness:.5});h.position.set(1.05,.52,.25);let u=re(new oi(.22,.06,6,10,Math.PI*.8),W.sun);return u.position.set(.3,.12,.9),u.rotation.x=-Math.PI/2,i.add(l,c,h,u),i},saklambac(){let i=new Oe,e=[];return[[-1,-.3],[.9,-.5],[0,.8]].forEach(([t,n],s)=>{let r=re(new st(.5,.75,.32,10),W.woodDark);r.position.set(t,.16,n);let o=re(new st(.4,.4,.02,10),W.plum);o.position.set(t,.33,n),i.add(r,o);let a=new Oe,l=re(new Rt(.36,1),"#A86B45");l.scale.y=1.15;let c=re(new Rt(.08,0),W.pink);c.position.set(0,.05,.34),a.add(l,c),[-.13,.13].forEach(u=>{let d=re(new Rt(.05,0),W.plum);d.position.set(u,.17,.3),a.add(d)});let h=new Oe;h.add(a),h.position.set(t,.33,n),i.add(h),e.push(a)}),i.userData.moles=e,i}});Object.assign(vh,{duygular(){let i=new Oe;[[W.sun,-1.1,.25],[W.blue,0,-.1],[W.pink,1.1,.3]].forEach(([n,s,r],o)=>{let a=re(new st(.1,.14,1.1+o*.25,6),W.woodDark);a.position.set(s,(1.1+o*.25)/2,r);let l=re(new Jt(.52,14,12),n,{roughness:.6});l.position.set(s,1.1+o*.25+.4,r),i.add(a,l),[-.19,.19].forEach(h=>{let u=re(new Jt(.08,8,6),W.plum);u.position.set(s+h,1.1+o*.25+.5,r+.45),i.add(u)});let c=re(o===1?new nt(.26,.07,.07):new oi(.17,.05,6,10,Math.PI),W.plum);o!==1&&(c.rotation.z=o===0?Math.PI:0),c.position.set(s,1.1+o*.25+.22,r+.45),i.add(c)});let t=re(new Jt(.3,12,10),W.pink,{roughness:.4,emissive:W.pink,emissiveIntensity:.2});return t.position.set(0,2.5,0),i.add(t),i.userData.heart=t,i},araclar(){let i=new Oe,e=re(new nt(4.4,.08,1.5),"#8A8FA3");e.position.y=.06,e.rotation.y=.2,i.add(e);for(let a=-1;a<=1;a++){let l=re(new nt(.5,.04,.12),W.cream);l.position.set(a*1.3,.12,0),l.rotation.y=.2,i.add(l)}let t=new Oe,n=re(new nt(1.5,.45,.8),W.red);n.position.y=.42;let s=re(new nt(.8,.4,.7),"#8FD6F5");s.position.set(-.05,.82,0),t.add(n,s),[[-.5,.42],[.5,.42],[-.5,-.42],[.5,-.42]].forEach(([a,l])=>{let c=re(new st(.22,.22,.14,10),W.plum);c.rotation.x=Math.PI/2,c.position.set(a,.22,l),t.add(c)}),t.position.y=.1,i.add(t),i.userData.car=t;let r=re(new st(.07,.07,1.8,6),W.woodDark);r.position.set(1.8,.9,1.1);let o=re(new nt(.3,.72,.26),W.plum);return o.position.set(1.8,2,1.1),i.add(r,o),[[W.red,2.22],[W.sun,2],[W.leaf2,1.78]].forEach(([a,l])=>{let c=re(new Jt(.09,8,6),a,{emissive:a,emissiveIntensity:.5});c.position.set(1.8,l,1.25),i.add(c)}),i},hava(){let i=new Oe,e=re(new st(.09,.13,2.6,7),W.cream);e.position.y=1.3,i.add(e);let t=new Oe,n=re(new Xn(.17,.5,4),W.coral);n.rotation.z=-Math.PI/2,n.position.x=.55;let s=re(new nt(.4,.3,.03),W.sun);s.position.x=-.5;let r=re(new nt(1.1,.06,.06),W.woodDark);t.add(n,s,r),t.position.y=2.75,i.add(t),i.userData.vane=t;let o=re(new Jt(.42,14,12),W.sun,{emissive:W.sun,emissiveIntensity:.4});o.position.set(-1.3,2.3,.3),i.add(o);let a=new Oe;[[0,0,.42],[.42,.1,.34],[-.4,.05,.3]].forEach(([h,u,d])=>{let f=re(new Jt(d,10,8),W.white,{roughness:1});f.position.set(h,u,0),a.add(f)}),a.position.set(1.4,2.5,-.2),i.add(a),i.userData.cloudPuff=a;let l=[];for(let h=0;h<5;h++){let u=re(new Xn(.07,.22,5),W.blue,{roughness:.3});u.position.set(1.4+(h-2)*.22,2,-.2+h%2*.12),u.userData.y0=2,u.userData.ph=h*.6,i.add(u),l.push(u)}i.userData.drops=l;let c=re(new st(.6,.6,.04,14),W.shallow,{roughness:.2,metalness:.2});return c.position.set(1.4,.06,.9),c.scale.x=1.4,i.add(c),i}});function $0(i){let e=new Oe;return e.userData.sprouts=[-1,0,1].map((t,n)=>{let s=new Oe;function r(a,l,c,h,u=0,d=0){let f=re(new Jt(1,12,8),a);return f.scale.set(c,h,c),f.position.set(u,l,d),s.add(f),f}let o=[W.pink,W.gold,W.blue][n];if(i){r(o,.54,.52,.63);for(let a of[-1,1])r(W.cream,1.75,.16,.54,a*.23).rotation.z=-a*.21,r(W.plum,1.16,.065,.09,a*.2,.48);r(W.cream,1.14,.55,.51),r(W.pink,1.05,.08,.06,0,.53)}else{r(W.leaf3,.65,.09,.74),r(W.leaf,.55,.19,.48,.24).rotation.z=-.75;for(let a=0;a<6;a++){let l=a*Math.PI/3;r(o,1.44+.35*Math.sin(l),.24,.24,.35*Math.cos(l))}r(W.cream,1.44,.29,.29,0,.16),s.scale.setScalar(.65+n*.38)}return s.position.x=t*1.34,e.add(s),s}),e}Object.assign(vh,{boylar:()=>$0(!1),izler:()=>$0(!0)});var q0=`stroke="${xe}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`,Zn=`stroke="${xe}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`,es=(i,e)=>`<svg viewBox="${e}" xmlns="http://www.w3.org/2000/svg" class="art" aria-hidden="true">${i}</svg>`,Y0={bird:es(`<path d="M6 26 q14 -18 28 -2 q14 -16 28 2" fill="none" ${q0}/>`,"0 0 68 40"),butterfly:es(`<path d="M31 26 q-20 -22 -27 -6 q-5 14 9 18 q12 3 18 -6z" fill="#FF7EB6" ${Zn}/>
    <path d="M31 30 q-17 10 -11 20 q6 8 15 -2 q5 -7 4 -16z" fill="#FF9EC7" ${Zn}/>
    <path d="M37 26 q20 -22 27 -6 q5 14 -9 18 q-12 3 -18 -6z" fill="#FFB4D1" ${Zn}/>
    <path d="M37 30 q17 10 11 20 q-6 8 -15 -2 q-5 -7 -4 -16z" fill="#FFC9DE" ${Zn}/>
    <ellipse cx="34" cy="32" rx="4" ry="15" fill="${xe}"/>
    <path d="M32 18 l-7 -11 M36 18 l7 -11" fill="none" ${Zn}/>
    <circle cx="25" cy="6" r="3" fill="${xe}"/><circle cx="43" cy="6" r="3" fill="${xe}"/>`,"0 0 68 56"),cloud:es(`<path d="M18 44 a16 16 0 0 1 4 -31 a20 20 0 0 1 38 -2 a15 15 0 0 1 2 33z" fill="#fff" ${q0}/>`,"0 0 80 50"),fish:es(`<path d="M44 20 L62 8 q-6 12 0 24z" fill="#FFB347" ${Zn}/>
    <ellipse cx="26" cy="20" rx="24" ry="15" fill="#FFC93C" ${Zn}/>
    <circle cx="14" cy="15" r="3.4" fill="${xe}"/>`,"0 0 68 40"),bee:es(`<ellipse cx="18" cy="8" rx="12" ry="7" fill="#DFF6FF" opacity=".9" ${Zn} transform="rotate(-22 18 8)"/>
    <ellipse cx="34" cy="8" rx="12" ry="7" fill="#DFF6FF" opacity=".9" ${Zn} transform="rotate(22 34 8)"/>
    <ellipse cx="26" cy="28" rx="18" ry="13" fill="#FFD43B" ${Zn}/>
    <path d="M22 16 v24 M31 17 v22" stroke="${xe}" stroke-width="4.5"/>
    <circle cx="41" cy="24" r="2.8" fill="${xe}"/>
    <path d="M44 32 q6 2 8 6" fill="none" ${Zn}/>`,"0 0 60 48"),leaf:es(`<path d="M24 4 q22 14 0 40 q-22 -26 0 -40z" fill="#7ACB5A" ${Zn}/><path d="M24 8 v32" stroke="${xe}" stroke-width="2.5"/>`,"0 0 48 48"),star:es('<circle cx="12" cy="12" r="6" fill="#FFF3B0"/><path d="M12 0 v24 M0 12 h24" stroke="#FFF3B0" stroke-width="3" stroke-linecap="round" opacity=".8"/>',"0 0 24 24"),note:es(`<path d="M20 44 V10 L46 5 V38" fill="none" stroke="#FFD9F2" stroke-width="5" stroke-linejoin="round"/>
    <ellipse cx="13" cy="45" rx="10" ry="8" fill="#FFD9F2"/><ellipse cx="39" cy="40" rx="10" ry="8" fill="#FFD9F2"/>`,"0 0 56 56"),bubble:es('<circle cx="16" cy="16" r="13" fill="#ffffff55" stroke="#ffffffaa" stroke-width="2.5"/><circle cx="11" cy="11" r="3.5" fill="#ffffffcc"/>',"0 0 32 32")},rS={meadow:[["bird",2,[48,70],[16,24],[10,26]],["butterfly",3,[44,62],[9,15],[42,76]],["cloud",2,[74,104],[30,44],[12,22]]],sky:[["cloud",3,[84,124],[26,40],[14,58]],["bird",2,[46,66],[14,22],[16,40]]],orchard:[["bee",3,[40,56],[8,14],[32,70]],["leaf",3,[34,48],[12,20],[16,80]]],blocks:[["star",5,[16,28],[14,24],[14,85]]],treasure:[["star",6,[16,30],[10,20],[14,88]],["bubble",3,[28,44],[16,26],[34,85]]],stage:[["note",4,[44,66],[11,19],[18,70]],["star",6,[14,24],[9,17],[14,80]]],studio:[["butterfly",2,[44,60],[12,18],[18,70]],["star",4,[14,24],[12,20],[16,80]]],abc:[["bird",2,[46,66],[15,23],[12,30]],["butterfly",2,[44,60],[10,16],[46,78]]],puzzle:[["star",5,[16,28],[12,22],[14,85]],["bubble",2,[30,44],[18,26],[34,80]]],beads:[["bubble",4,[28,50],[14,24],[22,85]],["butterfly",2,[42,58],[11,17],[16,60]]],picnic:[["bee",2,[40,56],[9,15],[26,58]],["bird",2,[46,66],[16,24],[12,24]],["cloud",2,[74,104],[30,44],[12,20]]],garden:[["butterfly",3,[44,62],[10,16],[16,52]],["bee",2,[38,54],[8,13],[22,48]]],feelings:[["star",5,[16,28],[12,22],[14,80]],["butterfly",2,[44,60],[11,17],[16,60]]],road:[["cloud",2,[74,104],[28,42],[10,20]],["bird",2,[46,66],[16,24],[14,26]]],weather:[["cloud",2,[74,110],[26,40],[12,24]],["bird",2,[44,64],[15,23],[16,30]]],water:[["fish",3,[50,76],[13,21],[36,85]],["bubble",4,[24,40],[10,18],[32,90]]]},Ba=(i,e)=>i+Math.random()*(e-i);function Z0(i){let e=U("div",{class:"scene","aria-hidden":"true"}),t=rS[i];return!t||wn()||t.forEach(([n,s,r,o,a])=>{for(let l=0;l<s;l++){let c=U("i",{class:`prop prop-${n}`,html:Y0[n]}),h=Ba(...o);c.style.width=`${Ba(...r)|0}px`,c.style.top=`${Ba(...a).toFixed(1)}%`,c.style.animationDuration=`${h.toFixed(1)}s`,c.style.animationDelay=`${(-Math.random()*h).toFixed(1)}s`,c.style.setProperty("--bob",`${Ba(6,20).toFixed(0)}px`),c.style.setProperty("--bobdur",`${Ba(1.6,3.4).toFixed(1)}s`),Math.random()<.5&&c.classList.add("rtl"),e.append(c)}}),e}function Mh(){let i=U("div",{class:"curtain","aria-hidden":"true"},U("span",{class:"cur-blob"}),U("span",{class:"cur-blob"}),U("span",{class:"cur-blob"}));return{el:i,async close(){document.body.append(i),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),i.classList.add("on"),await new Promise(e=>setTimeout(e,wn()?60:460))},async open(){i.classList.remove("on"),i.classList.add("out"),await new Promise(e=>setTimeout(e,wn()?60:520)),i.remove()}}}typeof window<"u"&&(window.__props=Y0);var K0={id:"hayvanlar",title:{tr:"Hayvanlar",en:"Animals"},theme:"meadow",start(i){let t=ht($t),n=0,s=[],r=()=>{s.forEach(a=>a.dispose()),s=[]};L0($t.map(a=>a.id));function o(){if(!i.alive())return;if(r(),n>=8)return i.finish();i.progress(n,8);let a=n<2?2:n<6?3:4,l=t[n%t.length],c=ht([l,...Nt($t.filter(d=>d.id!==l.id),a-1)]),h=!1,u=c.map(d=>{let f=U("span",{class:"cap"}),m=U("button",{class:"choice pop-in",style:{"--tint":d.color},"aria-label":Ht(d.name),html:Wt(d.id)},f),_=mh(m,d.id);return s.push(_),m.addEventListener("click",async()=>{h||(d===l?(h=!0,f.innerHTML=`${Ht(d.name)}${Vh(d.name)?`<small>${Vh(d.name)}</small>`:""}`,m.classList.add("win"),u.forEach(g=>g!==m&&g.classList.add("fade")),i.good(m),_.play("happy").then(()=>i.alive()&&_.play("talk",{loop:!0})),await Promise.all([i.say({tr:`${d.name.tr}! ${d.sound.tr}`,en:`${d.name.en}! ${d.sound.en}`}),Mt(1300)]),_.idle?.(),n++,i.later(o,350)):(i.bad(m),i.say({tr:`Bu ${d.name.tr}. ${l.acc.tr} bul!`,en:`This is a ${d.name.en}. Find ${l.acc.en}!`},l.name)))}),m});u.forEach((d,f)=>d.style.animationDelay=`${f*70}ms`),i.board.replaceChildren(U("div",{class:`choices n${a}`},u)),i.prompt({tr:`${l.acc.tr} bul!`,en:`Find ${l.acc.en}!`},l.name)}return o(),r}};var J0=[{id:"kirmizi",hex:"#FF4B4B",name:{tr:"k\u0131rm\u0131z\u0131",en:"red"}},{id:"mavi",hex:"#3FA7D6",name:{tr:"mavi",en:"blue"}},{id:"sari",hex:"#FFD43B",name:{tr:"sar\u0131",en:"yellow"}},{id:"yesil",hex:"#5BBA6F",name:{tr:"ye\u015Fil",en:"green"}},{id:"turuncu",hex:"#FF9A2E",name:{tr:"turuncu",en:"orange"}},{id:"mor",hex:"#9B6DD6",name:{tr:"mor",en:"purple"}},{id:"pembe",hex:"#FF7EB6",name:{tr:"pembe",en:"pink"}}],j0={id:"balonlar",title:{tr:"Renkli Balonlar",en:"Balloon Pop"},theme:"sky",start(i){let t=ht(J0).slice(0,3),n=0,s=0,r=0,o=U("div",{class:"balloon-field"}),a=U("div",{class:"goal-balloon","aria-hidden":"true"}),l=U("div",{class:"goal-meter"});i.board.replaceChildren(o,U("div",{class:"goal"},a,l));let c=[],h=[],u=0,d=performance.now(),f=0;function m(){let y=t[n];h=ht([y,...ht(J0.filter(b=>b!==y)).slice(0,3)]),a.innerHTML=Fh(y.hex),l.replaceChildren(...Array.from({length:6},(b,S)=>U("i",{class:S<s?"on":"",style:{"--c":y.hex}}))),i.prompt({tr:`${_(y.name.tr)} balonlar\u0131 patlat!`,en:`Pop the ${y.name.en} balloons!`},y.name)}let _=y=>y.charAt(0).toLocaleUpperCase("tr")+y.slice(1);function g(){let y=o.clientWidth,b=t[n],S=Math.random()<.45?b:h[Math.random()*h.length|0],T=Math.max(70,Math.min(110,y/4.2)),v=U("button",{class:"balloon","aria-label":S.name.tr,html:Fh(S.hex)});v.style.width=T+"px";let A={el:v,color:S,x:Math.random()*(y-T),y:o.clientHeight+20,v:55+Math.random()*40+n*12,ph:Math.random()*6,size:T,dead:!1};v.addEventListener("pointerdown",R=>{R.preventDefault(),p(A)}),o.append(v),c.push(A)}function p(y){if(y.dead)return;let b=t[n];if(y.color===b){y.dead=!0;let[S,T]=un(y.el);qe.pop(),xi(S,T-20,14),y.el.classList.add("popped"),setTimeout(()=>y.el.remove(),220),s++,r++,i.progress(r,6*t.length),l.children[s-1]?.classList.add("on"),s>=6&&(i.good(a),n++,s=0,n>=t.length?(M(),c.forEach(v=>v.el.classList.add("fly-away")),i.later(()=>i.finish(),900)):i.later(m,900))}else y.el.classList.remove("wobble"),y.el.offsetWidth,y.el.classList.add("wobble"),qe.wrong(),i.mood("oops")}function x(y){if(!i.alive())return;f=requestAnimationFrame(x);let b=Math.min(.05,(y-d)/1e3);d=y,u+=b;let S=Math.max(.55,1.05-n*.15);u>S&&c.length<9&&(u=0,g()),c=c.filter(T=>{if(T.dead)return!1;T.y-=T.v*b,T.ph+=b*1.6;let v=Math.sin(T.ph)*14;return T.el.style.transform=`translate(${(T.x+v).toFixed(1)}px, ${T.y.toFixed(1)}px) rotate(${(Math.sin(T.ph)*5).toFixed(1)}deg)`,T.y<-T.size*1.8?(T.el.remove(),!1):!0})}function M(){cancelAnimationFrame(f)}return m(),i.progress(0,6*t.length),f=requestAnimationFrame(y=>{d=y,x(y)}),M}};var ka={tr:["s\u0131f\u0131r","bir","iki","\xFC\xE7","d\xF6rt","be\u015F","alt\u0131","yedi","sekiz","dokuz","on"],en:["zero","one","two","three","four","five","six","seven","eight","nine","ten"]},Q0=[[1,3],[2,4],[2,5],[3,5],[3,6],[4,7]],eg=(i,e)=>i+(Math.random()*(e-i+1)|0),tg={id:"sayilar",title:{tr:"Say\u0131lar",en:"Numbers"},theme:"orchard",start(i){let e=Q0.length,t=ht(jn),n=0;function s(){if(!i.alive())return;if(n>=e)return i.finish();i.progress(n,e);let r=eg(...Q0[n]),o=t[n%t.length],a=0,l=!1,c=Array.from({length:r},(d,f)=>{let m=U("b",{class:"count-tag"}),_=U("button",{class:"fruit pop-in",style:{animationDelay:`${f*80}ms`},"aria-label":o.name.tr,html:Fi(o.id)},m);return _.addEventListener("click",()=>{_.classList.contains("counted")||l||(a++,_.classList.add("counted"),m.textContent=String(a),qe.tap(),i.say({tr:ka.tr[a],en:ka.en[a]}),a===r&&u.classList.add("ready"))}),_}),h=new Set([r]);for(;h.size<3;){let d=Math.max(1,Math.min(9,r+eg(-2,2)));h.add(d)}let u=U("div",{class:"answers"},ht([...h]).map(d=>{let f=U("button",{class:"num-btn","aria-label":ka.tr[d]},String(d));return f.addEventListener("click",async()=>{l||(d===r?(l=!0,f.classList.add("win"),c.forEach((m,_)=>{m.classList.contains("counted")||(m.classList.add("counted"),m.lastChild.textContent=String(_+1))}),i.good(f),await Promise.all([i.say({tr:`Evet! ${ka.tr[r]} ${o.name.tr}!`,en:`Yes! ${ka.en[r]} ${r===1?o.name.en.replace(/(ies|s)$/,m=>m==="ies"?"y":""):o.name.en}!`}),Mt(1400)]),n++,i.later(s,300)):(i.bad(f),i.say({tr:"Hadi birlikte sayal\u0131m. Meyvelere dokun!",en:"Let's count together. Tap the fruit!"})))}),f}));i.board.replaceChildren(U("div",{class:"count-stage"},U("div",{class:`basket n${r}`},c)),u),i.prompt({tr:`Ka\xE7 tane ${o.name.tr} var? Dokunarak say!`,en:`How many ${o.name.en}? Tap to count!`})}s()}};var oS={daire:"Daireyi",kare:"Kareyi",ucgen:"\xDC\xE7geni",yildiz:"Y\u0131ld\u0131z\u0131",kalp:"Kalbi",dikdortgen:"Dikd\xF6rtgeni"},ng={id:"sekiller",title:{tr:"\u015Eekiller",en:"Shapes"},theme:"blocks",start(i){let n=0,s=0;function r(){if(!i.alive())return;if(n>=4)return i.finish();let o=Nt(xo,3),a=ht(o),l=new Map,c=U("div",{class:"holes"},o.map(g=>{let p=U("div",{class:"hole pop-in","data-id":g.id,html:dr(g.id,g.color,"hole")});return l.set(g.id,p),p})),h=U("div",{class:"tray"});i.board.replaceChildren(c,h);let u=null;l.forEach((g,p)=>g.addEventListener("click",()=>{u&&f(u,g)}));function d(){if(!i.alive())return;let g=a.shift();if(!g){n++,i.good(c),i.later(r,1300);return}let p=U("button",{class:"piece pop-in","aria-label":g.name.tr,html:dr(g.id,g.color)});p._shape=g,h.replaceChildren(p),_(p),i.prompt({tr:`${oS[g.id]} yerine koy!`,en:`Put the ${g.name.en.toLowerCase()} in its place!`},g.name)}function f(g,p){let x=g._shape;if(p.dataset.id===x.id){let[M,y]=un(p),[b,S]=un(g);g.style.transition="transform .25s cubic-bezier(.3,1.4,.5,1)",g.style.transform=`translate(${M-b+(g._dx||0)}px, ${y-S+(g._dy||0)}px)`,qe.snap(),setTimeout(()=>{p.innerHTML=dr(x.id,x.color),p.classList.add("filled"),g.remove(),s++,i.progress(s,12),i.cheer(p),i.say({tr:`${x.name.tr}!`,en:`${x.name.en}!`}),u=null,i.later(d,700)},260)}else{i.bad(g);let M=xo.find(y=>y.id===p.dataset.id);i.say({tr:`O bir ${M.name.tr.toLocaleLowerCase("tr")}. Bu bir ${x.name.tr.toLocaleLowerCase("tr")}!`,en:`That is a ${M.name.en.toLowerCase()}. This is a ${x.name.en.toLowerCase()}!`}),m(g)}}function m(g){g._dx=g._dy=0,g.style.transition="transform .35s cubic-bezier(.3,1.5,.5,1)",g.style.transform="",g.classList.remove("lifted")}function _(g){let p=0,x=0,M=!1,y=null;g.addEventListener("pointerdown",S=>{y=S.pointerId,g.setPointerCapture(y),p=S.clientX,x=S.clientY,M=!1,g.style.transition="none",g.classList.add("lifted"),qe.tap()}),g.addEventListener("pointermove",S=>{if(S.pointerId!==y)return;let T=S.clientX-p,v=S.clientY-x;Math.hypot(T,v)>6&&(M=!0),g._dx=T,g._dy=v,g.style.transform=`translate(${T}px, ${v}px) scale(1.08)`});let b=S=>{if(S.pointerId!==y)return;if(y=null,!M){u=g,g.classList.add("lifted"),g.style.transform="scale(1.08)";return}g.style.visibility="hidden";let T=document.elementFromPoint(S.clientX,S.clientY)?.closest(".hole");g.style.visibility="";let v=T;if(!v){let[A,R]=un(g),L=1/0;l.forEach(P=>{let[z,F]=un(P),H=Math.hypot(z-A,F-R);H<L&&H<P.clientWidth*.8&&(L=H,v=P)})}v&&!v.classList.contains("filled")?f(g,v):m(g)};g.addEventListener("pointerup",b),g.addEventListener("pointercancel",b)}i.progress(s,12),Mt(250).then(d)}r()}};var pf=[3,4,6],ig={id:"hafiza",title:{tr:"Haf\u0131za Kartlar\u0131",en:"Memory Cards"},theme:"treasure",start(i){let e=0;function t(){if(!i.alive())return;if(e>=pf.length)return i.finish();i.progress(e,pf.length);let n=pf[e],s=Nt($t,n),r=ht([...s,...s]),o=[],a=0,l=!1,c=r.map((h,u)=>{let d=U("button",{class:"mcard pop-in",style:{animationDelay:`${u*45}ms`},"aria-label":"Kart"},U("span",{class:"mc-inner"},U("span",{class:"mc-back",html:rn.star}),U("span",{class:"mc-front",style:{background:h.color},html:Wt(h.id)})));return d._a=h,d.addEventListener("click",async()=>{if(l||d.classList.contains("up")||(d.classList.add("up"),d.setAttribute("aria-label",h.name.tr),qe.flip(),i.say(h.name),o.push(d),o.length<2))return;l=!0;let[f,m]=o;f._a===m._a?(await Mt(350),f.classList.add("match"),m.classList.add("match"),i.good(m),a++,o=[],l=!1,a===n&&(e++,await Mt(1200),t())):(await Mt(1e3),f.classList.remove("up"),m.classList.remove("up"),qe.flip(),o=[],l=!1)}),d});i.board.replaceChildren(U("div",{class:`mgrid p${n}`},c)),i.prompt(e===0?{tr:"Kartlar\u0131 \xE7evir, ayn\u0131 iki hayvan\u0131 bul!",en:"Flip the cards and find two that match!"}:{tr:"S\xFCper! \u015Eimdi daha \xE7ok kart var!",en:"Super! Now there are more cards!"})}t()}};var sg=[{c:"#FF4B4B",n:"Do"},{c:"#FF9A2E",n:"Re"},{c:"#FFD43B",n:"Mi"},{c:"#5BBA6F",n:"Fa"},{c:"#2EC4B6",n:"Sol"},{c:"#3FA7D6",n:"La"},{c:"#9B6DD6",n:"Si"},{c:"#FF7EB6",n:"Do"}],lr=[{name:{tr:"Parla Parla K\xFC\xE7\xFCk Y\u0131ld\u0131z",en:"Twinkle Twinkle Little Star"},notes:[0,0,4,4,5,5,4,3,3,2,2,1,1,0]},{name:{tr:"Ne\u015Fe \u015Eark\u0131s\u0131",en:"Ode to Joy"},notes:[2,2,3,4,4,3,2,1,0,0,1,2,2,1,1]}],rg={id:"muzik",title:{tr:"M\xFCzik",en:"Music"},theme:"stage",start(i){let e=0,t=0,n=!1,s=sg.map((f,m)=>{let _=U("button",{class:"xbar",style:{"--c":f.c,"--h":`${100-m*6}%`},"aria-label":f.n},U("span",{},f.n));return _.addEventListener("pointerdown",g=>{g.preventDefault(),h(m,!0)}),_}),r=U("div",{class:"note-fx","aria-hidden":"true"}),o=U("button",{class:"btn btn-pill","aria-label":"Dinle"},"\u25B6 ",U("span",{},""));i.board.replaceChildren(U("div",{class:"xylo-wrap"},r,U("div",{class:"xylo"},s)),U("div",{class:"xylo-tools"},o));function a(){o.lastChild.textContent=i.label({tr:"Dinle",en:"Listen"})}a();function l(f){let m=s[f];m.classList.remove("hit"),m.offsetWidth,m.classList.add("hit"),qe.note(f);let _=U("i",{style:{left:`${(f+.5)*(100/8)}%`,color:sg[f].c}},f%2?"\u266A":"\u266B");r.append(_),setTimeout(()=>_.remove(),1200)}function c(){s.forEach(m=>m.classList.remove("next"));let f=lr[e];f&&t<f.notes.length&&s[f.notes[t]].classList.add("next")}function h(f,m){if(n&&m||(l(f),!m))return;let _=lr[e];if(_){if(_.notes[t]===f&&(t++,i.progress(lr.slice(0,e).reduce((g,p)=>g+p.notes.length,0)+t,lr.reduce((g,p)=>g+p.notes.length,0)),t>=_.notes.length)){if(s.forEach(g=>g.classList.remove("next")),e++,t=0,i.good(s[f]),e>=lr.length){i.later(()=>i.finish(),1200);return}i.later(()=>d(),1500);return}c()}}async function u(){if(!n){n=!0,s.forEach(f=>f.classList.remove("next"));for(let f of lr[e].notes){if(!i.alive())return;l(f),await Mt(420)}n=!1,c()}}o.addEventListener("click",u);async function d(){if(!i.alive())return;let f=lr[e];await i.prompt({tr:`${f.name.tr} \u015Fark\u0131s\u0131n\u0131 \xE7alal\u0131m! Parlayan tu\u015Fa dokun.`,en:`Let's play ${f.name.en}! Tap the glowing bar.`}),c()}i.progress(0,1),d()}};var vt=`class="rg" stroke="${xe}" stroke-width="3.5" stroke-linejoin="round"`,bh=`fill="none" stroke="${xe}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"`,Sh=i=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" class="art">${i}</svg>`;function aS(){let i="";for(let e=0;e<6;e++)i+=`<ellipse ${vt} cx="100" cy="44" rx="15" ry="22" transform="rotate(${e*60} 100 70)"/>`;return i}var og=[{id:"balik",name:{tr:"Bal\u0131k",en:"Fish"},svg:Sh(`
      <path ${vt} d="M150 100 L192 64 Q184 100 192 136 Z"/>
      <path ${vt} d="M62 66 Q92 22 128 68 Z"/>
      <path ${vt} d="M84 132 Q100 166 118 134 Z"/>
      <ellipse ${vt} cx="96" cy="100" rx="62" ry="40"/>
      <path ${vt} d="M86 62 Q74 100 86 138 L100 139 Q88 100 100 61 Z"/>
      <path ${vt} d="M114 63 Q104 100 114 137 L126 135 Q116 100 126 66 Z"/>
      <circle ${vt} cx="30" cy="52" r="9"/><circle ${vt} cx="46" cy="28" r="6"/><circle ${vt} cx="22" cy="24" r="5"/>
      <circle cx="56" cy="90" r="11" fill="#fff" stroke="${xe}" stroke-width="3.5" pointer-events="none"/>
      <circle cx="58" cy="91" r="5" fill="${xe}" pointer-events="none"/>
      <path ${bh} d="M38 108 q8 6 14 0"/>`)},{id:"ev",name:{tr:"Ev",en:"House"},svg:Sh(`
      <rect ${vt} x="2" y="166" width="196" height="32" rx="6"/>
      <circle ${vt} cx="166" cy="32" r="18"/>
      <path ${vt} d="M20 40 Q20 26 34 28 Q40 14 56 20 Q72 18 70 32 Q78 42 64 44 H30 Q16 44 20 40Z"/>
      <path ${vt} d="M128 44 h18 v40 h-18z"/>
      <rect ${vt} x="42" y="90" width="116" height="78"/>
      <path ${vt} d="M30 94 L100 36 L170 94 Z"/>
      <rect ${vt} x="87" y="118" width="28" height="50" rx="4"/>
      <rect ${vt} x="54" y="106" width="24" height="24" rx="3"/>
      <rect ${vt} x="124" y="106" width="24" height="24" rx="3"/>
      <path ${bh} d="M66 106 v24 M54 118 h24 M136 106 v24 M124 118 h24"/>
      <circle cx="109" cy="144" r="3" fill="${xe}" pointer-events="none"/>`)},{id:"cicek",name:{tr:"\xC7i\xE7ek",en:"Flower"},svg:Sh(`
      <rect ${vt} x="95" y="88" width="10" height="58"/>
      <path ${vt} d="M100 128 Q76 106 58 118 Q78 140 100 128Z"/>
      <path ${vt} d="M100 114 Q124 92 142 104 Q122 128 100 114Z"/>
      ${aS()}
      <circle ${vt} cx="100" cy="70" r="17"/>
      <path ${vt} d="M70 154 H130 L122 194 H78 Z"/>
      <rect ${vt} x="62" y="142" width="76" height="16" rx="5"/>
      <circle cx="94" cy="67" r="2.6" fill="${xe}" pointer-events="none"/><circle cx="106" cy="67" r="2.6" fill="${xe}" pointer-events="none"/>
      <path ${bh} d="M94 75 q6 5 12 0"/>`)},{id:"araba",name:{tr:"Araba",en:"Car"},svg:Sh(`
      <rect ${vt} x="2" y="168" width="196" height="30" rx="6"/>
      <path ${vt} d="M54 108 L74 74 H130 L154 108 Z"/>
      <path ${vt} d="M18 128 Q18 108 40 106 H160 Q182 108 182 128 V148 Q182 156 172 156 H28 Q18 156 18 148 Z"/>
      <path ${vt} d="M70 104 L82 82 H100 V104 Z"/>
      <path ${vt} d="M108 104 V82 H126 L140 104 Z"/>
      <circle ${vt} cx="56" cy="158" r="17"/><circle ${vt} cx="146" cy="158" r="17"/>
      <circle ${vt} cx="171" cy="124" r="6"/>
      <circle cx="56" cy="158" r="6" fill="#fff" stroke="${xe}" stroke-width="3" pointer-events="none"/>
      <circle cx="146" cy="158" r="6" fill="#fff" stroke="${xe}" stroke-width="3" pointer-events="none"/>
      <path ${bh} d="M104 110 V150 M112 122 h10"/>`)}],Eh=[{hex:"#FF4B4B",name:{tr:"k\u0131rm\u0131z\u0131",en:"red"}},{hex:"#FF9A2E",name:{tr:"turuncu",en:"orange"}},{hex:"#FFD43B",name:{tr:"sar\u0131",en:"yellow"}},{hex:"#5BBA6F",name:{tr:"ye\u015Fil",en:"green"}},{hex:"#2EC4B6",name:{tr:"turkuaz",en:"teal"}},{hex:"#3FA7D6",name:{tr:"mavi",en:"blue"}},{hex:"#9B6DD6",name:{tr:"mor",en:"purple"}},{hex:"#FF7EB6",name:{tr:"pembe",en:"pink"}},{hex:"#A86B45",name:{tr:"kahverengi",en:"brown"}},{hex:"#8A8FA3",name:{tr:"gri",en:"gray"}}];var ag={id:"boyama",title:{tr:"Boyama",en:"Coloring"},theme:"studio",start(i){let e=ht(og).slice(0,3),t=0,n=Eh[Math.random()*Eh.length|0],s=Eh.map(o=>{let a=U("button",{class:"swatch",style:{"--c":o.hex},"aria-label":o.name.tr});return a.addEventListener("click",()=>{n=o,s.forEach(l=>l.classList.toggle("on",l===a)),qe.tap(),i.say(o.name)}),o===n&&a.classList.add("on"),a});function r(){if(!i.alive())return;if(t>=e.length)return i.finish();i.progress(t,e.length);let o=e[t],a=U("div",{class:"cpage pop-in",html:o.svg}),l=[...a.querySelectorAll(".rg")],c=U("button",{class:"btn btn-big btn-leaf cdone","aria-label":"Bitti",html:rn.check});c.hidden=!0;let h=!1;l.forEach(u=>{u.setAttribute("fill","#ffffff"),u.addEventListener("pointerdown",d=>{d.preventDefault(),u.setAttribute("fill",n.hex),u.dataset.c="1",u.classList.remove("splash"),u.getBoundingClientRect(),u.classList.add("splash"),qe.paint(),l.filter(m=>m.dataset.c).length>=Math.ceil(l.length*.7)&&c.hidden&&(c.hidden=!1,h||(h=!0,i.say({tr:"\xC7ok g\xFCzel! Bitince kocaman tik tu\u015Funa dokun.",en:"Beautiful! Tap the big check when you are done."})))})}),c.addEventListener("click",async()=>{c.dataset.used||(c.dataset.used="1",a.classList.add("framed"),i.good(a),await Promise.all([i.say({tr:`Harika bir ${o.name.tr.toLocaleLowerCase("tr")} oldu!`,en:`What a great ${o.name.en.toLowerCase()}!`}),Mt(1500)]),t++,r())}),i.board.replaceChildren(U("div",{class:"color-wrap"},a,U("div",{class:"palette"},s,c))),i.prompt({tr:`${o.name.tr} boyayal\u0131m! Bir renk se\xE7, sonra resme dokun.`,en:`Let's color the ${o.name.en.toLowerCase()}! Pick a color, then tap the picture.`})}r()}};var lS="ABC\xC7DEFGHI\u0130JKLMNO\xD6PRS\u015ETU\xDCVYZ".split(""),cS="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),hS={A:"a",B:"be",C:"ce",\u00C7:"\xE7e",D:"de",E:"e",F:"fe",G:"ge",\u011E:"yumu\u015Fak ge",H:"he",I:"\u0131",\u0130:"i",J:"je",K:"ke",L:"le",M:"me",N:"ne",O:"o",\u00D6:"\xF6",P:"pe",R:"re",S:"se",\u015E:"\u015Fe",T:"te",U:"u",\u00DC:"\xFC",V:"ve",Y:"ye",Z:"ze"},uS=i=>i.charAt(0).toLocaleUpperCase("tr")+i.slice(1),dS=i=>i.charAt(0).toUpperCase()+i.slice(1),fS=[...$t.map(i=>({art:()=>Wt(i.id),word:{tr:i.name.tr,en:i.name.en},tint:i.color})),...jn.map(i=>({art:()=>`<div class="fruit-art">${Fi(i.id)}</div>`,word:{tr:uS(i.name.tr),en:dS(i.en1)},tint:"#FFF3D6"}))],lg={id:"harfler",title:{tr:"Harfler",en:"Letters"},theme:"abc",start(i){let t=ct.settings.lang==="en"?"en":"tr",n=t==="en"?cS:lS,s=h=>t==="en"?h.charAt(0).toUpperCase():h.charAt(0).toLocaleUpperCase("tr"),r=h=>t==="en"?h.toLowerCase():h.toLocaleLowerCase("tr"),o=h=>t==="en"?h:hS[h]||h,a=ht(fS),l=0;function c(){if(!i.alive())return;if(l>=8)return i.finish();i.progress(l,8);let h=a[l%a.length],u=h.word[t],d=s(u),f=ht([d,...Nt(n.filter(x=>x!==d),2)]),m=!1,_=U("span",{class:"lt-blank"},"?"),g=U("div",{class:"lt-card pop-in",style:{background:h.tint}},U("div",{class:"lt-art",html:h.art()}),U("div",{class:"lt-word"},_,U("span",{},u.slice(1)))),p=f.map((x,M)=>{let y=U("button",{class:"lt-tile pop-in",style:{animationDelay:`${150+M*80}ms`},"aria-label":x,"data-ok":x===d?"1":null},U("b",{},x),U("small",{},r(x)));return y.addEventListener("click",async()=>{m||(x===d?(m=!0,_.textContent=d,_.classList.add("filled"),y.classList.add("win"),i.good(y),await Promise.all([i.say({tr:`${o(d)}! ${u}!`,en:`${o(d)}! ${u}!`},{en:h.word.en}),Mt(1500)]),l++,i.later(c,250)):(i.bad(y),i.say({tr:`Bu harf ${o(x)}. Bir daha dene!`,en:`That is ${x}. Try again!`})))}),y});i.board.replaceChildren(U("div",{class:"lt-wrap"},g,U("div",{class:"lt-tiles"},p))),i.prompt({tr:`${u}! ${u} hangi harfle ba\u015Flar?`,en:`${u}! What letter does ${u} start with?`},{en:h.word.en})}c()}};var wh=[[2,2],[3,2],[3,3]],cg={id:"yapboz",title:{tr:"Yapboz",en:"Puzzle"},theme:"puzzle",start(i){let e=Nt($t,wh.length),t=0;function n(){if(!i.alive())return;if(t>=wh.length)return i.finish();i.progress(t,wh.length);let[s,r]=wh[t],o=e[t],a=Wt(o.id).replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,""),l=120/s,c=120/r,h=(x,M)=>`<svg viewBox="${x*l} ${M*c} ${l} ${c}" class="art pz-art" overflow="hidden" aria-hidden="true">${a}</svg>`,u=[],d=U("div",{class:"pz-board pop-in",style:{"--cols":s,"--rows":r,background:o.color}},U("div",{class:"pz-ghost",html:Wt(o.id)}));for(let x=0;x<r;x++)for(let M=0;M<s;M++){let y=U("div",{class:"pz-slot","data-i":String(x*s+M)});u.push(y),d.append(y)}let f=0,m=s*r,_=[];for(let x=0;x<r;x++)for(let M=0;M<s;M++){let y=U("button",{class:"pz-piece","data-i":String(x*s+M),style:{background:o.color},"aria-label":`Par\xE7a ${x*s+M+1}`,html:h(M,x)});_.push(y)}let g=U("div",{class:"pz-tray",style:{"--cols":s,"--rows":r}},ht(_));_.forEach((x,M)=>{x.style.setProperty("--tilt",`${(M%2?1:-1)*(3+M%3*2)}deg`),x.classList.add("pop-in"),x.style.animationDelay=`${200+M*60}ms`}),_.forEach(x=>mr(x,{targets:()=>u.filter(M=>!M.dataset.full),onDrop(M,y){return y.dataset.i!==M.dataset.i?(i.bad(M),!1):(M.dataset.done="1",y.dataset.full="1",ls(M,y,{scale:1}).then(()=>{y.innerHTML=M.innerHTML,y.classList.add("full"),M.remove(),qe.snap(),f++,f===m&&p()}),!0)}}));async function p(){d.classList.add("done"),i.good(d),await Promise.all([i.say({tr:`${o.name.tr}! ${o.sound.tr}`,en:`${o.name.en}! ${o.sound.en}`}),Mt(1600)]),t++,n()}i.board.replaceChildren(U("div",{class:"pz-wrap"},d,g)),i.prompt(t===0?{tr:"Yapbozu tamamla! Par\xE7alar\u0131 yerine s\xFCr\xFCkle.",en:"Finish the puzzle! Drag the pieces into place."}:{tr:"\u015Eimdi daha \xE7ok par\xE7a var!",en:"Now there are more pieces!"})}n()}};var mf=()=>jn.map(i=>({key:i.id,svg:Fi(i.id),name:{tr:i.name.tr,en:i.en1}})),gf=()=>xo.map(i=>({key:i.id,svg:dr(i.id,i.color),name:{tr:i.name.tr.toLocaleLowerCase("tr"),en:i.name.en.toLowerCase()}})),yf=[{unit:"AB",pool:mf},{unit:"AB",pool:gf},{unit:"AAB",pool:mf},{unit:"ABB",pool:gf},{unit:"ABC",pool:mf},{unit:"ABC",pool:gf}],hg={id:"oruntu",title:{tr:"\xD6r\xFCnt\xFC",en:"Patterns"},theme:"beads",start(i){let e=0;async function t(){if(!i.alive())return;if(e>=yf.length)return i.finish();i.progress(e,yf.length);let{unit:n,pool:s}=yf[e],r=s(),o=[...new Set(n)],a=Nt(r,o.length),l=Object.fromEntries(o.map((b,S)=>[b,a[S]])),c=n.length===2?5:n.length*2-1+1,h=Array.from({length:c+1},(b,S)=>l[n[S%n.length]]),u=h[h.length-1],f=h.slice(0,-1).map(b=>U("div",{class:"pt-item",html:b.svg})),m=U("div",{class:"pt-item pt-hole"},"?"),_=U("div",{class:"pt-row"},f,m),g=Nt(r.filter(b=>b!==u&&!a.includes(b)),1),p=a.filter(b=>b!==u),x=ht([u,...ht([...p,...g]).slice(0,2)]),M=!0,y=x.map(b=>{let S=U("button",{class:"pt-opt","aria-label":b.name.tr,"data-ok":b===u?"1":null,html:b.svg});return S.addEventListener("click",async()=>{if(!M)if(b===u){M=!0,await ls(S,m,{scale:1}),m.innerHTML=b.svg,m.classList.add("filled"),S.style.visibility="hidden",i.good(m);for(let T=0;T<_.children.length;T++){let v=_.children[T];v.classList.remove("bounce"),v.offsetWidth,v.classList.add("bounce"),qe.note(T%8),await Mt(170)}await Promise.all([i.say({tr:`Evet! S\u0131rada ${b.name.tr} vard\u0131!`,en:`Yes! Next comes the ${b.name.en}!`}),Mt(700)]),e++,t()}else i.bad(S),i.say({tr:"Diziye bir daha bak. Ne tekrar ediyor?",en:"Look again. What repeats?"})}),S});i.board.replaceChildren(U("div",{class:"pt-wrap"},_,U("div",{class:"pt-opts"},y)));for(let b=0;b<f.length;b++){if(!i.alive())return;f[b].classList.add("show"),qe.note(o.indexOf(n[b%n.length])*2%8),await Mt(230)}m.classList.add("show"),M=!1,i.prompt({tr:"S\u0131rada ne var?",en:"What comes next?"})}t()}};var Th={tr:["s\u0131f\u0131r","bir","iki","\xFC\xE7","d\xF6rt","be\u015F","alt\u0131"],en:["zero","one","two","three","four","five","six"]},ug={ayi:"Ay\u0131ya",maymun:"Maymuna",tavsan:"Tav\u015Fana",panda:"Pandaya",fil:"File",kopek:"K\xF6pe\u011Fe",kedi:"Kediye",aslan:"Aslana"},xf=[{n:2,mixed:!1},{n:3,mixed:!1},{n:3,mixed:!0},{n:4,mixed:!0},{n:5,mixed:!0}],pS=(i,e)=>e===1?i.en1:i.name.en,dg={id:"besle",title:{tr:"Hayvan\u0131 Besle",en:"Feed the Animal"},theme:"picnic",start(i){let e=ht($t.filter(s=>ug[s.id])),t=0;function n(){if(!i.alive())return;if(t>=xf.length)return i.finish();i.progress(t,xf.length);let{n:s,mixed:r}=xf[t],o=e[t%e.length],a=jn[Math.random()*jn.length|0],l=Nt(jn.filter(x=>x!==a),2),c=r?ht([...Array(s+1).fill(a),l[0],l[1],l[0]]):ht(Array(s+2).fill(a)),h=0,u=!1,d=U("div",{class:"fd-dots"},Array.from({length:s},()=>U("i"))),f=U("div",{class:"fd-bubble"},U("div",{class:"fd-want",html:Fi(a.id)}),U("b",{},`\xD7 ${s}`),d),m=U("div",{class:"fd-animal pop-in",style:{background:o.color},html:Wt(o.id)}),_=U("div",{class:"fd-scene"},f,m),g=c.map((x,M)=>{let y=U("button",{class:"fd-fruit pop-in",style:{animationDelay:`${200+M*60}ms`},"aria-label":x.name.tr,"data-ok":x===a?"1":null,html:Fi(x.id)});return y._f=x,y});function p(x){if(u||x.dataset.done)return!1;if(x._f!==a)return i.bad(x),m.classList.remove("no"),m.offsetWidth,m.classList.add("no"),i.say({tr:`Hay\u0131r, ben ${a.name.tr} istiyorum!`,en:`No, I want ${a.name.en}!`}),!1;x.dataset.done="1",h++;let M=h;return M===s&&(u=!0),ls(x,m,{scale:.25}).then(async()=>{if(x.style.opacity="0",x.style.pointerEvents="none",qe.chomp(),m.classList.remove("chew"),m.offsetWidth,m.classList.add("chew"),d.children[M-1]?.classList.add("on"),M<s){i.say({tr:Th.tr[M],en:Th.en[M]});return}i.good(m),await Promise.all([i.say({tr:`${Th.tr[s]}! Mmm, \xE7ok doydum, te\u015Fekk\xFCrler!`,en:`${Th.en[s]}! Yum, I'm full, thank you!`}),Mt(1500)]),t++,n()}),!0}g.forEach(x=>mr(x,{targets:()=>[m],onDrop:M=>p(M),tap:M=>p(M)})),i.board.replaceChildren(U("div",{class:"fd-wrap"},_,U("div",{class:"fd-tray"},g))),i.prompt({tr:`${ug[o.id]} ${s} ${a.name.tr} ver!`,en:`Give ${o.acc.en} ${s} ${pS(a,s)}!`})}n()}};var Ah=6,fg={id:"saklambac",title:{tr:"Saklamba\xE7",en:"Peekaboo"},theme:"garden",start(i){let e=Nt($t,2),t=0,n=0,s=0,r=0,o=Array.from({length:9},()=>{let m=U("button",{class:"mole-pop","aria-label":""}),g={cell:U("div",{class:"mole"},U("div",{class:"mole-pit"}),U("div",{class:"mole-win"},m),U("div",{class:"mole-lip"})),pop:m,animal:null,up:!1,timer:0};return m.addEventListener("pointerdown",p=>{p.preventDefault(),u(g)}),g}),a=U("div",{class:"mole-goal-art"}),l=U("div",{class:"goal-meter"});i.board.replaceChildren(U("div",{class:"goal mole-goal"},a,l),U("div",{class:"mole-grid"},o.map(m=>m.cell)));function c(){let m=e[t];a.innerHTML=Wt(m.id),l.replaceChildren(...Array.from({length:Ah},(_,g)=>U("i",{class:g<n?"on":"",style:{"--c":"#FFC93C"}}))),i.prompt({tr:`${m.acc.tr} yakala!`,en:`Catch ${m.acc.en}!`},m.name)}function h(m){m.up=!1,m.cell.classList.remove("up","hit"),m.pop.removeAttribute("data-ok"),clearTimeout(m.timer)}function u(m){if(!m.up)return;let _=e[t];if(m.animal===_){m.cell.classList.add("hit"),qe.boing();let[g,p]=un(m.pop);if(xi(g,p,12),Wa(1),sl([g,p]),m.up=!1,m.pop.removeAttribute("data-ok"),setTimeout(()=>h(m),260),n++,s++,i.progress(s,Ah*e.length),l.children[n-1]?.classList.add("on"),i.mood("happy"),n>=Ah){if(t++,n=0,o.forEach(h),t>=e.length){d=!0,i.later(()=>i.finish(),700);return}d=!0,i.later(()=>{c(),d=!1},900)}}else qe.wrong(),m.pop.classList.remove("shake"),m.pop.offsetWidth,m.pop.classList.add("shake"),i.mood("oops"),Date.now()-r>2500&&(r=Date.now(),i.say({tr:`O ${m.animal.name.tr.toLocaleLowerCase("tr")}! ${_.acc.tr} yakala!`,en:`That's a ${m.animal.name.en.toLowerCase()}! Catch ${_.acc.en}!`}))}let d=!1;function f(){if(i.alive()){if(!d){let m=o.filter(_=>!_.up&&!_.cell.classList.contains("up"));if(m.length&&o.filter(_=>_.up).length<3){let _=m[Math.random()*m.length|0],g=e[t],p=$t.filter(M=>M!==g);_.animal=Math.random()<.5?g:p[Math.random()*p.length|0],_.pop.innerHTML=Wt(_.animal.id),_.pop.setAttribute("aria-label",_.animal.name.tr),_.animal===g&&_.pop.setAttribute("data-ok","1"),_.up=!0,_.cell.classList.add("up"),qe.rise();let x=Math.max(1500,2300-s*60);_.timer=setTimeout(()=>{_.up&&h(_)},x)}}i.later(f,Math.max(650,1e3-s*25))}}return c(),i.progress(0,Ah*e.length),i.later(f,1200),()=>o.forEach(m=>clearTimeout(m.timer))}};var De=`stroke="${xe}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`,gt=`stroke="${xe}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`,Rh=(i,e="0 0 120 120",t="")=>`<svg viewBox="${e}" xmlns="http://www.w3.org/2000/svg" class="art"${t?` role="img" aria-label="${t}"`:' aria-hidden="true"'}>${i}</svg>`,yo=(i,e="#FFD98E")=>`
  <circle cx="60" cy="60" r="46" fill="${e}" ${De}/>
  ${i}`,mS={mutlu:yo(`
    <path d="M36 50 q8 -8 16 0 M68 50 q8 -8 16 0" fill="none" ${De}/>
    <ellipse cx="44" cy="56" rx="6" ry="7" fill="${xe}"/><ellipse cx="76" cy="56" rx="6" ry="7" fill="${xe}"/>
    <circle cx="46" cy="54" r="2.2" fill="#fff"/><circle cx="78" cy="54" r="2.2" fill="#fff"/>
    <path d="M40 74 q20 20 40 0 q-20 8 -40 0z" fill="#B3345A" ${De}/>
    <ellipse cx="32" cy="70" rx="8" ry="5" fill="#FF8FA3" opacity=".6"/><ellipse cx="88" cy="70" rx="8" ry="5" fill="#FF8FA3" opacity=".6"/>`),uzgun:yo(`
    <path d="M32 54 q10 -10 20 -4 M88 54 q-10 -10 -20 -4" fill="none" ${De}/>
    <ellipse cx="44" cy="64" rx="6.5" ry="7.5" fill="${xe}"/><ellipse cx="76" cy="64" rx="6.5" ry="7.5" fill="${xe}"/>
    <circle cx="46" cy="62" r="2.4" fill="#fff"/><circle cx="78" cy="62" r="2.4" fill="#fff"/>
    <path d="M44 90 q16 -14 32 0" fill="none" ${De}/>
    <path class="tear" d="M40 74 q-6 11 0 15 q6 -4 0 -15z" fill="#6EC6E8" ${gt}/>
    <path class="tear" d="M80 78 q-5 9 0 12 q5 -3 0 -12z" fill="#6EC6E8" ${gt}/>`,"#A9C8E8"),kizgin:yo(`
    <path d="M32 44 l20 10 M88 44 l-20 10" fill="none" ${De}/>
    <ellipse cx="44" cy="63" rx="6" ry="6.5" fill="${xe}"/><ellipse cx="76" cy="63" rx="6" ry="6.5" fill="${xe}"/>
    <path d="M44 86 q16 -10 32 0" fill="none" ${De}/>
    <path d="M26 30 q4 -10 10 -12 M60 24 q0 -10 2 -14 M94 30 q-4 -10 -10 -12" fill="none" ${De}/>`,"#FF9C8A"),saskin:yo(`
    <circle cx="44" cy="56" r="11" fill="#fff" ${gt}/><circle cx="76" cy="56" r="11" fill="#fff" ${gt}/>
    <circle cx="44" cy="56" r="5.5" fill="${xe}"/><circle cx="76" cy="56" r="5.5" fill="${xe}"/>
    <path d="M30 40 q10 -8 20 -4 M90 40 q-10 -8 -20 -4" fill="none" ${De}/>
    <ellipse cx="60" cy="84" rx="11" ry="14" fill="#B3345A" ${De}/>`,"#FFE6A3"),korkmus:yo(`
    <circle cx="44" cy="58" r="10" fill="#fff" ${gt}/><circle cx="76" cy="58" r="10" fill="#fff" ${gt}/>
    <circle cx="45" cy="60" r="4.5" fill="${xe}"/><circle cx="77" cy="60" r="4.5" fill="${xe}"/>
    <path d="M30 40 q12 -6 22 -2 M90 40 q-12 -6 -22 -2" fill="none" ${De}/>
    <path d="M40 86 q6 -9 12 0 q6 9 12 0 q6 -9 12 0" fill="none" ${De}/>
    <path d="M18 50 q-9 7 -7 16 M102 50 q9 7 7 16" fill="none" ${gt}/>
    <path d="M26 36 q10 -10 20 -6 M94 36 q-10 -10 -20 -6" fill="none" ${De}/>`,"#D8CDEF"),uykulu:yo(`
    <path d="M34 58 q10 8 20 0 M66 58 q10 8 20 0" fill="none" ${De}/>
    <ellipse cx="60" cy="84" rx="9" ry="11" fill="#B3345A" ${De}/>
    <ellipse cx="30" cy="72" rx="8" ry="5" fill="#FF8FA3" opacity=".5"/><ellipse cx="90" cy="72" rx="8" ry="5" fill="#FF8FA3" opacity=".5"/>
    <text x="95" y="34" font-family="Fredoka, system-ui" font-weight="700" font-size="26" fill="${xe}">z</text>
    <text x="80" y="18" font-family="Fredoka, system-ui" font-weight="700" font-size="18" fill="${xe}">z</text>`,"#CDE7D0")},_f=[{id:"mutlu",name:{tr:"Mutlu",en:"Happy"},line:{tr:"Mutlu olunca g\xFCl\xFCmseriz!",en:"When we are happy we smile!"}},{id:"uzgun",name:{tr:"\xDCzg\xFCn",en:"Sad"},line:{tr:"\xDCzg\xFCn olunca a\u011Flayabiliriz. Sar\u0131lmak iyi gelir.",en:"When we are sad we may cry. A hug helps."}},{id:"kizgin",name:{tr:"K\u0131zg\u0131n",en:"Angry"},line:{tr:"K\u0131z\u0131nca derin nefes al\u0131r\u0131z.",en:"When we are angry we take a deep breath."}},{id:"saskin",name:{tr:"\u015Ea\u015Fk\u0131n",en:"Surprised"},line:{tr:"\u015Ea\u015F\u0131r\u0131nca g\xF6zlerimiz kocaman olur!",en:"When we are surprised our eyes get big!"}},{id:"korkmus",name:{tr:"Korkmu\u015F",en:"Scared"},line:{tr:"Korkunca birine s\xF6yleriz, yan\u0131m\u0131zda olsun.",en:"When we are scared we tell someone to stay close."}},{id:"uykulu",name:{tr:"Uykulu",en:"Sleepy"},line:{tr:"Uykumuz gelince esneriz.",en:"When we are sleepy we yawn."}}],pg=(i,e="")=>Rh(`<g class="creature">${mS[i]}</g>`,"0 0 120 120",e),di=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="${t}" fill="${xe}"/><circle cx="${i}" cy="${e}" r="${t*.45}" fill="#E8E4F0" ${gt}/>`,gS={araba:`<path d="M24 64 L38 42 H78 L96 64 Z" fill="#8FD6F5" ${De}/>
    <path d="M12 86 q0 -22 16 -24 h64 q16 2 16 24 v8 q0 6 -8 6 H20 q-8 0 -8 -6z" fill="#FF5A4E" ${De}/>
    <path d="M42 62 V46 h14 v16z" fill="#DFF4FF" ${gt}/><path d="M64 62 V46 h12 l12 16z" fill="#DFF4FF" ${gt}/>
    ${di(34,98,13)}${di(88,98,13)}
    <circle cx="104" cy="74" r="6" fill="#FFE38A" ${gt}/>`,otobus:`<rect x="8" y="26" width="104" height="62" rx="12" fill="#FFC93C" ${De}/>
    <rect x="18" y="38" width="24" height="20" rx="4" fill="#DFF4FF" ${gt}/>
    <rect x="48" y="38" width="24" height="20" rx="4" fill="#DFF4FF" ${gt}/>
    <rect x="78" y="38" width="24" height="20" rx="4" fill="#DFF4FF" ${gt}/>
    <rect x="8" y="66" width="104" height="10" fill="#FF5A4E" ${gt}/>
    ${di(34,94,13)}${di(88,94,13)}`,itfaiye:`<path d="M6 60 h54 v34 H6z" fill="#E8332A" ${De}/>
    <path d="M60 44 h30 l24 22 v28 H60z" fill="#E8332A" ${De}/>
    <path d="M70 52 h18 l14 14 H70z" fill="#DFF4FF" ${gt}/>
    <path d="M10 56 L62 30" stroke="#C7C2D6" stroke-width="9" stroke-linecap="round"/>
    <path d="M10 56 L62 30" stroke="${xe}" stroke-width="3" fill="none"/>
    ${di(30,98,13)}${di(92,98,13)}
    <circle cx="34" cy="26" r="7" fill="#FFC93C" ${gt}/>`,ucak:`<path d="M52 54 L22 14 h16 l40 38z" fill="#3FA7D6" ${De}/>
    <path d="M52 70 L22 110 h16 l40 -38z" fill="#2E8FBC" ${De}/>
    <path d="M100 48 L114 22 h10 l-4 30z" fill="#3FA7D6" ${De}/>
    <path d="M6 62 q22 -16 50 -16 h26 q18 0 32 16 q-14 16 -32 16 H56 q-28 0 -50 -16z" fill="#F2F4FA" ${De}/>
    <circle cx="38" cy="60" r="5" fill="#8FD6F5" ${gt}/><circle cx="56" cy="60" r="5" fill="#8FD6F5" ${gt}/><circle cx="74" cy="60" r="5" fill="#8FD6F5" ${gt}/>
    <path d="M100 56 q10 4 14 6 q-4 4 -14 6z" fill="#DDE3EC" ${gt}/>`,gemi:`<path d="M8 76 h104 l-16 26 q-4 6 -12 6 H36 q-8 0 -12 -6z" fill="#E8332A" ${De}/>
    <rect x="34" y="44" width="52" height="32" rx="6" fill="#F2F4FA" ${De}/>
    <circle cx="48" cy="60" r="6" fill="#8FD6F5" ${gt}/><circle cx="72" cy="60" r="6" fill="#8FD6F5" ${gt}/>
    <rect x="72" y="18" width="14" height="28" rx="4" fill="#FFC93C" ${De}/>
    <path d="M30 76 h60" stroke="#fff" stroke-width="4" opacity=".6"/>
    <path d="M6 106 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 28 0" fill="none" stroke="#3FA7D6" stroke-width="4" stroke-linecap="round"/>`,tren:`<path d="M10 40 h44 v48 H10z" fill="#5BBA6F" ${De}/>
    <path d="M54 56 h40 q14 0 14 16 v16 H54z" fill="#5BBA6F" ${De}/>
    <rect x="18" y="50" width="26" height="20" rx="4" fill="#DFF4FF" ${gt}/>
    <rect x="66" y="64" width="22" height="16" rx="4" fill="#DFF4FF" ${gt}/>
    <rect x="18" y="20" width="16" height="20" rx="4" fill="#4A9E5C" ${De}/>
    <circle cx="26" cy="12" r="9" fill="#F2F4FA" opacity=".9" ${gt}/>
    ${di(30,94,11)}${di(66,94,10)}${di(94,94,10)}
    <path d="M6 104 h108" stroke="${xe}" stroke-width="5" stroke-linecap="round"/>`,bisiklet:`${di(28,80,24)}${di(92,80,24)}
    <path d="M28 80 L52 40 h22 L92 80 M52 40 L62 80 M74 40 h12" fill="none" stroke="#9B6DD6" stroke-width="6" stroke-linecap="round"/>
    <path d="M44 36 h18" stroke="${xe}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="62" cy="80" r="6" fill="#FFC93C" ${gt}/>`,helikopter:`<ellipse cx="54" cy="66" rx="34" ry="24" fill="#FFC93C" ${De}/>
    <path d="M84 66 h30 v8 h-30z" fill="#FFC93C" ${De}/>
    <path d="M106 48 h10 v26 h-10z" fill="#FF9A2E" ${De}/>
    <circle cx="42" cy="62" r="12" fill="#DFF4FF" ${gt}/>
    <path d="M12 30 h84" stroke="${xe}" stroke-width="6" stroke-linecap="round"/>
    <path d="M54 30 v12" stroke="${xe}" stroke-width="5"/>
    <path d="M30 96 h50 M36 90 v10 M74 90 v10" fill="none" ${De}/>`},vf=[{id:"araba",name:{tr:"Araba",en:"Car"},acc:{tr:"Arabay\u0131",en:"the car"},sound:{tr:"Bip bip!",en:"Beep beep!"}},{id:"otobus",name:{tr:"Otob\xFCs",en:"Bus"},acc:{tr:"Otob\xFCs\xFC",en:"the bus"},sound:{tr:"D\xFCt d\xFCt!",en:"Honk honk!"}},{id:"itfaiye",name:{tr:"\u0130tfaiye",en:"Fire truck"},acc:{tr:"\u0130tfaiyeyi",en:"the fire truck"},sound:{tr:"\u0130i-oo ii-oo!",en:"Wee-ooo!"}},{id:"ucak",name:{tr:"U\xE7ak",en:"Airplane"},acc:{tr:"U\xE7a\u011F\u0131",en:"the airplane"},sound:{tr:"Vuuuuj!",en:"Whoosh!"}},{id:"gemi",name:{tr:"Gemi",en:"Ship"},acc:{tr:"Gemiyi",en:"the ship"},sound:{tr:"D\xFC\xFC\xFCt!",en:"Toot!"}},{id:"tren",name:{tr:"Tren",en:"Train"},acc:{tr:"Treni",en:"the train"},sound:{tr:"\xC7uf \xE7uf!",en:"Choo choo!"}},{id:"bisiklet",name:{tr:"Bisiklet",en:"Bicycle"},acc:{tr:"Bisikleti",en:"the bicycle"},sound:{tr:"Zil zil!",en:"Ring ring!"}},{id:"helikopter",name:{tr:"Helikopter",en:"Helicopter"},acc:{tr:"Helikopteri",en:"the helicopter"},sound:{tr:"Tak tak tak!",en:"Whirr whirr!"}}],mg=(i,e="")=>Rh(`<g class="vehicle">${gS[i]}</g>`,"0 0 120 120",e),yS=()=>{let i="";for(let e=0;e<10;e++)i+=`<rect x="56" y="6" width="8" height="16" rx="4" fill="#FFC93C" ${gt} transform="rotate(${e*36} 60 60)"/>`;return i},xS={gunesli:`<g class="spin-slow">${yS()}</g><circle cx="60" cy="60" r="30" fill="#FFD43B" ${De}/>
    <circle cx="50" cy="56" r="3.5" fill="${xe}"/><circle cx="70" cy="56" r="3.5" fill="${xe}"/>
    <path d="M50 70 q10 10 20 0" fill="none" ${De}/>
    <ellipse cx="42" cy="66" rx="6" ry="4" fill="#FF8FA3" opacity=".6"/><ellipse cx="78" cy="66" rx="6" ry="4" fill="#FF8FA3" opacity=".6"/>`,yagmurlu:`<path d="M30 68 a18 18 0 0 1 5 -35 a23 23 0 0 1 44 -3 a17 17 0 0 1 3 38z" fill="#C9D6E5" ${De}/>
    <g class="drops"><path d="M38 82 q-5 8 0 11 q5 -3 0 -11z" fill="#3FA7D6" ${gt}/>
    <path d="M60 88 q-5 8 0 11 q5 -3 0 -11z" fill="#3FA7D6" ${gt}/>
    <path d="M82 82 q-5 8 0 11 q5 -3 0 -11z" fill="#3FA7D6" ${gt}/></g>`,karli:`<path d="M30 62 a18 18 0 0 1 5 -35 a23 23 0 0 1 44 -3 a17 17 0 0 1 3 38z" fill="#E8EEF5" ${De}/>
    <g class="drops" fill="none" ${gt} stroke="#3FA7D6">
    <path d="M36 80 v14 M30 83 l12 8 M42 83 l-12 8"/>
    <path d="M60 88 v16 M53 92 l14 8 M67 92 l-14 8"/>
    <path d="M84 80 v14 M78 83 l12 8 M90 83 l-12 8"/></g>`,bulutlu:`<path d="M18 80 a18 18 0 0 1 4 -34 a22 22 0 0 1 42 -2 a16 16 0 0 1 2 36z" fill="#F2F4FA" ${De}/>
    <path d="M62 84 a14 14 0 0 1 4 -27 a18 18 0 0 1 33 -1 a13 13 0 0 1 1 28z" fill="#D7DEEA" ${De}/>`,ruzgarli:`<path d="M8 44 h56 a12 12 0 1 0 -11 -16" fill="none" ${De} stroke-width="7"/>
    <path d="M14 66 h74 a13 13 0 1 1 -12 18" fill="none" ${De} stroke-width="7"/>
    <path d="M8 88 h44 a10 10 0 1 0 -9 13" fill="none" ${De} stroke-width="7"/>`,firtinali:`<path d="M26 64 a18 18 0 0 1 5 -35 a23 23 0 0 1 44 -3 a17 17 0 0 1 3 38z" fill="#9AA6B8" ${De}/>
    <path d="M58 68 L40 98 h16 l-8 20 26 -32 H58 l10 -18z" fill="#FFD43B" ${De}/>`},gg=[{id:"gunesli",name:{tr:"G\xFCne\u015Fli",en:"Sunny"},wear:{tr:"\u015Fapka ve g\xF6zl\xFCk",en:"a hat and sunglasses"}},{id:"yagmurlu",name:{tr:"Ya\u011Fmurlu",en:"Rainy"},wear:{tr:"\u015Femsiye ve \xE7izme",en:"an umbrella and boots"}},{id:"karli",name:{tr:"Karl\u0131",en:"Snowy"},wear:{tr:"atk\u0131 ve bere",en:"a scarf and a beanie"}},{id:"bulutlu",name:{tr:"Bulutlu",en:"Cloudy"},wear:{tr:"h\u0131rka",en:"a cardigan"}},{id:"ruzgarli",name:{tr:"R\xFCzg\xE2rl\u0131",en:"Windy"},wear:{tr:"mont",en:"a jacket"}},{id:"firtinali",name:{tr:"F\u0131rt\u0131nal\u0131",en:"Stormy"},wear:{tr:"ya\u011Fmurluk",en:"a raincoat"}}],yg=(i,e="")=>Rh(xS[i],"0 0 120 120",e),_S={sapka:`<path d="M16 72 q44 -16 88 0 q-10 10 -44 10 q-34 0 -44 -10z" fill="#FF6F59" ${De}/>
    <path d="M38 70 q4 -40 22 -42 q20 2 22 42 q-22 8 -44 0z" fill="#FF8A75" ${De}/>`,gozluk:`<circle cx="36" cy="60" r="22" fill="#3B2C5A" opacity=".75" ${De}/><circle cx="84" cy="60" r="22" fill="#3B2C5A" opacity=".75" ${De}/>
    <path d="M58 58 q6 -6 12 0" fill="none" ${De}/><path d="M14 54 L2 48 M106 54 L118 48" ${De}/>`,semsiye:`<path d="M10 60 q50 -52 100 0 q-26 -10 -50 0 q-24 -10 -50 0z" fill="#E8504A" ${De}/>
    <path d="M60 58 v40 q0 12 -14 12 q-10 0 -12 -8" fill="none" ${De} stroke-width="6"/>`,cizme:`<path d="M14 22 h22 v38 q0 10 10 13 l10 4 q6 2 6 9 v8 H14z" fill="#FFC93C" ${De}/>
    <path d="M62 22 h22 v38 q0 10 10 13 l10 4 q6 2 6 9 v8 H62z" fill="#FFC93C" ${De}/>
    <path d="M14 82 h48 M62 82 h48" stroke="${xe}" stroke-width="4"/>
    <path d="M14 30 h22 M62 30 h22" stroke="#E8A91F" stroke-width="5"/>`,atki:`<path d="M18 30 q42 26 84 0 v24 q-42 26 -84 0z" fill="#9B6DD6" ${De}/>
    <path d="M26 54 q10 28 6 44 h26 q4 -20 -4 -38z" fill="#8559C4" ${De}/>
    <path d="M70 52 q12 24 8 46 h24 q2 -24 -8 -40z" fill="#AE83E0" ${De}/>
    <path d="M30 100 v10 M40 100 v10 M50 100 v10 M80 100 v10 M90 100 v10 M100 100 v10" stroke="${xe}" stroke-width="4" stroke-linecap="round"/>
    <path d="M26 42 q34 20 68 0" fill="none" stroke="#C7A6EC" stroke-width="4"/>`,bere:`<path d="M18 80 q42 -14 84 0 v10 q-42 10 -84 0z" fill="#3FA7D6" ${De}/>
    <path d="M26 80 q6 -46 34 -46 q28 0 34 46z" fill="#5BBDE8" ${De}/>
    <circle cx="60" cy="24" r="12" fill="#FFF8EC" ${De}/>`,hirka:`<path d="M36 22 h48 l16 14 v62 H20V36z" fill="#5BBA6F" ${De}/>
    <path d="M60 22 L48 44 L60 98 L72 44z" fill="#4A9E5C" ${gt}/>
    <circle cx="60" cy="56" r="3" fill="#FFF8EC"/><circle cx="60" cy="72" r="3" fill="#FFF8EC"/>`,mont:`<path d="M34 24 h52 q16 4 20 18 l6 28 -20 6 -4 -12 v34 H32V64l-4 12 -20 -6 6 -28 q4 -14 20 -18z" fill="#FF9A2E" ${De}/>
    <path d="M60 24 v74" stroke="${xe}" stroke-width="4"/>
    <path d="M46 24 q14 14 28 0" fill="none" ${De}/>
    <path d="M36 70 h18 M66 70 h18" stroke="#D97B14" stroke-width="5" stroke-linecap="round"/>
    <circle cx="60" cy="40" r="3.5" fill="#FFF8EC" ${gt}/>`,yagmurluk:`<path d="M60 10 q-18 0 -24 14 q-20 6 -22 22 l-4 22 16 4 V98 h68 V72 l16 -4 -4 -22 q-2 -16 -22 -22 q-6 -14 -24 -14z" fill="#FFD43B" ${De}/>
    <path d="M60 24 q-12 -2 -16 -10 q12 -6 32 0 q-4 8 -16 10z" fill="#FFE68A" ${gt}/>
    <path d="M60 30 v68" stroke="${xe}" stroke-width="4"/>
    <path d="M30 68 h12 M78 68 h12" stroke="#E8B923" stroke-width="5" stroke-linecap="round"/>`},Ps={sapka:{tr:"\u015Fapka",en:"hat"},gozluk:{tr:"g\xFCne\u015F g\xF6zl\xFC\u011F\xFC",en:"sunglasses"},semsiye:{tr:"\u015Femsiye",en:"umbrella"},cizme:{tr:"\xE7izme",en:"boots"},atki:{tr:"atk\u0131",en:"scarf"},bere:{tr:"bere",en:"beanie"},hirka:{tr:"h\u0131rka",en:"cardigan"},mont:{tr:"mont",en:"jacket"},yagmurluk:{tr:"ya\u011Fmurluk",en:"raincoat"}},Mf=(i,e="")=>Rh(_S[i],"0 0 120 120",e),xg={gunesli:["sapka","gozluk"],yagmurlu:["semsiye","cizme"],karli:["atki","bere"],bulutlu:["hirka"],ruzgarli:["mont"],firtinali:["yagmurluk","cizme"]};var _g={id:"duygular",title:{tr:"Duygular",en:"Feelings"},theme:"feelings",start(i){let t=ht(_f),n=0;function s(){if(!i.alive())return;if(n>=7)return i.finish();i.progress(n,7);let r=n<2?2:n<5?3:4,o=t[n%t.length],a=ht([o,...Nt(_f.filter(h=>h.id!==o.id),r-1)]),l=!1,c=a.map((h,u)=>{let d=U("span",{class:"cap"}),f=U("button",{class:"choice pop-in",style:{"--tint":"#FFF3DC",animationDelay:`${u*70}ms`},"aria-label":Ht(h.name),html:pg(h.id)},d);return f.addEventListener("click",async()=>{l||(h===o?(l=!0,d.textContent=Ht(h.name),f.classList.add("win"),c.forEach(m=>m!==f&&m.classList.add("fade")),i.good(f),i.mood("wow"),await Promise.all([i.say({tr:`${h.name.tr}! ${h.line.tr}`,en:`${h.name.en}! ${h.line.en}`},h.name),Mt(1700)]),n++,i.later(s,300)):(i.bad(f),i.say({tr:`Bu ${h.name.tr.toLocaleLowerCase("tr")} bir y\xFCz. ${o.name.tr} olan\u0131 bul!`,en:`This face is ${h.name.en.toLowerCase()}. Find the ${o.name.en.toLowerCase()} one!`},o.name)))}),f});i.board.replaceChildren(U("div",{class:`choices n${r}`},c)),i.prompt({tr:`${o.name.tr} olan hangisi?`,en:`Which one is ${o.name.en.toLowerCase()}?`},o.name)}s()}};var vg={id:"araclar",title:{tr:"Ara\xE7lar",en:"Vehicles"},theme:"road",start(i){let t=ht(vf),n=0;function s(){if(!i.alive())return;if(n>=8)return i.finish();i.progress(n,8);let r=n<2?2:n<6?3:4,o=t[n%t.length],a=ht([o,...Nt(vf.filter(h=>h.id!==o.id),r-1)]),l=!1,c=a.map((h,u)=>{let d=U("span",{class:"cap"}),f=U("button",{class:"choice vehicle-card pop-in",style:{"--tint":"#EAF4FF",animationDelay:`${u*70}ms`},"aria-label":Ht(h.name),html:mg(h.id)},d);return f.addEventListener("click",async()=>{l||(h===o?(l=!0,d.textContent=Ht(h.name),f.classList.add("win","drive"),c.forEach(m=>m!==f&&m.classList.add("fade")),qe.whoosh(),i.good(f),await Promise.all([i.say({tr:`${h.name.tr}! ${h.sound.tr}`,en:`${h.name.en}! ${h.sound.en}`},h.name),Mt(1500)]),n++,i.later(s,300)):(i.bad(f),i.say({tr:`Bu ${h.name.tr.toLocaleLowerCase("tr")}. ${o.acc.tr} bul!`,en:`This is a ${h.name.en.toLowerCase()}. Find ${o.acc.en}!`},o.name)))}),f});i.board.replaceChildren(U("div",{class:`choices n${r}`},c)),i.prompt({tr:`${o.acc.tr} bul! ${o.sound.tr}`,en:`Find ${o.acc.en}! ${o.sound.en}`},o.name)}s()}};var Mg={gunesli:{tr:"Bug\xFCn hava g\xFCne\u015Fli!",en:"It's sunny today!"},yagmurlu:{tr:"Bug\xFCn ya\u011Fmur ya\u011F\u0131yor!",en:"It's raining today!"},karli:{tr:"Bug\xFCn kar ya\u011F\u0131yor!",en:"It's snowing today!"},bulutlu:{tr:"Bug\xFCn hava bulutlu.",en:"It's cloudy today."},ruzgarli:{tr:"Bug\xFCn hava r\xFCzg\xE2rl\u0131!",en:"It's windy today!"},firtinali:{tr:"Bug\xFCn f\u0131rt\u0131na var!",en:"It's stormy today!"}},bg={id:"hava",title:{tr:"Hava Durumu",en:"Weather"},theme:"weather",start(i){let e=ht(gg),t=5,n=0;function s(){if(!i.alive())return;if(n>=t)return i.finish();i.progress(n,t);let r=e[n%e.length],o=xg[r.id],a=Object.keys(Ps).filter(p=>!o.includes(p)),l=ht([...o,...Nt(a,Math.max(2,4-o.length))]),c=0,h=U("div",{class:`wx-sky wx-${r.id}`},U("div",{class:"wx-icon",html:yg(r.id)})),u=U("div",{class:"wx-pofi",html:Va()}),d=U("div",{class:"wx-worn"}),f=U("div",{class:"wx-stage"},h,U("div",{class:"wx-char"},u,d)),m=U("div",{class:"wx-tray"}),_=l.map((p,x)=>{let M=U("button",{class:"wx-item pop-in",style:{animationDelay:`${250+x*70}ms`},"aria-label":Ps[p].tr,"data-ok":o.includes(p)?"1":null,html:Mf(p)});return M._id=p,M});m.append(..._);function g(p){if(p.dataset.done)return!1;let x=p._id;if(!o.includes(x))return i.bad(p),u.classList.remove("no"),u.offsetWidth,u.classList.add("no"),i.say({tr:`${Ps[x].tr.charAt(0).toLocaleUpperCase("tr")+Ps[x].tr.slice(1)} bu havaya uymaz.`,en:`A ${Ps[x].en} is not right for this weather.`}),!1;p.dataset.done="1",c++;let M=c;return ls(p,u,{scale:.4}).then(async()=>{p.style.opacity="0",p.style.pointerEvents="none",qe.snap();let y=U("div",{class:"wx-chip pop-in",html:Mf(x)});if(d.append(y),M<o.length){i.cheer(y),i.say({tr:`${Ps[x].tr}! Bir tane daha laz\u0131m.`,en:`${Ps[x].en}! One more is needed.`});return}u.classList.add("ready"),i.good(u),i.mood("happy"),await Promise.all([i.say({tr:`Harika! ${r.name.tr} havada ${r.wear.tr} tam olur.`,en:`Great! On a ${r.name.en.toLowerCase()} day ${r.wear.en} is just right.`}),Mt(1700)]),n++,s()}),!0}_.forEach(p=>mr(p,{targets:()=>[u],onDrop:x=>g(x),tap:x=>g(x)})),i.board.replaceChildren(U("div",{class:"wx-wrap"},f,m)),i.prompt({tr:`${Mg[r.id].tr} Pofi ne giysin?`,en:`${Mg[r.id].en} What should Pofi wear?`},r.name)}s()}};var Ch=[K0,ag,j0,lg,tg,cg,ng,dg,ig,hg,rg,fg,_g,vg,bg,of,af],bf=document.getElementById("app");function vS(){let i=U("button",{class:"btn btn-start","aria-label":"Ba\u015Fla"},U("span",{class:"ico",html:rn.play}),U("span",{},"Ba\u015Fla")),e=U("section",{class:"splash"},U("div",{class:"splash-sun","aria-hidden":"true"}),U("div",{class:"splash-sea","aria-hidden":"true"}),U("div",{class:"splash-inner"},To("splash-mascot"),U("h1",{},U("span",{class:"l1"},"Mete'nin"),U("span",{class:"l2"},"Macera Adas\u0131")),i));bf.append(e),i.addEventListener("click",()=>{np(),Qf(),qe.whoosh(),gi(yi.tap),Ka("island"),Ja(),jf(),e.classList.add("out"),setTimeout(()=>e.remove(),600),Ls.show(!0)},{once:!0})}var Ls=(()=>{let i=U("canvas",{class:"world","aria-label":"Macera Adas\u0131"}),e=U("div",{class:"badges"}),t=To("hub-mascot"),n=U("button",{class:"pofi-btn","aria-label":"Pofi"},t),s=U("button",{class:"btn btn-round btn-leaf album-btn","aria-label":"\xC7\u0131kartma alb\xFCm\xFC",html:rn.album}),r=U("button",{class:"parent-btn","aria-label":"Ebeveyn ayarlar\u0131 (bas\u0131l\u0131 tut)",html:rn.gear}),o=U("button",{class:"trail-menu captain-link"},"\u26F5 Kaptan K\xF6p\xFCk"),a=U("button",{class:"trail-menu captain-back"},"\u2190 Adaya d\xF6n"),l=U("div",{class:"captain-picture",html:'<svg viewBox="0 0 300 260" role="img" aria-label="Kaptan K\xF6p\xFCk"><path fill="#fff7dc" d="M165 24v162h114Z"/><path stroke="#65384a" stroke-width="7" d="M164 18v182"/><g fill="#945138"><circle cx="50" cy="93" r="16"/><circle cx="130" cy="93" r="16"/><ellipse cx="90" cy="165" rx="37" ry="55"/><circle cx="90" cy="118" r="52"/></g><ellipse cx="90" cy="136" rx="34" ry="21" fill="#ffe3b4"/><g fill="#32233b"><circle cx="70" cy="113" r="6"/><circle cx="110" cy="113" r="6"/><ellipse cx="90" cy="129" rx="8" ry="5"/></g><ellipse cx="90" cy="71" rx="42" ry="17" fill="white"/><path stroke="#146b94" stroke-width="11" d="M57 80h66"/><path fill="#ff7158" d="M15 183h273l-40 50H55Z"/><path fill="none" stroke="white" stroke-width="9" d="M5 234q35-17 72 0t72 0t72 0t74 0"/></svg>'}),c=U("strong"),h=U("span",{"aria-live":"polite"}),u=U("div",{class:"captain-caption"},c,h),d=0;function f(){d=(d+1)%ur.length,h.textContent=Ht(ur[d]),_n(ur[d])}function m(R){M.classList.toggle("visiting",R),b.visit?.(R),Us(),R?(d=0,c.textContent=Ht(Df),h.textContent=b.visit?Ht(ur[0]):"",b.visit&&(Oh(),_n(ur[0]))):Ja(),(R?a:o).focus({preventScroll:!0})}o.onclick=()=>m(!0),a.onclick=()=>m(!1);let _=U("button",{class:"trail-menu"}),g=U("dialog",{class:"trail-map"}),p=()=>Ht({tr:"Oyunlar",en:"Games"});function x(){if(g.open||M.classList.contains("leaving"))return;let R=U("button",{"aria-label":Ht({tr:"Kapat",en:"Close"}),onclick:()=>g.close()},"\xD7"),L=[of,af,...Ch.slice(0,-2)].map(P=>U("button",{onclick:()=>{g.close(),Us(),qe.tap(),Ih(P)}},U("span",{html:fr[P.id]}),Ht(P.title)));g.replaceChildren(U("div",{class:"trail-bar"},p(),R),U("div",{class:"trail-grid"},L)),g.showModal()}_.onclick=x;let M=U("section",{class:"hub",hidden:!0},i,e,U("div",{class:"hub-top"},r),U("div",{class:"hub-bottom"},s,o,_),g,l,u,a);bf.append(M);let y=Ch.map(R=>({id:R.id,title:R.title,icon:fr[R.id],titleText:()=>Ht(R.title)})),b=null,S=[{tr:"Merhaba! Ben Pofi. Adada bir yere dokun, oyuna ba\u015Flayal\u0131m!",en:"Hi! I'm Pofi. Tap a place on the island to play!"},{tr:"Aday\u0131 parma\u011F\u0131nla \xE7evirebilirsin!",en:"You can spin the island with your finger!"},{tr:"Buras\u0131 benim a\u011Fa\xE7 evim. Ne g\xFCzel, de\u011Fil mi?",en:"This is my tree house. Nice, right?"},{tr:"Hadi, bir macera se\xE7!",en:"Come on, pick an adventure!"}],T=0;function v(){as(t,"happy"),b&&b.pofiPlay&&b.pofiPlay("wave",{once:!0}),qe.tap(),_n(S[T++%S.length])}function A(){if(!b){if(!i.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"})){M.classList.add("flat-island"),b={start(){location.hash!=="#kaptan"&&x()},stop(){},back(){},refreshBadgeNames(){},debug(){},pofiState(){}};return}b=X0({canvas:i,badgeLayer:e,zones:y,async onSelect(R,L){if(L==="start"){qe.whoosh(),gi(yi.tap),Us(),M.classList.add("leaving");return}let P=Mh();await P.close(),Ih(Ch.find(z=>z.id===R),P)},onTreehouse:v,onPofi:v,onCaptain:f})}}return s.addEventListener("click",()=>{qe.tap(),MS()}),lp(r,1500,bS),{show(R=!1){_.textContent=p(),A(),Ka("island"),Ja(),M.hidden=!1,M.classList.remove("leaving"),M.append($h()),il(),b.refreshBadgeNames(),b.start(),R&&location.hash==="#kaptan"&&m(!0),R&&setTimeout(()=>{M.hidden||M.classList.contains("visiting")||g.open||M.classList.contains("leaving")||(as(t,"happy"),b&&b.pofiPlay&&b.pofiPlay("wave",{once:!0}),_n(S[0]),T=1)},1400)},hide(){b&&b.stop(),M.hidden=!0},back(){b&&b.back()},relabel(){_.textContent=p(),b&&b.refreshBadgeNames()},pofiPlay(R,L){b&&b.pofiPlay&&b.pofiPlay(R,L)},pofiTalk(R){b&&b.pofiTalk&&b.pofiTalk(R)},debug(){return b&&b.debug()},pofiState(){return b&&b.pofiState()}}})(),Sg=null;function Ih(i,e=null){let t=new Set,n=!0,s=null,r=U("button",{class:"btn btn-round btn-sea","aria-label":"Adaya d\xF6n",html:rn.home}),o=U("button",{class:"btn btn-round btn-sun","aria-label":"Tekrar dinle",html:rn.speaker}),a=U("div",{class:"progress",role:"progressbar","aria-valuemin":"0"},U("i",{class:"bar"})),l=U("div",{class:"board"}),c=To("game-mascot"),h=U("h2",{class:"game-title"},Ht(i.title)),u=U("section",{class:`game-screen theme-${i.theme}`},U("header",{class:"game-head"},r,U("div",{class:"head-mid"},h,a),o),l,c);u.prepend(Z0(i.theme)),bf.append(u),u.append($h()),Ls.hide(),Oh(),Ka("play"),requestAnimationFrame(()=>u.classList.add("in")),e&&e.open();let d={board:l,alive:()=>n,label:Ht,later(p,x){let M=setTimeout(()=>{t.delete(M),n&&p()},x);return t.add(M),M},say:(p,x)=>n?_n(p,x):Promise.resolve(),prompt(p,x){return s=[p,x],d.say(p,x)},progress(p,x){a.firstChild.style.width=`${Math.min(100,p/x*100)}%`,a.setAttribute("aria-valuenow",String(p)),a.setAttribute("aria-valuemax",String(x))},mood:p=>as(c,p),good(p){qe.correct(),gi(yi.good);let[x,M]=un(p);xi(x,M),p.classList?.remove("bounce"),p.offsetWidth,p.classList?.add("bounce"),Wa(1),sl([x,M]),as(c,"happy")},cheer(p){qe.correct(),gi(yi.good);let[x,M]=un(p);xi(x,M,12),as(c,"happy")},bad(p){qe.wrong(),gi(yi.bad),p.classList.remove("shake"),p.offsetWidth,p.classList.add("shake"),as(c,"oops")},async finish(){if(!n)return;if(n=!1,m(),Of(i.id),gi(yi.big),await ap()==="again"){let x=Mh();await x.close(),_(!0),Ih(i,x)}else _()}},f=null;function m(){t.forEach(clearTimeout),t.clear();try{f&&f()}catch{}f=null}function _(p=!1){if(n=!1,m(),Us(),p){u.remove();return}Ls.show(),Ls.back(),u.classList.remove("in"),u.classList.add("out"),setTimeout(()=>u.remove(),400),Sg=null}async function g(){qe.tap(),gi(yi.tap);let p=Mh();await p.close(),_(),p.open()}r.addEventListener("click",g),o.addEventListener("click",()=>{qe.tap(),s&&_n(...s)}),c.addEventListener("click",()=>{s&&_n(...s),as(c,"happy"),gi(yi.tap)}),Sg={close:_},f=i.start(d)||null}function MS(){let i=U("button",{class:"btn btn-round btn-sea","aria-label":"Kapat",html:rn.close}),e=ct.stickers.length,t=U("div",{class:"album-grid"},$t.map(s=>{let r=ct.stickers.includes(s.id),o=U("button",{class:`sticker ${r?"":"locked"}`,style:{background:r?s.color:""},"aria-label":r?Ht(s.name):"Kilitli \xE7\u0131kartma",html:Wt(s.id)});return o.addEventListener("click",()=>{r?(qe.correct(),o.classList.remove("bounce"),o.offsetWidth,o.classList.add("bounce"),_n({tr:`${s.name.tr}! ${s.sound.tr}`,en:`${s.name.en}! ${s.sound.en}`})):(qe.tap(),_n({tr:"Bu \xE7\u0131kartmay\u0131 kazanmak i\xE7in oyun oyna!",en:"Play a game to win this sticker!"}))}),o})),n=U("div",{class:"overlay album"},U("div",{class:"album-card",role:"dialog","aria-modal":"true"},U("header",{},U("h2",{},Ht({tr:"\xC7\u0131kartma Alb\xFCm\xFCm",en:"My Sticker Book"})),U("span",{class:"album-count"},`${e} / ${$t.length}`),i),t));document.body.append(n),_n(e?{tr:`${e} \xE7\u0131kartman var! Harika!`,en:`You have ${e} stickers! Great!`}:{tr:"Oyun oynayarak \xE7\u0131kartma topla!",en:"Play games to collect stickers!"}),i.addEventListener("click",()=>{qe.tap(),Us(),n.classList.add("out"),setTimeout(()=>n.remove(),250)})}function bS(){qe.tap();let i=ct.settings,e=(r,o,a,l)=>U("div",{class:"seg",role:"radiogroup","aria-label":r},a.map(([c,h])=>{let u=U("button",{class:c===o?"on":"",role:"radio","aria-checked":String(c===o)},h);return u.addEventListener("click",()=>{u.parentElement.querySelectorAll("button").forEach(d=>{d.classList.remove("on"),d.setAttribute("aria-checked","false")}),u.classList.add("on"),u.setAttribute("aria-checked","true"),l(c),Fs(),qe.tap()}),u})),t=U("button",{class:"btn btn-round btn-sea","aria-label":"Kapat",html:rn.close}),n=U("button",{class:"btn btn-pill btn-danger"},"\u0130lerlemeyi s\u0131f\u0131rla");n.addEventListener("click",()=>{if(n.dataset.sure){Bf(),il(),n.textContent="S\u0131f\u0131rland\u0131",n.disabled=!0;return}n.dataset.sure="1",n.textContent="Emin misin? Tekrar dokun"});let s=U("div",{class:"overlay parent"},U("div",{class:"parent-card",role:"dialog","aria-modal":"true","aria-label":"Ebeveyn ayarlar\u0131"},U("header",{},U("h2",{},"Ebeveyn ayarlar\u0131"),t),U("label",{},"Oyun dili"),e("Oyun dili",i.lang,[["tr","T\xFCrk\xE7e"],["en","English"],["both","T\xFCrk\xE7e + English"]],r=>{i.lang=r,Ls.relabel()}),U("p",{class:"hint"},"\u201CT\xFCrk\xE7e + English\u201D se\xE7ilince y\xF6nergeler T\xFCrk\xE7e, ard\u0131ndan kelimeler \u0130ngilizce s\xF6ylenir."),U("label",{},"Seslendirme"),e("Seslendirme",i.voice,[[!0,"A\xE7\u0131k"],[!1,"Kapal\u0131"]],r=>{i.voice=r}),U("label",{},"Ses efektleri"),e("Ses efektleri",i.sound,[[!0,"A\xE7\u0131k"],[!1,"Kapal\u0131"]],r=>{i.sound=r}),U("label",{},"Arka plan m\xFCzi\u011Fi"),e("Arka plan m\xFCzi\u011Fi",i.music,[[!0,"A\xE7\u0131k"],[!1,"Kapal\u0131"]],r=>{i.music=r,$f()}),U("label",{},"Titre\u015Fim"),e("Titre\u015Fim",i.haptics,[[!0,"A\xE7\u0131k"],[!1,"Kapal\u0131"]],r=>{i.haptics=r,gi(yi.good)}),U("label",{},"Seslendirmeyi dinle ve se\xE7"),e("Ses kayna\u011F\u0131",i.localVoice??"auto",[["auto","Otomatik"],[!1,"Klip"],[!0,"Cihaz"]],r=>{i.localVoice=r,_n({tr:"Merhaba! Ben Pofi. Adada bir yere dokun, oyuna ba\u015Flayal\u0131m!",en:"Hi! I'm Pofi. Tap a place on the island to play!"})}),U("label",{},"Konu\u015Fma h\u0131z\u0131"),e("Konu\u015Fma h\u0131z\u0131",i.rate,[[.8,"Yava\u015F"],[.95,"Normal"],[1.1,"H\u0131zl\u0131"]],r=>{i.rate=r,_n({tr:"Merhaba Mete!",en:"Hello Mete!"})}),U("div",{class:"parent-stats"},U("span",{},`Y\u0131ld\u0131z: ${ct.stars}`),U("span",{},`\xC7\u0131kartma: ${ct.stickers.length}/${$t.length}`)),n,U("p",{class:"hint"},"Otomatik mod geli\u015Fmi\u015F yerel T\xFCrk\xE7e sesi tercih eder. Cihaz se\xE7ene\u011Fi yaln\u0131zca yerel sesleri kullan\u0131r. Se\xE7ilen kaynak yoksa di\u011Feri denenir. H\u0131z ayar\u0131 cihaz sesi i\xE7indir.")));document.body.append(s),t.addEventListener("click",()=>{qe.tap(),s.classList.add("out"),setTimeout(()=>s.remove(),250)})}tl(i=>Ls.pofiTalk&&Ls.pofiTalk(i));vS();"serviceWorker"in navigator&&location.protocol==="https:"&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));window.__macera={openGame:i=>Ih(Ch.find(e=>e.id===i)),hub:Ls,store:ct};
