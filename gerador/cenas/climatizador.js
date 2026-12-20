/* EletriK - Climatizador evaporativo */
const climC = () => `<rect x="-70" y="-110" width="140" height="220" rx="18" fill="#fff" class="ol"/>${[-80,-55,-30,-5,20].map(y=>`<path d="M-50,${y} H50" stroke="#C9CED9" stroke-width="8" stroke-linecap="round"/>`).join('')}<rect x="-60" y="50" width="120" height="48" rx="8" fill="#7FC8FF" opacity=".7"/><circle cx="45" cy="-95" r="6" fill="#22A55A"/>`;
const splitC = () => `<rect x="-150" y="-50" width="300" height="100" rx="24" fill="#fff" class="ol"/><path d="M-120,25 H120" stroke="#C9CED9" stroke-width="6"/><circle cx="110" cy="-15" r="8" fill="#22A55A"/>`;
const winC = () => `<rect x="-70" y="-80" width="140" height="160" rx="6" fill="#BFE3FF" class="ol"/><path d="M0,-80 V80 M-70,0 H70" stroke="${K.navy}" stroke-width="8"/>`;
const coolC = () => [-40,0,40].map(y=>`<path d="M-50,${y} q25,-15 50,0 q25,15 50,0" stroke="#7FC8FF" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
const IT=[['janela ABERTA, ar circulando',`<g transform="scale(.35)">${winC()}</g>`],['clima SECO: umidade < 60%',T(0,12,30,'%',{c:'r9',fill:K.blue})],['troca a ÁGUA e lava toda semana',`<g transform="scale(.4)">${dropIcon()}</g>`],['tomada DIRETA, sem benjamim',`<g transform="scale(.45)">${plugIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'CLIMATIZADOR') + T(540,495,84,'FUNCIONA?') +
    T(540,640,92,'SÓ NO AR SECO',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,0) scale(1.2)">${climC()}</g><g transform="translate(120,0)">${coolC()}</g>`)}</g>` + kikoCover() + coverBanner('CLIMATIZADOR'),
  titles: [[0,2,'Ar-condicionado barato?','barato'],[3,4,'Mas atenção!','atenção'],[5,5,'Calor úmido','úmido'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Água parada','parada'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,20) scale(1.1)">${climC()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('É ar-condicionado','baratinho!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('mo', box(880,460,'não é ar-condicionado',`<g transform="translate(-280,0)">${climC()}</g><g transform="translate(-130,0)">${coolC()}</g>${T(200,-50,40,'ele MOLHA o ar',{c:'r9',fill:K.blue})}${T(200,10,34,'a água evapora',{c:'r9',fill:K.navy})}${T(200,80,36,'esfria POUCOS graus',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('um', box(440,440,'calor úmido',`<g transform="translate(-70,-60) scale(.6)">${climC()}</g><g transform="translate(80,-60) scale(.5)">${dropIcon()}</g>${T(0,60,36,'fica ABAFADO',{c:'r9',fill:'#E0301E'})}${T(0,120,32,'só funciona no SECO',{c:'r9',fill:K.navy})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quanto gasta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','Quando vale',`<g transform="translate(0,55) scale(.3)">${winC()}</g>`],['3','Cuidados',`<g transform="translate(0,60) scale(.4)">${dropIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fn', box(880,460,'como funciona',`<g transform="translate(-260,0) scale(1.1)">${climC()}</g><g transform="translate(-100,0)">${coolC()}</g>${T(200,-50,36,'ar pela colmeia',{c:'r9',fill:K.navy})}${T(200,0,40,'MOLHADA',{c:'r9',fill:K.blue})}${T(200,80,34,'clima seco:',{c:'r9',fill:K.navy})}${T(200,130,44,'−3 a 6 °C',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'climatizador 150 W × 8 h × 30 ≈ 36 kWh')}`+sub('c1',0,0,`${T(0,-95,52,'≈ R$ 32/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`${T(0,-15,40,'ar inverter 12.000 BTU ≈ R$ 130',{c:'r9',fill:K.navy})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,52,'4× MENOS energia',{c:'r9',fill:'#22A55A'})}${T(0,185,40,'e esfria bem menos',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ag', box(880,460,'água parada',`<g transform="translate(-260,0) scale(1.1)">${climC()}</g>${[[-200,60],[-180,30],[-230,75]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#4F6B3A"/>`).join('')}${T(160,-50,40,'BACTÉRIA',{c:'r9',fill:'#E0301E'})}${T(160,10,40,'e MOSQUITO',{c:'r9',fill:'#E0301E'})}${T(160,80,34,'lave toda semana',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'bom no ar SECO',{c:'r9',fill:'#22A55A'})}${T(0,10,52,'COM JANELA ABERTA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(460,80,'no úmido, sem milagre',K.orange,'#fff',34))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-280,0)">${climC()}</g>${T(-150,-60,38,'~R$ 32/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-150,0,38,'ar seco, janela aberta',{a:'start',c:'r9',fill:K.blue})}${T(-150,60,38,'água LIMPA',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
