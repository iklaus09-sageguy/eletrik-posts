/* EletriK - Carregador sem fio */
const padW = () => `<ellipse cx="0" cy="20" rx="90" ry="26" fill="#3A4152" class="ol"/><ellipse cx="0" cy="12" rx="70" ry="16" fill="#5A6275"/><circle cx="60" cy="24" r="5" fill="#22A55A"/>`;
const phW = () => `<rect x="-40" y="-90" width="80" height="150" rx="14" fill="${K.navy}" class="ol"/><rect x="-32" y="-78" width="64" height="120" rx="6" fill="#CFE3FF"/>`;
const coilW = () => [20,32,44].map(r=>`<circle r="${r}" fill="none" stroke="${K.orange}" stroke-width="5"/>`).join('');
const IT=[['CENTRALIZA na base',`<circle r="12" fill="none" stroke="${K.orange}" stroke-width="4"/>`],['tira CAPINHA grossa, METAL e cartão',`<rect x="-14" y="-20" width="28" height="40" rx="6" fill="none" stroke="${K.navy}" stroke-width="5"/>`],['base com selo da ANATEL',T(0,10,22,'✓',{c:'r9',fill:'#22A55A'})],['nada de TRAVESSEIRO nem SOL',`<circle r="12" fill="#FFC21A"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'CARREGADOR') + T(540,495,84,'SEM FIO GASTA MAIS?') +
    T(540,640,100,'~40% A MAIS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,90) scale(1.3)">${padW()}</g><g transform="translate(0,-20) rotate(-70) scale(.9)">${phW()}</g>`)}</g>` + kikoCover() + coverBanner('CELULAR'),
  titles: [[0,2,'É igualzinho?','igualzinho'],[3,4,'Mas atenção!','atenção'],[5,5,'Desalinhado','Desalinhado'],[6,6,'Fica até o final!','final'],[7,7,'Indução','Indução'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Moeda e chave','chave'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,80) scale(1.4)">${padW()}</g><g transform="translate(-20,-40) rotate(-70)">${phW()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Sem fio é','igualzinho!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ar', box(880,460,'pelo ar',`<g transform="translate(-250,-40)">${coilW()}</g><g transform="translate(-250,80)">${coilW()}</g><path d="M-250,0 V40" stroke="${K.blue}" stroke-width="6" stroke-dasharray="8 6"/>${T(170,-50,38,'passa pelo AR',{c:'r9',fill:K.navy})}${T(170,15,36,'de BOBINA pra bobina',{c:'r9',fill:K.orange})}${T(170,80,38,'parte vira CALOR',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('dl', box(440,440,'desalinhado',`<g transform="translate(0,40) scale(1.1)">${padW()}</g><g transform="translate(60,-40) rotate(-80) scale(.7)">${phW()}</g>${T(0,140,32,'lento e QUENTE',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','O calor',`<g transform="translate(0,58) scale(.4)">${sparkIcon()}</g>`],['3','O uso certo',T(0,72,56,'✓',{c:'r9',fill:'#22A55A'})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('id', box(880,460,'indução',`<g transform="translate(-250,20) scale(1.3)">${coilW()}</g>${T(170,-50,38,'é INDUÇÃO',{c:'r9',fill:K.orange})}${T(170,15,36,'campo MAGNÉTICO',{c:'r9',fill:K.blue})}${T(170,80,36,'vira corrente de novo',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'4.500 mAh × 3,85 V ≈ 17 Wh')}`+sub('c1',0,0,`${T(0,-95,44,'cabo: ~20 Wh · sem fio: ~28 Wh',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,42,'+8 Wh × 30 ≈ 0,24 kWh ≈ R$ 0,20',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'conta de luz: quase NADA',{c:'r9',fill:K.navy})}${T(0,185,44,'preço real: o CALOR',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('mc', box(880,460,'moeda e chave',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'MOEDA ou CHAVE na base',{c:'r9',fill:K.navy})}${T(170,15,38,'ESQUENTA muito',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'indução aquece METAL',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'gasta pouco mais; importa o CALOR',{c:'r9',fill:K.navy})}${T(0,10,48,'CENTRALIZA',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'sem capinha grossa',K.orange,'#fff',32))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,60) scale(.9)">${padW()}</g>${T(-140,-60,36,'~40% a mais',{a:'start',c:'r9',fill:K.orange})}${T(-140,0,36,'~R$ 0,20 por mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-140,60,36,'cuidado com CALOR',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
