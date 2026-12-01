/* EletriK - Tomada no banheiro */
const bath = (zones=false) => `<rect x="-240" y="-170" width="480" height="340" rx="10" fill="#F4F6FB" class="ol"/>
  ${zones?`<rect x="-240" y="-170" width="150" height="340" fill="#E0301E" opacity=".28"/><rect x="-90" y="-170" width="90" height="340" fill="${K.orange}" opacity=".28"/><rect x="0" y="-170" width="240" height="340" fill="#22A55A" opacity=".18"/>
  ${T(-165,150,30,'0 e 1',{c:'r9',fill:'#E0301E'})}${T(-45,150,30,'2',{c:'r9',fill:K.orange})}${T(120,150,30,'fora',{c:'r9',fill:'#22A55A'})}`:''}
  <path d="M-90,-170 V170" stroke="#7FA2FF" stroke-width="6" stroke-dasharray="14 8"/><path d="M-200,-140 Q-180,-160 -150,-150" stroke="${K.navy}" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="-175" y="-150" width="50" height="16" rx="6" fill="#9AA3BD" class="ol" style="stroke-width:3"/>
  ${[-180,-160,-140].map(x=>`<path d="M${x},-125 v30" stroke="#4FC3F7" stroke-width="5" stroke-linecap="round"/>`).join('')}`;
