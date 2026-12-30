/* EletriK - Lâmpada Wi-Fi */
const bulbW = (on=true) => `<path d="M-40,-10 A50,50 0 1 1 40,-10 Q28,20 26,40 H-26 Q-28,20 -40,-10 Z" fill="${on?'#FFE27A':'#fff'}" class="ol"/><rect x="-26" y="40" width="52" height="30" rx="6" fill="#9AA3B5" class="ol"/>${[0,1,2].map(i=>`<path d="M${30+i*10},${-80-i*10} a${16+i*12},${16+i*12} 0 0 1 ${16+i*12},${16+i*12}" stroke="${K.blue}" stroke-width="5" fill="none" stroke-linecap="round" transform="translate(${i*2},0)"/>`).join('')}`;
const phoneW = () => `<rect x="-34" y="-60" width="68" height="120" rx="12" fill="${K.navy}" class="ol"/><rect x="-26" y="-48" width="52" height="88" rx="4" fill="#CFE3FF"/><circle cy="-10" r="14" fill="#fff" class="ol" style="stroke-width:3"/>`;
const swW = (on=true) => `<rect x="-40" y="-60" width="80" height="120" rx="10" fill="#fff" class="ol"/><rect x="-18" y="${on?-38:0}" width="36" height="38" rx="6" fill="${on?'#22A55A':'#E0301E'}"/>`;
const IT=[['interruptor SEMPRE LIGADO ou smart',`<g transform="scale(.22)">${swW()}</g>`],['Wi-Fi 2,4 GHz: confere o roteador',T(0,10,20,'2,4',{c:'r9',fill:K.blue})],['NADA de dimmer comum',T(0,10,28,'✕',{c:'r9',fill:'#E0301E'})],['interruptor com LUZ-GUIA: pisca',`<circle r="8" fill="#22A55A"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'LÂMPADA WI-FI') + T(540,495,84,'GASTA APAGADA?') +
    T(540,640,100,'UM POUQUINHO',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-70,20)">${bulbW(false)}</g><g transform="translate(120,40)">${phoneW()}</g>`)}</g>` + kikoCover() + coverBanner('CASA SMART'),
  titles: [[0,2,'Consumo zero?','zero'],[3,4,'Mas atenção!','atenção'],[5,5,'O interruptor','interruptor'],[6,6,'Fica até o final!','final'],[7,7,'Por dentro','dentro'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Luminária fechada','fechada'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-40,30) scale(1.2)">${bulbW(false)}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Apagou no celular,','consumo zero!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('cn', box(880,460,'continua conectada',`<g transform="translate(-250,20)">${bulbW(false)}</g>${T(170,-50,38,'apagada, ela FICA',{c:'r9',fill:K.navy})}${T(170,15,38,'CONECTADA no Wi-Fi',{c:'r9',fill:K.blue})}${T(170,80,38,'gasta o DIA TODO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('it', box(440,440,'o interruptor',`<g transform="translate(-80,-30)">${swW(false)}</g><g transform="translate(90,-20) scale(.8)">${bulbW(false)}</g>${T(0,110,32,'desligou na PAREDE?',{c:'r9',fill:K.navy})}${T(0,155,32,'o app NÃO acende',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O standby',T(0,72,48,'0,5 W',{c:'r9',fill:K.blue})],['2','A instalação',`<g transform="translate(0,58) scale(.45)">${swW()}</g>`],['3','Os cuidados',`<g transform="translate(0,60) scale(.35)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('pd', box(880,460,'por dentro',`<g transform="translate(-250,20)">${bulbW()}</g>${T(170,-50,38,'LED +',{c:'r9',fill:K.navy})}${T(170,15,38,'RÁDIO de Wi-Fi',{c:'r9',fill:K.blue})}${T(170,80,38,'ligado 24 h',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'standby 0,5 W × 24 h × 30 ≈ 0,36 kWh')}`+sub('c1',0,0,`${T(0,-95,44,'≈ R$ 0,30 por lâmpada',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-15,40,'acesa: 9 W × 5 h ≈ 1,35 kWh ≈ R$ 1,20',{c:'r9',fill:K.blue})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'10 lâmpadas: ~R$ 3/mês de standby',{c:'r9',fill:K.navy})}${T(0,185,42,'é POUCO, mas não é ZERO',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('lf', box(880,460,'luminária fechada',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'fechada ou no SOL',{c:'r9',fill:K.navy})}${T(170,15,36,'ESQUENTA, dura menos',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'lê a EMBALAGEM',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'apagada: gasta um POUQUINHO',{c:'r9',fill:K.orange})}${T(0,10,46,'PAREDE SEMPRE LIGADA',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'sem dimmer',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(.8)">${bulbW()}</g>${T(-140,-60,36,'~R$ 0,30 de standby',{a:'start',c:'r9',fill:K.orange})}${T(-140,0,36,'Wi-Fi 2,4 GHz',{a:'start',c:'r9',fill:K.blue})}${T(-140,60,36,'sem DIMMER',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
