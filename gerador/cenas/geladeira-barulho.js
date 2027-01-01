/* EletriK - Geladeira barulho */
const fridgeG = () => `<rect x="-70" y="-120" width="140" height="240" rx="14" fill="#fff" class="ol"/><path d="M-70,-30 H70" stroke="${K.navy}" stroke-width="6"/><rect x="48" y="-100" width="8" height="50" rx="4" fill="#9AA3B5"/><rect x="48" y="-10" width="8" height="70" rx="4" fill="#9AA3B5"/>`;
const noteG = () => `<path d="M0,-30 V10 M0,-30 L22,-22 V-6" stroke="${K.orange}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-6" cy="12" r="9" fill="${K.orange}"/>`;
const compG = () => `<rect x="-60" y="-40" width="120" height="80" rx="30" fill="#3A4152" class="ol"/><circle cx="0" cy="0" r="14" fill="#5A6275"/>`;
const IT=[['NIVELA os pés: torta VIBRA',`<path d="M-18,10 H18 M0,10 V-14" stroke="${K.navy}" stroke-width="5"/>`],['~10 cm da PAREDE, sem encostar',`<rect x="10" y="-20" width="8" height="40" fill="${K.navy}"/>`],['limpa a GRADE de trás',`<path d="M-16,-14 H16 M-16,-4 H16 M-16,6 H16 M-16,16 H16" stroke="#9AA3B5" stroke-width="3"/>`],['BORRACHA: teste do PAPEL',`<rect x="-14" y="-18" width="28" height="36" rx="3" fill="#fff" class="ol" style="stroke-width:3"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'GELADEIRA') + T(540,495,84,'FAZENDO BARULHO') +
    T(540,640,100,'NORMAL OU NÃO?',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-40,0) scale(.9)">${fridgeG()}</g><g transform="translate(100,-60) scale(1.5)">${noteG()}</g>`)}</g>` + kikoCover() + coverBanner('GELADEIRA'),
  titles: [[0,2,'Vai quebrar?','quebrar'],[3,4,'Mas atenção!','atenção'],[5,5,'O que preocupa','preocupa'],[6,6,'Fica até o final!','final'],[7,7,'O compressor','compressor'],
    [8,11,'A conta','conta'],[12,16,'4 conferências','conferências'],[17,17,'Batida metálica','metálica'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-30,10) scale(.95)">${fridgeG()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Estalando?','Vai quebrar!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('nm', box(880,460,'barulhos normais',`<g transform="translate(-260,20) scale(.75)">${fridgeG()}</g><g transform="translate(-150,-60)">${noteG()}</g>${T(170,-50,36,'ESTALO: dilatação',{c:'r9',fill:K.navy})}${T(170,15,36,'ÁGUA correndo: o gás',{c:'r9',fill:K.blue})}${T(170,80,38,'os dois: NORMAIS',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('pr', box(440,440,'o que preocupa',`<g transform="translate(0,-40)">${compG()}</g>${T(0,80,30,'motor que NUNCA para',{c:'r9',fill:'#E0301E'})}${T(0,125,30,'ou liga e desliga',{c:'r9',fill:K.navy})}${T(0,165,30,'a cada segundo',{c:'r9',fill:K.navy})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Os normais',`<g transform="translate(0,60)">${noteG()}</g>`],['2','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['3','O técnico',`<g transform="translate(0,60) scale(.45)">${helmetIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cp', box(880,460,'o compressor',`<g transform="translate(-250,20)">${compG()}</g>${T(170,-50,38,'LIGA, resfria',{c:'r9',fill:K.blue})}${T(170,15,38,'e DESLIGA',{c:'r9',fill:K.navy})}${T(170,80,36,'~METADE do tempo',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'120 W × 12 h × 30 ≈ 43 kWh/mês')}`+sub('c1',0,0,`${T(0,-95,44,'ligado DIRETO 24 h: ~86 kWh',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,44,'+43 kWh ≈ R$ 40/mês A MAIS',{c:'r9',fill:K.orange})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,42,'sem parar: BORRACHA, grade',{c:'r9',fill:K.navy})}${T(0,185,42,'suja ou falta de GÁS',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('bm', box(880,460,'batida metálica',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'batida METÁLICA, chiado',{c:'r9',fill:K.navy})}${T(170,15,36,'ou cheiro de QUEIMADO',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'DESLIGA e chama',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'estalo e água: NORMAL',{c:'r9',fill:'#22A55A'})}${T(0,10,46,'NUNCA PARA: CONTA ALTA',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(380,80,'confere a borracha',K.orange,'#fff',34))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-280,10) scale(.7)">${fridgeG()}</g>${T(-180,-60,36,'metade do tempo: normal',{a:'start',c:'r9',fill:'#22A55A'})}${T(-180,0,36,'direto: +R$ 40',{a:'start',c:'r9',fill:'#E0301E'})}${T(-180,60,36,'pés, grade, borracha',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
