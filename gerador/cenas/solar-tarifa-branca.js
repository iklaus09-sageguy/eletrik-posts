/* EletriK - Solar e tarifa branca */
const clockB = () => `<circle r="70" fill="#fff" class="ol"/><path d="M0,0 L0,-45 M0,0 L32,12" stroke="${K.navy}" stroke-width="7" stroke-linecap="round"/><path d="M0,-70 A70,70 0 0 1 60,-36 L0,0 Z" fill="#E0301E" opacity=".35"/>`;
const barsB = () => [[-150,60,'#22A55A','fora','0,60'],[0,95,'#FFC21A','interm.','0,90'],[150,140,'#E0301E','ponta','1,40']].map(([x,h,c,l,v])=>`<rect x="${x-50}" y="${70-h}" width="100" height="${h}" rx="8" fill="${c}" class="ol" style="stroke-width:4"/>${T(x,55-h,28,'R$ '+v,{c:'r9',fill:K.navy})}${T(x,105,26,l,{c:'r9',fill:K.navy})}`).join('');
const pvB = () => `<rect x="-80" y="-45" width="160" height="90" rx="6" fill="${K.blue}" class="ol"/><path d="M-27,-45 V45 M27,-45 V45 M-80,0 H80" stroke="#7FA2FF" stroke-width="4"/>`;
const IT=[['horário da PONTA na distribuidora',`<g transform="scale(.2)">${clockB()}</g>`],['CHUVEIRO às 18 h: a branca PESA',`<g transform="scale(.35)">${showerIcon()}</g>`],['fim de semana: tudo FORA de ponta',T(0,10,20,'S/D',{c:'r9',fill:'#22A55A'})],['pede SIMULAÇÃO com suas contas',T(0,10,22,'R$',{c:'r9',fill:K.blue})]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'SOLAR + TARIFA') + T(540,495,84,'BRANCA COMBINA?') +
    T(540,640,100,'QUASE NUNCA',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,-10) scale(.85)">${barsB()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR'),
  titles: [[0,2,'Fica de graça?','graça'],[3,4,'Mas atenção!','atenção'],[5,5,'A hora do banho','banho'],[6,6,'Fica até o final!','final'],[7,7,'Tarifa branca','branca'],
    [8,11,'A conta','conta'],[12,16,'4 pontos','pontos'],[17,17,'Dá pra voltar?','voltar'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,20) scale(1.3)">${clockB()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Com solar,','fica de graça!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('hr', box(880,460,'horário × crédito',`<g transform="translate(-250,20) scale(.8)">${pvB()}</g>${T(-250,-60,28,'meio-dia: BARATO',{c:'r9',fill:'#22A55A'})}${T(170,-50,36,'solar gera no BARATO',{c:'r9',fill:'#22A55A'})}${T(170,15,36,'usado na PONTA',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'o crédito vale MENOS',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('bn', box(440,440,'a hora do banho',`<g transform="translate(0,-40) scale(.9)">${showerIcon()}</g>${T(0,100,32,'ponta: fim da tarde',{c:'r9',fill:K.navy})}${T(0,145,32,'hora do BANHO',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A tarifa',`<g transform="translate(0,60) scale(.3)">${clockB()}</g>`],['2','O crédito',T(0,72,48,'kWh',{c:'r9',fill:'#22A55A'})],['3','Quando vale',T(0,72,56,'?',{c:'r9',fill:K.orange})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('tb', box(880,460,'tarifa branca',`<g transform="translate(0,-10) scale(.85)">${barsB()}</g>${T(0,160,28,'valores de exemplo · dias úteis',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'fora de ponta R$ 0,60 · ponta R$ 1,40')}`+sub('c1',0,0,`${T(0,-95,44,'100 kWh × 0,60 ÷ 1,40',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,44,'≈ 43 kWh na ponta: < METADE',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'com solar, só vale com',{c:'r9',fill:K.navy})}${T(0,185,44,'QUASE NADA na ponta',{c:'r9',fill:K.orange})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('vt', box(880,460,'dá pra voltar?',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,38,'dá pra VOLTAR',{c:'r9',fill:'#22A55A'})}${T(170,15,38,'mas tem PRAZO',{c:'r9',fill:K.orange})}${T(170,80,38,'LÊ antes de assinar',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'solar gera no horário BARATO',{c:'r9',fill:'#22A55A'})}${T(0,10,48,'FOGE DA PONTA',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(380,80,'pede simulação',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(.9)">${clockB()}</g>${T(-160,-60,36,'na ponta: < metade',{a:'start',c:'r9',fill:'#E0301E'})}${T(-160,0,36,'foge da PONTA',{a:'start',c:'r9',fill:K.orange})}${T(-160,60,36,'convencional ganha',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
