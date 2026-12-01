/* EletriK - Cooktop de indução */
const cooktop = (id) => `<rect x="-200" y="-120" width="400" height="240" rx="20" fill="#1E2433" class="ol"/>${[[-90,-50],[90,-50],[-90,50],[90,50]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i==0?48:38}" fill="none" stroke="#5A6378" stroke-width="5"/>`).join('')}<g id="${id}_on" opacity="0"><circle cx="-90" cy="-50" r="48" fill="none" stroke="${K.orange}" stroke-width="6"/></g>`;
const pan = (ok=true) => `<path d="M-90,-30 H90 V30 Q90,60 60,60 H-60 Q-90,60 -90,30 Z" fill="${ok?'#6B7280':'#D9DDE6'}" class="ol"/><rect x="90" y="-20" width="90" height="18" rx="8" fill="#2A2A2A" class="ol" style="stroke-width:4"/>`;
const magnet = () => `<path d="M-50,-60 V10 A50,50 0 0,0 50,10 V-60 H20 V10 A20,20 0 0,1 -20,10 V-60 Z" fill="#E0301E" class="ol"/><rect x="-50" y="-70" width="30" height="24" fill="#C9D3F0" class="ol" style="stroke-width:3"/><rect x="20" y="-70" width="30" height="24" fill="#C9D3F0" class="ol" style="stroke-width:3"/>`;
const field = (id) => `<g id="${id}">${[0,1,2].map(i=>`<path d="M-${70+i*30},0 Q0,-${40+i*25} ${70+i*30},0" stroke="#7FA2FF" stroke-width="5" fill="none" opacity=".8"/>`).join('')}</g>`;
VIDEO({
  cover: () => coverBase() + T(540,410,78,'COOKTOP DE INDUÇÃO') + T(540,495,78,'NA TOMADA?') +
    T(540,640,100,'NÃO LIGA AINDA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(540,440,null,`<g transform="translate(-40,10) scale(1.05)">${cooktop('cv')}</g><g transform="translate(180,90) scale(.6)">${outletIcon('cvo',20)}</g>`)}</g>` + kikoCover() + coverBanner('CIRCUITO PRÓPRIO'),
  titles: [[0,2,'Cooktop na tomada?','tomada'],[3,4,'Mas atenção!','atenção'],[5,5,'O teste do ímã','ímã'],[6,6,'Fica até o final!','final'],[7,8,'Como funciona','funciona'],
    [9,12,'Vamos fazer uma conta','conta'],[13,15,'A instalação certa','certa'],[16,17,'O teste do ímã','ímã'],[18,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[6,6],[9,9],[13,13],[18,18]], worry: [[4,4],[12,12],[17,17]], drop: [[s(12),s(13)]], sizzle: [[s(12),s(13)]], events: [],
  specs: () => {
    el('cA', box(560,440,null,`<g transform="translate(-40,0) scale(1.05)">${cooktop('ca')}</g><g transform="translate(200,90) scale(.6)">${outletIcon('cao',20)}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Liga na tomada,','igual micro-ondas!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'normal?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('mais', box(880,440,null,`<g transform="translate(-260,-60) scale(.6)">${cooktop('ms')}</g>${T(-260,40,60,'>',{c:'r9',fill:K.orange})}<g transform="translate(-260,120) scale(.5)">${showerIcon()}</g>${T(-90,-20,46,'4 bocas pode puxar',{a:'start'})}${T(-90,60,44,'mais que chuveiro',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('ima', box(440,460,'o teste do ímã',`<g transform="translate(0,30) scale(1.3)">${magnet()}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('imaQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','A conta',T(0,60,120,'÷',{c:'r9',fill:K.blue})],['2','A instalação',`<g transform="translate(0,40) scale(.6)">${breakerIcon('pv2')}</g>`],['3','Teste do ímã',`<g transform="translate(0,45) scale(.5)">${magnet()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fun', box(880,460,'campo magnético',`<g transform="translate(-180,40)">${field('fd')}</g><g transform="translate(-180,10) scale(.8)">${pan()}</g><g id="panHW">${heatWaves('phw',[-230,-180,-130],-50)}</g><g transform="translate(-180,110) scale(.8,.3)"><rect x="-200" y="-30" width="400" height="60" rx="10" fill="#1E2433" class="ol"/></g>${T(40,-10,46,'quem esquenta',{a:'start'})}${T(40,70,60,'é a PANELA',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(9)});
    el('k0', box(880,400,'4 bocas em 220 V',`<g transform="translate(-260,0) scale(.6)">${cooktop('k0')}</g>${T(-80,-20,52,'7.200 ÷ 220',{a:'start'})}`+sub('k33',-80,80,T(0,0,96,'≈ 33 A',{a:'start',c:'r9',fill:'#E0301E'}))), {x:540,y:620, in:s(9), out:s(11), subs:[['k33',s(10)]]});
    el('k1', box(880,440,'tomada de 20 A',`<g transform="translate(-260,0) scale(.9)">${outletIcon('k1o',20)}</g>${T(-110,-20,48,'aguenta no máximo',{a:'start'})}${T(-110,70,80,'~4.400 W',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(11), out:s(12)});
    el('der', stampSVG('COOKTOP NA TOMADA','= TOMADA DERRETIDA','#E0301E',780), {x:540,y:620,r:-5, in:s(12,.1), out:s(13), sfx:'buzz'});
    el('inst', box(900,480,'a instalação certa',`${[['circuito só dele',K.blue],['fio 6 mm² + disjuntor 40 A*',K.blue],['ligação direta (conector)','#22A55A']].map(([l,c],i)=>sub('in'+i,0,-120+i*120,`<rect x="-410" y="-50" width="820" height="100" rx="22" fill="#EEF1FA"/><g transform="translate(-350,0) scale(.5)">${badgeOK('ik'+i)}</g>${T(-290,14,40,l,{a:'start',c:'r9',fill:c})}`)).join('')}`), {x:540,y:620, in:s(13), out:s(16), subs:[['in0',s(13,.1)],['in1',s(13,.5)],['in2',s(14,.1)]]});
    el('ref', pill(560,72,'* referência: siga o manual',K.navy,'#fff',34), {x:470,y:950, in:s(15), out:s(16)});
    el('i1', card('i1C','grudou', `<g transform="translate(0,-40) scale(.8)">${pan(true)}</g><g transform="translate(0,40) scale(.7)">${magnet()}</g>${T(0,150,40,'FUNCIONA',{c:'r9',fill:'#22A55A'})}`), {x:290,y:640, in:s(16), out:s(18)});
    el('i2', card('i2C','não grudou', `<g transform="translate(0,-40) scale(.8)">${pan(false)}</g>${T(0,60,90,'✕',{c:'r9',fill:'#E0301E'})}${T(0,150,26,'alumínio, vidro, cobre',{c:'r9',fill:'#E0301E'})}`), {x:790,y:640, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`<g transform="translate(-260,0) scale(1.3)">${breakerIcon('rb')}</g>${T(-120,-40,46,'antes de comprar,',{a:'start'})}${T(-120,40,52,'confere o QUADRO',{a:'start',c:'r9',fill:K.orange})}${T(-120,110,38,'e a fiação',{a:'start'})}`), {x:540,y:620, in:s(18), out:s(20)});
    el('nbr', pill(560,76,'eletricista + NBR 5410',K.blue,'#fff',38), {x:470,y:950, in:s(19), out:s(20)});
    el('resumo', box(880,480,null,`<g transform="translate(0,-110) scale(.6)">${cooktop('rs')}</g>${T(0,60,46,'rápido e econômico, mas')}${T(0,150,76,'CIRCUITO PRÓPRIO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => { animWaves('phw',t,1); const p=.5+.5*Math.sin(t*4); $('fd').setAttribute('opacity',.4+.6*p); ['ca','rs'].forEach(i=>$(i+'_on').setAttribute('opacity',1)); },
});
