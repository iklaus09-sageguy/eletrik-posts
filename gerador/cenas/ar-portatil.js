/* EletriK - Ar-condicionado portátil */
const port = () => `<rect x="-60" y="-110" width="120" height="220" rx="16" fill="#fff" class="ol"/><rect x="-40" y="-90" width="80" height="30" rx="6" fill="#E8ECF5" class="ol" style="stroke-width:3"/>${[-30,-15,0,15,30].map(y=>`<path d="M-40,${y} H40" stroke="#9AA3B5" stroke-width="4"/>`).join('')}<path d="M60,-40 Q120,-40 130,-110" stroke="#9AA3B5" stroke-width="26" fill="none"/>`;
const splitP = () => `<rect x="-150" y="-50" width="300" height="100" rx="20" fill="#fff" class="ol"/><path d="M-130,25 H130" stroke="#9AA3B5" stroke-width="5"/><circle cx="110" cy="-20" r="7" fill="#22A55A"/>`;
const winP = () => `<rect x="-70" y="-80" width="140" height="160" fill="#BFE3FF" class="ol"/><path d="M0,-80 V80 M-70,0 H70" stroke="${K.navy}" stroke-width="5"/>`;
const waterT = () => `<rect x="-40" y="-40" width="80" height="80" rx="8" fill="#E8ECF5" class="ol"/><rect x="-34" y="0" width="68" height="34" fill="#4DA8FF"/>`;
const IT=[['mangueira CURTA, reta e VEDADA',`<g transform="scale(.3)">${winP()}</g>`],['cômodo PEQUENO, porta fechada',T(0,12,28,'m²',{c:'r9',fill:K.blue})],['127 V ≈ 10 A: tomada de 20 A, sem BENJAMIM',`<g transform="scale(.35)">${breakerIcon('ap')}</g>`],['esvazie o reservatório de ÁGUA',`<g transform="scale(.5)">${waterT()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'AR PORTÁTIL') + T(540,495,84,'VALE A PENA?') +
    T(540,640,100,'DEPENDE!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,40) scale(1)">${port()}</g><g transform="translate(130,-60) scale(.7)">${winP()}</g>`)}</g>` + kikoCover() + coverBanner('AR PORTÁTIL'),
  titles: [[0,2,'Igual ao split?','split'],[3,4,'Mas atenção!','atenção'],[5,5,'Ar quente nas frestas','frestas'],[6,6,'Fica até o final!','final'],[7,7,'Gela menos','menos'],
    [8,11,'A conta','conta'],[12,16,'4 dicas','dicas'],[17,17,'Quando vale','vale'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[11,11]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-50,40)">${port()}</g><g transform="translate(160,-130) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Igual ao split','e sem obra!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'igualzinho?',K.navy,'#fff',42), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('qt', box(880,460,'a parte quente',`${sub('q0',-210,0,`<g transform="translate(0,-10) scale(.55)">${splitP()}</g>${T(0,-80,30,'split',{c:'r9',fill:K.navy})}${T(0,90,32,'quente fica FORA',{c:'r9',fill:'#22A55A'})}`)}${sub('q1',210,0,`<g transform="translate(-20,-10) scale(.6)">${port()}</g>${T(0,120,32,'quente fica DENTRO',{c:'r9',fill:'#E0301E'})}`)}`), {x:540,y:620, in:s(4), out:s(5), subs:[['q0',s(4,.1)],['q1',s(4,.45)]]});
    el('fr', box(440,440,'1 mangueira só',`<g transform="translate(-40,-10) scale(.6)">${port()}</g><path d="M110,-40 H60 M110,0 H60 M110,40 H60" stroke="#E0301E" stroke-width="8" stroke-linecap="round"/>${T(0,150,32,'puxa ar QUENTE de fora',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A diferença',T(0,70,56,'≠',{c:'r9',fill:K.blue})],['2','O consumo',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['3','Quando vale',T(0,70,56,'✓',{c:'r9',fill:'#22A55A'})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('gm', box(880,460,'mesmos 12.000 BTU',`${sub('g0',-210,0,`<g transform="translate(0,-40) scale(.55)">${port()}</g>${T(0,100,36,'gela MENOS',{c:'r9',fill:'#E0301E'})}${T(0,150,36,'gasta MAIS',{c:'r9',fill:'#E0301E'})}`)}${sub('g1',210,0,`<g transform="translate(0,-40) scale(.6)">${splitP()}</g>${T(0,100,36,'split inverter',{c:'r9',fill:'#22A55A'})}`)}`), {x:540,y:620, in:s(7), out:s(8), subs:[['g0',s(7,.1)],['g1',s(7,.5)]]});
    el('ct', box(880,500,null,`${T(0,-170,42,'portátil 1.300 W × 8 h/noite × 30')}`+sub('c1',0,0,`${T(0,-95,48,'≈ 312 kWh ≈ R$ 281',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,44,'split inverter ≈ 192 kWh ≈ R$ 173',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,50,'≈ R$ 108/mês a mais',{c:'r9',fill:K.orange})}${T(0,185,40,'≈ R$ 1.300/ano',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('qv', box(880,460,'quando vale',`<g transform="translate(-260,20) scale(.75)">${port()}</g>${T(120,-40,44,'ALUGUEL',{c:'r9',fill:K.blue})}${T(120,20,36,'ou poucos dias no ano',{c:'r9',fill:K.navy})}${T(120,100,44,'resolve bem',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-70,44,'portátil: QUEBRA-GALHO',{c:'r9',fill:K.orange})}${T(0,20,48,'todo dia: SPLIT INVERTER',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,460,null,`<g transform="translate(-280,20) scale(.7)">${port()}</g>${T(-160,-40,38,'sem obra, mas',{a:'start',c:'r9',fill:K.navy})}${T(-160,20,38,'gela menos e gasta',{a:'start',c:'r9',fill:K.navy})}${T(-160,80,40,'~R$ 100/mês a mais',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
