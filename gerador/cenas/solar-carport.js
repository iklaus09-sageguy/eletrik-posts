/* EletriK - Cobertura solar na garagem */
const carC = () => `<path d="M-90,10 L-60,-30 H50 L85,10 Z" fill="#E0301E" class="ol"/><rect x="-110" y="8" width="220" height="44" rx="14" fill="#E0301E" class="ol"/><path d="M-50,-24 H-5 V6 H-70 Z M5,-24 H45 L70,6 H5 Z" fill="#BFE3FF"/><circle cx="-60" cy="54" r="18" fill="#3A4152" class="ol"/><circle cx="60" cy="54" r="18" fill="#3A4152" class="ol"/>`;
const roofC = () => `<g transform="rotate(-6)"><rect x="-170" y="-14" width="340" height="24" rx="3" fill="${K.blue}" class="ol" style="stroke-width:4"/><path d="M-85,-14 V10 M0,-14 V10 M85,-14 V10" stroke="#7FA2FF" stroke-width="3"/></g>`;
const sunC = () => `<circle r="32" fill="#FFC21A" class="ol" style="stroke-width:4"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0,-44 V-58" stroke="#FFC21A" stroke-width="7" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}`;
const carport = () => `<g transform="translate(-150,-150) scale(.7)">${sunC()}</g><g transform="translate(0,-70)">${roofC()}</g><path d="M-140,-50 V110 M140,-80 V110" stroke="#5A6275" stroke-width="10"/><g transform="translate(0,58) scale(.85)">${carC()}</g><rect x="-180" y="108" width="360" height="10" rx="4" fill="#9AA3B5"/>`;
const IT=[['estrutura pro VENTO, com projeto',`<path d="M-24,-20 V22 M24,-20 V22 M-30,-20 H30" stroke="#5A6275" stroke-width="7" fill="none"/>`],['VEDAÇÃO contra goteira',`<g transform="scale(.25)">${dropIcon()}</g>`],['cabos FORA do alcance',`<path d="M-26,0 q13,-20 26,0 t26,0" stroke="${K.navy}" stroke-width="6" fill="none"/>`],['estrutura ATERRADA',`<path d="M0,-22 V4 M-20,4 H20 M-13,12 H13 M-6,20 H6" stroke="#22A55A" stroke-width="6" stroke-linecap="round"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'COBERTURA SOLAR') + T(540,495,84,'NA GARAGEM?') +
    T(540,640,100,'≈ R$ 320/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,10) scale(1.05)">${carport()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR'),
  titles: [[0,2,'Só enfeite?','enfeite'],[3,4,'Mas atenção!','atenção'],[5,5,'O bônus','bônus'],[6,6,'Fica até o final!','final'],[7,7,'Quantas placas cabem','placas'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Cuidado com os cabos','cabos'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-10,20)">${carport()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Placa na garagem','é só enfeite!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ig', box(880,460,'gera igual',`<g transform="translate(-230,20) scale(.9)">${carport()}</g>${T(190,-50,40,'SOL DIRETO',{c:'r9',fill:K.orange})}${T(190,10,38,'sem SOMBRA',{c:'r9',fill:K.navy})}${T(190,80,38,'virada pro NORTE',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('bn', box(440,440,'o bônus',`<g transform="translate(0,-20) scale(.75)">${carport()}</g>${T(0,120,30,'a placa VIRA o telhado',{c:'r9',fill:K.blue})}${T(0,165,30,'e dá SOMBRA pro carro',{c:'r9',fill:'#22A55A'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quanto gera',T(0,70,60,'kWh',{c:'r9',fill:K.blue})],['2','Estrutura',`<g transform="translate(0,65) scale(.3)">${carport()}</g>`],['3','Cuidados',`<g transform="translate(0,60) scale(.35)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('pl', box(880,460,'quantas placas cabem',`<g transform="translate(-230,20) scale(.9)">${carport()}</g>${T(190,-50,40,'1 vaga ≈ 12 m²',{c:'r9',fill:K.navy})}${T(190,15,44,'~6 placas',{c:'r9',fill:K.blue})}${T(190,80,36,'de 550 W',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'6 × 550 W = 3,3 kWp')}`+sub('c1',0,0,`${T(0,-95,40,'~4,5 h de sol, com perdas ≈ 360 kWh',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,52,'≈ R$ 320/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,42,'estrutura custa MAIS',{c:'r9',fill:'#E0301E'})}${T(0,185,40,'mas já é a COBERTURA',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('cb', box(880,460,'cuidado com os cabos',`<g transform="translate(-250,0) scale(.9)">${sparkIcon()}</g>${T(170,-50,38,'com luz: tem TENSÃO',{c:'r9',fill:'#E0301E'})}${T(170,15,36,'não mexe nos CABOS',{c:'r9',fill:K.navy})}${T(170,80,32,'mangueira longe deles',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'SOL DIRETO gera igual',{c:'r9',fill:'#22A55A'})}${T(0,10,50,'ESTRUTURA COM PROJETO',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(380,80,'sem sombra',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-250,20) scale(.75)">${carport()}</g>${T(-80,-60,38,'1 vaga, 6 placas',{a:'start',c:'r9',fill:K.blue})}${T(-80,0,38,'≈ R$ 320/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-80,60,38,'e SOMBRA',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
