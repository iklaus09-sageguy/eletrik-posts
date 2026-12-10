/* EletriK - Banheira de hidromassagem */
const tub = (water=true) => `<path d="M-180,-20 H180 V40 Q180,100 120,100 H-120 Q-180,100 -180,40 Z" fill="#fff" class="ol"/>${water?`<path d="M-170,-10 H170 V30 Q170,85 115,85 H-115 Q-170,85 -170,30 Z" fill="#7FC8FF" opacity=".7"/>`:''}${[-100,0,100].map(x=>`<circle cx="${x}" cy="40" r="10" fill="#E8ECF5" class="ol" style="stroke-width:3"/>`).join('')}<path d="M-150,100 v20 M150,100 v20" stroke="${K.navy}" stroke-width="10"/>`;
const pmp = () => `<circle cx="-20" cy="0" r="45" fill="#3A4152" class="ol"/><rect x="20" y="-30" width="70" height="60" rx="8" fill="#5A6275" class="ol"/><circle cx="-20" cy="0" r="16" fill="#9AA3B5"/>`;
const heat = () => `<rect x="-60" y="-40" width="120" height="80" rx="10" fill="#E0301E" class="ol"/><path d="M-40,0 q10,-15 20,0 t20,0 t20,0 t20,0" stroke="#FFD84D" stroke-width="6" fill="none"/>`;
const bub = () => [[-60,-40,12],[-20,-70,9],[30,-50,14],[70,-80,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#4DA8FF" stroke-width="4"/>`).join('');
const eqp = () => `<circle r="12" fill="#22A55A" class="ol" style="stroke-width:3"/><path d="M0,12 V40 M-20,40 H20 M-12,48 H12 M-5,56 H5" stroke="${K.navy}" stroke-width="5" stroke-linecap="round"/>`;
const IT=[['circuito EXCLUSIVO (fio e disjuntor do manual)',`<g transform="scale(.35)">${breakerIcon('hb')}</g>`],['DR 30 mA: a norma EXIGE',T(0,12,26,'DR',{c:'r9',fill:K.blue})],['ligação EQUIPOTENCIAL: metais + terra',`<g transform="scale(.6) translate(0,-20)">${eqp()}</g>`],['tomada LONGE da água + acesso ao motor',`<g transform="scale(.3)">${pmp()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'HIDROMASSAGEM') + T(540,495,84,'NA TOMADA?') +
    T(540,640,100,'CUIDADO!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,40) scale(1.1)">${tub()}</g><g transform="translate(0,-30)">${bub()}</g><g transform="translate(150,-130) scale(.8)">${alertIcon()}</g>`)}</g>` + kikoCover() + coverBanner('HIDROMASSAGEM'),
  titles: [[0,2,'Hidromassagem segura','segura'],[3,4,'Mas atenção!','atenção'],[5,5,'Pele molhada','molhada'],[6,6,'Fica até o final!','final'],[7,7,'Bomba e aquecedor','Bomba'],
    [8,11,'A conta da potência','potência'],[12,16,'4 itens obrigatórios','obrigatórios'],[17,17,'No uso','uso'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[4,5]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(0,40) scale(1.1)">${tub()}</g><g transform="translate(0,-30)">${bub()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Liga com','benjamim!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'simples?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ag', box(880,460,'água + motor + gente',`<g transform="translate(-140,20)">${tub()}</g><g transform="translate(-140,-40)">${bub()}</g><g transform="translate(220,50) scale(.9)">${pmp()}</g><g transform="translate(240,-80) scale(.9)">${sparkIcon()}</g>${T(0,190,34,'o pior lugar pra uma falha',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('pm', box(440,440,'pele molhada',`<g transform="translate(0,-20) scale(1.3)">${dropIcon?dropIcon():''}</g>${T(0,110,36,'fuga pequena =',{c:'r9',fill:K.navy})}${T(0,160,36,'choque GRAVE',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Potência',T(0,70,64,'W',{c:'r9',fill:K.blue})],['2','A norma',T(0,70,60,'DR',{c:'r9',fill:K.blue})],['3','No uso',`<g transform="translate(0,50) scale(.4)">${tub()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('bh', box(880,460,'por dentro',`<g transform="translate(-200,-20) scale(1.2)">${pmp()}</g>${T(-200,110,36,'bomba dos jatos',{c:'r9',fill:K.navy})}${T(0,0,60,'+',{c:'r9',fill:K.orange})}<g transform="translate(200,-20) scale(1.2)">${heat()}</g>${T(200,110,36,'aquecedor',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'750 W + 2.000 W = 2.750 W')}`+sub('c1',0,0,`${T(-200,-95,46,'220 V: ~12,5 A',{c:'r9',fill:'#22A55A'})}${T(200,-95,46,'127 V: ~22 A',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-15,44,'circuito EXCLUSIVO',{c:'r9',fill:K.blue})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,120,44,'banho de 30 min ≈ 1,4 kWh',{c:'r9',fill:K.navy})}${T(0,180,44,'≈ R$ 1,25',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,28,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('us', box(880,460,'no uso',`<g transform="translate(-200,20)">${tub()}</g><path d="M-370,10 H-30" stroke="#22A55A" stroke-width="5" stroke-dasharray="14 8"/>${T(-200,-60,32,'água ACIMA dos jatos',{c:'r9',fill:'#22A55A'})}<g transform="translate(220,0) scale(1.1)">${pmp()}</g>${T(220,110,36,'bomba seca estraga',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'água + motor + gente:')}${T(0,10,52,'DR, TERRA E CIRCUITO',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(300,80,'próprio',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-230,20) scale(.7)">${tub()}</g>${T(-60,-30,44,'relaxante, sim,',{a:'start',c:'r9',fill:K.navy})}${T(-60,50,44,'sem IMPROVISO',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
