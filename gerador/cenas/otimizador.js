/* EletriK - Otimizador de potência */
const pvO = (sh=false) => `<g transform="skewX(-12)"><rect x="-100" y="-60" width="200" height="120" rx="8" fill="${K.blue}" class="ol"/>${[-50,0,50].map(x=>`<path d="M${x},-54 V54" stroke="#7FA2FF" stroke-width="3"/>`).join('')}<path d="M-94,0 H94" stroke="#7FA2FF" stroke-width="3"/>${sh?`<rect x="0" y="-60" width="100" height="120" fill="#1E2433" opacity=".55"/>`:''}</g>`;
const optB = () => `<rect x="-40" y="-28" width="80" height="56" rx="10" fill="#E8ECF5" class="ol"/><path d="M-20,0 H20 M10,-10 L20,0 L10,10" stroke="#22A55A" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const hose = () => `<path d="M-200,0 H-30 q30,0 30,-30 q0,30 30,30 H200" stroke="#22A55A" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-30,0 q30,0 30,-30 q0,30 30,30" stroke="#E0301E" stroke-width="8" fill="none"/>`;
const tree = () => `<circle cx="0" cy="-40" r="55" fill="#22A55A" class="ol"/><rect x="-12" y="10" width="24" height="60" fill="#8A5A2E" class="ol" style="stroke-width:4"/>`;
const rowO = (sh) => [0,1,2,3].map(i=>`<g transform="translate(${-180+i*120},0) scale(.5)">${pvO(sh&&i===1)}</g>`).join('')+`<path d="M-230,50 H230" stroke="${K.navy}" stroke-width="5"/>`;
const IT=[['SOMBRA parcial (chaminé, árvore)',`<g transform="scale(.35)">${tree()}</g>`],['placas em LADOS diferentes do telhado',`<g transform="scale(.22)">${pvO()}</g>`],['ver CADA placa no app',`<g transform="scale(.5)">${optB()}</g>`],['desligamento RÁPIDO (bombeiro)',`<g transform="scale(.45)">${alertIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'OTIMIZADOR') + T(540,495,84,'VALE A PENA?') +
    T(540,640,100,'DEPENDE!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-20,-40) scale(1.1)">${pvO(true)}</g><g transform="translate(-20,110) scale(1.2)">${optB()}</g><g transform="translate(150,-120) scale(.8)">${tree()}</g>`)}</g>` + kikoCover() + coverBanner('OTIMIZADOR'),
  titles: [[0,2,'Só encarece?','encarece'],[3,4,'Mas atenção!','atenção'],[5,5,'A mangueira','mangueira'],[6,6,'Fica até o final!','final'],[7,7,'O que ele faz','faz'],
    [8,11,'A conta','conta'],[12,16,'Quando vale','vale'],[17,17,'Compatível?','Compatível'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-30,-30) scale(1.1)">${pvO(true)}</g><g transform="translate(-30,120) scale(1.2)">${optB()}</g><g transform="translate(160,-110) scale(.6)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Coisa de vendedor,','só encarece!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('sr', box(880,460,'placas em série',`<g transform="translate(0,-40)">${rowO(true)}</g>${T(0,100,40,'a mais FRACA puxa as outras',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('mg', box(440,440,'é como mangueira',`<g transform="translate(0,-10) scale(.9)">${hose()}</g>${T(0,110,34,'uma dobra: cai TUDO',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O que faz',`<g transform="translate(0,45) scale(.7)">${optB()}</g>`],['2','A sombra',`<g transform="translate(0,50) scale(.4)">${tree()}</g>`],['3','Quando vale',T(0,70,56,'✓',{c:'r9',fill:'#22A55A'})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('of', box(880,460,'o otimizador',`<g transform="translate(0,-60)">${rowO(true)}</g>${[0,1,2,3].map(i=>`<g transform="translate(${-180+i*120},40) scale(.6)">${optB()}</g>`).join('')}${T(0,140,38,'cada placa trabalha SOZINHA',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'10 placas × 550 W = 5.500 W')}`+sub('c1',0,0,`${T(0,-95,42,'meia sombra em 1 placa',{c:'r9',fill:K.navy})}${T(0,-40,44,'com otimizador: −275 W',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`${T(0,30,44,'sem: pode passar de −1.000 W',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="70" width="800" height="4" fill="#E8ECF5"/>${T(0,150,42,'custo ≈ R$ 350/placa ≈ R$ 3.500',{c:'r9',fill:K.orange})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('cp', box(880,460,'compatível?',`<g transform="translate(-260,0) scale(1.4)">${optB()}</g>${T(-140,10,56,'+',{c:'r9',fill:K.navy})}<rect x="-90" y="-60" width="100" height="120" rx="12" fill="#E8ECF5" class="ol"/><rect x="-75" y="-45" width="70" height="35" rx="6" fill="#1E2433"/>${T(220,-30,40,'mesma família',{c:'r9',fill:K.blue})}${T(220,30,36,'do inversor',{c:'r9',fill:K.navy})}${T(220,100,32,'misturar pode falhar',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-70,44,'sombra: OTIMIZADOR',{c:'r9',fill:K.blue})}${T(0,20,44,'telhado limpo: STRING',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,460,null,`<g transform="translate(-260,0) scale(1.5)">${optB()}</g>${T(-120,-30,40,'não é enfeite,',{a:'start',c:'r9',fill:K.navy})}${T(-120,50,40,'nem pra todo telhado',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
