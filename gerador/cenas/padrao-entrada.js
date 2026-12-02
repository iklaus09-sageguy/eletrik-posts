/* EletriK - Padrão de entrada */
const padrao = (hot=false) => `<rect x="-30" y="-200" width="40" height="400" fill="#9AA3BD" class="ol"/><rect x="-120" y="-90" width="220" height="250" rx="14" fill="#E8ECF5" class="ol"/><rect x="-95" y="-65" width="170" height="110" rx="10" fill="#fff" class="ol" style="stroke-width:4"/>${T(-10,-25,22,'MEDIDOR',{c:'r9',fill:K.navy})}<rect x="-55" y="-10" width="90" height="34" rx="6" fill="#C8F0D4" class="ol" style="stroke-width:3"/>
  <rect x="-60" y="70" width="80" height="70" rx="8" fill="#fff" class="ol" style="stroke-width:4"/><rect x="-32" y="80" width="24" height="40" rx="5" fill="${K.blue}"/>${hot?`<rect x="-126" y="-96" width="232" height="262" rx="18" fill="none" stroke="#E0301E" stroke-width="10" opacity=".7"/>`:''}`;
const screw = (loose) => `<circle r="60" fill="#C9D3F0" class="ol"/><path d="M-40,0 H40" stroke="${K.navy}" stroke-width="12" stroke-linecap="round" transform="rotate(${loose?30:0})"/>${loose?`<circle r="80" fill="none" stroke="#E0301E" stroke-width="8" stroke-dasharray="12 10"/>`:''}`;
const iron = () => `<rect x="-140" y="-16" width="160" height="32" rx="14" fill="#2A2A2A" class="ol"/><path d="M20,-8 H120 L150,0 L120,8 H20 Z" fill="#9AA3BD" class="ol" style="stroke-width:4"/><circle cx="150" cy="0" r="10" fill="#E0301E"/>`;
const seal = () => `<circle r="40" fill="#E0301E" class="ol"/>${T(0,10,22,'LACRE',{c:'r9',fill:'#fff'})}`;
const SG=[['disjuntor geral quente',thermoIcon()],['cheiro de queimado',stainIcon()],['marcas escuras',stainIcon()],['estalos ou chiado',sparkIcon()],['luzes piscam no chuveiro',alertIcon()]];
VIDEO({
  cover: () => coverBase() + T(540,410,78,'CAIXA DO MEDIDOR') + T(540,495,78,'ESQUENTANDO?') +
    T(540,640,100,'NÃO É NORMAL!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,20) scale(.85)">${padrao(true)}</g><g transform="translate(150,-100) scale(.8)">${thermoIcon()}</g>`)}</g>` + kikoCover() + coverBanner('PADRÃO DE ENTRADA'),
  titles: [[0,2,'Caixa do medidor quente?','quente'],[3,4,'Mas atenção!','atenção'],[5,5,'Não pode abrir','abrir'],[6,6,'Fica até o final!','final'],[7,7,'O padrão de entrada','padrão'],
    [8,12,'Vamos fazer uma conta','conta'],[13,18,'5 sinais de alerta','sinais'],[19,20,'Quem resolve','resolve'],[21,21,'Regra de ouro','ouro'],[22,22,'Resumindo',''],[23,24,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 23,
  point: [[3,3],[6,6],[8,8],[19,19],[21,21]], worry: [[4,4],[11,11],[16,16]], drop: [[s(11),s(13)]], sizzle: [[s(11),s(13)]], events: [],
  specs: () => {
    el('pA', box(480,460,null,`<g transform="translate(0,20) scale(.9)">${padrao(true)}</g><g id="pAhw">${heatWaves('pahw',[-60,0,60],-170)}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('É normal, passa','a energia da casa!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(360,84,'explicação?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('mau', box(880,460,null,`${sub('m0',0,-110,`<rect x="-400" y="-50" width="800" height="100" rx="22" fill="#E3F6EA"/>${T(-360,14,42,'morno, muito uso',{a:'start'})}${T(360,16,48,'pode ser',{a:'end',c:'r9',fill:'#22A55A'})}`)}${sub('m1',0,20,`<rect x="-400" y="-50" width="800" height="100" rx="22" fill="#FFE4D2"/>${T(-360,14,42,'QUENTE demais',{a:'start'})}${T(360,16,48,'mau contato',{a:'end',c:'r9',fill:'#E0301E'})}`)}`+sub('m2',0,150,pill(380,80,'vira FOGO',K.orange,'#fff',42))), {x:540,y:620, in:s(4), out:s(5), subs:[['m0',s(4,.1)],['m1',s(4,.35)],['m2',s(4,.75)]]});
    el('lac', box(440,460,'não pode abrir',`<g transform="translate(0,40) scale(1.8)">${seal()}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('lacQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','A conta',T(0,60,120,'÷',{c:'r9',fill:K.blue})],['2','5 sinais',T(0,70,110,'5',{c:'r9',fill:K.orange})],['3','Quem resolve',`<g transform="translate(0,40) scale(.6)">${helmetIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('oq', box(880,480,'padrão de entrada',`<g transform="translate(-230,20) scale(.85)">${padrao()}</g>${T(-50,-60,44,'poste ou mureta',{a:'start'})}${T(-50,10,44,'+ caixa do medidor',{a:'start'})}${T(-50,80,44,'+ disjuntor GERAL',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('form', pill(620,90,'calor = corrente² × resistência',K.navy,'#fff',40), {x:540,y:440, in:s(8), out:s(13)});
    el('pico', box(860,400,null,`<g transform="translate(-260,0) scale(1.2)">${breakerIcon('pk')}</g>${T(-110,-10,46,'no pico, passam',{a:'start'})}${T(-110,80,90,'~40 A',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:700, in:s(9), out:s(10)});
    el('cmp', box(880,440,null,`<g transform="translate(-280,-60) scale(.6)">${screw(false)}</g>${T(-180,-50,40,'apertado',{a:'start'})}${T(370,-46,56,'~2 W',{a:'end',c:'r9',fill:'#22A55A'})}`+sub('lo',0,0,`<g transform="translate(-280,90) scale(.6)">${screw(true)}</g>${T(-180,100,40,'frouxo/oxidado',{a:'start'})}${T(370,104,56,'> 80 W',{a:'end',c:'r9',fill:'#E0301E'})}`)), {x:540,y:720, in:s(10), out:s(13), subs:[['lo',s(11,.1)]]});
    el('unha', pill(580,72,'num ponto do tamanho de uma unha',K.orange,'#fff',28), {x:450,y:1010, in:s(11,.5), out:s(12)});
    el('solda', box(860,400,'é como um ferro de solda',`<g transform="translate(-110,0) scale(1.3)">${iron()}</g><g transform="translate(270,0) scale(.5)">${padrao(true)}</g>`), {x:540,y:720, in:s(12), out:s(13)});
    el('sinais', box(900,580,null,SG.map(([l,ic],i)=>sub('sg'+i,0,-220+i*110,`<rect x="-420" y="-46" width="840" height="92" rx="22" fill="#FFE4D2"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-280,0) scale(.42)">${ic}</g>${T(-220,14,38,l,{a:'start'})}`)).join('')), {x:540,y:630, in:s(13,.3), out:s(19), subs:SG.map((g,i)=>['sg'+i,s(14+i)])});
    el('q1', card('q1C','distribuidora', `<g transform="translate(-40,-10) scale(.55)">${padrao()}</g><g transform="translate(70,30) scale(.9)">${seal()}</g>${T(0,140,30,'medidor e ramal:',{c:'r9',fill:K.navy})}${T(0,175,30,'liga pra ELA',{c:'r9',fill:'#E0301E'})}`), {x:290,y:640, in:s(19), out:s(21)});
    el('q2', card('q2C','você', `<g transform="translate(0,-10) scale(1.1)">${breakerIcon('q2b')}</g>${T(0,140,30,'do disjuntor pra dentro:',{c:'r9',fill:K.navy})}${T(0,175,30,'eletricista',{c:'r9',fill:K.blue})}`), {x:790,y:640, in:s(20), out:s(21)});
    el('rule', box(880,440,null,`${T(0,-80,46,'quente, cheiro ou estalo')}${T(0,10,80,'NÃO É NORMAL',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(500,80,'desliga e chama ajuda',K.orange,'#fff',38))), {x:540,y:620, in:s(21), out:s(22), subs:[['rr',s(21,.6)]]});
    el('resumo', box(880,480,null,`<g transform="translate(0,-90) scale(.55)">${padrao(true)}</g>${T(0,100,46,'calor no padrão é')}${T(0,190,96,'AVISO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(22), out:s(23)});
  },
  fx: (t) => { animWaves('pahw',t,1); },
});
