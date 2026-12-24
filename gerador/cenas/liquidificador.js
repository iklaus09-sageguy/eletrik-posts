/* EletriK - Liquidificador e batedeira */
const blnL = () => `<path d="M-50,-110 H50 L35,20 H-35 Z" fill="#DFF2FF" class="ol"/><path d="M-44,-60 H44 L35,20 H-35 Z" fill="#FF8FB1" opacity=".8"/><rect x="-55" y="-125" width="110" height="20" rx="6" fill="${K.navy}"/><path d="M-60,20 H60 L70,90 H-70 Z" fill="${K.blue}" class="ol"/><circle cx="0" cy="58" r="12" fill="#fff"/>`;
const mixL = () => `<path d="M-80,-60 H60 Q80,-60 80,-40 V-10 H-80 Z" fill="#fff" class="ol"/><path d="M-20,-10 V30 M10,-10 V30" stroke="#9AA3B5" stroke-width="6"/><path d="M-70,40 Q-5,90 60,40 Z" fill="#E8ECF5" class="ol"/>`;
const heatL = () => [-30,0,30].map(x=>`<path d="M${x},30 q-12,-18 0,-36 q12,-18 0,-36" stroke="#FF6A13" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
const IT=[['LÍQUIDO primeiro, respeita a marca',`<g transform="scale(.3)">${dropIcon()}</g>`],['travou? DESLIGA, não insiste',`<g transform="scale(.25)">${blnL()}</g>`],['desligou sozinho? espera ESFRIAR',`<g transform="scale(.4)">${thermoIcon()}</g>`],['TIRA da tomada antes de lavar',`<g transform="scale(.45)">${plugIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'LIQUIDIFICADOR 1.400 W') + T(540,495,84,'PESA NA CONTA?') +
    T(540,640,100,'≈ R$ 2/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-80,20) scale(1.3)">${blnL()}</g><g transform="translate(120,60) scale(.9)">${mixL()}</g>`)}</g>` + kikoCover() + coverBanner('COZINHA'),
  titles: [[0,2,'Pesa na conta?','conta'],[3,4,'Mas atenção!','atenção'],[5,5,'Forçar o motor','motor'],[6,6,'Fica até o final!','final'],[7,7,'Motor travado','travado'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Cheiro de queimado','queimado'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,30) scale(1.4)">${blnL()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Liquidificador forte','pesa na conta!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pt', box(880,460,'potência × tempo',`<g transform="translate(-250,20) scale(1.2)">${blnL()}</g>${T(170,-50,40,'potência ALTA',{c:'r9',fill:'#E0301E'})}${T(170,10,40,'tempo CURTO',{c:'r9',fill:'#22A55A'})}${T(170,80,40,'conta: W × TEMPO',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('fc', box(440,440,'forçar o motor',`<g transform="translate(0,-20) scale(1.1)">${blnL()}</g><g transform="translate(0,-130) scale(.6)">${heatL()}</g>${T(0,150,32,'esquenta e QUEIMA',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','O que queima',`<g transform="translate(0,80) scale(.6)">${heatL()}</g>`],['3','Cuidados',`<g transform="translate(0,55) scale(.4)">${plugIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('tv', box(880,460,'motor travado',`<g transform="translate(-250,20) scale(1.2)">${blnL()}</g><g transform="translate(-250,-120) scale(.6)">${heatL()}</g>${T(170,-50,38,'corrente SOBE',{c:'r9',fill:'#E0301E'})}${T(170,10,36,'enrolamento esquenta',{c:'r9',fill:K.navy})}${T(170,80,34,'PROTETOR térmico desliga',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'1.000 W × 5 min × 30 ≈ 2,5 kWh')}`+sub('c1',0,0,`${T(0,-95,48,'≈ R$ 2,20/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`${T(0,-15,40,'batedeira 400 W × 10 min ≈ R$ 0,50',{c:'r9',fill:K.blue})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'4 BANHOS de 8 min',{c:'r9',fill:'#E0301E'})}${T(0,185,40,'> 1 MÊS de liquidificador',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('qm', box(880,460,'cheiro de queimado?',`<g transform="translate(-250,20) scale(1.1)">${blnL()}</g><g transform="translate(-250,-110) scale(.6)">${heatL()}</g>${T(170,-50,38,'cheiro ou FUMAÇA',{c:'r9',fill:'#E0301E'})}${T(170,15,38,'DESLIGA e para de usar',{c:'r9',fill:K.navy})}${T(170,80,34,'motor pode estar em CURTO',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'alta por POUCO tempo: gasta pouco',{c:'r9',fill:'#22A55A'})}${T(0,10,52,'NÃO FORCE O MOTOR',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(380,80,'líquido primeiro',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(1)">${blnL()}</g>${T(-110,-60,38,'~R$ 2/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-110,0,38,'LÍQUIDO primeiro',{a:'start',c:'r9',fill:K.blue})}${T(-110,60,38,'travou? DESLIGA',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
