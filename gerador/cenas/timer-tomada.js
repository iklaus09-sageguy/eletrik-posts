/* EletriK - Timer de tomada */
const timerT = () => `<rect x="-70" y="-80" width="140" height="160" rx="20" fill="#fff" class="ol"/><circle cx="0" cy="-10" r="50" fill="#E8ECF5" class="ol" style="stroke-width:4"/>${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return `<rect x="-4" y="-56" width="8" height="14" rx="2" fill="${i<4?K.orange:'#9AA3B5'}" transform="translate(0,-10) rotate(${i*30})"/>`}).join('')}<circle cx="0" cy="-10" r="10" fill="${K.navy}"/><circle cx="-14" cy="60" r="5" fill="${K.navy}"/><circle cx="14" cy="60" r="5" fill="${K.navy}"/>`;
const heatT = () => `<rect x="-70" y="-90" width="140" height="180" rx="16" fill="#fff" class="ol"/>${[-50,-20,10,40].map(y=>`<rect x="-50" y="${y}" width="100" height="16" rx="8" fill="#FF6A13"/>`).join('')}`;
const fridgeT = () => `<rect x="-60" y="-100" width="120" height="200" rx="12" fill="#fff" class="ol"/><path d="M-60,-25 H60" stroke="${K.navy}" stroke-width="6"/>`;
const IT=[['luz de JARDIM e vitrine',`<circle r="12" fill="#FFC21A"/>`],['PATINETE e bike: não passa a noite',`<g transform="scale(.35)">${plugIcon()}</g>`],['AQUÁRIO no horário certo',`<g transform="scale(.3)">${dropIcon()}</g>`],['AQUECEDOR com timer de 20 A',`<g transform="scale(.18)">${heatT()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'TIMER DE TOMADA') + T(540,495,84,'ECONOMIZA?') +
    T(540,640,100,'SÓ NO À TOA',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,20) scale(1.3)">${timerT()}</g>`)}</g>` + kikoCover() + coverBanner('ECONOMIA'),
  titles: [[0,2,'Timer em tudo?','tudo'],[3,4,'Mas atenção!','atenção'],[5,5,'Só 10 A','10 A'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,11,'A conta','conta'],[12,16,'4 bons usos','usos'],[17,17,'Nunca em compressor','compressor'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,20) scale(1.4)">${timerT()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Timer em tudo,','até na geladeira!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('at', box(880,460,'só no que fica à toa',`<g transform="translate(-250,20) scale(.9)">${fridgeT()}</g>${T(170,-50,36,'economiza no que fica',{c:'r9',fill:K.navy})}${T(170,15,38,'ligado À TOA',{c:'r9',fill:'#22A55A'})}${T(170,80,36,'geladeira: DOBRADO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('dz', box(440,440,'só 10 A',`<g transform="translate(-80,-20) scale(.8)">${timerT()}</g><g transform="translate(100,-20) scale(.8)">${heatT()}</g>${T(0,140,32,'aquecedor PASSA',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Economiza',T(0,72,48,'✓',{c:'r9',fill:'#22A55A'})],['2','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['3','Onde NÃO',T(0,75,60,'✕',{c:'r9',fill:'#E0301E'})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cf', box(880,460,'como funciona',`<g transform="translate(-250,20)">${timerT()}</g>${T(170,-50,36,'MECÂNICO: disco',{c:'r9',fill:K.navy})}${T(170,15,36,'cada pino: 15 min',{c:'r9',fill:K.orange})}${T(170,80,36,'DIGITAL: por botão',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'1.500 W × 4 h a mais = 6 kWh/dia')}`+sub('c1',0,0,`${T(0,-95,44,'mês: 180 kWh ≈ R$ 160',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,40,'1.500 W em 127 V ≈ 11,8 A: timer de 20 A',{c:'r9',fill:K.orange})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'o timer em si gasta',{c:'r9',fill:K.navy})}${T(0,185,44,'< R$ 1 por mês',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('nc', box(880,460,'nunca em compressor',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'GELADEIRA, freezer, ar',{c:'r9',fill:K.navy})}${T(170,15,36,'corta e religa fora de hora',{c:'r9',fill:K.orange})}${T(170,80,40,'pode QUEIMAR',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'timer economiza no À TOA',{c:'r9',fill:'#22A55A'})}${T(0,10,48,'COMPRESSOR: NUNCA',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(380,80,'confere os ampères',K.orange,'#fff',34))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,30)">${timerT()}</g>${T(-160,-60,36,'esquecido: ~R$ 160',{a:'start',c:'r9',fill:'#E0301E'})}${T(-160,0,36,'timer de 20 A',{a:'start',c:'r9',fill:K.blue})}${T(-160,60,36,'geladeira SEM timer',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
