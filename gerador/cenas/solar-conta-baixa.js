/* EletriK - Conta baixa, solar vale? */
const pvB = () => `<rect x="-60" y="-34" width="120" height="68" rx="4" fill="${K.blue}" class="ol" style="stroke-width:4"/><path d="M-20,-34 V34 M20,-34 V34 M-60,0 H60" stroke="#7FA2FF" stroke-width="3"/>`;
const billB = (v='R$ 150') => `<path d="M-70,-90 H70 V90 L50,78 L30,90 L10,78 L-10,90 L-30,78 L-50,90 L-70,78 Z" fill="#fff" class="ol"/>${[-55,-30,-5].map(y=>`<rect x="-50" y="${y}" width="100" height="10" rx="5" fill="#E8ECF5"/>`).join('')}${T(0,45,34,v,{c:'r9',fill:K.navy})}`;
const IT=[['média de 12 MESES',T(0,10,26,'12m',{c:'r9',fill:K.blue})],['vai AUMENTAR o consumo?',`<path d="M0,20 V-20 M-12,-8 L0,-20 L12,-8" stroke="${K.orange}" stroke-width="6" fill="none" stroke-linecap="round"/>`],['3 ORÇAMENTOS, R$ por kWp',T(0,10,26,'3×',{c:'r9',fill:'#22A55A'})],['inversor aceita placas DEPOIS?',`<g transform="scale(.22)">${pvB()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'CONTA DE R$ 150') + T(540,495,84,'SOLAR VALE?') +
    T(540,640,100,'2 PLACAS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-110,20) scale(1.1)">${billB()}</g><g transform="translate(110,-40)">${pvB()}</g><g transform="translate(110,60)">${pvB()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR'),
  titles: [[0,2,'Só pra conta alta?','alta'],[3,4,'Mas atenção!','atenção'],[5,5,'Custo por placa','placa'],[6,6,'Fica até o final!','final'],[7,7,'Tira a taxa mínima','mínima'],
    [8,11,'A conta','conta'],[12,16,'4 pontos','pontos'],[17,17,'Retorno em 1 ano?','1 ano'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,30) scale(1.4)">${billB()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Solar só compensa','pra conta alta!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pq', box(880,460,'sistema pequeno',`<g transform="translate(-250,20) scale(1.1)">${billB()}</g>${T(170,-50,38,'sistema PEQUENO',{c:'r9',fill:K.navy})}${T(170,15,36,'taxa mínima pesa MAIS',{c:'r9',fill:K.orange})}${T(170,80,40,'pode VALER',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('cp', box(440,440,'custo por placa',`<g transform="translate(0,-50) scale(1.2)">${pvB()}</g>${T(0,70,32,'projeto e mão de obra',{c:'r9',fill:K.navy})}${T(0,120,32,'custam QUASE IGUAL',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'kWh',{c:'r9',fill:K.blue})],['2','O retorno',T(0,70,60,'R$',{c:'r9',fill:'#22A55A'})],['3','Quando não',T(0,75,60,'✕',{c:'r9',fill:'#E0301E'})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('tx', box(880,460,'tira a taxa mínima',`<g transform="translate(-250,20) scale(1.1)">${billB('165')}</g>${T(170,-50,40,'R$ 150 ≈ 165 kWh',{c:'r9',fill:K.navy})}${T(170,15,38,'taxa mínima: ~50',{c:'r9',fill:'#E0301E'})}${T(170,80,32,'(padrão bifásico)',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'sobram ≈ 115 kWh pra compensar')}`+sub('c1',0,0,`${T(0,-95,44,'2 placas de 550 W ≈ 120 kWh',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,42,'≈ −R$ 100/mês · R$ 5 mil ≈ 4 a 5 anos',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'placa dura 25+ anos',{c:'r9',fill:K.navy})}${T(0,185,42,'vale se o preço for JUSTO',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ex', box(880,460,'retorno em 1 ano?',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,44,'É EXAGERO',{c:'r9',fill:'#E0301E'})}${T(170,15,36,'desconfia da oferta',{c:'r9',fill:K.navy})}${T(170,80,34,'simulação por ESCRITO',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'conta baixa PODE valer',{c:'r9',fill:'#22A55A'})}${T(0,10,50,'DECIDE: R$ POR kWp',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(380,80,'3 orçamentos',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,-40)">${pvB()}</g><g transform="translate(-270,50)">${pvB()}</g>${T(-120,-60,38,'2 placas',{a:'start',c:'r9',fill:K.blue})}${T(-120,0,38,'≈ −R$ 100/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-120,60,38,'retorno ~4 a 5 anos',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
