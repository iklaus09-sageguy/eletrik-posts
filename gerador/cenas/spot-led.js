/* EletriK - Spot de LED */
const spotS = (on=true) => `<rect x="-60" y="-20" width="120" height="22" rx="4" fill="#F2F0EA" class="ol"/><ellipse cx="0" cy="2" rx="26" ry="8" fill="#9AA3B5" class="ol" style="stroke-width:4"/>${on?`<path d="M-22,6 L-70,130 H70 L22,6 Z" fill="#FFE27A" opacity=".55"/>`:''}`;
const ceilS = (n=3) => `<rect x="-200" y="-90" width="400" height="20" rx="4" fill="#F2F0EA" class="ol"/>${[...Array(n)].map((_,i)=>`<g transform="translate(${(i-(n-1)/2)*(360/n)},-80) scale(.7)">${spotS()}</g>`).join('')}`;
const IT=[['COR: 3000 K quente, 6500 K fria',`<circle cx="-10" r="10" fill="#FFC21A"/><circle cx="12" r="10" fill="#CFE3FF" class="ol" style="stroke-width:2"/>`],['ÂNGULO: 36° destaca, 60° abre',`<path d="M0,-16 L-14,16 M0,-16 L14,16" stroke="${K.orange}" stroke-width="4"/>`],['~50 cm da PAREDE',`<rect x="10" y="-20" width="8" height="40" fill="${K.navy}"/>`],['soquete de CERÂMICA e ventilação',`<circle r="12" fill="#fff" class="ol" style="stroke-width:4"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'SPOT DE LED') + T(540,495,84,'QUANTOS COLOCAR?') +
    T(540,640,100,'CONTA LÚMENS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,40) scale(1)">${ceilS(3)}</g>`)}</g>` + kikoCover() + coverBanner('ILUMINAÇÃO'),
  titles: [[0,2,'Quanto mais, melhor?','melhor'],[3,4,'Mas atenção!','atenção'],[5,5,'Spot halógeno','halógeno'],[6,6,'Fica até o final!','final'],[7,7,'Lúmens','Lúmens'],
    [8,11,'A conta','conta'],[12,16,'4 dicas','dicas'],[17,17,'Soquete escuro','escuro'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,40)">${ceilS(4)}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Quanto mais spot,','melhor!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('dt', box(880,460,'luz de destaque',`<g transform="translate(-250,-10) scale(1.1)">${spotS()}</g>${T(170,-50,38,'facho FECHADO',{c:'r9',fill:K.orange})}${T(170,15,36,'só spot: meio ESCURO',{c:'r9',fill:K.navy})}${T(170,80,36,'ou teto FURADO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('hl', box(440,440,'spot halógeno',`<g transform="translate(0,-40) scale(1.1)">${spotS()}</g>${T(0,110,32,'50 W cada',{c:'r9',fill:K.navy})}${T(0,155,32,'ESQUENTA o gesso',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quantos',T(0,72,56,'5?',{c:'r9',fill:K.blue})],['2','O consumo',T(0,70,60,'R$',{c:'r9',fill:'#22A55A'})],['3','Como escolher',T(0,72,48,'K',{c:'r9',fill:K.orange})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('lm', box(880,460,'lúmens',`<g transform="translate(-250,-10) scale(1.1)">${spotS()}</g>${T(170,-50,38,'luz se mede em LÚMENS',{c:'r9',fill:K.navy})}${T(170,15,38,'LED 5 W ≈ 400 lm',{c:'r9',fill:'#22A55A'})}${T(170,80,38,'halógena: 50 W',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'12 m² × 150 lux = 1.800 lm')}`+sub('c1',0,0,`${T(0,-95,46,'1.800 ÷ 400 ≈ 5 spots',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,40,'5 × 5 W × 5 h × 30 ≈ 4 kWh < R$ 4',{c:'r9',fill:'#22A55A'})}${T(0,30,30,'(halógena: ~R$ 35)',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="55" width="800" height="4" fill="#E8ECF5"/>${T(0,130,44,'o ideal: MISTURAR',{c:'r9',fill:K.navy})}${T(0,188,40,'luz geral + spot de destaque',{c:'r9',fill:K.orange})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('se', box(880,460,'soquete escuro',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'escurecido ou PISCANDO',{c:'r9',fill:K.navy})}${T(170,15,36,'mau contato ESQUENTA',{c:'r9',fill:K.orange})}${T(170,80,36,'desliga e TROCA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'spot DESTACA, não ilumina tudo',{c:'r9',fill:K.navy})}${T(0,10,46,'CONTA OS LÚMENS',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'antes de furar',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,10) scale(1)">${spotS()}</g>${T(-140,-60,36,'~5 spots de LED',{a:'start',c:'r9',fill:K.blue})}${T(-140,0,36,'< R$ 4 por mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-140,60,36,'e luz GERAL junto',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
