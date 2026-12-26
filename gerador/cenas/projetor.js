/* EletriK - Projetor x TV */
const tvP = () => `<rect x="-130" y="-80" width="260" height="150" rx="10" fill="#3A4152" class="ol"/><rect x="-116" y="-66" width="232" height="122" rx="4" fill="#7FB8FF"/><path d="M-40,70 L-50,95 H50 L40,70" fill="#5A6275" class="ol" style="stroke-width:4"/>`;
const projP = () => `<rect x="-90" y="-35" width="180" height="70" rx="16" fill="#fff" class="ol"/><circle cx="50" cy="0" r="22" fill="#3A4152" class="ol" style="stroke-width:4"/><circle cx="50" cy="0" r="10" fill="#7FB8FF"/>${[-50,-30,-10].map(x=>`<path d="M${x},-20 V20" stroke="#C9CED9" stroke-width="5"/>`).join('')}`;
const beamP = () => `<path d="M70,-10 L260,-110 V110 L70,10 Z" fill="#FFF3B0" opacity=".7"/>`;
const IT=[['ventilação LIVRE',`<path d="M-24,-10 h48 M-24,0 h48 M-24,10 h48" stroke="#9AA3B5" stroke-width="5"/>`],['desliga no BOTÃO e espera a ventoinha',`<circle r="18" fill="#fff" class="ol" style="stroke-width:4"/>`],['no TETO: tomada própria',`<g transform="scale(.45)">${outletIcon()}</g>`],['modo ECO: dura mais',T(0,10,26,'ECO',{c:'r9',fill:'#22A55A'})]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PROJETOR OU TV') + T(540,495,84,'QUAL GASTA MAIS?') +
    T(540,640,100,'QUASE IGUAL',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-200,90) scale(.7)">${beamP()}${projP()}</g><g transform="translate(60,-60) scale(.8)">${tvP()}</g>`)}</g>` + kikoCover() + coverBanner('CASA'),
  titles: [[0,2,'Projetor gasta mais?','Projetor'],[3,4,'Mas atenção!','atenção'],[5,5,'TV de 100"','100'],[6,6,'Fica até o final!','final'],[7,7,'Lâmpada × LED','LED'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Lâmpada quente','quente'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-120,30) scale(.9)">${beamP()}${projP()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Projetor gasta','muito mais que TV!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('cp', box(880,460,'TV × projetor',`<g transform="translate(-260,30) scale(.8)">${tvP()}</g>${T(-260,-90,36,'TV 55": ~120 W',{c:'r9',fill:K.navy})}<g transform="translate(80,40) scale(.8)">${projP()}</g>${T(110,-90,36,'LED: ~150 W',{c:'r9',fill:K.navy})}${T(110,120,32,'imagem de 100"',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('tv', box(440,440,'TV de 100"',`<g transform="translate(0,-30)">${tvP()}</g>${T(0,120,32,'gasta e custa MAIS',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','A lâmpada',`<g transform="translate(0,60) scale(.4)">${projP()}</g>`],['3','Cuidados',`<g transform="translate(0,60) scale(.35)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('lp', box(880,460,'lâmpada × LED',`<g transform="translate(-250,20) scale(1.1)">${projP()}</g>${T(170,-50,36,'lâmpada: 250 W+',{c:'r9',fill:'#E0301E'})}${T(170,10,36,'e dura POUCO',{c:'r9',fill:K.navy})}${T(170,80,34,'LED ou laser: dura MAIS',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'TV 120 W × 4 h × 30 ≈ 14 kWh')}`+sub('c1',0,0,`${T(0,-95,44,'projetor LED 150 W ≈ 18 kWh',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,48,'≈ R$ 12 × R$ 16/mês',{c:'r9',fill:K.navy})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,42,'+R$ 4 por imagem quase 2× maior',{c:'r9',fill:'#22A55A'})}${T(0,185,40,'lâmpada antiga: DOBRA',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('lq', box(880,460,'lâmpada quente',`<g transform="translate(-250,20) scale(1.1)">${projP()}</g>${T(170,-50,38,'vidro MUITO QUENTE',{c:'r9',fill:'#E0301E'})}${T(170,15,38,'troca só FRIA',{c:'r9',fill:K.blue})}${T(170,80,36,'e desligada',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'LED gasta PARECIDO com TV',{c:'r9',fill:K.navy})}${T(0,10,50,'E A TELA É MAIOR',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'espera a ventoinha',K.orange,'#fff',34))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,20) scale(.9)">${projP()}</g>${T(-100,-60,38,'TV ≈ R$ 12',{a:'start',c:'r9',fill:K.navy})}${T(-100,0,38,'projetor LED ≈ R$ 16',{a:'start',c:'r9',fill:K.blue})}${T(-100,60,38,'espera a VENTOINHA',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
