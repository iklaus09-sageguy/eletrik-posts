/* EletriK - Parafusadeira */
const drillP = () => `<path d="M-90,-50 H50 Q80,-50 80,-20 V0 Q80,20 50,20 H-10 V90 H-60 V20 H-90 Z" fill="${K.orange}" class="ol"/><rect x="80" y="-30" width="40" height="20" rx="4" fill="#5A6275" class="ol" style="stroke-width:4"/><path d="M120,-20 H160" stroke="#9AA3B5" stroke-width="7"/><rect x="-75" y="90" width="80" height="40" rx="8" fill="#3A4152" class="ol"/>`;
const batP = (c='#22A55A',lvl=1) => `<rect x="-60" y="-30" width="120" height="60" rx="10" fill="#3A4152" class="ol"/><rect x="-48" y="-18" width="${96*lvl}" height="36" rx="5" fill="${c}"/>`;
const chgP = () => `<rect x="-80" y="-20" width="160" height="50" rx="12" fill="#5A6275" class="ol"/><circle cx="55" cy="5" r="8" fill="#22A55A"/><g transform="translate(-10,-45) scale(.7)">${batP()}</g>`;
const IT=[['carregador ORIGINAL da marca',`<g transform="scale(.3)">${chgP()}</g>`],['bateria QUENTE? espera esfriar',`<g transform="scale(.4)">${thermoIcon()}</g>`],['guardar meses: ~50%, FRESCO',`<g transform="scale(.3)">${batP('#FFC21A',.5)}</g>`],['nunca no SOL nem no carro',`<circle r="14" fill="#FFC21A" class="ol" style="stroke-width:3"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PARAFUSADEIRA') + T(540,495,84,'NO CARREGADOR?') +
    T(540,640,100,'< R$ 1/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-40,-30) scale(1.1)">${drillP()}</g><g transform="translate(110,150) scale(.8)">${chgP()}</g>`)}</g>` + kikoCover() + coverBanner('FERRAMENTAS'),
  titles: [[0,2,'Sempre no carregador?','carregador'],[3,4,'Mas atenção!','atenção'],[5,5,'Níquel-cádmio','Níquel'],[6,6,'Fica até o final!','final'],[7,7,'A bateria de lítio','lítio'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Bateria estufada','estufada'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-40,0) scale(1.1)">${drillP()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Deixa sempre','no carregador!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('cg', box(880,460,'depende do carregador',`<g transform="translate(-250,30) scale(1.2)">${chgP()}</g>${T(170,-50,36,'BOM: para sozinho',{c:'r9',fill:'#22A55A'})}${T(170,15,36,'SIMPLES: continua',{c:'r9',fill:K.navy})}${T(170,80,40,'pode ESQUENTAR',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('nc', box(440,440,'níquel-cádmio',`<g transform="translate(0,-40) scale(1.2)">${batP('#FFC21A',.6)}</g>${T(0,70,32,'perde carga parada',{c:'r9',fill:K.navy})}${T(0,120,32,'e tem MEMÓRIA',{c:'r9',fill:K.orange})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quanto gasta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','Carregar',`<g transform="translate(0,65) scale(.35)">${chgP()}</g>`],['3','Guardar',`<g transform="translate(0,60) scale(.4)">${batP('#FFC21A',.5)}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('lt', box(880,460,'a bateria de lítio',`<g transform="translate(-250,20) scale(1.4)">${batP()}</g>${T(170,-50,38,'sem MEMÓRIA',{c:'r9',fill:'#22A55A'})}${T(170,15,38,'sofre com CALOR',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'e parada VAZIA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'18 V × 2 Ah ≈ 36 Wh')}`+sub('c1',0,0,`${T(0,-95,44,'com perdas ≈ 50 Wh por carga',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,46,'20 cargas ≈ 1 kWh < R$ 1',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'energia: quase NADA',{c:'r9',fill:'#22A55A'})}${T(0,185,42,'bateria nova: CENTENAS',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('es', box(880,460,'bateria estufada',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'ESTUFADA ou rachada',{c:'r9',fill:K.navy})}${T(170,15,40,'não carrega MAIS',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'ponto de COLETA',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'energia: CENTAVOS',{c:'r9',fill:'#22A55A'})}${T(0,10,52,'CUIDA DA BATERIA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(380,80,'sem calor',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,0) scale(.75)">${drillP()}</g>${T(-110,-60,38,'< R$ 1/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-110,0,38,'carregador ORIGINAL',{a:'start',c:'r9',fill:K.blue})}${T(-110,60,38,'guarda com METADE',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
