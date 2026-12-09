/* EletriK - Portão eletrônico */
const gate = () => `<rect x="-200" y="-110" width="400" height="220" fill="#7C8496" class="ol"/>${[-160,-100,-40,20,80,140].map(x=>`<rect x="${x}" y="-95" width="30" height="190" fill="#9AA3B5"/>`).join('')}<path d="M-200,120 H200" stroke="${K.navy}" stroke-width="10"/><path d="M-200,120 H200" stroke="#FFD84D" stroke-width="4" stroke-dasharray="10 10"/>`;
const mot = () => `<rect x="-70" y="-50" width="140" height="100" rx="14" fill="#3A4152" class="ol"/><rect x="-50" y="-30" width="60" height="60" rx="8" fill="#1E2433"/><circle cx="40" cy="0" r="16" fill="#FFD84D" class="ol" style="stroke-width:3"/>`;
const cap = () => `<rect x="-35" y="-60" width="70" height="120" rx="14" fill="#2B6CD8" class="ol"/>${T(0,8,22,'µF',{c:'r9',fill:'#fff'})}<path d="M-12,-60 V-85 M12,-60 V-85" stroke="${K.navy}" stroke-width="6"/>`;
const eye = (beam=true) => `<rect x="-20" y="-35" width="40" height="70" rx="8" fill="#fff" class="ol" style="stroke-width:4"/><circle r="10" fill="#E0301E"/>${beam?`<path d="M20,0 H300" stroke="#E0301E" stroke-width="5" stroke-dasharray="14 10"/>`:''}`;
const remote = () => `<rect x="-30" y="-55" width="60" height="110" rx="14" fill="${K.navy}" class="ol"/>${[-20,10].map(y=>`<circle cx="0" cy="${y}" r="11" fill="${K.orange}"/>`).join('')}`;
const boxC = () => `<rect x="-50" y="-30" width="100" height="70" rx="6" fill="#C98A4B" class="ol"/><path d="M-50,-10 H50" stroke="#8A5A2E" stroke-width="4"/>`;
const IT=[['FOTOCÉLULA: teste com uma caixa',`<g transform="scale(.5)">${eye(false)}</g>`],['FORÇA ajustada: encostou, volta',`<g transform="scale(.32)">${mot()}</g>`],['capacitor: MESMO µF e tensão',`<g transform="scale(.35)">${cap()}</g>`],['TERRA + DR e destrava MANUAL',`<path d="M0,-26 V0 M-26,0 H26 M-16,10 H16 M-6,20 H6" stroke="${K.navy}" stroke-width="6" stroke-linecap="round"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PORTÃO') + T(540,495,84,'ELETRÔNICO') +
    T(540,640,100,'GASTA MUITO?',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,40) scale(1)">${gate()}</g><g transform="translate(140,-150) scale(.7)">${bigQ()}</g>`)}</g>` + kikoCover() + coverBanner('PORTÃO'),
  titles: [[0,2,'Portão gasta muito?','gasta'],[3,4,'Mas atenção!','atenção'],[5,5,'O que importa','importa'],[6,6,'Fica até o final!','final'],[7,7,'O capacitor','capacitor'],
    [8,11,'A conta do consumo','consumo'],[12,16,'4 cuidados','cuidados'],[17,17,'Atenção!','Atenção'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(0,40) scale(1)">${gate()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Gasta uma','fortuna!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('cs', box(880,460,'quem gasta mais?',`${sub('m0',-210,0,`<g transform="translate(0,-50)">${mot()}</g>${T(0,50,34,'motor abrindo',{c:'r9',fill:K.navy})}${T(0,110,44,'quase nada',{c:'r9',fill:'#22A55A'})}`)}${sub('m1',210,0,`<g transform="translate(0,-50)"><rect x="-70" y="-50" width="140" height="100" rx="10" fill="#E8ECF5" class="ol"/><circle cx="-40" cy="-20" r="10" fill="#22A55A"/>${T(10,10,24,'CENTRAL',{c:'r9',fill:K.navy})}</g>${T(0,50,34,'central em espera',{c:'r9',fill:K.navy})}${T(0,110,44,'gasta MAIS',{c:'r9',fill:K.orange})}`)}`), {x:540,y:620, in:s(4), out:s(5), subs:[['m0',s(4,.2)],['m1',s(4,.5)]]});
    el('sg', box(440,440,'o que importa',`<g transform="translate(0,-20) scale(1.3)">${helmetIcon()}</g>${T(0,140,44,'SEGURANÇA',{c:'r9',fill:K.blue})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Consumo',T(0,70,64,'kWh',{c:'r9',fill:K.blue})],['2','Capacitor',`<g transform="translate(0,40) scale(.9)">${cap()}</g>`],['3','Segurança',`<g transform="translate(0,40) scale(.6)">${helmetIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cp', box(880,460,'o capacitor',`<g transform="translate(-220,0) scale(1.4)">${mot()}</g><path d="M-110,0 H-10" stroke="${K.orange}" stroke-width="8"/><g transform="translate(60,10) scale(1.1)">${cap()}</g>${T(270,-30,36,'fraco:',{c:'r9',fill:K.navy})}${T(270,30,44,'ZUMBE',{c:'r9',fill:'#E0301E'})}${T(270,80,28,'e não sai',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'motor ~400 W × 15 s')}`+sub('c1',0,0,`${T(0,-100,40,'10 aberturas/dia ≈ 0,5 kWh/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`${T(0,-20,40,'central 4 W × 24 h ≈ 3 kWh/mês',{c:'r9',fill:K.orange})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,130,58,'total ≈ R$ 3/mês',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,32,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('at', box(880,460,'atenção',`<g transform="translate(-60,20) scale(.9)">${gate()}</g><g transform="translate(-260,-10) scale(1.1)">${alertIcon()}</g><g transform="translate(270,10) scale(1.2)">${remote()}</g>${T(0,190,34,'nunca passe com ele andando',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,40,'encostou e não parou?')}${T(0,10,46,'NÃO ESTÁ PRONTO PRA USO',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(460,80,'teste com uma caixa',K.orange,'#fff',34))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-250,20) scale(.6)">${gate()}</g>${T(-90,-30,44,'gasta POUCO,',{a:'start',c:'r9',fill:'#22A55A'})}${T(-90,50,40,'cuide da segurança',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
