/* EletriK - Churrasqueira elétrica */
const grill = (on=true) => `<rect x="-170" y="-40" width="340" height="110" rx="16" fill="#3A4152" class="ol"/><path d="M-150,-40 H150" stroke="#9AA3BD" stroke-width="8"/>${[-110,-55,0,55,110].map(x=>`<path d="M${x},-60 V-40" stroke="#9AA3BD" stroke-width="8"/>`).join('')}<path d="M-160,-60 H160" stroke="#9AA3BD" stroke-width="8" stroke-linecap="round"/><path d="M-120,10 q20,-20 40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="${on?'#FF6A13':'#5A6378'}" stroke-width="10" fill="none"/><rect x="110" y="20" width="44" height="34" rx="8" fill="#1E2433"/><path d="M0,70 V120" stroke="#2A2A2A" stroke-width="10"/>`;
const meat = () => `<ellipse rx="60" ry="26" fill="#B5523B" class="ol" style="stroke-width:5"/><path d="M-30,-6 q30,-14 60,0" stroke="#7A2E1E" stroke-width="5" fill="none"/>`;
const coal = () => `<path d="M-70,50 L-60,-30 Q0,-60 60,-30 L70,50 Z" fill="#C9A27A" class="ol"/>${T(0,20,26,'CARVÃO',{c:'r9',fill:K.navy})}`;
const ext = () => `<rect x="-70" y="-40" width="140" height="80" rx="14" fill="#fff" class="ol"/>${[-35,0,35].map(x=>`<circle cx="${x}" cy="0" r="12" fill="${K.navy}"/>`).join('')}<path d="M70,0 C120,0 120,60 170,60" stroke="#2A2A2A" stroke-width="10" fill="none"/>`;
const CU=[['tomada 20 A / circuito próprio',`<g transform="scale(.42)">${breakerIcon('cu0')}</g>`],['sem extensão nem benjamim',`<g transform="scale(.32)">${ext()}</g>`],['DR, terra e tomada protegida',`<g transform="scale(.42)">${helmetIcon()}</g>`],['limpa a gordura da bandeja',`<g transform="scale(.42)">${sparkIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,78,'CHURRASQUEIRA') + T(540,495,78,'ELÉTRICA') +
    T(540,640,100,'GASTA MUITO?',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-20,60) scale(1.1)">${grill()}<g transform="translate(-60,-90)">${meat()}</g><g transform="translate(70,-90)">${meat()}</g></g><g transform="translate(150,-140) scale(.8)">${bigQ()}</g>`)}</g>` + kikoCover() + coverBanner('CHURRASQUEIRA'),
  titles: [[0,2,'Gasta muito?','muito'],[3,4,'Mas atenção!','atenção'],[5,5,'Cuidado na varanda','varanda'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,10,'A conta do churrasco','churrasco'],[11,12,'A conta da corrente','corrente'],[13,17,'4 cuidados','cuidados'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[13,13],[18,18]], worry: [[5,5],[12,12]], drop: [], sizzle: [[s(7),s(8)]], events: [],
  specs: () => {
    el('cA', box(480,460,null,`<g transform="translate(0,60) scale(1.15)">${grill()}<g transform="translate(-60,-90)">${meat()}</g><g transform="translate(70,-90)">${meat()}</g></g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Vai explodir a','conta de luz!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'lógico?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('mc', box(880,460,null,`<g transform="translate(-250,-40) scale(.6)">${grill()}</g>${T(-250,70,36,'energia',{c:'r9',fill:K.navy})}${T(-250,120,48,'~R$ 2,50',{c:'r9',fill:'#22A55A'})}${T(0,-20,60,'<',{c:'r9',fill:K.orange})}<g transform="translate(250,-50) scale(1.1)">${coal()}</g>${T(250,70,36,'carvão',{c:'r9',fill:K.navy})}${T(250,120,48,'> R$ 20',{c:'r9',fill:'#E0301E'})}`+sub('tm',0,180,pill(480,66,'o cuidado é a TOMADA',K.orange,'#fff',32))), {x:540,y:620, in:s(4), out:s(5), subs:[['tm',s(4,.7)]]});
    el('ex', box(440,440,'varanda + extensão',`<g transform="translate(-30,0) scale(1.3)">${ext()}</g><g id="exhw">${heatWaves('ehw',[-60,0,60],-80)}</g>`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O gasto',T(0,70,90,'R$',{c:'r9',fill:K.blue})],['2','A corrente',T(0,70,100,'A',{c:'r9',fill:K.orange})],['3','4 cuidados',`<g transform="translate(0,40) scale(.6)">${helmetIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('res', box(880,460,'uma resistência grande',`<g transform="translate(-170,30) scale(1.05)">${grill()}</g>${T(220,-20,40,'bancada:')}${T(220,60,72,'~2.000 W',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,460,null,`${T(0,-130,44,'2 h de churrasco, termostato ~70%')}${T(0,-40,52,'2 kW × 2 h × 70%',{c:'r9',fill:K.navy})}`+sub('kw',0,0,`${T(0,50,72,'≈ 2,8 kWh',{c:'r9',fill:K.blue})}${T(0,140,72,'≈ R$ 2,50',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:620, in:s(8), out:s(10), subs:[['kw',s(9)]]});
    el('cv', box(860,420,null,`<g transform="translate(-220,0) scale(1.4)">${coal()}</g>${T(60,-30,44,'carvão de um',{a:'start'})}${T(60,30,44,'churrasco:',{a:'start'})}${T(60,110,64,'> R$ 20',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(10), out:s(11)});
    el('i1', box(880,200,null,`${T(-400,16,56,'127 V',{a:'start',c:'r9',fill:K.blue})}${T(-120,14,40,'2.000 ÷ 127 =',{a:'start'})}${T(400,18,60,'15,7 A',{a:'end',c:'r9',fill:'#E0301E'})}`), {x:540,y:570, in:s(11), out:s(13)});
    el('i2', box(880,200,null,`${T(-400,16,56,'220 V',{a:'start',c:'r9',fill:K.blue})}${T(-120,14,40,'2.000 ÷ 220 =',{a:'start'})}${T(400,18,60,'9,1 A',{a:'end',c:'r9',fill:'#22A55A'})}`), {x:540,y:790, in:s(12,.4), out:s(13)});
    el('p10', pill(500,76,'passa de uma tomada de 10 A',K.orange,'#fff',30), {x:540,y:410, in:s(12), out:s(13)});
    el('cui', box(900,540,null,CU.map(([l,ic],i)=>sub('cu'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#FFE4D2"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-210,14,36,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(13,.3), out:s(18), subs:CU.map((g,i)=>['cu'+i,s(14+i)])});
    el('rule', box(880,440,null,`${T(0,-80,46,'aparelho de ALTA potência')}${T(0,10,72,'TOMADA CERTA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(420,80,'sem extensão',K.orange,'#fff',38))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,480,null,`<g transform="translate(0,-60) scale(.8)">${grill()}</g>${T(-200,130,44,'gasta POUCO',{c:'r9',fill:'#22A55A'})}${T(200,130,44,'tomada CERTA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => { animWaves('ehw',t,1); },
});
