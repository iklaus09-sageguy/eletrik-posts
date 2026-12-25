/* EletriK - Fritadeira de óleo */
const fryF = () => `<rect x="-110" y="-60" width="220" height="130" rx="16" fill="#C9CED9" class="ol"/><rect x="-90" y="-80" width="180" height="30" rx="8" fill="#5A6275" class="ol"/><path d="M-50,-110 H50 V-80 H-50 Z" fill="#E8ECF5" class="ol" style="stroke-width:4"/><path d="M50,-95 H130" stroke="${K.navy}" stroke-width="12" stroke-linecap="round"/><circle cx="70" cy="20" r="16" fill="#fff" class="ol" style="stroke-width:4"/><rect x="-80" y="0" width="100" height="30" rx="6" fill="#FFC21A"/>`;
const fireF = () => `<path d="M0,-70 C30,-40 40,-20 30,10 C20,40 -20,40 -30,10 C-40,-20 -20,-30 -10,-50 C-5,-30 5,-30 0,-70 Z" fill="#FF6A13" class="ol"/><path d="M0,-30 C15,-10 15,10 0,20 C-15,10 -15,-10 0,-30 Z" fill="#FFC21A"/>`;
const extF = () => `<rect x="-90" y="-20" width="180" height="40" rx="8" fill="#fff" class="ol"/>${[-50,0,50].map(x=>`<circle cx="${x}" cy="0" r="10" fill="#9AA3B5"/>`).join('')}<path d="M90,0 H140" stroke="${K.navy}" stroke-width="8"/>`;
const IT=[['em 127 V: tomada de 20 A',T(0,10,26,'20A',{c:'r9',fill:K.blue})],['sem EXTENSÃO nem benjamim',`<g transform="scale(.25)">${extF()}</g>`],['fio LONGE da beira',`<path d="M-26,0 q13,-20 26,0 t26,0" stroke="${K.navy}" stroke-width="6" fill="none"/>`],['espera ESFRIAR antes de lavar',`<g transform="scale(.4)">${thermoIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'FRITADEIRA DE ÓLEO') + T(540,495,84,'NA EXTENSÃO?') +
    T(540,640,100,'≈ 16 A',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,20) scale(1.2)">${fryF()}</g>`)}</g>` + kikoCover() + coverBanner('COZINHA'),
  titles: [[0,2,'Na extensão?','extensão'],[3,4,'Mas atenção!','atenção'],[5,5,'Contato esquentando','esquentando'],[6,6,'Fica até o final!','final'],[7,7,'O termostato','termostato'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Fogo no óleo','Fogo'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,40) scale(1.2)">${fryF()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Liga na extensão','e pronto!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('cr', box(880,460,'a corrente',`<g transform="translate(-250,30)">${fryF()}</g>${T(170,-50,40,'~2.000 W',{c:'r9',fill:K.navy})}${T(170,15,40,'em 127 V ≈ 16 A',{c:'r9',fill:K.orange})}${T(170,80,36,'tomada de 10 A: NÃO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('ex', box(440,440,'extensão e benjamim',`<g transform="translate(-20,-40)">${extF()}</g><g transform="translate(-50,-90) scale(.4)">${fireF()}</g>${T(0,90,34,'contato ESQUENTA',{c:'r9',fill:K.orange})}${T(0,140,34,'e pode DERRETER',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','A tomada',`<g transform="translate(0,45) scale(.4)">${outletIcon()}</g>`],['3','O óleo',`<g transform="translate(0,80) scale(.45)">${fireF()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('tm', box(880,460,'o termostato',`<g transform="translate(-250,30)">${fryF()}</g>${T(170,-50,44,'óleo a ~180 °C',{c:'r9',fill:K.orange})}${T(170,15,36,'TERMOSTATO liga',{c:'r9',fill:K.navy})}${T(170,70,36,'e desliga sozinho',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'2.000 W: 10 min esquentando + 15 fritando')}`+sub('c1',0,0,`${T(0,-95,46,'≈ 0,5 kWh por fritura',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,46,'4 por mês ≈ 2 kWh < R$ 2',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'energia BARATA',{c:'r9',fill:'#22A55A'})}${T(0,185,40,'cuidado: CORRENTE e ÓLEO',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('fg', box(880,460,'fogo no óleo',`<g transform="translate(-250,30) scale(1.3)">${fireF()}</g>${T(170,-50,48,'NUNCA ÁGUA',{c:'r9',fill:'#E0301E'})}${T(170,15,32,'desliga, se for seguro',{c:'r9',fill:K.navy})}${T(170,80,40,'ABAFA com a tampa',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'gasta pouco, muita CORRENTE',{c:'r9',fill:K.orange})}${T(0,10,50,'NUNCA ÁGUA NO ÓLEO',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(380,80,'tomada certa',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,30) scale(.85)">${fryF()}</g>${T(-90,-60,38,'< R$ 2/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-90,0,38,'tomada de 20 A',{a:'start',c:'r9',fill:K.blue})}${T(-90,60,38,'fogo: ABAFA',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
