/* EletriK - Lava-louças */
const lava = (open=false) => `<rect x="-120" y="-150" width="240" height="300" rx="18" fill="#E8ECF5" class="ol"/><rect x="-120" y="-150" width="240" height="56" rx="14" fill="#C9D3F0" class="ol" style="stroke-width:4"/>${[-80,-50].map(x=>`<circle cx="${x}" cy="-122" r="10" fill="${K.blue}"/>`).join('')}<rect x="30" y="-134" width="70" height="24" rx="6" fill="#1E2433"/><path d="M-70,-70 H70" stroke="#9AA3BD" stroke-width="12" stroke-linecap="round"/>${open?`<rect x="-100" y="-50" width="200" height="180" rx="10" fill="#fff" class="ol" style="stroke-width:4"/>${[-50,0,50].map(x=>`<ellipse cx="${x}" cy="40" rx="18" ry="60" fill="#9FC2FF" class="ol" style="stroke-width:3"/>`).join('')}`:''}`;
const tap = () => `<path d="M-60,-40 H40 V0" stroke="#9AA3BD" stroke-width="22" fill="none" stroke-linecap="round"/><rect x="-80" y="-60" width="30" height="40" rx="8" fill="#C9D3F0" class="ol" style="stroke-width:4"/>${[0,1,2].map(i=>`<path d="M${30+i*10},16 v${40+i*14}" stroke="#5BB6F0" stroke-width="7" stroke-linecap="round"/>`).join('')}`;
const drop = () => `<path d="M0,-50 C30,-10 40,10 40,25 A40,40 0 0 1 -40,25 C-40,10 -30,-10 0,-50 Z" fill="#5BB6F0" class="ol" style="stroke-width:4"/>`;
const res = () => `<path d="M-90,0 q15,-30 30,0 t30,0 t30,0 t30,0 t30,0 t30,0" stroke="#E0301E" stroke-width="12" fill="none" stroke-linecap="round"/>`;
const DI=[['só liga CHEIA',`<g transform="scale(.3)">${lava(true)}</g>`],['programa ECO',T(0,12,30,'ECO',{c:'r9',fill:'#22A55A'})],['não pré-lava: só raspa',`<g transform="scale(.4)">${tap()}</g>`],['sem secagem a calor',`<g transform="scale(.4)">${thermoIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'LAVA-LOUÇAS') + T(540,495,84,'GASTA MUITO?') +
    T(540,640,100,'VEJA A CONTA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-50,30) scale(1.1)">${lava(true)}</g><g transform="translate(150,-110) scale(.9)">${drop()}</g>`)}</g>` + kikoCover() + coverBanner('LAVA-LOUÇAS'),
  titles: [[0,2,'Lava-louças gasta?','gasta'],[3,4,'Mas atenção!','atenção'],[5,5,'Instalação certa','certa'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,11,'Vamos fazer uma conta','conta'],[12,16,'4 dicas','dicas'],[17,18,'O circuito certo','circuito'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[7,7],[8,8],[12,12],[19,19]], worry: [[5,5],[9,9]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('lA', box(480,460,null,`<g transform="translate(-40,30) scale(1.1)">${lava(true)}</g><g transform="translate(150,-120) scale(.8)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('É luxo, gasta mais','que lavar na mão!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(360,84,'verdade?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ag', box(880,460,null,`<g transform="translate(-260,-20) scale(1.1)">${drop()}</g>${T(-260,110,36,'gasta MENOS água',{c:'r9',fill:'#22A55A'})}<g transform="translate(200,-30) scale(1.2)">${res()}</g>${T(200,60,34,'a energia vai pro',{c:'r9',fill:K.navy})}${T(200,110,40,'AQUECIMENTO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('ins', box(440,440,'instalação',`<g transform="translate(0,10) scale(1.3)">${breakerIcon('in')}</g>${T(0,160,36,'precisa estar certa',{c:'r9',fill:K.blue})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',`<g transform="translate(0,45) scale(.6)">${drop()}</g>`],['2','4 dicas',T(0,70,110,'4',{c:'r9',fill:K.orange})],['3','Circuito',`<g transform="translate(0,40) scale(.6)">${breakerIcon('pv')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('den', box(880,460,'por dentro',`<g transform="translate(-230,10) scale(.9)">${lava(true)}</g>${T(-50,-60,42,'pouca água,',{a:'start'})}${T(-50,10,42,'esquenta a água',{a:'start',c:'r9',fill:'#E0301E'})}${T(-50,80,42,'e borrifa com força',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('wA', box(880,230,null,`<g transform="translate(-340,0) scale(.42)">${lava()}</g>${T(-260,-20,40,'lava-louças: 1 ciclo',{a:'start'})}${T(400,40,60,'~12 L',{a:'end',c:'r9',fill:'#22A55A'})}`), {x:540,y:540, in:s(8), out:s(10)});
    el('wB', box(880,230,null,`<g transform="translate(-340,0) scale(.7)">${tap()}</g>${T(-260,-20,40,'na mão: 15 min × 6 L/min',{a:'start'})}${T(400,40,60,'~90 L',{a:'end',c:'r9',fill:'#E0301E'})}`), {x:540,y:790, in:s(9), out:s(10)});
    el('en', box(880,460,null,`<g transform="translate(-230,-40) scale(1.1)">${res()}</g>${T(-230,40,34,'resistência ~2.000 W',{c:'r9',fill:K.navy})}${T(200,-50,40,'1 ciclo ≈')}${T(200,30,70,'1 kWh',{c:'r9',fill:K.blue})}`+sub('mes',0,150,pill(620,80,'1 por dia: ~30 kWh ≈ R$ 27/mês',K.orange,'#fff',34))), {x:540,y:620, in:s(10), out:s(12), subs:[['mes',s(11)]]});
    el('dic', box(900,540,null,DI.map(([l,ic],i)=>sub('di'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E3F6EA"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-200,14,38,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:DI.map((g,i)=>['di'+i,s(13+i)])});
    el('cor', box(860,420,null,`<g transform="translate(-270,0) scale(.8)">${lava()}</g>${T(-120,-40,44,'2.000 W em 127 V',{a:'start'})}${T(-120,50,76,'~15,7 A',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('nor', box(880,460,'NBR 5410',`${T(0,-70,44,'aparelho acima de 10 A')}${T(0,20,64,'CIRCUITO PRÓPRIO',{c:'r9',fill:K.blue})}`+sub('td',0,140,pill(420,80,'+ TERRA e DR',K.orange,'#fff',40))), {x:540,y:620, in:s(18), out:s(19), subs:[['td',s(18,.6)]]});
    el('rule', box(880,440,null,`${T(-260,-20,64,'CHEIA',{c:'r9',fill:K.blue})}${T(0,-20,64,'ECO',{c:'r9',fill:'#22A55A'})}${T(260,-20,52,'PRÓPRIO',{c:'r9',fill:K.orange})}${T(-260,40,30,'lava-louças')}${T(0,40,30,'programa')}${T(260,40,30,'circuito')}`), {x:540,y:620, in:s(19), out:s(20)});
    el('resumo', box(880,460,null,`<g transform="translate(-200,-40) scale(1.1)">${drop()}</g>${T(-200,80,40,'menos água')}<g transform="translate(200,-40) scale(.9)">${res()}</g>${T(200,80,40,'energia no')}${T(200,140,44,'AQUECIMENTO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => {},
});
