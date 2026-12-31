/* EletriK - Freezer na festa */
const frzF = () => `<rect x="-110" y="-50" width="220" height="110" rx="12" fill="#fff" class="ol"/><rect x="-110" y="-62" width="220" height="24" rx="8" fill="#E8ECF5" class="ol"/><rect x="-30" y="-56" width="60" height="10" rx="5" fill="#9AA3B5"/>${T(0,20,26,'150 W',{c:'r9',fill:K.blue})}`;
const benjF = () => `<path d="M-60,-30 H60 V30 H-60 Z" fill="#fff" class="ol"/>${[-35,0,35].map(x=>`<circle cx="${x}" cy="0" r="12" fill="#E8ECF5" class="ol" style="stroke-width:3"/>`).join('')}`;
const IT=[['UM por tomada, sem BENJAMIM',`<g transform="scale(.3)">${benjF()}</g>`],['liga 1 DIA ANTES, vazio',T(0,10,22,'24h',{c:'r9',fill:K.blue})],['~10 cm atrás pra VENTILAR',`<path d="M-16,-6 q8,-10 0,-20 M0,-6 q8,-10 0,-20 M16,-6 q8,-10 0,-20" stroke="#3A8DFF" stroke-width="4" fill="none"/>`],['extensão 2,5 mm² DESENROLADA',`<path d="M-26,0 q13,-20 26,0 t26,0" stroke="#FF6A13" stroke-width="6" fill="none"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'FREEZER NA FESTA') + T(540,495,84,'QUALQUER TOMADA?') +
    T(540,640,100,'UM POR TOMADA',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,-30) scale(1.2)">${frzF()}</g><g transform="translate(0,130)">${benjF()}</g>`)}</g>` + kikoCover() + coverBanner('RÉVEILLON'),
  titles: [[0,2,'Tudo no benjamim?','benjamim'],[3,4,'Mas atenção!','atenção'],[5,5,'Bebida quente','quente'],[6,6,'Fica até o final!','final'],[7,7,'A partida','partida'],
    [8,11,'A conta','conta'],[12,16,'4 dicas','dicas'],[17,17,'Área externa','externa'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,-20) scale(1.3)">${frzF()}</g><g transform="translate(-20,140)">${benjF()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Põe tudo','no benjamim!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pt', box(880,460,'a partida',`<g transform="translate(-250,-30) scale(.9)">${frzF()}</g><g transform="translate(-250,100) scale(.9)">${benjF()}</g>${T(170,-50,38,'rodando: POUCO',{c:'r9',fill:'#22A55A'})}${T(170,15,38,'na partida: 6×',{c:'r9',fill:K.orange})}${T(170,80,38,'benjamim ESQUENTA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('bq', box(440,440,'bebida quente',`<g transform="translate(0,-40) scale(.9)">${frzF()}</g>${T(0,90,30,'porta abrindo',{c:'r9',fill:K.navy})}${T(0,135,30,'toda hora:',{c:'r9',fill:K.navy})}${T(0,180,30,'motor DIRETO',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A partida',T(0,72,56,'6×',{c:'r9',fill:K.orange})],['2','O gasto',T(0,70,60,'R$',{c:'r9',fill:'#22A55A'})],['3','Como ligar',`<g transform="translate(0,50) scale(.32)">${plugIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('mo', box(880,460,'o compressor',`<g transform="translate(-250,20) scale(.9)">${frzF()}</g>${T(170,-50,38,'o compressor é MOTOR',{c:'r9',fill:K.navy})}${T(170,15,36,'pra arrancar, puxa',{c:'r9',fill:K.blue})}${T(170,80,38,'MUITO mais corrente',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'150 W ÷ 127 V ≈ 1,2 A rodando')}`+sub('c1',0,0,`${T(0,-95,42,'partida ~7 A · dois juntos ~14 A > 10 A',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,42,'~2 kWh/dia · 3 dias ≈ R$ 5,40',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'o problema não é a CONTA',{c:'r9',fill:K.navy})}${T(0,185,44,'é o BENJAMIM',{c:'r9',fill:K.orange})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ae', box(880,460,'área externa',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'piscina ou CHUVA?',{c:'r9',fill:K.navy})}${T(170,15,36,'longe da ÁGUA',{c:'r9',fill:K.blue})}${T(170,80,40,'e com DR',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'gasta pouco, ARRANCA forte',{c:'r9',fill:K.orange})}${T(0,10,48,'UM POR TOMADA',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'liga na véspera',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(.7)">${frzF()}</g>${T(-120,-60,36,'6× na partida',{a:'start',c:'r9',fill:K.orange})}${T(-120,0,36,'~R$ 5,40 na festa',{a:'start',c:'r9',fill:'#22A55A'})}${T(-120,60,36,'UM por tomada',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
