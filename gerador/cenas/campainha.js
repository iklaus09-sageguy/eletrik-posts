/* EletriK - Campainha e interfone */
const btn = (wet=false) => `<rect x="-55" y="-80" width="110" height="160" rx="14" fill="#E8ECF5" class="ol"/><circle cx="0" cy="0" r="30" fill="${K.orange}" class="ol" style="stroke-width:4"/>${wet?`<path d="M-40,-120 l-10,20 M0,-130 l-10,20 M40,-120 l-10,20" stroke="#4DA8FF" stroke-width="6" stroke-linecap="round"/>`:''}`;
const wall = () => `<rect x="-120" y="-150" width="240" height="300" fill="#D9C7A8" class="ol"/>${[-100,-40,20,80].map((y,i)=>`<path d="M-120,${y} H120" stroke="#B8A27E" stroke-width="3"/>`).join('')}`;
const cigarra = () => `<circle r="60" fill="#C9CED9" class="ol"/><circle r="24" fill="#3A4152"/>${T(0,95,24,'127 V',{c:'r9',fill:'#E0301E'})}`;
const ifone = () => `<rect x="-55" y="-100" width="110" height="200" rx="18" fill="#fff" class="ol"/><rect x="-35" y="-70" width="70" height="80" rx="8" fill="#3A4152"/>${[-20,0,20].map(x=>`<circle cx="${x}" cy="50" r="7" fill="${K.navy}"/>`).join('')}`;
const fng = () => `<path d="M-15,60 V-30 A15,15 0 0 1 15,-30 V60 Z" fill="#F2C29B" class="ol" style="stroke-width:4"/>`;
const rain = () => [-60,-20,20,60].map((x,i)=>`<path d="M${x},${-40+i%2*20} l-12,26" stroke="#4DA8FF" stroke-width="6" stroke-linecap="round"/>`).join('');
const tube = (both=true) => `<rect x="-200" y="-40" width="400" height="80" rx="40" fill="#E8ECF5" class="ol"/><path d="M-190,-12 H190" stroke="${K.blue}" stroke-width="8"/>${both?`<path d="M-190,14 H190" stroke="#E0301E" stroke-width="8"/>`:''}`;
const IT=[['campainha SEM FIO ou de 12 V',`<g transform="scale(.32)">${btn()}</g>`],['botão PROTEGIDO da chuva',`<g transform="scale(.6)">${rain()}</g>`],['circuito com DR',`<g transform="scale(.35)">${breakerIcon('cp')}</g>`],['interfone em cano SEPARADO',`<g transform="scale(.42)">${ifone()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'CAMPAINHA') + T(540,495,84,'DANDO CHOQUE?') +
    T(540,640,100,'É DEFEITO!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,20)">${wall()}</g><g transform="translate(-60,20)">${btn(true)}</g><g transform="translate(120,-60) scale(1.1)">${sparkIcon()}</g>`)}</g>` + kikoCover() + coverBanner('CAMPAINHA'),
  titles: [[0,2,'Campainha dando choque?','choque'],[3,4,'Mas atenção!','atenção'],[5,5,'Por que dá choque','choque'],[6,6,'Fica até o final!','final'],[7,7,'E o interfone?','interfone'],
    [8,11,'A conta do perigo','perigo'],[12,16,'4 passos','passos'],[17,17,'Levou choque?','choque'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-60,20)">${wall()}</g><g transform="translate(-60,20)">${btn()}</g><g transform="translate(130,-60) scale(1.1)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('É normal,','só estática!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ca', box(880,460,'campainha antiga',`<g transform="translate(-250,-10)">${cigarra()}</g><path d="M-170,-10 H60" stroke="#E0301E" stroke-width="8"/>${T(-50,-30,30,'127 V',{c:'r9',fill:'#E0301E'})}<g transform="translate(220,20) scale(.85)">${wall()}</g><g transform="translate(220,20) scale(.85)">${btn(true)}</g>${T(0,190,34,'e o botão toma chuva',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('dd', box(440,440,'por que dá choque',`<g transform="translate(-50,-30) scale(.9)">${btn(true)}</g><g transform="translate(60,40) rotate(-30)">${fng()}</g><g transform="translate(70,-70) scale(.8)">${sparkIcon()}</g>${T(0,150,32,'tensão chega no dedo',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Por que',`<g transform="translate(0,40) scale(.7)">${sparkIcon()}</g>`],['2','O perigo',T(0,70,64,'mA',{c:'r9',fill:K.blue})],['3','Solução',`<g transform="translate(0,40) scale(.6)">${helmetIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('if', box(880,460,'e o interfone?',`<g transform="translate(-300,-10) scale(.9)">${ifone()}</g>${T(-300,130,28,'tensão baixa',{c:'r9',fill:'#22A55A'})}<g transform="translate(110,-40)">${tube()}</g>${T(-50,-110,26,'interfone',{c:'r9',fill:K.blue})}${T(-50,40,26,'energia 127 V',{c:'r9',fill:'#E0301E'})}<g transform="translate(260,-40) scale(.7)">${sparkIcon()}</g>${T(110,130,34,'MESMO CANO = risco',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'mão molhada: ~1.000 Ω')}`+sub('c1',0,0,`${T(0,-95,52,'127 V ÷ 1.000 Ω = 127 mA',{c:'r9',fill:'#E0301E'})}${T(0,-35,34,'perigo acima de 30 mA',{c:'r9',fill:K.navy})}`)+sub('c2',0,0,`<rect x="-400" y="0" width="800" height="4" fill="#E8ECF5"/>${T(0,75,50,'12 V ÷ 1.000 Ω = 12 mA',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`${T(0,165,40,'solução: TIRAR o 127 V do botão',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,32,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('lc', box(880,460,'levou choque?',`<g transform="translate(-250,-10) scale(1.2)">${alertIcon()}</g>${T(120,-60,40,'NÃO teste de novo',{c:'r9',fill:'#E0301E'})}${T(120,60,34,'desliga o disjuntor',{c:'r9',fill:K.navy})}${T(120,140,36,'e chama o eletricista',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'botão na rua:')}${T(0,10,52,'NADA DE 127 V',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(440,80,'tomando chuva',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,10) scale(.9)">${btn()}</g>${T(-150,-30,46,'não é estática,',{a:'start',c:'r9',fill:K.navy})}${T(-150,50,56,'é DEFEITO',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
