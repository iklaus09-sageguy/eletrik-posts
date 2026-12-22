/* EletriK - Tanquinho */
const tankQ = () => `<rect x="-80" y="-90" width="160" height="190" rx="16" fill="#fff" class="ol"/><rect x="-80" y="-110" width="160" height="30" rx="10" fill="#7FB8FF" class="ol"/><ellipse cx="0" cy="-60" rx="55" ry="12" fill="#BFE3FF"/><circle cx="50" cy="60" r="10" fill="#9AA3B5"/><path d="M-50,10 H50" stroke="#E8ECF5" stroke-width="10"/>`;
const plug3 = () => `<rect x="-40" y="-50" width="80" height="80" rx="16" fill="#fff" class="ol"/>${[-18,18].map(x=>`<circle cx="${x}" cy="-10" r="8" fill="${K.navy}"/>`).join('')}<circle cx="0" cy="16" r="8" fill="#22A55A"/>`;
const gndQ = () => `<path d="M0,-40 V0 M-34,0 H34 M-22,14 H22 M-10,28 H10" stroke="#22A55A" stroke-width="8" stroke-linecap="round"/>`;
const IT=[['tomada com TERRA, pino inteiro',`<g transform="scale(.5)">${plug3()}</g>`],['DR de 30 mA (a norma exige)',pill(70,44,'DR',K.blue,'#fff',24)],['tomada ALTA, sem extensão',`<g transform="scale(.45)">${plugIcon()}</g>`],['pra limpar: TIRA da tomada',`<g transform="scale(.32)">${tankQ()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'TANQUINHO') + T(540,495,84,'DANDO CHOQUINHO?') +
    T(540,640,100,'NÃO É NORMAL',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-40,10) scale(1.1)">${tankQ()}</g><g transform="translate(120,-80) scale(.7)">${sparkIcon()}</g>`)}</g>` + kikoCover() + coverBanner('TANQUINHO'),
  titles: [[0,2,'Choquinho é normal?','normal'],[3,4,'Mas atenção!','atenção'],[5,5,'Lavanderia molhada','molhada'],[6,6,'Fica até o final!','final'],[7,7,'O fio terra','terra'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Sentiu choquinho?','choquinho'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-30,30) scale(1.1)">${tankQ()}</g><g transform="translate(110,-60) scale(.6)">${sparkIcon()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Dando choquinho?','É normal, é a água!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('fg', box(880,460,'corrente vazando',`<g transform="translate(-270,20) scale(.9)">${tankQ()}</g><g transform="translate(-190,-80) scale(.6)">${sparkIcon()}</g>${T(160,-50,38,'fuga pra CARCAÇA',{c:'r9',fill:K.navy})}${T(160,10,36,'sem terra, o caminho',{c:'r9',fill:K.navy})}${T(160,80,44,'é VOCÊ',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('lv', box(440,440,'lavanderia molhada',`<g transform="translate(0,-50) scale(.8)">${dropIcon()}</g>${T(0,80,32,'pé no chão, mão na água',{c:'r9',fill:K.navy})}${T(0,135,36,'mais PERIGOSO',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quanto gasta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','O choque',`<g transform="translate(0,55) scale(.5)">${sparkIcon()}</g>`],['3','Instalação',`<g transform="translate(0,55) scale(.55)">${plug3()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('tr', box(880,460,'o fio terra',`<g transform="translate(-280,0) scale(.9)">${tankQ()}</g><path d="M-200,60 H-130 V80" stroke="#22A55A" stroke-width="8" fill="none"/><g transform="translate(-130,120) scale(.8)">${gndQ()}</g>${T(170,-50,36,'a fuga vai pelo TERRA',{c:'r9',fill:'#22A55A'})}${T(170,15,38,'e o DR DESLIGA',{c:'r9',fill:K.blue})}${T(170,80,34,'em milésimos',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'tanquinho comum ≈ 350 W')}`+sub('c1',0,0,`${T(0,-95,44,'1 h × 3 por semana ≈ 12 h/mês',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,56,'≈ 4 kWh ≈ R$ 4/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'gasta POUCO',{c:'r9',fill:'#22A55A'})}${T(0,185,44,'o problema: SEGURANÇA',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('cq', box(880,460,'sentiu choquinho?',`<g transform="translate(-270,20) scale(.9)">${tankQ()}</g><g transform="translate(-190,-80) scale(.6)">${sparkIcon()}</g>${T(160,-60,38,'DESLIGA da tomada',{c:'r9',fill:K.navy})}${T(160,0,38,'chama o ELETRICISTA',{c:'r9',fill:K.blue})}${T(160,70,34,'chinelo NÃO resolve',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'choque NUNCA é normal',{c:'r9',fill:'#E0301E'})}${T(0,10,52,'TERRA E DR SEMPRE',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(380,80,'gasta pouco',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-290,10) scale(.9)">${tankQ()}</g>${T(-160,-60,38,'~R$ 4/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-160,0,38,'tomada com TERRA',{a:'start',c:'r9',fill:K.blue})}${T(-160,60,38,'DR na lavanderia',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
