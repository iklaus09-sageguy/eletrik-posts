/* EletriK - Compressor de ar */
const compC = () => `<rect x="-130" y="0" width="260" height="80" rx="40" fill="#E0301E" class="ol"/><rect x="-70" y="-70" width="110" height="70" rx="10" fill="#5A6275" class="ol"/><circle cx="80" cy="-30" r="28" fill="#fff" class="ol"/><path d="M80,-30 L95,-45" stroke="${K.navy}" stroke-width="5"/><circle cx="-90" cy="88" r="14" fill="#3A4152" class="ol"/><circle cx="90" cy="88" r="14" fill="#3A4152" class="ol"/>`;
const hoseC = () => `<path d="M-60,0 C-20,-60 20,60 60,0 S120,-40 140,0" stroke="#FFC21A" stroke-width="10" fill="none" stroke-linecap="round"/>`;
const gaugeC = () => `<circle r="50" fill="#fff" class="ol"/><path d="M-35,20 A40,40 0 1,1 35,20" stroke="#E8ECF5" stroke-width="10" fill="none"/><path d="M0,0 L28,-22" stroke="#E0301E" stroke-width="7" stroke-linecap="round"/><circle r="7" fill="${K.navy}"/>`;
const IT=[['em 127 V: tomada de 20 A',T(0,10,26,'20A',{c:'r9',fill:K.blue})],['MANGUEIRA longa, não extensão',`<g transform="scale(.3)">${hoseC()}</g>`],['DRENA a água do tanque',`<g transform="scale(.3)">${dropIcon()}</g>`],['vazamento? água e SABÃO',`<circle r="10" fill="#BFE3FF" class="ol" style="stroke-width:3"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'COMPRESSOR DE AR') + T(540,495,84,'EM QUALQUER TOMADA?') +
    T(540,640,100,'≈ R$ 27/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,30) scale(1.2)">${compC()}</g>`)}</g>` + kikoCover() + coverBanner('GARAGEM'),
  titles: [[0,2,'Qualquer tomada?','tomada'],[3,4,'Mas atenção!','atenção'],[5,5,'Extensão longa','longa'],[6,6,'Fica até o final!','final'],[7,7,'O pressostato','pressostato'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Tanque enferrujado','enferrujado'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,30) scale(1.2)">${compC()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Compressor?','Qualquer tomada!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pt', box(880,460,'a partida',`<g transform="translate(-250,20)">${compC()}</g>${T(170,-50,40,'2 cv ≈ 1.500 W',{c:'r9',fill:K.navy})}${T(170,15,38,'na PARTIDA:',{c:'r9',fill:K.orange})}${T(170,80,34,'várias vezes a corrente',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('el', box(440,440,'extensão longa',`<g transform="translate(0,-40) scale(.5)">${breakerIcon()}</g>${T(0,80,32,'tensão CAI',{c:'r9',fill:K.orange})}${T(0,130,32,'disjuntor DESARMA',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','A tomada',`<g transform="translate(0,45) scale(.4)">${outletIcon()}</g>`],['3','Manutenção',`<g transform="translate(0,60) scale(.4)">${gaugeC()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('ps', box(880,460,'o pressostato',`<g transform="translate(-250,10) scale(1.3)">${gaugeC()}</g>${T(170,-50,38,'enche o TANQUE',{c:'r9',fill:K.navy})}${T(170,10,36,'PRESSOSTATO desliga',{c:'r9',fill:K.blue})}${T(170,80,36,'pressão cai: RELIGA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'1.500 W × 1 h × 20 dias ≈ 30 kWh')}`+sub('c1',0,0,`${T(0,-95,48,'≈ R$ 27/mês',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,44,'vazamento: liga o DOBRO',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'uso eventual: POUCO',{c:'r9',fill:'#22A55A'})}${T(0,185,40,'pesa: vazamento e uso contínuo',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('tq', box(880,460,'tanque enferrujado',`<g transform="translate(-250,20)">${compC()}</g>${T(170,-50,40,'pode ROMPER',{c:'r9',fill:'#E0301E'})}${T(170,15,34,'não mexe na VÁLVULA',{c:'r9',fill:K.navy})}${T(170,80,34,'nem aumenta a pressão',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,48,'MANGUEIRA LONGA',{c:'r9',fill:'#22A55A'})}${T(0,10,48,'EXTENSÃO CURTA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(380,80,'tomada forte',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,20) scale(.8)">${compC()}</g>${T(-100,-60,38,'≈ R$ 27/mês',{a:'start',c:'r9',fill:K.blue})}${T(-100,0,38,'tomada de 20 A',{a:'start',c:'r9',fill:K.navy})}${T(-100,60,38,'tanque DRENADO',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
