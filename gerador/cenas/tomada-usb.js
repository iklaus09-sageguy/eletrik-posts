/* EletriK - Tomada USB */
const usbT = (c=true) => `<rect x="-110" y="-110" width="220" height="220" rx="24" fill="#fff" class="ol"/><circle cx="0" cy="-30" r="50" fill="#EEF1FA" class="ol" style="stroke-width:5"/>${[-18,18].map(x=>`<circle cx="${x}" cy="-36" r="8" fill="${K.navy}"/>`).join('')}<circle cx="0" cy="-10" r="8" fill="${K.navy}"/><rect x="-70" y="44" width="56" height="22" rx="4" fill="${K.navy}"/>${c?`<rect x="14" y="44" width="50" height="22" rx="11" fill="${K.navy}"/>`:''}`;
const fonte = () => `<rect x="-90" y="-60" width="180" height="120" rx="14" fill="#3A4152" class="ol"/>${T(0,-10,26,'127/220 V',{c:'r9',fill:'#FFD84D'})}${T(0,30,30,'→ 5 V',{c:'r9',fill:'#fff'})}`;
const cel = (lvl=.3) => `<rect x="-50" y="-90" width="100" height="180" rx="16" fill="#1E2433" class="ol"/><rect x="-25" y="-30" width="50" height="80" rx="6" fill="none" stroke="#fff" stroke-width="5"/><rect x="-18" y="${43-70*lvl}" width="36" height="${70*lvl}" fill="#22A55A"/><rect x="-10" y="-40" width="20" height="8" fill="#fff"/>`;
const inm = () => `<circle r="44" fill="#fff" class="ol"/>${T(0,-4,20,'SELO',{c:'r9',fill:K.navy})}${T(0,20,18,'INMETRO',{c:'r9',fill:'#22A55A'})}`;
const IT=[['potência em WATTS (USB-C ≥ 20 W)',T(0,12,32,'W',{c:'r9',fill:K.blue})],['certificação INMETRO',`<g transform="scale(.6)">${inm()}</g>`],['precisa de NEUTRO e espaço',`<g transform="scale(.3)">${usbT()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'TOMADA USB') + T(540,495,84,'NA PAREDE') +
    T(540,640,100,'VALE A PENA?',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,20) scale(1.2)">${usbT()}</g><g transform="translate(150,40) scale(.9)">${cel(.6)}</g>`)}</g>` + kikoCover() + coverBanner('TOMADA USB'),
  titles: [[0,2,'Tomada USB vale?','vale'],[3,4,'Mas atenção!','atenção'],[5,5,'Escolha certa','certa'],[6,6,'Fica até o final!','final'],[7,7,'O que tem dentro','dentro'],
    [8,9,'Conta do consumo','consumo'],[10,12,'Conta da potência','potência'],[13,17,'O que olhar','olhar'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[13,13],[18,18]], worry: [[5,5]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('uA', box(480,460,null,`<g transform="translate(-60,20) scale(1.2)">${usbT()}</g><g transform="translate(150,40) scale(.9)">${cel(.3)}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Fica gastando','o tempo todo!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(360,84,'verdade?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pb', box(880,460,null,`${T(-200,-90,40,'gasto parado:')}${T(-200,-10,64,'MINÚSCULO',{c:'r9',fill:'#22A55A'})}`+sub('p2',0,0,`${T(220,-90,40,'o problema:')}${T(220,-20,44,'carga LENTA',{c:'r9',fill:'#E0301E'})}${T(220,40,40,'e falta de espaço',{c:'r9',fill:'#E0301E'})}`)+sub('p3',0,0,`<g transform="translate(-200,120) scale(.8)">${cel(.15)}</g>`)), {x:540,y:620, in:s(4), out:s(5), subs:[['p2',s(4,.35)],['p3',s(4,.6)]]});
    el('er', box(440,440,'escolha errada',`<g transform="translate(0,0) scale(1.1)">${usbT(false)}</g>${T(0,160,34,'ninguém usa',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Consumo',T(0,70,90,'kWh',{c:'r9',fill:K.blue})],['2','Potência',T(0,70,100,'W',{c:'r9',fill:K.orange})],['3','O que olhar',`<g transform="translate(0,45) scale(.6)">${inm()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('den', box(880,460,'dentro: uma fonte',`<g transform="translate(-240,0)">${usbT()}</g><g transform="translate(0,0)">${'<path d="M-90,0 H-50" stroke="#FF6A13" stroke-width="10"/>'}</g><g transform="translate(180,0) scale(1.4)">${fonte()}</g>`), {x:540,y:620, in:s(7), out:s(8)});
    el('cons', box(860,440,null,`${T(0,-110,46,'parada, sem nada ligado')}${T(0,-20,80,'~0,3 W',{c:'r9',fill:K.blue})}`+sub('mes',0,0,`${T(0,70,40,'24 h × 30 dias ≈ 0,2 kWh')}${T(0,150,64,'≈ R$ 0,20/mês',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:620, in:s(8), out:s(10), subs:[['mes',s(9)]]});
    el('pf', pill(520,84,'potência = tensão × corrente',K.navy,'#fff',36), {x:540,y:410, in:s(10), out:s(13)});
    el('pA', box(880,230,null,`<g transform="translate(-350,0) scale(.6)">${cel(.2)}</g>${T(-270,-20,40,'USB comum: 5 V × 2 A',{a:'start'})}${T(-270,50,40,'carga lenta',{a:'start',c:'r9',fill:'#E0301E'})}${T(400,20,64,'10 W',{a:'end',c:'r9',fill:K.navy})}`), {x:540,y:590, in:s(11), out:s(13)});
    el('pB', box(880,230,null,`<g transform="translate(-350,0) scale(.6)">${cel(.8)}</g>${T(-270,-20,40,'USB-C rápido',{a:'start'})}${T(-270,50,40,'2× mais potência',{a:'start',c:'r9',fill:'#22A55A'})}${T(400,20,64,'≥ 20 W',{a:'end',c:'r9',fill:K.blue})}`), {x:540,y:840, in:s(12), out:s(13)});
    el('ol', box(900,500,null,IT.map(([l,ic],i)=>sub('it'+i,0,-140+i*130,`<rect x="-420" y="-52" width="840" height="104" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-210,14,36,l,{a:'start'})}`)).join('')), {x:540,y:620, in:s(13,.3), out:s(17), subs:IT.map((q,i)=>['it'+i,s(14+i)])});
    el('ond', box(880,440,'onde vale a pena',`${[['cama','#9FC2FF'],['cozinha','#FFB38A'],['home office','#C8F0D4']].map(([l,c],i)=>`<g transform="translate(${-280+i*280},-10)"><circle r="80" fill="${c}" class="ol"/><g transform="scale(.45)">${usbT()}</g>${T(0,140,38,l,{c:'r9',fill:K.navy})}</g>`).join('')}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,46,'escolha pela')}${T(0,10,80,'POTÊNCIA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(420,80,'com certificação',K.orange,'#fff',38))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-220,0) scale(1.1)">${usbT()}</g>${T(40,-40,44,'vale, se for',{a:'start'})}${T(40,30,52,'RÁPIDA',{a:'start',c:'r9',fill:K.orange})}${T(40,100,52,'CERTIFICADA',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
