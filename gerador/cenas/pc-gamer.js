/* EletriK - PC gamer e videogame */
const consoleIcon = () => `<rect x="-60" y="-150" width="120" height="300" rx="26" fill="#fff" class="ol"/><rect x="-40" y="-150" width="80" height="300" rx="18" fill="#2B2F3A"/><circle cx="0" cy="-110" r="10" fill="#FF9A3C"/>`;
const pcIcon = () => `<rect x="-70" y="-120" width="140" height="240" rx="16" fill="#3A4152" class="ol"/><circle cx="0" cy="-80" r="14" fill="#9FB3FF" class="ol" style="stroke-width:3"/><path d="M-40,0 H40 M-40,20 H40" stroke="#5A6378" stroke-width="6"/>`;
const monitor = () => `<rect x="-150" y="-100" width="300" height="180" rx="14" fill="#2B2F3A" class="ol"/><rect x="-130" y="-82" width="260" height="144" rx="8" fill="#4F7CFF"/><path d="M-30,80 L-40,120 H40 L30,80" fill="#9AA3BD" class="ol" style="stroke-width:4"/>`;
const psu = () => `<rect x="-120" y="-80" width="240" height="160" rx="14" fill="#3A4152" class="ol"/><circle cx="-40" cy="0" r="50" fill="#2B2F3A" class="ol" style="stroke-width:4"/>${T(52,12,34,'850 W',{c:'r9',fill:'#FFD84D'})}`;
const pad = () => `<path d="M-90,-30 Q-110,-40 -120,0 Q-130,50 -100,60 Q-80,60 -60,30 H60 Q80,60 100,60 Q130,50 120,0 Q110,-40 90,-30 Z" fill="#2B2F3A" class="ol"/><circle cx="60" cy="0" r="9" fill="#FF6A13"/><circle cx="-60" cy="0" r="12" fill="#5A6378"/>`;
const moon = () => `<path d="M30,-60 A70,70 0 1,0 30,60 A55,55 0 1,1 30,-60 Z" fill="#FFD84D" class="ol"/>`;
const CT=[['PC + monitor','~53 kWh','R$ 48',K.orange],['videogame','~24 kWh','R$ 22',K.blue],['repouso (20 h/dia)','~6 kWh','R$ 5','#E0301E']];
VIDEO({
  cover: () => coverBase() + T(540,410,78,'VIDEOGAME E') + T(540,495,78,'PC GAMER GASTAM?') +
    T(540,640,100,'FAZ A CONTA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(520,440,null,`<g transform="translate(-110,0) scale(.85)">${pcIcon()}</g><g transform="translate(90,10)">${pad()}</g>`)}</g>` + kikoCover() + coverBanner('QUANTO NA CONTA'),
  titles: [[0,2,'Quanto gasta?','gasta'],[3,4,'Mas atenção!','atenção'],[5,5,'Gasta desligado?','desligado'],[6,6,'Fica até o final!','final'],[7,10,'Quanto cada um puxa','puxa'],
    [11,14,'Vamos fazer uma conta','conta'],[15,18,'3 dicas','dicas'],[19,19,'Atenção!','Atenção'],[20,20,'Regra de ouro','ouro'],[21,21,'Resumindo',''],[22,23,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 22,
  point: [[3,3],[6,6],[11,11],[15,15],[20,20]], worry: [[14,14],[19,19]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('fA', box(520,440,null,`<g transform="translate(0,-20) scale(1.3)">${psu()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Fonte de 850 W?','Gasta isso sempre!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(300,84,'óbvio?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('max', box(880,440,null,`<g transform="translate(-240,-40) scale(.8)">${psu()}</g>${T(-240,100,36,'= o MÁXIMO',{c:'r9',fill:K.orange})}${T(20,-20,46,'jogando, PC médio:',{a:'start'})}${T(20,70,90,'~400 W',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('desl', box(440,460,'gasta desligado?',`<g transform="translate(0,30) scale(1.2)">${moon()}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('deslQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','Quanto gasta',T(0,60,60,'W',{c:'r9',fill:K.blue})],['2','A conta',T(0,60,120,'÷',{c:'r9',fill:K.blue})],['3','Economizar',`<g transform="translate(0,25) scale(1.3)">${badgeOK('pv3')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('aprox', pill(560,76,'números aproximados',K.navy,'#fff',38), {x:540,y:620, in:s(7), out:s(8)});
    const PW=[['videogame jogando','~200 W',`<g transform="scale(.32)">${consoleIcon()}</g>`,K.blue],['PC gamer jogando','~400 W',`<g transform="scale(.34)">${pcIcon()}</g>`,K.orange],['monitor','~40 W',`<g transform="scale(.26)">${monitor()}</g>`,K.blue],['repouso (desligado)','~10 W',`<g transform="scale(.4)">${moon()}</g>`,'#E0301E']];
    el('pw', box(900,540,null,PW.map(([l,v,ic,c],i)=>sub('pw'+i,0,-187+i*125,`<rect x="-410" y="-52" width="820" height="104" rx="22" fill="#EEF1FA"/><g transform="translate(-340,0)">${ic}</g>${T(-270,14,40,l,{a:'start'})}${T(380,18,52,v,{a:'end',c:'r9',fill:c})}`)).join('')), {x:540,y:620, in:s(8), out:s(11), subs:[['pw0',s(8,.1)],['pw1',s(9,.1)],['pw2',s(9,.6)],['pw3',s(10,.2)]]});
    el('base', pill(680,84,'4 h por dia · 30 dias · kWh R$ 0,90',K.navy,'#fff',36), {x:540,y:440, in:s(11), out:s(15)});
    el('ct', box(900,440,null,CT.map(([l,k,r,c],i)=>sub('ct'+i,0,-120+i*120,`<rect x="-410" y="-50" width="820" height="100" rx="22" fill="${i==2?'#FFE4D2':'#EEF1FA'}"/>${T(-370,14,40,l,{a:'start'})}${T(150,16,40,k,{a:'end',c:'r9',fill:'#55608A'})}${T(380,18,52,r,{a:'end',c:'r9',fill:c})}`)).join('')), {x:540,y:720, in:s(12), out:s(15), subs:[['ct0',s(12,.1)],['ct1',s(13,.1)],['ct2',s(14,.1)]]});
    el('e0', row(1,'Modo economia','em vez do repouso',`<g transform="scale(.45)">${moon()}</g>`), {x:540,y:450, in:s(16), out:s(19)});
    el('e1', row(2,'Limita o FPS','placa no máximo à toa = gasto',T(0,16,40,'FPS',{c:'r9',fill:K.orange})), {x:540,y:620, in:s(17), out:s(19)});
    el('e2', row(3,'Desliga monitor e régua','quando terminar de jogar',`<g transform="scale(.28)">${monitor()}</g>`), {x:540,y:790, in:s(18), out:s(19)});
    el('aterr', box(880,440,'PC gamer pede',`<g transform="translate(-260,0) scale(.9)">${outletIcon('at',20)}</g>${T(-110,-20,52,'tomada ATERRADA',{a:'start',c:'r9',fill:K.blue})}${T(-110,60,44,'régua de qualidade',{a:'start'})}${T(-110,120,36,'nada de benjamim',{a:'start',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
    el('rule', box(880,440,null,`${T(0,-60,60,'potência REAL',{c:'r9',fill:K.blue})}${T(0,30,90,'×',{c:'r9',fill:K.orange})}${T(0,120,60,'horas de uso',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(20), out:s(21)});
    el('resumo', box(880,480,null,`<g transform="translate(0,-110)">${pad()}</g>${T(0,40,48,'fonte não é consumo; pesa o')}${T(0,140,84,'TEMPO LIGADO',{c:'r9',fill:K.orange})}${T(0,200,26,'valores aproximados',{c:'f6',fill:'#55608A'})}`), {x:540,y:620, in:s(21), out:s(22)});
  },
  fx: (t) => {},
});
