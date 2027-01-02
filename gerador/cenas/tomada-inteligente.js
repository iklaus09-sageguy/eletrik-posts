/* EletriK - Tomada inteligente */
const smartT = (hot=false) => `<rect x="-60" y="-75" width="120" height="150" rx="26" fill="#fff" class="ol"/><circle cx="0" cy="0" r="38" fill="#E8ECF5" class="ol" style="stroke-width:4"/><circle cx="-14" cy="-4" r="6" fill="${K.navy}"/><circle cx="14" cy="-4" r="6" fill="${K.navy}"/><circle cx="0" cy="18" r="6" fill="${K.navy}"/><circle cx="0" cy="-58" r="6" fill="#3A8DFF"/>${[0,1].map(i=>`<path d="M${48+i*10},${-70-i*10} a${12+i*10},${12+i*10} 0 0 1 ${12+i*10},${12+i*10}" stroke="${K.blue}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}${hot?`<path d="M-30,-95 q10,-15 0,-30 M0,-95 q10,-15 0,-30 M30,-95 q10,-15 0,-30" stroke="#E0301E" stroke-width="6" fill="none" stroke-linecap="round"/>`:''}`;
const fryT = () => `<rect x="-60" y="-60" width="120" height="130" rx="30" fill="#3A4152" class="ol"/><rect x="-40" y="-10" width="80" height="50" rx="10" fill="#5A6275"/><circle cx="0" cy="-35" r="10" fill="${K.orange}"/>`;
const IT=[['LUMINÁRIA, cafeteira, aquário',T(0,10,24,'✓',{c:'r9',fill:'#22A55A'})],['usa a MEDIÇÃO pra achar o vilão',T(0,10,22,'kWh',{c:'r9',fill:K.blue})],['confere os AMPÈRES dos dois',T(0,10,22,'A',{c:'r9',fill:K.orange})],['nada de GELADEIRA ou BENJAMIM',T(0,10,26,'✕',{c:'r9',fill:'#E0301E'})]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'TOMADA') + T(540,495,84,'INTELIGENTE') +
    T(540,640,100,'ATÉ ~1.270 W',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,20) scale(1.3)">${smartT()}</g>`)}</g>` + kikoCover() + coverBanner('CASA SMART'),
  titles: [[0,2,'Liga o que quiser?','quiser'],[3,4,'Mas atenção!','atenção'],[5,5,'Aparelho forte','forte'],[6,6,'Fica até o final!','final'],[7,7,'O que ela faz','faz'],
    [8,11,'A conta','conta'],[12,16,'4 usos','usos'],[17,17,'Tomada quente','quente'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,20) scale(1.4)">${smartT()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Liga a airfryer,','o que quiser!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('rl', box(880,460,'o relé de dentro',`<g transform="translate(-250,30)">${smartT(true)}</g>${T(170,-50,38,'um RELÉ pequeno',{c:'r9',fill:K.navy})}${T(170,15,40,'~10 A',{c:'r9',fill:K.blue})}${T(170,80,38,'passou: DERRETE',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('fr', box(440,440,'aparelho forte',`<g transform="translate(0,-30)">${fryT()}</g>${T(0,110,30,'airfryer e aquecedor',{c:'r9',fill:K.navy})}${T(0,155,32,'passam do LIMITE',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A corrente',T(0,72,56,'A',{c:'r9',fill:K.blue})],['2','Automatizar',`<g transform="translate(0,60) scale(.4)">${smartT()}</g>`],['3','Os cuidados',`<g transform="translate(0,60) scale(.35)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fz', box(880,460,'o que ela faz',`<g transform="translate(-250,30)">${smartT()}</g>${T(170,-50,36,'liga pelo CELULAR',{c:'r9',fill:K.blue})}${T(170,15,36,'por HORÁRIO ou voz',{c:'r9',fill:K.navy})}${T(170,80,36,'algumas MEDEM o gasto',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'10 A × 127 V ≈ 1.270 W máximo')}`+sub('c1',0,0,`${T(0,-95,44,'airfryer 1.500 W ≈ 11,8 A: PASSA',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,44,'em 220 V ≈ 6,8 A: CABE',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'standby no Wi-Fi',{c:'r9',fill:K.navy})}${T(0,185,44,'< R$ 1 por mês',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('tq', box(880,460,'tomada quente',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'QUENTE, cheiro',{c:'r9',fill:K.navy})}${T(170,15,36,'ou ESTALANDO?',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'tira e para de usar',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'tomada inteligente: aparelho LEVE',{c:'r9',fill:K.navy})}${T(0,10,48,'CONFERE OS AMPÈRES',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'nada pesado',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,30)">${smartT()}</g>${T(-160,-60,36,'10 A ≈ 1.270 W',{a:'start',c:'r9',fill:K.blue})}${T(-160,0,36,'standby: centavos',{a:'start',c:'r9',fill:'#22A55A'})}${T(-160,60,36,'nada PESADO',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
