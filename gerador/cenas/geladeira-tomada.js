/* EletriK - Tomada da geladeira */
const gel = () => `<rect x="-80" y="-150" width="160" height="300" rx="16" fill="#E8ECF5" class="ol"/><path d="M-80,-40 H80" stroke="${K.navy}" stroke-width="6"/><rect x="50" y="-120" width="10" height="50" rx="4" fill="#9AA3B5"/><rect x="50" y="-10" width="10" height="70" rx="4" fill="#9AA3B5"/>`;
const mic = () => `<rect x="-110" y="-60" width="220" height="120" rx="12" fill="#3A4152" class="ol"/><rect x="-90" y="-40" width="130" height="80" rx="6" fill="#1E2433"/><circle cx="75" cy="-20" r="10" fill="#9AA3B5"/><circle cx="75" cy="15" r="10" fill="#9AA3B5"/>`;
const benj = () => `<path d="M-60,-40 H60 L40,40 H-40 Z" fill="#fff" class="ol"/>${[-30,0,30].map(x=>`<circle cx="${x}" cy="0" r="9" fill="${K.navy}"/>`).join('')}`;
const comp = () => `<ellipse cx="0" cy="0" rx="70" ry="55" fill="#2B2F3A" class="ol"/><rect x="-20" y="-75" width="40" height="25" fill="#5A6275" class="ol" style="stroke-width:3"/>`;
const spike = () => `<path d="M-160,40 H-60 V-80 H-40 V30 L-20,40 H160" stroke="${K.orange}" stroke-width="8" fill="none"/>`;
const tmG = () => `<rect x="-55" y="-70" width="110" height="140" rx="14" fill="#fff" class="ol"/><circle r="34" fill="#E8ECF5" class="ol" style="stroke-width:4"/><circle cx="-12" cy="-4" r="6" fill="${K.navy}"/><circle cx="12" cy="-4" r="6" fill="${K.navy}"/><circle cx="0" cy="16" r="6" fill="${K.navy}"/>`;
const clk = () => `<circle r="50" fill="#fff" class="ol"/><path d="M0,0 V-32 M0,0 L22,12" stroke="${K.navy}" stroke-width="7" stroke-linecap="round"/>`;
const IT=[['TOMADA só dela, sem benjamim',`<g transform="scale(.3)">${tmG()}</g>`],['tomada com FIO TERRA',`<path d="M0,-26 V0 M-26,0 H26 M-16,10 H16 M-6,20 H6" stroke="${K.navy}" stroke-width="6" stroke-linecap="round"/>`],['micro-ondas e forno em OUTRA tomada',`<g transform="scale(.22)">${mic()}</g>`],['DR caindo? chama o TÉCNICO',`<g transform="scale(.35)">${breakerIcon('gt')}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'GELADEIRA') + T(540,495,84,'CIRCUITO PRÓPRIO?') +
    T(540,640,100,'TOMADA SIM!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-100,10) scale(.95)">${gel()}</g><g transform="translate(100,110) scale(.9)">${benj()}</g><g transform="translate(110,-80) scale(.6)">${mic()}</g>`)}</g>` + kikoCover() + coverBanner('GELADEIRA'),
  titles: [[0,2,'Geladeira e benjamim?','benjamim'],[3,4,'Mas atenção!','atenção'],[5,5,'Passa do limite','limite'],[6,6,'Fica até o final!','final'],[7,7,'O tranco do compressor','compressor'],
    [8,11,'A conta da partida','partida'],[12,16,'4 cuidados','cuidados'],[17,17,'A luz voltou?','voltou'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[11,11]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-100,10) scale(.95)">${gel()}</g><g transform="translate(100,110) scale(.9)">${benj()}</g><g transform="translate(110,-80) scale(.6)">${mic()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Tudo no mesmo','benjamim!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'cabe?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pt', box(880,460,'rodando × partida',`<g transform="translate(-260,0) scale(.8)">${gel()}</g><g transform="translate(110,-20) scale(1.3)">${spike()}</g>${T(-20,110,34,'rodando: POUCO',{c:'r9',fill:'#22A55A'})}${T(250,-100,34,'partida: PICO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('pl', box(440,440,'passa do limite',`<g transform="translate(0,-20) scale(1.3)">${benj()}</g><g transform="translate(90,-80) scale(.8)">${thermoIcon()}</g>${T(0,120,30,'geladeira + micro-ondas',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A partida',`<g transform="translate(0,45) scale(.35)">${spike()}</g>`],['2','Circuito?',`<g transform="translate(0,40) scale(.5)">${breakerIcon('gp')}</g>`],['3','Luz voltou',`<g transform="translate(0,45) scale(.55)">${clk()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cp', box(880,460,'o compressor',`<g transform="translate(-230,10) scale(1.3)">${comp()}</g>${T(150,-40,44,'TRANCO',{c:'r9',fill:K.orange})}${T(150,20,36,'na partida',{c:'r9',fill:K.navy})}${T(150,110,36,'< 1 segundo',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'geladeira 150 W em 127 V: ~1,2 A')}`+sub('c1',0,0,`${T(0,-100,46,'partida ~6× ≈ 7 A',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-30,42,'+ micro-ondas 1.400 W ≈ 11 A',{c:'r9',fill:K.navy})}${T(0,35,50,'pico ≈ 18 A',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="80" width="800" height="4" fill="#E8ECF5"/>${T(0,160,46,'tomada de 10 A: DERRETE',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('lv', box(880,460,'a luz voltou?',`<g transform="translate(-250,0) scale(1.4)">${clk()}</g>${T(130,-50,44,'espere ~5 MIN',{c:'r9',fill:K.blue})}${T(130,20,36,'pra religar',{c:'r9',fill:K.navy})}${T(130,110,30,'o compressor equaliza a pressão',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,40,'circuito só dela: não precisa')}${T(0,10,56,'TOMADA SÓ DELA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(300,80,'sim!',K.orange,'#fff',38))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,0) scale(.8)">${gel()}</g>${T(-160,-30,42,'tranco na partida',{a:'start',c:'r9',fill:K.orange})}${T(-160,50,42,'tomada própria + terra',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
