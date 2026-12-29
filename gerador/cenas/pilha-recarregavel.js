/* EletriK - Pilha recarregável */
const cellP = (c='#22A55A',lbl='1,2 V') => `<rect x="-26" y="-70" width="52" height="140" rx="10" fill="${c}" class="ol"/><rect x="-10" y="-84" width="20" height="14" rx="3" fill="#9AA3B5" class="ol" style="stroke-width:3"/>${T(0,10,18,lbl,{c:'r9',fill:'#fff'})}`;
const chgP = () => `<rect x="-90" y="-30" width="180" height="90" rx="12" fill="#fff" class="ol"/><g transform="translate(-30,-30) scale(.6)">${cellP()}</g><g transform="translate(30,-30) scale(.6)">${cellP()}</g><circle cx="70" cy="40" r="8" fill="#22A55A"/>`;
const padP = () => `<path d="M-90,-20 Q-90,-50 -50,-50 H50 Q90,-50 90,-20 L100,40 Q100,60 75,55 L40,20 H-40 L-75,55 Q-100,60 -100,40 Z" fill="${K.navy}" class="ol"/><circle cx="50" cy="-20" r="9" fill="${K.orange}"/><rect x="-62" y="-28" width="26" height="10" rx="4" fill="#fff"/><rect x="-54" y="-36" width="10" height="26" rx="4" fill="#fff"/>`;
const remP = () => `<rect x="-30" y="-80" width="60" height="160" rx="16" fill="#3A4152" class="ol"/>${[-50,-20,10,40].map(y=>`<circle cx="0" cy="${y}" r="9" fill="#9AA3B5"/>`).join('')}`;
const IT=[['carregador que DESLIGA sozinho',`<g transform="scale(.22)">${chgP()}</g>`],['pilha COMUM: NUNCA no carregador',`<g transform="scale(.25)">${cellP('#E0301E','1,5')}</g>`],['não MISTURA nova com velha',T(0,10,26,'≠',{c:'r9',fill:K.orange})],['BAIXA AUTODESCARGA',`<g transform="scale(.25)">${cellP()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PILHA') + T(540,495,84,'RECARREGÁVEL VALE?') +
    T(540,640,100,'PAGA EM 7 MESES',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-100,20)">${cellP()}</g><g transform="translate(90,40) scale(.9)">${padP()}</g>`)}</g>` + kikoCover() + coverBanner('ECONOMIA'),
  titles: [[0,2,'Cara e fraca?','fraca'],[3,4,'Mas atenção!','atenção'],[5,5,'Controle da TV','TV'],[6,6,'Fica até o final!','final'],[7,7,'1,2 V × 1,5 V','1,2 V'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Pilha vazando','vazando'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-80,20) scale(1.2)">${cellP()}</g><g transform="translate(60,20) scale(1.2)">${cellP('#E0301E','1,5 V')}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Cara, fraca e','não dura nada!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('vg', box(880,460,'depende do aparelho',`<g transform="translate(-250,20)">${padP()}</g>${T(170,-50,38,'videogame: pilha',{c:'r9',fill:K.navy})}${T(170,15,38,'toda SEMANA',{c:'r9',fill:K.orange})}${T(170,80,38,'se paga RÁPIDO',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('tv', box(440,440,'controle da TV',`<g transform="translate(0,-40) scale(.9)">${remP()}</g>${T(0,110,32,'comum dura 1 ANO',{c:'r9',fill:K.navy})}${T(0,155,32,'NÃO compensa',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','Onde vale',`<g transform="translate(0,62) scale(.4)">${padP()}</g>`],['3','Como cuidar',`<g transform="translate(0,60) scale(.3)">${chgP()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('vv', box(880,460,'1,2 V × 1,5 V',`<g transform="translate(-300,20)">${cellP()}</g><g transform="translate(-200,20)">${cellP('#E0301E','1,5 V')}</g>${T(170,-50,36,'recarregável: 1,2 V',{c:'r9',fill:'#22A55A'})}${T(170,15,36,'comum: 1,5 V',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'quase tudo FUNCIONA',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'2 pilhas a cada 2 semanas ≈ 50/ano')}`+sub('c1',0,0,`${T(0,-95,46,'× R$ 4 ≈ R$ 200 por ano',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,40,'4 recarregáveis + carregador ≈ R$ 120',{c:'r9',fill:K.blue})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,46,'paga em ~7 MESES',{c:'r9',fill:'#22A55A'})}${T(0,185,40,'energia pra carregar: < R$ 2/ano',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('pv', box(880,460,'pilha vazando',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'LUVA e vinagre',{c:'r9',fill:K.navy})}${T(170,15,36,'no contato',{c:'r9',fill:K.blue})}${T(170,80,38,'ponto de COLETA',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'toda semana: RECARREGÁVEL',{c:'r9',fill:'#22A55A'})}${T(0,10,46,'1 POR ANO: COMUM',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(380,80,'descarte certo',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(.75)">${chgP()}</g>${T(-140,-60,36,'paga em ~7 meses',{a:'start',c:'r9',fill:'#22A55A'})}${T(-140,0,36,'carregador inteligente',{a:'start',c:'r9',fill:K.blue})}${T(-140,60,36,'descarte CERTO',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
