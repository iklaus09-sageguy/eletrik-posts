/* EletriK - Torneira elétrica */
const tap = (id) => `<rect x="-30" y="-20" width="60" height="150" rx="14" fill="#E8ECF5" class="ol"/><path d="M-30,-10 H-130 Q-170,-10 -170,30 V60" stroke="${K.navy}" stroke-width="50" fill="none" stroke-linecap="round"/><path d="M-30,-10 H-130 Q-170,-10 -170,30 V60" stroke="#E8ECF5" stroke-width="34" fill="none" stroke-linecap="round"/>
  <rect x="-20" y="-110" width="40" height="70" rx="10" fill="${K.orange}" class="ol" style="stroke-width:4"/><circle cx="0" cy="50" r="12" fill="#E0301E"/><g id="${id}_w">${[0,1,2].map(i=>`<path d="M${-180+i*10},90 v40" stroke="#4FC3F7" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`;
const coil = () => `<path d="M-120,0 ${[...Array(8)].map((_,i)=>`q15,-40 30,0`).join(' ')}" stroke="#E0301E" stroke-width="10" fill="none"/>`;
const shower = () => showerIcon();
VIDEO({
  cover: () => coverBase() + T(540,410,78,'TORNEIRA ELÉTRICA') + T(540,495,78,'GASTA MUITO?') +
    T(540,640,100,'É UM CHUVEIRINHO!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,440,null,`<g transform="translate(60,-10) scale(1.1)">${tap('cv')}</g>`)}</g>` + kikoCover() + coverBanner('CONSUMO + CUIDADOS'),
  titles: [[0,2,'Torneira elétrica','Torneira'],[3,4,'Mas atenção!','atenção'],[5,5,'O jeito que queima','queima'],[6,6,'Fica até o final!','final'],
    [7,10,'Vamos fazer uma conta','conta'],[11,13,'A instalação certa','certa'],[14,18,'3 erros comuns','erros'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[6,6],[7,7],[11,11],[19,19]], worry: [[5,5],[15,15],[16,16]], drop: [], sizzle: [[s(15),s(16)]], events: [],
  specs: () => {
    el('tA', box(480,460,null,`<g transform="translate(60,-10) scale(1.2)">${tap('ta')}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('É pequena, gasta nada!','Deixa no quente!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(360,84,'inofensiva?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('dentro', box(880,440,'por dentro',`<g transform="translate(-220,0) scale(1.3)">${coil()}</g>${T(-40,-20,46,'um chuveirinho de',{a:'start'})}${T(-40,70,90,'~5.500 W',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('qm', box(440,460,'o jeito que queima',`<g transform="translate(0,30) scale(1.1)">${coil()}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('qmQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','O consumo',T(0,60,60,'kWh',{c:'r9',fill:K.blue})],['2','A instalação',`<g transform="translate(0,40) scale(.6)">${breakerIcon('pv2')}</g>`],['3','Os erros',`<g transform="translate(0,25) scale(1.3)">${badgeX('pv3')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('base', pill(560,84,'5.500 W · 10 min por dia',K.navy,'#fff',40), {x:540,y:440, in:s(7), out:s(11)});
    el('k0', box(880,440,null,`${sub('k00',0,-80,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#EEF1FA"/>${T(-360,16,42,'por dia (1/6 h)',{a:'start'})}${T(360,18,54,'~0,9 kWh',{a:'end',c:'r9',fill:K.blue})}`)}${sub('k01',0,70,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#FFE4D2"/>${T(-360,16,42,'no mês',{a:'start'})}${T(360,18,50,'~27 kWh = R$ 25',{a:'end',c:'r9',fill:K.orange})}`)}`), {x:540,y:720, in:s(8), out:s(11), subs:[['k00',s(8,.1)],['k01',s(9,.1)]]});
    el('inv', starBadge('2x','no inverno'), {x:200,y:960,s:.85,r:-8, in:s(10), out:s(11), sfx:'boing'});
    el('i0', box(860,420,'em 220 V',`<g transform="translate(-180,0) scale(.85)">${tap('i0')}</g>${T(-40,-20,52,'5.500 ÷ 220',{a:'start'})}${T(-40,80,90,'≈ 25 A',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(11), out:s(12)});
    el('inst', box(900,480,'a instalação certa',`${[['circuito próprio',K.blue],['fio 4 mm² + disjuntor 32 A*',K.blue],['aterramento + DR (NBR 5410)','#22A55A']].map(([l,c],i)=>sub('in'+i,0,-120+i*120,`<rect x="-410" y="-50" width="820" height="100" rx="22" fill="#EEF1FA"/><g transform="translate(-350,0) scale(.5)">${badgeOK('ik'+i)}</g>${T(-290,14,40,l,{a:'start',c:'r9',fill:c})}`)).join('')}`), {x:540,y:620, in:s(12), out:s(14), subs:[['in0',s(12,.1)],['in1',s(12,.5)],['in2',s(13,.1)]]});
    el('ref', pill(520,70,'* referência: siga o manual',K.navy,'#fff',32), {x:470,y:950, in:s(12,.6), out:s(14)});
    el('e0', row(1,'Ligar sem água','a resistência seca e queima',`<g transform="scale(.5)">${coil()}</g>`), {x:540,y:450, in:s(15), out:s(18)});
    el('e1', row(2,'Tomada comum','benjamim ou extensão: derrete',`<g transform="scale(.4)">${outletIcon('eo',10)}</g>`), {x:540,y:620, in:s(16), out:s(18)});
    el('e2', row(3,'Quente o ano todo','no verão, morno ou frio',`<g transform="scale(.5)">${thermoIcon()}</g>`), {x:540,y:790, in:s(17), out:s(18)});
    el('aprox', pill(560,76,'números aproximados',K.navy,'#fff',38), {x:540,y:620, in:s(18), out:s(19)});
    el('rule', box(880,440,null,`${sub('r0',0,-60,T(0,0,70,'1º ÁGUA',{c:'r9',fill:K.blue}))}${sub('r1',0,50,T(0,0,70,'2º QUENTE',{c:'r9',fill:K.orange}))}${T(0,150,34,'circuito próprio, terra e DR')}`), {x:540,y:620, in:s(19), out:s(20), subs:[['r0',s(19,.2)],['r1',s(19,.45)]]});
    el('resumo', box(880,480,null,`<g transform="translate(-140,-80) scale(.8)">${tap('rs')}</g>${T(30,-90,80,'=',{c:'r9',fill:K.orange})}<g transform="translate(170,-90) scale(.8)">${shower()}</g>${T(0,90,46,'um chuveiro pequeno:')}${T(0,180,76,'MESMO CUIDADO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => {},
});
