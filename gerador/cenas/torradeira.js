/* EletriK - Torradeira e máquina de pão */
const toastT = () => `<rect x="-110" y="-50" width="220" height="120" rx="30" fill="#C9CED9" class="ol"/><rect x="-70" y="-62" width="50" height="20" rx="4" fill="#3A4152"/><rect x="20" y="-62" width="50" height="20" rx="4" fill="#3A4152"/><path d="M-66,-62 Q-45,-100 -24,-62 Z M24,-62 Q45,-100 66,-62 Z" fill="#D9A15A" class="ol" style="stroke-width:4"/><rect x="110" y="-10" width="16" height="40" rx="4" fill="${K.navy}"/>`;
const breadT = () => `<rect x="-90" y="-90" width="180" height="180" rx="20" fill="#fff" class="ol"/><rect x="-60" y="-70" width="120" height="70" rx="10" fill="#E8ECF5" class="ol" style="stroke-width:4"/><path d="M-45,-15 Q-45,-55 0,-55 Q45,-55 45,-15 Z" fill="#D9A15A"/><rect x="-50" y="30" width="100" height="30" rx="6" fill="${K.navy}"/><circle cx="-20" cy="45" r="6" fill="#22A55A"/>`;
const forkT = () => `<path d="M0,-60 V60 M-12,-60 V-30 M12,-60 V-30 M-12,-30 Q0,-20 12,-30" stroke="#5A6275" stroke-width="7" fill="none" stroke-linecap="round"/>`;
const IT=[['travou? TIRA da tomada',`<g transform="scale(.45)">${plugIcon()}</g>`],['limpa as MIGALHAS',`<g transform="scale(.18)">${toastT()}</g>`],['ESPAÇO em volta da máquina',`<g transform="scale(.18)">${breadT()}</g>`],['tomada DIRETA, sem benjamim',`<g transform="scale(.45)">${outletIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'TORRADEIRA E') + T(540,495,84,'MÁQUINA DE PÃO') +
    T(540,640,100,'R$ 0,45/PÃO',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-100,40) scale(.8)">${breadT()}</g><g transform="translate(110,80) scale(.7)">${toastT()}</g>`)}</g>` + kikoCover() + coverBanner('COZINHA'),
  titles: [[0,2,'Mais caro que a padaria?','padaria'],[3,4,'Mas atenção!','atenção'],[5,5,'A torradeira','torradeira'],[6,6,'Fica até o final!','final'],[7,7,'Liga e desliga','desliga'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Garfo na torradeira','Garfo'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,30) scale(1.2)">${breadT()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Pão na máquina','sai mais caro!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('mq', box(880,460,'máquina de pão',`<g transform="translate(-250,20)">${breadT()}</g>${T(170,-50,40,'~3 horas',{c:'r9',fill:K.navy})}${T(170,15,38,'só ASSA no fim',{c:'r9',fill:K.orange})}${T(170,80,34,'no resto: sova e espera',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('tr', box(440,440,'a torradeira',`<g transform="translate(0,-10)">${toastT()}</g>${T(0,120,34,'~800 W',{c:'r9',fill:'#E0301E'})}${T(0,165,30,'por 2 a 3 minutos',{c:'r9',fill:'#22A55A'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','O pão',`<g transform="translate(0,60) scale(.3)">${breadT()}</g>`],['3','Cuidados',`<g transform="translate(0,55) scale(.4)">${plugIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('ld', box(880,460,'liga e desliga',`<g transform="translate(-250,20)">${breadT()}</g>${T(170,-50,40,'máquina: ~600 W',{c:'r9',fill:K.navy})}${T(170,15,38,'mas a média é MENOR',{c:'r9',fill:'#22A55A'})}${T(170,80,34,'resistência liga e desliga',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'1 pão ≈ 0,5 kWh ≈ R$ 0,45')}`+sub('c1',0,0,`${T(0,-95,44,'8 pães/mês ≈ 4 kWh ≈ R$ 3,60',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,42,'torradeira 3 min/dia ≈ 1 kWh < R$ 1',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'energia: o MENOR custo',{c:'r9',fill:'#22A55A'})}${T(0,185,40,'farinha e fermento pesam MAIS',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('gf', box(880,460,'garfo na torradeira',`<g transform="translate(-280,30) scale(.9)">${toastT()}</g><g transform="translate(-260,-90) rotate(15) scale(.9)">${forkT()}</g>${T(170,-50,36,'resistência com TENSÃO',{c:'r9',fill:K.navy})}${T(170,15,48,'CHOQUE',{c:'r9',fill:'#E0301E'})}${T(170,80,34,'mexe só DESLIGADA',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'pouco tempo: gasta POUCO',{c:'r9',fill:'#22A55A'})}${T(0,10,48,'MEXE SÓ DESLIGADA',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(380,80,'nunca garfo',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(.8)">${breadT()}</g>${T(-120,-60,38,'R$ 0,45 por pão',{a:'start',c:'r9',fill:'#22A55A'})}${T(-120,0,38,'torradeira < R$ 1',{a:'start',c:'r9',fill:K.blue})}${T(-120,60,38,'nunca GARFO',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
