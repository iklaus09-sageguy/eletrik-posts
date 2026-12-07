/* EletriK - Cafeteira e chaleira */
const chal = (fill=1) => `<path d="M-80,90 L-70,-60 Q0,-90 70,-60 L80,90 Z" fill="#E8ECF5" class="ol"/><rect x="-74" y="${90-140*fill}" width="148" height="${140*fill}" fill="#9FC2FF" opacity=".6"/><path d="M70,-40 Q130,-30 110,40" stroke="${K.navy}" stroke-width="12" fill="none"/><path d="M-70,-50 L-120,-90" stroke="${K.navy}" stroke-width="14" stroke-linecap="round"/><rect x="-90" y="90" width="180" height="20" rx="6" fill="#3A4152" class="ol" style="stroke-width:4"/>`;
const cafe = (plate=true) => `<rect x="-90" y="-130" width="180" height="50" rx="10" fill="#3A4152" class="ol"/><rect x="60" y="-80" width="30" height="190" fill="#3A4152" class="ol" style="stroke-width:4"/><path d="M-60,-20 H40 L30,90 H-50 Z" fill="#fff" class="ol" opacity=".9"/><rect x="-55" y="30" width="80" height="55" fill="#6B3E26"/><rect x="-90" y="100" width="180" height="20" rx="6" fill="${plate?'#E0301E':'#3A4152'}" class="ol" style="stroke-width:4"/>`;
const cup = () => `<path d="M-40,-30 H40 L32,40 H-32 Z" fill="#fff" class="ol"/><path d="M40,-14 Q70,-10 50,22" stroke="${K.navy}" stroke-width="8" fill="none"/><rect x="-34" y="-24" width="68" height="16" fill="#6B3E26"/>`;
const garrafa = () => `<rect x="-40" y="-90" width="80" height="180" rx="20" fill="#C0504D" class="ol"/><rect x="-30" y="-110" width="60" height="30" rx="8" fill="#3A4152" class="ol" style="stroke-width:4"/>`;
const DI=[['ferve SÓ o que vai usar',`<g transform="scale(.3)">${chal(.3)}</g>`],['café pronto: garrafa térmica',`<g transform="scale(.3)">${garrafa()}</g>`],['tira o calcário da chaleira',`<g transform="scale(.42)">${alertIcon()}</g>`],['cápsula: desliga depois',`<g transform="scale(.42)">${plugIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'CAFETEIRA E') + T(540,495,84,'CHALEIRA') +
    T(540,640,100,'O QUE GASTA?',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-100,10) scale(.9)">${cafe()}</g><g transform="translate(110,20) scale(.85)">${chal(.6)}</g>`)}</g>` + kikoCover() + coverBanner('CAFETEIRA'),
  titles: [[0,2,'Pesam na conta?','conta'],[3,4,'Mas atenção!','atenção'],[5,5,'Ferver demais','demais'],[6,6,'Fica até o final!','final'],[7,7,'Esquentar água','água'],
    [8,9,'Conta da chaleira','chaleira'],[10,11,'Conta da cafeteira','cafeteira'],[12,16,'4 dicas','dicas'],[17,17,'Na tomada','tomada'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[11,11]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('cA', box(480,460,null,`<g transform="translate(-100,10) scale(.9)">${cafe()}</g><g transform="translate(110,20) scale(.85)">${chal(.6)}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Gasta é ferver,','o resto é nada!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'lógico?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pl', box(880,460,null,`<g transform="translate(-250,0) scale(1.1)">${cafe(true)}</g>${T(-90,-60,40,'café na placa quente',{a:'start'})}${T(-90,10,48,'por 2 horas',{a:'start',c:'r9',fill:K.orange})}${T(-90,90,44,'gasta MAIS que fazer',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('dm', box(440,440,'ferver demais',`<g transform="translate(-60,0) scale(1)">${chal(1)}</g><g transform="translate(120,60) scale(.9)">${cup()}</g>`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Chaleira',`<g transform="translate(0,45) scale(.35)">${chal(.6)}</g>`],['2','Cafeteira',`<g transform="translate(0,45) scale(.35)">${cafe()}</g>`],['3','4 dicas',T(0,70,110,'4',{c:'r9',fill:K.orange})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('eq', box(880,440,'esquentar água',`<g transform="translate(-260,0) scale(.9)">${chal(.7)}</g>${T(-100,-30,44,'energia depende da',{a:'start'})}${T(-100,40,44,'QUANTIDADE de água',{a:'start',c:'r9',fill:K.blue})}${T(-100,110,44,'e dos GRAUS',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ch1', box(880,240,null,`<g transform="translate(-340,10) scale(.5)">${chal(.6)}</g>${T(-260,-30,40,'1 litro, de 25 °C a 100 °C',{a:'start'})}${T(-260,40,44,'~90 Wh',{a:'start',c:'r9',fill:K.blue})}${T(400,40,56,'R$ 0,09',{a:'end',c:'r9',fill:'#22A55A'})}`), {x:540,y:540, in:s(8), out:s(10)});
    el('ch2', box(880,240,null,`<g transform="translate(-340,10) scale(.5)">${chal(1)}</g>${T(-260,-30,40,'1,7 L pra uma xícara',{a:'start'})}${T(-260,40,44,'5× mais água',{a:'start',c:'r9',fill:'#E0301E'})}<g transform="translate(330,10) scale(.8)">${cup()}</g>`), {x:540,y:800, in:s(9), out:s(10)});
    el('cf1', box(880,240,null,`<g transform="translate(-340,10) scale(.5)">${cafe(false)}</g>${T(-260,-30,40,'fazer: 800 W × 8 min',{a:'start'})}${T(400,40,56,'~100 Wh',{a:'end',c:'r9',fill:K.blue})}`), {x:540,y:540, in:s(10), out:s(12)});
    el('cf2', box(880,240,null,`<g transform="translate(-340,10) scale(.5)">${cafe(true)}</g>${T(-260,-30,40,'placa: 70 W × 2 h',{a:'start'})}${T(-260,40,40,'MAIS que o café!',{a:'start',c:'r9',fill:'#E0301E'})}${T(400,40,56,'~140 Wh',{a:'end',c:'r9',fill:'#E0301E'})}`), {x:540,y:800, in:s(11), out:s(12)});
    el('dic', box(900,540,null,DI.map(([l,ic],i)=>sub('di'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E3F6EA"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-210,14,36,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:DI.map((g,i)=>['di'+i,s(13+i)])});
    el('tom', box(880,460,'na tomada',`<g transform="translate(-270,0) scale(.9)">${chal(.5)}</g>${T(-130,-50,40,'1.500 W em 127 V',{a:'start'})}${T(-130,20,56,'~11,8 A',{a:'start',c:'r9',fill:'#E0301E'})}${T(-130,100,36,'sem benjamim com air fryer',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(-210,-40,40,'ferve só o')}${T(-210,40,52,'NECESSÁRIO',{c:'r9',fill:K.blue})}${T(210,-40,40,'café na')}${T(210,40,52,'GARRAFA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,440,null,`${T(0,-80,44,'o desperdício não é ferver,')}${T(0,20,72,'É MANTER QUENTE',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
