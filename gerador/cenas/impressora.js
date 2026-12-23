/* EletriK - Impressora */
const prnI = () => `<rect x="-60" y="-110" width="120" height="50" rx="4" fill="#fff" class="ol"/><rect x="-120" y="-70" width="240" height="110" rx="16" fill="#E8ECF5" class="ol"/><rect x="-80" y="20" width="160" height="60" rx="4" fill="#fff" class="ol"/><circle cx="90" cy="-40" r="9" fill="#22A55A"/><rect x="-100" y="-20" width="140" height="12" rx="6" fill="#9AA3B5"/>`;
const tonerI = () => `<rect x="-70" y="-30" width="140" height="60" rx="12" fill="${K.navy}" class="ol"/><rect x="-50" y="-14" width="70" height="28" rx="6" fill="#5A6275"/>`;
const cartI = () => `<rect x="-40" y="-50" width="80" height="100" rx="10" fill="#fff" class="ol"/>${['#00B4D8','#E0309E','#FFC21A'].map((c,i)=>`<rect x="${-28+i*20}" y="-30" width="16" height="50" rx="4" fill="${c}"/>`).join('')}`;
const btnI = () => `<circle r="40" fill="#fff" class="ol"/><path d="M0,-22 V0" stroke="${K.navy}" stroke-width="8" stroke-linecap="round"/><path d="M-16,-14 A22,22 0 1,0 16,-14" stroke="${K.navy}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
const heatI = () => [-30,0,30].map(x=>`<path d="M${x},30 q-12,-18 0,-36 q12,-18 0,-36" stroke="#FF6A13" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
const IT=[['desliga pelo BOTÃO, depois a tomada',`<g transform="scale(.6)">${btnI()}</g>`],['modo ECONOMIA ativado',T(0,12,30,'zZ',{c:'r9',fill:K.blue})],['laser em tomada DIRETA',`<g transform="scale(.45)">${plugIcon()}</g>`],['jato: 1 folha por SEMANA',`<g transform="scale(.4)">${cartI()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'IMPRESSORA') + T(540,495,84,'GASTA MUITO?') +
    T(540,640,100,'R$ 2 A 4/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,20) scale(1.3)">${prnI()}</g>`)}</g>` + kikoCover() + coverBanner('IMPRESSORA'),
  titles: [[0,2,'Gasta uma fortuna?','fortuna'],[3,4,'Mas atenção!','atenção'],[5,5,'Botão ou tomada?','Botão'],[6,6,'Fica até o final!','final'],[7,7,'O fusor','fusor'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Papel atolado','atolado'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,40) scale(1.2)">${prnI()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Impressora laser','gasta uma fortuna!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ls', box(880,460,'a laser',`<g transform="translate(-250,30)">${prnI()}</g>${T(170,-50,38,'potência ALTA',{c:'r9',fill:'#E0301E'})}${T(170,10,38,'só IMPRIMINDO',{c:'r9',fill:K.navy})}${T(170,80,38,'parada: ECONOMIA',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('bt', box(440,440,'jato de tinta',`<g transform="translate(-90,-50) scale(.9)">${btnI()}</g><g transform="translate(90,-50) scale(.9)">${cartI()}</g>${T(0,80,34,'desliga no BOTÃO',{c:'r9',fill:K.blue})}${T(0,135,32,'senão a tinta SECA',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quanto gasta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','Cuidados',`<g transform="translate(0,55) scale(.55)">${btnI()}</g>`],['3','O que pesa',`<g transform="translate(0,55) scale(.45)">${cartI()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fs', box(880,460,'o fusor',`<g transform="translate(-250,20)"><circle r="70" fill="#FF8A3D" class="ol"/><circle r="30" fill="#FFC21A"/></g><g transform="translate(-250,-90) scale(.8)">${heatI()}</g>${T(170,-50,38,'rolo AQUECIDO',{c:'r9',fill:K.orange})}${T(170,10,36,'derrete o TONER',{c:'r9',fill:K.navy})}${T(170,80,48,'> 180 °C',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'laser parada ~5 W, o mês todo ≈ 3,6 kWh')}`+sub('c1',0,0,`${T(0,-95,44,'100 páginas: + ~0,5 kWh',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,46,'laser ≈ R$ 4 · jato ≈ R$ 2',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'cartucho ou TONER',{c:'r9',fill:K.navy})}${T(0,185,44,'> 1 ANO de energia',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('at', box(880,460,'papel atolado',`<g transform="translate(-250,30)">${prnI()}</g><g transform="translate(-250,-110) scale(.7)">${heatI()}</g>${T(170,-50,40,'ESPERA ESFRIAR',{c:'r9',fill:K.blue})}${T(170,15,36,'o fusor QUEIMA',{c:'r9',fill:'#E0301E'})}${T(170,80,32,'logo depois de imprimir',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'energia: CENTAVOS',{c:'r9',fill:'#22A55A'})}${T(0,10,52,'O CARO É A TINTA',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(420,80,'desliga pelo botão',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(.85)">${prnI()}</g>${T(-110,-60,38,'R$ 2 a 4/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-110,0,38,'BOTÃO antes da tomada',{a:'start',c:'r9',fill:K.blue})}${T(-110,60,38,'cuidado com o fusor',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
