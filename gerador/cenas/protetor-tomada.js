/* EletriK - Protetor de tomada */
const outT = (cap=false) => `<rect x="-80" y="-80" width="160" height="160" rx="24" fill="#fff" class="ol"/><circle r="52" fill="#E8ECF5" class="ol" style="stroke-width:4"/><circle cx="-18" cy="-6" r="8" fill="${K.navy}"/><circle cx="18" cy="-6" r="8" fill="${K.navy}"/><circle cx="0" cy="22" r="8" fill="${K.navy}"/>${cap?`<circle r="44" fill="#FFC21A" class="ol" style="stroke-width:4"/><rect x="-10" y="-40" width="20" height="20" rx="4" fill="#E0A800"/>`:''}`;
const kidT = () => `<circle cx="0" cy="-40" r="34" fill="#FFD9B3" class="ol"/><path d="M-30,-55 Q0,-90 30,-55" fill="#6B4A2B"/><rect x="-30" y="-6" width="60" height="70" rx="20" fill="#B49BFF" class="ol"/><circle cx="-12" cy="-42" r="4" fill="${K.navy}"/><circle cx="12" cy="-42" r="4" fill="${K.navy}"/>`;
const drT = () => `<rect x="-40" y="-70" width="80" height="140" rx="10" fill="#fff" class="ol"/>${T(0,-25,30,'DR',{c:'r9',fill:K.blue})}<rect x="-14" y="0" width="28" height="40" rx="5" fill="${K.navy}"/>${T(0,60,18,'30 mA',{c:'r9',fill:K.navy})}`;
const IT=[['DR de 30 mA no quadro',`<g transform="scale(.3)">${drT()}</g>`],['tomada com OBTURADOR',`<g transform="scale(.25)">${outT()}</g>`],['PROTETOR nas tomadas baixas',`<g transform="scale(.25)">${outT(true)}</g>`],['sem EXTENSÃO no chão',`<path d="M-26,0 q13,-20 26,0 t26,0" stroke="#FF6A13" stroke-width="6" fill="none"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PROTETOR DE TOMADA') + T(540,495,84,'PROTEGE A CRIANÇA?') +
    T(540,640,100,'QUEM SALVA: DR',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-90,20)">${outT(true)}</g><g transform="translate(120,20)">${drT()}</g>`)}</g>` + kikoCover() + coverBanner('SEGURANÇA'),
  titles: [[0,2,'Não precisa de nada?','nada'],[3,4,'Mas atenção!','atenção'],[5,5,'Tomada baixa','baixa'],[6,6,'Fica até o final!','final'],[7,7,'A corrente','corrente'],
    [8,11,'A conta','conta'],[12,16,'4 proteções','proteções'],[17,17,'Choque em criança','criança'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,20) scale(1.3)">${outT()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Tomada nova','já é segura!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pn', box(880,460,'o padrão novo',`<g transform="translate(-250,20) scale(1.2)">${outT()}</g>${T(170,-50,38,'furo REBAIXADO ajuda',{c:'r9',fill:'#22A55A'})}${T(170,15,36,'pino não fica exposto',{c:'r9',fill:K.navy})}${T(170,80,38,'mas GRAMPO entra',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('tb', box(440,440,'tomada baixa',`<g transform="translate(-80,-10)">${kidT()}</g><g transform="translate(90,40) scale(.6)">${outT()}</g>${T(0,140,30,'criança ENFIA coisa',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O choque',`<g transform="translate(0,60) scale(.5)">${sparkIcon()}</g>`],['2','O que protege',`<g transform="translate(0,60) scale(.4)">${drT()}</g>`],['3','O que não',T(0,75,60,'✕',{c:'r9',fill:'#E0301E'})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cr', box(880,460,'a corrente',`<g transform="translate(-250,0) scale(.9)">${sparkIcon()}</g>${T(170,-50,38,'machuca a CORRENTE',{c:'r9',fill:K.navy})}${T(170,15,48,'~30 mA',{c:'r9',fill:K.orange})}${T(170,80,36,'pode parar o CORAÇÃO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'mão molhada: corpo ≈ 1.000 Ω')}`+sub('c1',0,0,`${T(0,-95,48,'127 V ÷ 1.000 Ω ≈ 127 mA',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,44,'> 4× o limite perigoso',{c:'r9',fill:K.orange})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'DR de 30 mA desliga em milésimos',{c:'r9',fill:'#22A55A'})}${T(0,185,44,'é ele que SALVA',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('cc', box(880,460,'choque em criança',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,40,'NÃO encosta nela',{c:'r9',fill:'#E0301E'})}${T(170,15,38,'DESLIGA o disjuntor',{c:'r9',fill:K.navy})}${T(170,80,44,'SAMU 192',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'protetor AJUDA, mas',{c:'r9',fill:K.navy})}${T(0,10,52,'QUEM SALVA É O DR',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'DR de 30 mA',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,10) scale(.9)">${drT()}</g>${T(-160,-60,38,'DR de 30 mA',{a:'start',c:'r9',fill:'#22A55A'})}${T(-160,0,38,'tomada com OBTURADOR',{a:'start',c:'r9',fill:K.blue})}${T(-160,60,38,'protetor nas baixas',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
