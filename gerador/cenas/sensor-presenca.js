/* EletriK - Sensor de presença */
const sensor = () => `<rect x="-80" y="-80" width="160" height="160" rx="22" fill="#fff" class="ol"/><path d="M-50,-10 A50,50 0 0,1 50,-10 Z" fill="#E3E8F6" class="ol" style="stroke-width:4"/><circle cx="0" cy="40" r="8" fill="#E0301E"/>`;
const waves = (id) => `<g id="${id}">${[0,1,2].map(i=>`<path d="M-${40+i*30},${-30-i*25} A${60+i*35},${60+i*35} 0 0,1 ${40+i*30},${-30-i*25}" stroke="${K.orange}" stroke-width="6" fill="none" opacity="${.9-i*.25}"/>`).join('')}</g>`;
const bulb = (on=true) => `${on?'<circle r="100" fill="#FFE07A" opacity=".35"/>':''}<path d="M-70,-20 A70,70 0 1,1 70,-20 Q70,20 40,45 V70 H-40 V45 Q-70,20 -70,-20 Z" fill="${on?'#FFF3C4':'#E8ECF5'}" class="ol"/><rect x="-40" y="70" width="80" height="22" rx="6" fill="#B9C2DA" class="ol" style="stroke-width:4"/>`;
const garage = () => `<path d="M-160,-40 L0,-130 L160,-40 V120 H-160 Z" fill="#FBF8F1" class="ol"/><rect x="-110" y="-10" width="220" height="130" fill="#C9D3F0" class="ol" style="stroke-width:4"/>${[20,50,80].map(y=>`<path d="M-110,${y} H110" stroke="#9AA3BD" stroke-width="4"/>`).join('')}<g transform="translate(0,-60) scale(.35)">${bulb(true)}</g>`;
const sofa = () => `<rect x="-140" y="-20" width="280" height="90" rx="20" fill="#7A84E0" class="ol"/><rect x="-140" y="-80" width="280" height="70" rx="20" fill="#9AA3F0" class="ol"/><rect x="-170" y="-40" width="40" height="110" rx="16" fill="#7A84E0" class="ol"/><rect x="130" y="-40" width="40" height="110" rx="16" fill="#7A84E0" class="ol"/>`;
const stairs = () => `<path d="M-150,100 H-90 V50 H-30 V0 H30 V-50 H90 V-100 H150" stroke="${K.navy}" stroke-width="12" fill="none" stroke-linejoin="round"/>`;
VIDEO({
  cover: () => coverBase() + T(540,410,78,'SENSOR DE PRESENÇA') + T(540,495,78,'ECONOMIZA?') +
    T(540,640,100,'FAZ A CONTA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,440,null,`<g transform="translate(0,60) scale(1.1)">${sensor()}</g><g transform="translate(0,0) scale(1.1)">${waves('cvw')}</g>`)}</g>` + kikoCover() + coverBanner('LUZ ESQUECIDA'),
  titles: [[0,2,'Sensor economiza?','economiza'],[3,4,'Mas atenção!','atenção'],[5,5,'Onde atrapalha','atrapalha'],[6,6,'Fica até o final!','final'],
    [7,13,'Vamos fazer uma conta','conta'],[14,16,'Onde usar','usar'],[17,19,'2 cuidados','cuidados'],[20,20,'Regra de ouro','ouro'],[21,21,'Resumindo',''],[22,23,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 22,
  point: [[3,3],[6,6],[7,7],[14,14],[20,20]], worry: [[16,16]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('sA', box(480,460,null,`<g transform="translate(0,70) scale(1.2)">${sensor()}</g><g transform="scale(1.2)">${waves('saw')}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('LED já gasta pouco,','sensor não muda nada!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'sentido?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('tempo', box(880,440,null,`<g transform="translate(-260,0) scale(.9)">${garage()}</g>${T(-80,-30,46,'não é a potência,',{a:'start'})}${T(-80,50,60,'é o TEMPO',{a:'start',c:'r9',fill:K.orange})}${T(-80,110,40,'acesa à toa',{a:'start'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('atr', box(440,460,'onde atrapalha',`<g transform="translate(0,40) scale(.95)">${sofa()}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('atrQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','A economia',T(0,60,60,'kWh',{c:'r9',fill:K.blue})],['2','Se paga em',T(0,60,60,'R$',{c:'r9',fill:K.orange})],['3','Onde usar',`<g transform="translate(0,40) scale(.45)">${garage()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('base', pill(620,84,'3 LEDs de 9 W · 10 h/dia',K.navy,'#fff',40), {x:540,y:425, in:s(7), out:s(11)});
    el('k0', box(880,440,'consumo por mês',`
       ${T(-410,-55,36,'sem sensor (10 h/dia)',{a:'start'})}<rect x="-410" y="-40" width="620" height="56" rx="14" fill="#EEF1FA"/><rect id="bS" x="-410" y="-40" width="0" height="56" rx="14" fill="${K.orange}"/>${sub('bSt',320,-2,T(0,10,40,'~8 kWh',{c:'r9',fill:K.orange}))}
       ${T(-410,70,36,'com sensor (1 h/dia)',{a:'start'})}<rect x="-410" y="85" width="620" height="56" rx="14" fill="#EEF1FA"/><rect id="bC" x="-410" y="85" width="0" height="56" rx="14" fill="#22A55A"/>${sub('bCt',320,123,T(0,10,40,'< 1 kWh',{c:'r9',fill:'#22A55A'}))}`), {x:540,y:705, in:s(8), out:s(11), subs:[['bSt',s(8,.6)],['bCt',s(9,.6)]]});
    el('sg', pill(480,72,'sensor: < 1 W (~0,5 kWh/mês)',K.blue,'#fff',30), {x:440,y:950, in:s(10), out:s(11)});
    el('eco', box(880,460,'economia',`${T(0,-60,60,'~6 kWh/mês',{c:'r9',fill:K.blue})}${T(0,40,90,'~R$ 5,50/mês',{c:'r9',fill:'#22A55A'})}`+sub('pg',0,150,pill(560,76,'sensor de R$ 40: paga em ~7 meses',K.orange,'#fff',32))), {x:540,y:620, in:s(11), out:s(14), subs:[['pg',s(12)]]});
    el('aprox', pill(520,70,'números aproximados',K.navy,'#fff',34), {x:470,y:950, in:s(13), out:s(14)});
    el('bom', card('bomC','passagem', `<g transform="translate(0,-10) scale(.75)">${stairs()}</g>${T(0,120,30,'corredor, escada,',{c:'r9',fill:'#22A55A'})}${T(0,155,30,'garagem, externa',{c:'r9',fill:'#22A55A'})}`), {x:290,y:640, in:s(15), out:s(17)});
    el('ruim', card('ruimC','onde fica parado', `<g transform="translate(0,-10) scale(.6)">${sofa()}</g>${T(0,120,30,'sala, escritório,',{c:'r9',fill:'#E0301E'})}${T(0,155,30,'quarto: apaga!',{c:'r9',fill:'#E0301E'})}`), {x:790,y:640, in:s(16), out:s(17)});
    el('e0', row(1,'Compatível com LED','e a potência máxima',`<g transform="scale(.3)">${bulb(true)}</g>`), {x:540,y:530, in:s(18), out:s(20)});
    el('e1', row(2,'Muitos pedem neutro','disjuntor desligado + eletricista',`<g transform="scale(.6)">${helmetIcon()}</g>`), {x:540,y:700, in:s(19), out:s(20)});
    el('rule', box(900,460,null,`${sub('r0',0,-80,`<rect x="-410" y="-60" width="820" height="120" rx="24" fill="#E3F6EA"/>${T(-370,16,44,'onde se PASSA',{a:'start'})}${T(370,18,54,'SENSOR',{a:'end',c:'r9',fill:'#22A55A'})}`)}${sub('r1',0,90,`<rect x="-410" y="-60" width="820" height="120" rx="24" fill="#E3E9FF"/>${T(-370,16,44,'onde se FICA',{a:'start'})}${T(370,18,54,'INTERRUPTOR',{a:'end',c:'r9',fill:K.blue})}`)}`), {x:540,y:620, in:s(20), out:s(21), subs:[['r0',s(20,.2)],['r1',s(20,.55)]]});
    el('resumo', box(880,480,null,`<g transform="translate(0,-90) scale(.8)">${sensor()}</g>${T(0,80,46,'economiza o tempo')}${T(0,170,84,'ESQUECIDO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(21), out:s(22)});
  },
  fx: (t) => { $('bS').setAttribute('width',620*eo(C(s(8,.3),s(8,.3)+.7,t))); $('bC').setAttribute('width',70*eo(C(s(9,.3),s(9,.3)+.7,t))); ['saw','cvw'].forEach(i=>{const e=$(i); if(e) e.setAttribute('opacity',.5+.5*Math.sin(t*4));}); },
});
