/* EletriK - Solar e carro elétrico */
const evC = () => `<path d="M-100,10 L-70,-35 H55 L95,10 Z" fill="#22A55A" class="ol"/><rect x="-120" y="8" width="240" height="48" rx="16" fill="#22A55A" class="ol"/><path d="M-58,-28 H-5 V4 H-80 Z M5,-28 H50 L80,4 H5 Z" fill="#BFE3FF"/><circle cx="-65" cy="58" r="20" fill="#3A4152" class="ol"/><circle cx="65" cy="58" r="20" fill="#3A4152" class="ol"/><path d="M-6,20 L6,20 L-2,38 L10,38 L-8,58 L-2,42 L-12,42 Z" fill="#FFC21A"/>`;
const pvC = () => `<rect x="-60" y="-34" width="120" height="68" rx="4" fill="${K.blue}" class="ol" style="stroke-width:4"/><path d="M-20,-34 V34 M20,-34 V34 M-60,0 H60" stroke="#7FA2FF" stroke-width="3"/>`;
const wbC = () => `<rect x="-40" y="-60" width="80" height="120" rx="14" fill="#fff" class="ol"/><circle cx="0" cy="-25" r="14" fill="#22A55A"/><path d="M0,60 Q0,100 50,100" stroke="${K.navy}" stroke-width="8" fill="none"/>`;
const IT=[['WALLBOX em circuito EXCLUSIVO',`<g transform="scale(.3)">${wbC()}</g>`],['PADRÃO de entrada aguenta?',`<g transform="scale(.3)">${breakerIcon()}</g>`],['avisa o INSTALADOR antes',`<g transform="scale(.25)">${pvC()}</g>`],['INVERSOR aguenta mais placas?',`<rect x="-22" y="-26" width="44" height="52" rx="6" fill="#fff" class="ol" style="stroke-width:4"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'CARRO ELÉTRICO') + T(540,495,84,'+ SOLAR?') +
    T(540,640,100,'SÓ 3 PLACAS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`${[-130,0,130].map(x=>`<g transform="translate(${x},-100)">${pvC()}</g>`).join('')}<g transform="translate(0,90) scale(1.1)">${evC()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR'),
  titles: [[0,2,'Encher o telhado?','telhado'],[3,4,'Mas atenção!','atenção'],[5,5,'Carrega à noite','noite'],[6,6,'Fica até o final!','final'],[7,7,'Quanto gera 1 placa','placa'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Carregar na extensão','extensão'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-10,30) scale(1.4)">${evC()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Carro elétrico?','Enche o telhado!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('cs', box(880,460,'consumo do carro',`<g transform="translate(-250,20) scale(1.1)">${evC()}</g>${T(170,-50,38,'~15 kWh a cada 100 km',{c:'r9',fill:K.navy})}${T(170,15,38,'1.000 km/mês:',{c:'r9',fill:K.blue})}${T(170,80,48,'≈ 150 kWh',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('nt', box(440,440,'carrega à noite',`<g transform="translate(0,-40) scale(.8)">${evC()}</g>${T(0,90,32,'sem sol, mas o',{c:'r9',fill:K.navy})}${T(0,140,34,'CRÉDITO cobre',{c:'r9',fill:'#22A55A'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','As placas',`<g transform="translate(0,65) scale(.6)">${pvC()}</g>`],['2','A economia',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['3','Carregador',`<g transform="translate(0,55) scale(.4)">${wbC()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('pl', box(880,460,'quanto gera 1 placa',`<g transform="translate(-250,20) scale(1.6)">${pvC()}</g>${T(170,-50,38,'1 placa de 550 W',{c:'r9',fill:K.navy})}${T(170,15,48,'≈ 60 kWh/mês',{c:'r9',fill:'#22A55A'})}${T(170,80,36,'divide o consumo por 60',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'150 ÷ 60 ≈ 2,5 → 3 placas')}`+sub('c1',0,0,`${T(0,-95,44,'≈ 7 m² de telhado',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,40,'gasolina 1.000 km: ~80 L ≈ R$ 500',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'com placas: recarga',{c:'r9',fill:K.navy})}${T(0,185,46,'quase de GRAÇA',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ex', box(880,460,'carregar na extensão',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,38,'extensão por HORAS',{c:'r9',fill:K.navy})}${T(170,15,38,'ESQUENTA e derrete',{c:'r9',fill:'#E0301E'})}${T(170,80,34,'portátil: tomada de 20 A',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'consumo do carro ÷ 60',{c:'r9',fill:K.navy})}${T(0,10,50,'= PLACAS A MAIS',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'wallbox exclusivo',K.orange,'#fff',34))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,20) scale(.9)">${evC()}</g>${T(-90,-60,38,'1.000 km ≈ 3 placas',{a:'start',c:'r9',fill:K.blue})}${T(-90,0,38,'recarga quase grátis',{a:'start',c:'r9',fill:'#22A55A'})}${T(-90,60,38,'wallbox EXCLUSIVO',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
