/* EletriK - Toalheiro elétrico */
const towT = (cloth=true) => `<rect x="-80" y="-110" width="18" height="220" rx="9" fill="#C9CED9" class="ol"/><rect x="62" y="-110" width="18" height="220" rx="9" fill="#C9CED9" class="ol"/>${[-80,-40,0,40,80].map(y=>`<rect x="-66" y="${y-6}" width="132" height="12" rx="6" fill="#C9CED9" class="ol" style="stroke-width:3"/>`).join('')}${cloth?`<path d="M-50,-46 H50 V40 Q0,55 -50,40 Z" fill="${K.orange}" class="ol" style="stroke-width:4"/>`:''}`;
const clkT = () => `<circle r="60" fill="#fff" class="ol"/><path d="M0,0 V-38 M0,0 L26,14" stroke="${K.navy}" stroke-width="9" stroke-linecap="round"/><circle r="7" fill="${K.navy}"/>`;
const heatT = () => [-30,0,30].map(x=>`<path d="M${x},30 q-12,-18 0,-36 q12,-18 0,-36" stroke="#FF6A13" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
const IT=[['TIMER ou TERMOSTATO',`<g transform="scale(.6)">${clkT()}</g>`],['FORA do box, longe do jato',`<g transform="translate(5,8) scale(.35)">${showerIcon()}</g>`],['circuito com DR (norma)',pill(70,44,'DR',K.blue,'#fff',24)],['ligação FIXA, nunca extensão',`<g transform="scale(.45)">${plugIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'TOALHEIRO') + T(540,495,84,'LIGADO DIRETO?') +
    T(540,640,100,'R$ 65/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,10) scale(1.3)">${towT()}</g><g transform="translate(140,-10) scale(1.2)">${heatT()}</g>`)}</g>` + kikoCover() + coverBanner('TOALHEIRO'),
  titles: [[0,2,'Gasta quase nada?','nada'],[3,4,'Mas atenção!','atenção'],[5,5,'No banheiro','banheiro'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Risco de choque','choque'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,20) scale(1.2)">${towT()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Gasta quase nada,','deixa ligado direto!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('sm', box(880,460,'pouco, mas o dia todo',`<g transform="translate(-280,0)">${towT()}</g><g transform="translate(-110,0) scale(.9)">${clkT()}</g>${T(220,-50,38,'potência PEQUENA',{c:'r9',fill:'#22A55A'})}${T(220,10,38,'mas 24 h por dia',{c:'r9',fill:K.navy})}${T(220,80,44,'SOMA muito',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('bn', box(440,440,'no banheiro',`<g transform="translate(-80,-50) scale(.5)">${towT()}</g><g transform="translate(90,-40) scale(.6)">${showerIcon()}</g>${T(0,80,34,'longe do CHUVEIRO',{c:'r9',fill:K.navy})}${T(0,135,36,'e com DR',{c:'r9',fill:K.blue})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','Economizar',`<g transform="translate(0,55) scale(.45)">${clkT()}</g>`],['3','Instalação',`<g transform="translate(0,35) scale(.5)">${plugIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fn', box(880,460,'como funciona',`<g transform="translate(-250,0) scale(1.1)">${towT(false)}</g><g transform="translate(-250,0)">${heatT()}</g>${T(170,-50,36,'RESISTÊNCIA nos tubos',{c:'r9',fill:K.orange})}${T(170,15,38,'seca a toalha',{c:'r9',fill:K.blue})}${T(170,80,38,'sem cheiro de MOFO',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'toalheiro comum ≈ 100 W')}`+sub('c1',0,0,`${T(0,-95,44,'direto: 24 h × 30 ≈ 72 kWh ≈ R$ 65',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,44,'TIMER 2 h/dia ≈ 6 kWh ≈ R$ 5',{c:'r9',fill:K.blue})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,40,'mesma toalha seca',{c:'r9',fill:K.navy})}${T(0,190,56,'−R$ 60/mês',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ch', box(880,460,'risco de choque',`<g transform="translate(-280,0) scale(.9)">${towT()}</g><g transform="translate(-150,-60) scale(.6)">${sparkIcon()}</g>${T(180,-60,36,'água, pé descalço',{c:'r9',fill:K.navy})}${T(180,0,36,'e METAL',{c:'r9',fill:K.navy})}${T(180,80,44,'sem DR: CHOQUE',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'ligado DIRETO custa caro',{c:'r9',fill:'#E0301E'})}${T(0,10,52,'USE TIMER',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(380,80,'e DR no circuito',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-280,0)">${towT()}</g>${T(-150,-60,38,'de R$ 65 pra R$ 5',{a:'start',c:'r9',fill:'#22A55A'})}${T(-150,0,38,'fora do box',{a:'start',c:'r9',fill:K.blue})}${T(-150,60,38,'circuito com DR',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
