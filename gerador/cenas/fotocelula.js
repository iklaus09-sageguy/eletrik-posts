/* EletriK - Fotocélula */
const relF = () => `<rect x="-30" y="-20" width="60" height="70" rx="10" fill="#fff" class="ol"/><ellipse cx="0" cy="-20" rx="30" ry="14" fill="#CFE3FF" class="ol" style="stroke-width:4"/><circle cx="0" cy="-22" r="7" fill="${K.navy}"/>`;
const lampF = (on=true) => `<rect x="-8" y="-60" width="16" height="50" rx="4" fill="#3A4152"/><path d="M-40,-10 H40 L26,20 H-26 Z" fill="#3A4152" class="ol"/>${on?`<path d="M-24,22 L-60,110 H60 L24,22 Z" fill="#FFE27A" opacity=".55"/>`:''}`;
const moonF = () => `<path d="M10,-30 A32,32 0 1 0 30,20 A26,26 0 1 1 10,-30 Z" fill="#FFC21A" class="ol" style="stroke-width:4"/>`;
const IT=[['sensor NÃO VÊ lâmpada nem poste',`<g transform="scale(.3)">${relF()}</g>`],['virado pro CÉU, sem SOMBRA',`<g transform="scale(.4)">${moonF()}</g>`],['POTÊNCIA máxima e TENSÃO',T(0,10,20,'W/V',{c:'r9',fill:K.blue})],['modelo pra LED',`<g transform="scale(.3)">${lampF(false)}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'FOTOCÉLULA') + T(540,495,84,'ACENDE SOZINHA') +
    T(540,640,100,'~R$ 5/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,-20) scale(1.2)">${lampF()}</g><g transform="translate(130,-60) scale(1.3)">${relF()}</g><g transform="translate(140,110)">${moonF()}</g>`)}</g>` + kikoCover() + coverBanner('ILUMINAÇÃO'),
  titles: [[0,2,'Veio com defeito?','defeito'],[3,4,'Mas atenção!','atenção'],[5,5,'É a posição','posição'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,11,'A conta','conta'],[12,16,'4 dicas','dicas'],[17,17,'Acesa de dia','dia'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-60,0) scale(1.3)">${lampF()}</g><g transform="translate(80,-60) scale(1.2)">${relF()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Fica piscando!','Veio com defeito!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('lp', box(880,460,'o sensor vê a lâmpada',`<g transform="translate(-290,-10)">${lampF()}</g><g transform="translate(-180,60)">${relF()}</g>${T(170,-50,36,'acende, ilumina o sensor',{c:'r9',fill:K.navy})}${T(170,15,38,'acha que é DIA',{c:'r9',fill:K.orange})}${T(170,80,38,'e APAGA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('ps', box(440,440,'é a posição',`<g transform="translate(0,-30) scale(1.4)">${relF()}</g>${T(0,110,32,'não é DEFEITO',{c:'r9',fill:'#22A55A'})}${T(0,155,32,'é a POSIÇÃO',{c:'r9',fill:K.orange})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Como funciona',`<g transform="translate(0,58) scale(.6)">${relF()}</g>`],['2','A economia',T(0,70,60,'R$',{c:'r9',fill:'#22A55A'})],['3','Onde instalar',T(0,72,56,'?',{c:'r9',fill:K.orange})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cf', box(880,460,'como funciona',`<g transform="translate(-260,20) scale(1.3)">${relF()}</g>${T(170,-50,38,'sensor de LUZ',{c:'r9',fill:K.navy})}${T(170,15,38,'escureceu: LIGA',{c:'r9',fill:'#22A55A'})}${T(170,80,38,'amanheceu: DESLIGA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'LED 15 W × 12 h × 30 ≈ 5,4 kWh ≈ R$ 5')}`+sub('c1',0,0,`${T(0,-95,44,'esqueceu de dia (24 h): ~R$ 10',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-15,44,'lâmpada antiga 100 W: ~R$ 32',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'fotocélula + LED: hora CERTA',{c:'r9',fill:'#22A55A'})}${T(0,185,42,'casa não fica no ESCURO',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ad', box(880,460,'acesa de dia',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'acesa de DIA direto?',{c:'r9',fill:K.navy})}${T(170,15,36,'a fotocélula QUEIMOU',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'desliga e TROCA',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'longe da luz, virada pro céu',{c:'r9',fill:K.blue})}${T(0,10,46,'PISCAR É POSIÇÃO',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'não é defeito',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(1.3)">${relF()}</g>${T(-150,-60,36,'~R$ 5/mês com LED',{a:'start',c:'r9',fill:'#22A55A'})}${T(-150,0,36,'sem ver a LÂMPADA',{a:'start',c:'r9',fill:K.blue})}${T(-150,60,36,'modelo pra LED',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
