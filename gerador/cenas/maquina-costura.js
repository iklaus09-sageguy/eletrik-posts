/* EletriK - Máquina de costura */
const sewM = () => `<path d="M-120,40 V-40 Q-120,-70 -90,-70 H90 Q110,-70 110,-50 V-10 H40 V40" fill="#fff" class="ol"/><rect x="-140" y="40" width="280" height="30" rx="6" fill="#C9CED9" class="ol"/><rect x="70" y="-10" width="10" height="40" fill="#5A6275"/><circle cx="-80" cy="-30" r="20" fill="${K.blue}" class="ol" style="stroke-width:4"/>`;
const motM = (spin=false) => `<rect x="-60" y="-40" width="120" height="80" rx="14" fill="#5A6275" class="ol"/><circle cx="70" cy="0" r="24" fill="#9AA3B5" class="ol"/>${spin?`<path d="M45,-35 A40,40 0 0,1 95,-20" stroke="#FF6A13" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M95,35 A40,40 0 0,1 45,20" stroke="#FF6A13" stroke-width="6" fill="none" stroke-linecap="round"/>`:''}`;
const pedM = () => `<path d="M-50,20 L50,-10 L55,10 L-45,40 Z" fill="#3A4152" class="ol"/>`;
const IT=[['desliga o MOTOR no intervalo',`<g transform="scale(.3)">${motM()}</g>`],['confere a TENSÃO: 127 ou 220 V',T(0,10,26,'220V',{c:'r9',fill:K.blue})],['tomada com TERRA',`<g transform="scale(.45)">${outletIcon()}</g>`],['várias máquinas: CIRCUITO próprio',`<g transform="scale(.3)">${breakerIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'MÁQUINA DE COSTURA') + T(540,495,84,'GASTA MUITO?') +
    T(540,640,100,'−R$ 50/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,-30) scale(1.2)">${sewM()}</g><g transform="translate(0,150) scale(.8)">${motM(true)}</g>`)}</g>` + kikoCover() + coverBanner('COSTURA'),
  titles: [[0,2,'Dobra a conta?','conta'],[3,4,'Mas atenção!','atenção'],[5,5,'Motor servo','servo'],[6,6,'Fica até o final!','final'],[7,7,'Motor de embreagem','embreagem'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Choquinho','Choquinho'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,30) scale(1.2)">${sewM()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Costurar pra fora','dobra a conta!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('dm', box(880,460,'doméstica × industrial',`<g transform="translate(-250,20) scale(.75)">${sewM()}</g>${T(-250,-90,40,'~100 W',{c:'r9',fill:'#22A55A'})}<g transform="translate(150,20)">${motM(true)}</g>${T(150,-90,40,'~400 W',{c:'r9',fill:'#E0301E'})}${T(150,110,30,'industrial antiga GIRA sempre',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('sv', box(440,440,'motor servo',`<g transform="translate(0,-60)">${motM()}</g><g transform="translate(0,40)">${pedM()}</g>${T(0,130,32,'só gira no PEDAL',{c:'r9',fill:'#22A55A'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','O motor',`<g transform="translate(0,60) scale(.4)">${motM()}</g>`],['3','A tomada',`<g transform="translate(0,40) scale(.4)">${outletIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('em', box(880,460,'motor de embreagem',`<g transform="translate(-250,0) scale(1.1)">${motM(true)}</g>${T(170,-50,38,'embreagem engata',{c:'r9',fill:K.navy})}${T(170,10,38,'motor sempre GIRANDO',{c:'r9',fill:K.orange})}${T(170,80,38,'gasta PARADA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'embreagem 400 W × 8 h × 22 ≈ 70 kWh')}`+sub('c1',0,0,`${T(0,-95,48,'≈ R$ 63/mês',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,44,'servo ≈ 15 kWh ≈ R$ 13',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,50,'≈ −R$ 50/mês por máquina',{c:'r9',fill:'#22A55A'})}${T(0,185,38,'doméstica: < R$ 2',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ch', box(880,460,'choquinho na máquina?',`<g transform="translate(-250,0) scale(.9)">${sparkIcon()}</g>${T(170,-50,38,'não é NORMAL',{c:'r9',fill:'#E0301E'})}${T(170,15,38,'é FUGA de corrente',{c:'r9',fill:K.navy})}${T(170,80,34,'chama um ELETRICISTA',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'girando parado GASTA parado',{c:'r9',fill:'#E0301E'})}${T(0,10,52,'O SERVO SE PAGA',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'tomada com terra',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,20) scale(.75)">${sewM()}</g>${T(-90,-60,38,'doméstica: pouco',{a:'start',c:'r9',fill:K.blue})}${T(-90,0,38,'embreagem ≈ R$ 63',{a:'start',c:'r9',fill:'#E0301E'})}${T(-90,60,38,'servo ≈ R$ 13',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
