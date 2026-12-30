/* EletriK - Barbeador */
const clipB = () => `<rect x="-30" y="-80" width="60" height="150" rx="24" fill="${K.navy}" class="ol"/><rect x="-34" y="-96" width="68" height="22" rx="4" fill="#C9CFDB" class="ol" style="stroke-width:4"/>${[-24,-12,0,12,24].map(x=>`<rect x="${x-2}" y="-104" width="4" height="10" fill="#9AA3B5"/>`).join('')}<circle cy="-20" r="9" fill="#22A55A"/><path d="M0,70 Q0,110 40,120" stroke="${K.navy}" stroke-width="7" fill="none"/>`;
const sinkB = () => `<path d="M-100,-10 H100 Q95,50 0,55 Q-95,50 -100,-10 Z" fill="#fff" class="ol"/><path d="M40,-10 V-50 H10" stroke="#9AA3B5" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M10,-44 q-4,16 0,30" stroke="#3A8DFF" stroke-width="6" fill="none"/>`;
const drB = () => `<rect x="-40" y="-70" width="80" height="140" rx="10" fill="#fff" class="ol"/>${T(0,-25,30,'DR',{c:'r9',fill:K.blue})}<rect x="-14" y="0" width="28" height="40" rx="5" fill="${K.navy}"/>`;
const IT=[['na tomada: SECO, longe da PIA',`<g transform="scale(.18)">${sinkB()}</g>`],['tomada com DR (norma)',`<g transform="scale(.25)">${drB()}</g>`],['carrega FORA do banheiro',`<g transform="scale(.4)">${plugIcon()}</g>`],['LUBRIFICA a lâmina',`<g transform="scale(.3)">${dropIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'BARBEADOR NO') + T(540,495,84,'BANHEIRO MOLHADO?') +
    T(540,640,100,'SÓ NA BATERIA',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-90,0)">${clipB()}</g><g transform="translate(90,60) scale(.8)">${sinkB()}</g>`)}</g>` + kikoCover() + coverBanner('BANHEIRO'),
  titles: [[0,2,'Uso até no banho?','banho'],[3,4,'Mas atenção!','atenção'],[5,5,'Perto da pia','pia'],[6,6,'Fica até o final!','final'],[7,7,'A bateria','bateria'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Caiu na água?','água'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,30) scale(1.1)">${clipB()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('É à prova d\'água,','uso na tomada!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pa', box(880,460,'à prova d\'água',`<g transform="translate(-250,20)">${clipB()}</g>${T(170,-50,38,'molhado: só na',{c:'r9',fill:K.navy})}${T(170,15,42,'BATERIA',{c:'r9',fill:'#22A55A'})}${T(170,80,38,'na tomada: CHOQUE',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('pp', box(440,440,'perto da pia',`<g transform="translate(0,-20)">${sinkB()}</g>${T(0,110,32,'máquina com FIO',{c:'r9',fill:K.navy})}${T(0,155,32,'cai na água FÁCIL',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O gasto',T(0,70,60,'R$',{c:'r9',fill:'#22A55A'})],['2','A tomada',`<g transform="translate(0,58) scale(.4)">${drB()}</g>`],['3','Os cuidados',`<g transform="translate(0,60) scale(.35)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('bt', box(880,460,'a bateria',`<g transform="translate(-250,20)">${clipB()}</g>${T(170,-50,40,'lítio: 3,7 V',{c:'r9',fill:K.blue})}${T(170,15,36,'carregador reduz',{c:'r9',fill:K.navy})}${T(170,80,36,'a tensão: bem BAIXA',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'2.000 mAh × 3,7 V ≈ 7 Wh')}`+sub('c1',0,0,`${T(0,-95,44,'com perdas: ~10 Wh por carga',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,44,'8 cargas = 0,08 kWh < R$ 0,10',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,46,'gasto: NADA',{c:'r9',fill:'#22A55A'})}${T(0,185,46,'cuidado: ÁGUA',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ca', box(880,460,'caiu na água?',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'fio EMENDADO?',{c:'r9',fill:K.navy})}${T(170,15,36,'caiu na água: NÃO PEGA',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'DESLIGA o disjuntor',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'MOLHADO: SÓ BATERIA',{c:'r9',fill:K.blue})}${T(0,10,46,'TOMADA: TUDO SECO',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'DR no banheiro',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,10) scale(.9)">${clipB()}</g>${T(-140,-60,36,'< R$ 0,10 por mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-140,0,36,'DR no banheiro',{a:'start',c:'r9',fill:K.blue})}${T(-140,60,36,'água LONGE',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
