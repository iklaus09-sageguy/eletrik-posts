/* EletriK - Placa solar em laje */
const pvL = () => `<g transform="skewX(-12)"><rect x="-100" y="-60" width="200" height="120" rx="8" fill="${K.blue}" class="ol"/>${[-50,0,50].map(x=>`<path d="M${x},-54 V54" stroke="#7FA2FF" stroke-width="3"/>`).join('')}<path d="M-94,0 H94" stroke="#7FA2FF" stroke-width="3"/></g>`;
const slab = () => `<rect x="-220" y="0" width="440" height="40" fill="#C9CED9" class="ol"/>`;
const tilt = (a=23) => `<g transform="rotate(${-a})"><rect x="-110" y="-12" width="220" height="24" rx="4" fill="${K.blue}" class="ol" style="stroke-width:4"/></g><path d="M90,${-Math.sin(a*Math.PI/180)*100} V0 M-100,0 H100" stroke="#5A6275" stroke-width="6"/>`;
const sunL = () => `<circle r="40" fill="#FFC21A" class="ol"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0,-55 V-75" stroke="#FFC21A" stroke-width="8" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}`;
const comp = () => `<circle r="50" fill="#fff" class="ol"/><path d="M0,-38 L12,0 L0,38 L-12,0 Z" fill="#E8ECF5" class="ol" style="stroke-width:3"/><path d="M0,-38 L12,0 H-12 Z" fill="#E0301E"/>${T(0,-58,26,'N',{c:'r9',fill:'#E0301E'})}`;
const wind = () => `<path d="M-60,-20 H30 q30,0 30,-25 M-60,10 H50 q30,0 30,25 M-60,40 H10" stroke="#9AA3B5" stroke-width="8" fill="none" stroke-linecap="round"/>`;
const IT=[['virada pro NORTE',`<g transform="scale(.45)">${comp()}</g>`],['inclinação ≈ LATITUDE (mín. 10°)',`<g transform="scale(.25)">${tilt()}</g>`],['DISTÂNCIA entre as fileiras',`<g transform="scale(.2)">${pvL()}</g>`],['furou? VEDAÇÃO e impermeabilização',`<g transform="scale(.8)">${dropIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PLACA NA LAJE') + T(540,495,84,'É SÓ DEITAR?') +
    T(540,640,100,'NÃO!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,120)">${slab()}</g><g transform="translate(-20,110) scale(1.2)">${tilt()}</g><g transform="translate(140,-120) scale(.8)">${sunL()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR NA LAJE'),
  titles: [[0,2,'É só deitar a placa?','deitar'],[3,4,'Mas atenção!','atenção'],[5,5,'Deitada suja','suja'],[6,6,'Fica até o final!','final'],[7,7,'A inclinação','inclinação'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Cuidado com o vento','vento'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[11,11],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(0,130)">${slab()}</g><g transform="translate(-30,120) scale(1.2)">${tilt(0)}</g><g transform="translate(160,-110) scale(.6)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Laje é plana,','é só deitar a placa!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('nr', box(880,460,'o sol no Brasil',`<g transform="translate(-260,0) scale(1.3)">${comp()}</g><g transform="translate(-100,-60) scale(.8)">${sunL()}</g>${T(180,-40,40,'sol mais ao NORTE',{c:'r9',fill:K.navy})}${T(180,30,40,'placa virada pro norte',{c:'r9',fill:K.blue})}${T(180,100,40,'e INCLINADA',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('sj', box(440,440,'deitada',`<g transform="translate(0,20)">${tilt(0)}</g>${[-60,-20,30,70].map(x=>`<circle cx="${x}" cy="0" r="10" fill="#8A6A4A"/>`).join('')}${T(0,110,34,'a chuva não lava',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A direção',`<g transform="translate(0,45) scale(.5)">${comp()}</g>`],['2','A perda',T(0,70,56,'−%',{c:'r9',fill:'#E0301E'})],['3','A laje',`<g transform="translate(0,50) scale(.3)">${tilt()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('in', box(880,460,'a inclinação',`<g transform="translate(-200,60) scale(1.4)">${tilt()}</g>${T(-60,-30,40,'23°',{c:'r9',fill:K.orange})}${T(190,-50,36,'≈ LATITUDE da cidade',{c:'r9',fill:K.navy})}${T(200,20,40,'São Paulo ≈ 23°',{c:'r9',fill:K.blue})}${T(200,90,40,'mínimo 10°',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,36,'10 placas ao norte, inclinadas ≈ 600 kWh/mês')}`+sub('c1',0,0,`${T(0,-95,46,'deitadas: −8% ≈ 550 kWh',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-20,46,'pro SUL: −28% ≈ 430 kWh',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,120,50,'170 kWh ≈ R$ 150/mês',{c:'r9',fill:'#E0301E'})}${T(0,180,36,'jogados fora',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('vt', box(880,460,'cuidado com o vento',`<g transform="translate(-220,60) scale(1.2)">${tilt()}</g><g transform="translate(-330,-60) scale(1)">${wind()}</g>${T(180,-40,44,'placa vira VELA',{c:'r9',fill:'#E0301E'})}${T(180,30,36,'fixação ou lastro',{c:'r9',fill:K.navy})}${T(180,80,36,'CALCULADOS',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,52,'NORTE',{c:'r9',fill:K.blue})}${T(0,10,44,'+ inclinação ≈ latitude',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,460,null,`<g transform="translate(-250,40) scale(1)">${tilt()}</g>${T(-100,-30,40,'virar e inclinar certo',{a:'start',c:'r9',fill:K.navy})}${T(-100,50,42,'PAGA MAIS todo mês',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
