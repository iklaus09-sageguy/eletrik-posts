/* EletriK - Tomada solta */
const tom = (hot=false) => `<rect x="-110" y="-110" width="220" height="220" rx="24" fill="#fff" class="ol"/><circle r="70" fill="${hot?'#F3D9A6':'#EEF1FA'}" class="ol" style="stroke-width:5"/>${[-26,26].map(x=>`<circle cx="${x}" cy="-8" r="11" fill="${K.navy}"/>`).join('')}<circle cx="0" cy="30" r="11" fill="${K.navy}"/>${hot?`<path d="M-60,-60 q20,-20 40,0" stroke="#8A5A2B" stroke-width="8" fill="none" opacity=".7"/>`:''}`;
const plug = () => `<rect x="-50" y="-60" width="100" height="90" rx="22" fill="#2A2A2A" class="ol"/>${[-22,22].map(x=>`<rect x="${x-6}" y="30" width="12" height="40" rx="5" fill="#C9D3F0" class="ol" style="stroke-width:3"/>`).join('')}<path d="M0,-60 V-120" stroke="#2A2A2A" stroke-width="18"/>`;
const plier = () => `<path d="M-20,-10 L-90,-90 M20,-10 L90,-90" stroke="#E0301E" stroke-width="24" stroke-linecap="round"/><path d="M-20,-10 L0,60 L20,-10" fill="#9AA3BD" class="ol" style="stroke-width:4"/>`;
// lâminas de contato: aberto=false (aperta) / true (frouxo)
const blades = (loose) => `<rect x="-14" y="-90" width="28" height="160" rx="6" fill="#C9D3F0" class="ol" style="stroke-width:4"/>${[-1,1].map(d=>`<path d="M${d*(loose?60:20)},-70 C${d*(loose?60:16)},-20 ${d*(loose?66:16)},20 ${d*(loose?80:26)},70" stroke="#D9822B" stroke-width="14" fill="none" stroke-linecap="round"/>`).join('')}`;
const SG=[['plugue cai ou fica bambo',`<g transform="scale(.35)">${plug()}</g>`],['a tomada mexe ao puxar',`<g transform="scale(.3)">${tom()}</g>`],['faísca ao ligar',sparkIcon()],['tomada escura ou cheiro',stainIcon()],['aparelho liga e desliga',alertIcon()]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PLUGUE FROUXO') + T(540,495,84,'NA TOMADA?') +
    T(540,640,100,'NÃO É O PLUGUE!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,40) scale(1.2)">${tom(true)}</g><g transform="translate(130,-60) rotate(25) scale(1)">${plug()}</g>`)}</g>` + kikoCover() + coverBanner('TOMADA FROUXA'),
  titles: [[0,2,'Plugue frouxo?','frouxo'],[3,4,'Mas atenção!','atenção'],[5,5,'Assim começa','começa'],[6,6,'Fica até o final!','final'],[7,7,'Dentro da tomada','Dentro'],
    [8,12,'Vamos fazer uma conta','conta'],[13,18,'5 sinais de alerta','sinais'],[19,20,'O conserto certo','conserto'],[21,21,'Regra de ouro','ouro'],[22,22,'Resumindo',''],[23,24,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 23,
  point: [[3,3],[7,7],[8,8],[19,19],[21,21]], worry: [[5,5],[10,10],[12,12]], drop: [[s(10),s(12)]], sizzle: [[s(10),s(12)]], events: [],
  specs: () => {
    el('tA', box(480,460,null,`<g transform="translate(-50,40) scale(1.2)">${tom()}</g><g transform="translate(140,-40) rotate(25)">${plug()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Abre os pinos','com o alicate!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(360,84,'jeitinho?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('det', box(880,460,null,`<g transform="translate(-260,0) scale(.9)">${plug()}</g><path d="M-330,-110 L-190,110" stroke="#E0301E" stroke-width="12" stroke-linecap="round"/>${T(-260,180,34,'não é o plugue',{c:'r9',fill:'#E0301E'})}<g transform="translate(140,-20) scale(1.1)">${blades(true)}</g>${T(140,180,34,'é o contato da tomada',{c:'r9',fill:K.blue})}<g id="dthw">${heatWaves('dhw',[100,140,180],-130)}</g>`), {x:540,y:620, in:s(4), out:s(5)});
    el('der', box(440,440,'tomada derretida',`<g transform="translate(0,20) scale(1.3)">${tom(true)}</g>`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,100,'W',{c:'r9',fill:K.blue})],['2','5 sinais',T(0,70,110,'5',{c:'r9',fill:K.orange})],['3','Conserto',`<g transform="translate(0,40) scale(.6)">${helmetIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('lam', box(880,460,'dentro da tomada',`<g transform="translate(-200,10)">${blades(false)}</g>${T(-200,150,36,'novo: APERTA',{c:'r9',fill:'#22A55A'})}<g transform="translate(200,10)">${blades(true)}</g>${T(200,150,36,'gasto: FROUXO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('af', pill(640,88,'air fryer 1.500 W · 127 V = 11,8 A',K.navy,'#fff',36), {x:540,y:410, in:s(8), out:s(13)});
    el('cF', box(880,230,null,`<g transform="translate(-330,0) scale(.6)">${blades(false)}</g>${T(-240,-20,40,'firme: ~0,005 Ω',{a:'start'})}${T(400,40,60,'< 1 W',{a:'end',c:'r9',fill:'#22A55A'})}`), {x:540,y:590, in:s(9), out:s(13)});
    el('cL', box(880,230,null,`<g transform="translate(-330,0) scale(.6)">${blades(true)}</g>${T(-240,-20,40,'frouxo: ~0,2 Ω',{a:'start'})}${T(400,40,60,'~28 W',{a:'end',c:'r9',fill:'#E0301E'})}`), {x:540,y:840, in:s(10), out:s(12)});
    el('pt', pill(560,76,'num pontinho, dentro do plástico',K.orange,'#fff',30), {x:450,y:1010, in:s(11), out:s(12)});
    el('plr', box(880,260,null,`<g transform="translate(-300,10) scale(.8)">${plier()}</g>${T(-180,-20,40,'abrir os pinos',{a:'start'})}${T(-180,50,44,'só ESCONDE',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:840, in:s(12), out:s(13)});
    el('sinais', box(900,580,null,SG.map(([l,ic],i)=>sub('sg'+i,0,-220+i*110,`<rect x="-420" y="-46" width="840" height="92" rx="22" fill="#FFE4D2"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-280,0)">${ic.startsWith('<g')?ic:`<g transform="scale(.42)">${ic}</g>`}</g>${T(-220,14,38,l,{a:'start'})}`)).join('')), {x:540,y:630, in:s(13,.3), out:s(19), subs:SG.map((g,i)=>['sg'+i,s(14+i)])});
    el('fix', box(880,460,'o conserto certo',`<g transform="translate(-280,-20) scale(1.1)">${breakerIcon('fx')}</g>${T(-180,-80,40,'1. desliga o disjuntor',{a:'start'})}${T(-180,-10,40,'2. troca a tomada',{a:'start',c:'r9',fill:K.blue})}${T(-180,60,40,'3. refaz pontas escuras',{a:'start'})}`+sub('fx4',0,0,`${T(-180,130,40,'4. fixa na caixinha',{a:'start',c:'r9',fill:K.orange})}`)), {x:540,y:620, in:s(19), out:s(21), subs:[['fx4',s(20)]]});
    el('rule', box(880,440,null,`${T(0,-80,46,'plugue frouxo?')}${T(0,10,76,'TROCA A TOMADA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(520,80,'não entorta o plugue',K.orange,'#fff',38))), {x:540,y:620, in:s(21), out:s(22), subs:[['rr',s(21,.6)]]});
    el('resumo', box(880,480,null,`<g transform="translate(0,-90) scale(.9)">${tom(true)}</g>${T(0,90,46,'frouxa esquenta,')}${T(0,180,80,'E DERRETE',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(22), out:s(23)});
  },
  fx: (t) => { animWaves('dhw',t,1); },
});