const outlet = () => `<rect x="-26" y="-26" width="52" height="52" rx="10" fill="#fff" class="ol" style="stroke-width:4"/><circle cx="-9" cy="0" r="5" fill="${K.navy}"/><circle cx="9" cy="0" r="5" fill="${K.navy}"/>`;
const drop = () => `<path d="M0,-60 Q40,0 40,20 A40,40 0 0,1 -40,20 Q-40,0 0,-60 Z" fill="#4FC3F7" class="ol"/>`;
const dr = (id) => `<rect x="-90" y="-120" width="180" height="240" rx="16" fill="#fff" class="ol"/><rect x="-60" y="-90" width="120" height="80" rx="10" fill="#EEF1FA" class="ol" style="stroke-width:4"/><rect x="-20" y="-80" width="40" height="60" rx="8" fill="${K.blue}"/>${T(0,40,40,'DR',{c:'r9',fill:K.navy})}<rect x="-30" y="70" width="60" height="30" rx="8" fill="${K.orange}" class="ol" style="stroke-width:3"/>${T(0,92,18,'TESTE',{c:'r9',fill:'#fff'})}`;
const heart = () => `<path d="M0,40 C-80,-10 -60,-80 0,-40 C60,-80 80,-10 0,40 Z" fill="#E0301E" class="ol"/>`;
VIDEO({
  cover: () => coverBase() + T(540,410,78,'TOMADA NO BANHEIRO') + T(540,495,78,'PODE?') +
    T(540,640,100,'VEJA A NORMA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(540,440,null,`<g transform="translate(0,10) scale(.95)">${bath()}</g><g transform="translate(-60,-20) scale(1.2)">${outlet()}</g>${T(-60,40,70,'?',{c:'r9',fill:'#E0301E'})}`)}</g>` + kikoCover() + coverBanner('DISTÂNCIA + DR'),
  titles: [[0,2,'Tomada no banheiro?','banheiro'],[3,4,'Mas atenção!','atenção'],[5,5,'A peça obrigatória','obrigatória'],[6,6,'Fica até o final!','final'],[7,10,'A conta do choque','choque'],
    [11,14,'As zonas da norma','zonas'],[15,17,'O DR','DR'],[18,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[6,6],[7,7],[11,11],[18,18]], worry: [[4,4],[10,10],[14,14]], drop: [[s(10),s(11)]], sizzle: [], events: [],
  specs: () => {
    el('bA', box(560,440,null,`<g transform="translate(0,10) scale(1)">${bath()}</g><g transform="translate(-60,-20) scale(1.3)">${outlet()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Põe do lado do','chuveiro, é prático!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'prático?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('mol', box(880,440,null,`<g transform="translate(-260,0) scale(1.3)">${drop()}</g>${T(-110,-30,46,'pele molhada deixa',{a:'start'})}${T(-110,40,42,'passar MAIS corrente',{a:'start',c:'r9',fill:K.orange})}${T(-110,110,40,'e há zonas proibidas',{a:'start'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('peca', box(440,460,'peça obrigatória',`<g transform="translate(0,30) scale(1.1)">${dr('pc')}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('pecaQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','A conta',T(0,60,120,'÷',{c:'r9',fill:K.blue})],['2','Onde pode',`<g transform="translate(0,40) scale(1)">${outlet()}</g>`],['3','A peça',`<g transform="translate(0,45) scale(.4)">${dr('p3')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('ch', box(900,480,'127 V no corpo',`${sub('r0',0,-90,`<rect x="-410" y="-60" width="820" height="120" rx="24" fill="#EEF1FA"/>${T(-370,-6,40,'pele seca',{a:'start'})}${T(-370,36,32,'~5.000 Ω',{a:'start',c:'f6',fill:'#55608A'})}${T(370,18,56,'~25 mA',{a:'end',c:'r9',fill:K.blue})}`)}${sub('r1',0,70,`<rect x="-410" y="-60" width="820" height="120" rx="24" fill="#FFE4D2"/>${T(-370,-6,40,'pele molhada',{a:'start'})}${T(-370,36,32,'~1.000 Ω',{a:'start',c:'f6',fill:'#55608A'})}${T(370,18,56,'~127 mA',{a:'end',c:'r9',fill:'#E0301E'})}`)}`), {x:540,y:620, in:s(7), out:s(11), subs:[['r0',s(8)],['r1',s(9)]]});
    el('x5', starBadge('5x','mais'), {x:200,y:960,s:.85,r:-8, in:s(9,.6), out:s(11), sfx:'buzz'});
    el('cor', box(360,180,null,`<g transform="translate(-110,0) scale(.8)">${heart()}</g>${T(-30,14,36,'> 30 mA',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:580,y:960, in:s(10), out:s(11)});
    el('zon', box(900,520,'volumes da NBR 5410',`<g transform="translate(-160,10) scale(.95)">${bath(true)}</g>${T(130,-130,32,'0: dentro do box',{a:'start',c:'r8'})}${T(130,-80,32,'1: acima, ~2,25 m',{a:'start',c:'r8'})}${T(130,-30,32,'2: +60 cm pra fora',{a:'start',c:'r8'})}`+sub('ok',260,110,`<g transform="scale(1.3)">${outlet()}</g>${T(0,80,30,'+ de 60 cm',{c:'r9',fill:'#22A55A'})}`)+sub('no',-60,-20,`<g transform="scale(1.2)">${outlet()}</g><path d="M-36,-36 L36,36 M36,-36 L-36,36" stroke="#E0301E" stroke-width="10" stroke-linecap="round"/>`)), {x:540,y:640, in:s(11), out:s(15), subs:[['no',s(14)],['ok',s(14,.5)]]});
    el('drB', box(880,460,'DR: interruptor diferencial',`<g transform="translate(-250,0) scale(1.1)">${dr('db')}</g>${T(-100,-30,46,'percebe a fuga',{a:'start'})}${T(-100,40,46,'e desliga em',{a:'start'})}${T(-100,110,42,'frações de segundo',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(15), out:s(17)});
    el('onde', box(900,420,'DR obrigatório em',`${[['banheiro',-300],['cozinha',-100],['lavanderia',110],['área externa',320]].map(([l,x],i)=>sub('od'+i,x,10,pill(i==3?220:190,70,l,i?K.blue:K.orange,'#fff',30))).join('')}`), {x:540,y:620, in:s(17), out:s(18), subs:[0,1,2,3].map(i=>['od'+i,s(17,.1+i*.15)])});
    el('rule', box(880,460,null,`${sub('rr0',0,-110,T(0,0,52,'tomada LONGE do box',{c:'r9',fill:K.blue}))}${sub('rr1',0,-20,T(0,0,52,'+ DR no quadro',{c:'r9',fill:'#22A55A'}))}`+sub('rr2',0,100,pill(520,80,'aperta o TESTE todo mês',K.orange,'#fff',38))), {x:540,y:620, in:s(18), out:s(20), subs:[['rr0',s(18,.1)],['rr1',s(18,.4)],['rr2',s(18,.7)]]});
    el('info', pill(640,76,'conteúdo informativo · chame um eletricista',K.navy,'#fff',30), {x:480,y:950, in:s(19), out:s(20)});
    el('resumo', box(880,480,null,`<g transform="translate(-120,-90) scale(1.1)">${drop()}</g>${T(0,-80,80,'✕',{c:'r9',fill:'#E0301E'})}<g transform="translate(120,-90)">${sparkIcon()}</g>${T(0,80,46,'distância e DR')}${T(0,170,84,'SALVAM VIDAS',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => {},
});
