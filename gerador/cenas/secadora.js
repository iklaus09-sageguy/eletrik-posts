/* EletriK - Secadora de roupas */
const dryer = (on=false) => `<rect x="-120" y="-150" width="240" height="300" rx="18" fill="#E8ECF5" class="ol"/><rect x="-120" y="-150" width="240" height="56" rx="14" fill="#C9D3F0" class="ol" style="stroke-width:4"/><circle cx="-70" cy="-122" r="14" fill="${K.blue}"/><rect x="10" y="-134" width="90" height="24" rx="6" fill="#1E2433"/><circle cx="0" cy="30" r="88" fill="#fff" class="ol"/><circle cx="0" cy="30" r="66" fill="${on?'#FFE0C2':'#C9D3F0'}" class="ol" style="stroke-width:4"/>${on?`<path d="M-30,10 q15,-20 30,0 t30,0 M-30,45 q15,-20 30,0 t30,0" stroke="#E0301E" stroke-width="6" fill="none"/>`:''}`;
const hp = () => `<circle r="60" fill="#C8F0D4" class="ol"/><path d="M-30,-10 A32,32 0 1 1 -10,28" stroke="#22A55A" stroke-width="10" fill="none"/><path d="M-22,16 l14,14 l-20,6 Z" fill="#22A55A"/>`;
const res = () => `<path d="M-90,0 q15,-30 30,0 t30,0 t30,0 t30,0 t30,0 t30,0" stroke="#E0301E" stroke-width="12" fill="none" stroke-linecap="round"/>`;
const varal = () => `<path d="M-120,-40 H120" stroke="${K.navy}" stroke-width="6"/>${[-70,0,70].map((x,i)=>`<rect x="${x-26}" y="-40" width="52" height="64" rx="6" fill="${['#9FC2FF','#FFB38A','#C8F0D4'][i]}" class="ol" style="stroke-width:4"/>`).join('')}`;
const sunI = () => `<circle r="50" fill="#FFC21A" class="ol"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M${(Math.cos(a)*68).toFixed(0)},${(Math.sin(a)*68).toFixed(0)} L${(Math.cos(a)*90).toFixed(0)},${(Math.sin(a)*90).toFixed(0)}" stroke="#FFC21A" stroke-width="10" stroke-linecap="round"/>`}).join('')}`;
const DI=[['centrifuga bem na lavadora',T(0,12,30,'rpm',{c:'r9',fill:K.blue})],['limpa o filtro a cada uso',`<g transform="scale(.42)">${alertIcon()}</g>`],['usa o sensor de umidade',`<g transform="scale(.42)">${thermoIcon()}</g>`],['carga certa',`<g transform="scale(.2)">${dryer()}</g>`],['dia de sol: varal',`<g transform="scale(.34)">${sunI()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'SECADORA') + T(540,495,84,'DE ROUPAS') +
    T(540,640,100,'QUANTO GASTA?',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-50,30) scale(1.1)">${dryer(true)}</g><g transform="translate(150,-120) scale(.8)">${bigQ()}</g>`)}</g>` + kikoCover() + coverBanner('SECADORA'),
  titles: [[0,2,'Secadora gasta?','gasta'],[3,4,'Mas atenção!','atenção'],[5,5,'O jeito de usar','jeito'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,10,'Vamos fazer uma conta','conta'],[11,16,'5 dicas','dicas'],[17,18,'A instalação','instalação'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[7,7],[8,8],[11,11],[19,19]], worry: [[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('sA', box(480,460,null,`<g transform="translate(0,20) scale(1.15)">${dryer(true)}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('É tudo igual,','liga e pronto!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(340,84,'simples?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('tip', box(880,460,'dois tipos',`${sub('t0',-210,0,`<g transform="translate(0,-40)">${res()}</g>${T(0,40,40,'RESISTÊNCIA',{c:'r9',fill:'#E0301E'})}${T(0,100,32,'secador gigante',{c:'r9',fill:K.navy})}`)}${sub('t1',210,0,`<g transform="translate(0,-50) scale(.9)">${hp()}</g>${T(0,40,40,'BOMBA DE CALOR',{c:'r9',fill:'#22A55A'})}${T(0,100,32,'gasta bem menos',{c:'r9',fill:K.navy})}`)}`), {x:540,y:620, in:s(4), out:s(5), subs:[['t0',s(4,.35)],['t1',s(4,.6)]]});
    el('jt', box(440,440,'o jeito de usar',`<g transform="translate(0,10) scale(.9)">${dryer()}</g>`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,90,'R$',{c:'r9',fill:K.blue})],['2','5 dicas',T(0,70,110,'5',{c:'r9',fill:K.orange})],['3','Instalação',`<g transform="translate(0,40) scale(.6)">${breakerIcon('pv')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fu', box(880,460,'ar quente tira a água',`<g transform="translate(-230,10) scale(.9)">${dryer(true)}</g>${T(-50,-30,44,'mais água na roupa',{a:'start'})}${T(-50,50,52,'= mais ENERGIA',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('cR', box(880,250,null,`<g transform="translate(-330,0) scale(.8)">${res()}</g>${T(-220,-30,38,'resistência: ~3,5 kWh/ciclo',{a:'start'})}${T(-220,40,40,'12 ciclos/mês',{a:'start',c:'r9',fill:K.navy})}${T(400,40,56,'R$ 38',{a:'end',c:'r9',fill:'#E0301E'})}`), {x:540,y:540, in:s(8), out:s(11)});
    el('cH', box(880,250,null,`<g transform="translate(-330,0) scale(.7)">${hp()}</g>${T(-220,-30,38,'bomba de calor: ~1,5 kWh',{a:'start'})}${T(-220,40,40,'menos da metade',{a:'start',c:'r9',fill:'#22A55A'})}${T(400,40,56,'R$ 16',{a:'end',c:'r9',fill:'#22A55A'})}`), {x:540,y:800, in:s(10), out:s(11)});
    el('dic', box(900,580,null,DI.map(([l,ic],i)=>sub('di'+i,0,-220+i*110,`<rect x="-420" y="-46" width="840" height="92" rx="22" fill="#E3F6EA"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-210,14,38,l,{a:'start'})}`)).join('')), {x:540,y:630, in:s(11,.3), out:s(17), subs:DI.map((g,i)=>['di'+i,s(12+i)])});
    el('ins', box(860,420,null,`<g transform="translate(-270,0) scale(.8)">${dryer()}</g>${T(-120,-40,44,'2.500 W em 127 V',{a:'start'})}${T(-120,50,76,'~19,7 A',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('cir', box(880,460,'a instalação certa',`${T(0,-70,56,'circuito PRÓPRIO',{c:'r9',fill:K.blue})}${T(0,20,44,'tomada 20 A ou 220 V')}`+sub('tr',0,130,pill(320,80,'+ TERRA',K.orange,'#fff',40))), {x:540,y:620, in:s(18), out:s(19), subs:[['tr',s(18,.6)]]});
    el('rule', box(880,440,null,`${T(0,-100,52,'roupa CENTRIFUGADA',{c:'r9',fill:K.blue})}${T(0,0,52,'filtro LIMPO',{c:'r9',fill:'#22A55A'})}${T(0,100,52,'tomada CERTA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
    el('resumo', box(880,460,null,`<g transform="translate(-220,0) scale(.8)">${dryer(true)}</g>${T(40,-40,44,'o TIPO e o JEITO',{a:'start',c:'r9',fill:K.orange})}${T(40,30,44,'de usar mudam',{a:'start'})}${T(40,100,52,'a conta',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => {},
});
