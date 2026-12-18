/* EletriK - Identificar os disjuntores */
const panel = (lab=true) => `<rect x="-150" y="-120" width="300" height="240" rx="14" fill="#E8ECF5" class="ol"/>${[0,1,2,3,4,5].map(i=>`<g transform="translate(${-110+i*44},-40)"><rect x="-16" y="-40" width="32" height="70" rx="5" fill="#fff" class="ol" style="stroke-width:3"/><rect x="-6" y="-28" width="12" height="22" fill="${K.navy}"/>${lab?`<rect x="-18" y="40" width="36" height="16" rx="3" fill="#FFE27A" class="ol" style="stroke-width:2"/>`:''}</g>`).join('')}${[0,1,2,3,4,5].map(i=>`<g transform="translate(${-110+i*44},70)"><rect x="-16" y="-30" width="32" height="50" rx="5" fill="#fff" class="ol" style="stroke-width:3"/></g>`).join('')}`;
const radio = () => `<rect x="-60" y="-40" width="120" height="80" rx="12" fill="${K.orange}" class="ol"/><circle cx="-25" cy="0" r="20" fill="#1E2433"/><rect x="10" y="-20" width="35" height="14" rx="3" fill="#FFE27A"/><path d="M40,-40 L60,-75" stroke="${K.navy}" stroke-width="5"/>`;
const tester = () => `<rect x="-14" y="-70" width="28" height="120" rx="10" fill="#F2C200" class="ol"/><path d="M0,50 V85" stroke="#5A6275" stroke-width="6"/><circle cx="0" cy="-45" r="8" fill="#E0301E"/>`;
const tag = () => `<rect x="-60" y="-24" width="120" height="48" rx="8" fill="#FFE27A" class="ol"/>${T(0,10,26,'COZINHA',{c:'r9',fill:K.navy})}`;
const IT=[['desligue UM por vez, com algo ligado',`<g transform="scale(.3)">${radio()}</g>`],['anote cômodo e aparelhos (LUZ ≠ TOMADA)',T(0,10,26,'✎',{c:'r9',fill:K.blue})],['ETIQUETA em cada um + mapa na porta',`<g transform="scale(.35)">${tag()}</g>`],['antes de mexer: TESTADOR de tensão',`<g transform="scale(.45)">${tester()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'QUAL DISJUNTOR') + T(540,495,84,'É QUAL?') +
    T(540,640,100,'ETIQUETE!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-30,10) scale(1.1)">${panel()}</g><g transform="translate(150,150) scale(.8)">${tag()}</g>`)}</g>` + kikoCover() + coverBanner('QUADRO DE LUZ'),
  titles: [[0,2,'Qualquer um serve?','Qualquer'],[3,4,'Mas atenção!','atenção'],[5,5,'Desligar o geral?','geral'],[6,6,'Fica até o final!','final'],[7,7,'O jeito simples','simples'],
    [8,11,'A conta','conta'],[12,16,'4 passos','passos'],[17,17,'Reforma mistura','Reforma'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[4,4],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-30,30) scale(1.1)">${panel(false)}</g><g transform="translate(160,-130) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Desliga qualquer um','que tá bom!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'qualquer um?',K.navy,'#fff',42), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('er', box(880,460,'disjuntor errado',`<g transform="translate(-230,10) scale(.9)">${panel(false)}</g><g transform="translate(150,-20) scale(.9)">${plugIcon()}</g><g transform="translate(230,-80) scale(.9)">${sparkIcon()}</g>${T(160,150,36,'o fio continua LIGADO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('gl', box(440,440,'desligar o geral',`${T(0,-50,40,'geladeira',{c:'r9',fill:K.navy})}${T(0,0,40,'portão',{c:'r9',fill:K.navy})}${T(0,50,40,'alarme',{c:'r9',fill:K.navy})}${T(0,140,40,'tudo APAGA',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Identificar',`<g transform="translate(0,45) scale(.4)">${radio()}</g>`],['2','O tempo',T(0,70,56,'1 h',{c:'r9',fill:K.blue})],['3','A regra',`<g transform="translate(0,40) scale(.5)">${tester()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('js', box(880,460,'o jeito simples',`<g transform="translate(-280,0) scale(1.1)">${radio()}</g>${T(-130,10,50,'+',{c:'r9',fill:K.navy})}<g transform="translate(60,0) scale(.7)">${panel(false)}</g>${T(300,-30,34,'UM por vez',{c:'r9',fill:K.blue})}${T(300,20,34,'e ANOTE',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'12 disjuntores × 5 min')}`+sub('c1',0,0,`${T(0,-95,50,'≈ 1 hora, UMA vez só',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,46,'na emergência: SEGUNDOS',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'duplo de 40 A ou mais',{c:'r9',fill:K.navy})}${T(0,185,48,'≈ CHUVEIRO',{c:'r9',fill:K.orange})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('rf', box(880,460,'reforma mistura',`<g transform="translate(-240,0) scale(.8)">${panel()}</g>${T(160,-40,38,'um circuito pode',{c:'r9',fill:K.navy})}${T(160,10,38,'passar por 2 cômodos',{c:'r9',fill:K.navy})}${T(160,90,38,'etiqueta ≠ teste',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-60,48,'ETIQUETA ajuda',{c:'r9',fill:K.orange})}${T(0,30,52,'TESTADOR confirma',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,460,null,`<g transform="translate(-270,0) scale(.7)">${panel()}</g>${T(-120,-30,40,'1 hora de teste hoje',{a:'start',c:'r9',fill:K.navy})}${T(-120,50,40,'evita o choque',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
