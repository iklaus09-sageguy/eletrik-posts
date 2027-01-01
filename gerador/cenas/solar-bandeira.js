/* EletriK - Solar e bandeira vermelha */
const flagB = (c='#E0301E') => `<rect x="-6" y="-80" width="12" height="160" rx="4" fill="${K.navy}"/><path d="M6,-76 H90 L70,-46 L90,-16 H6 Z" fill="${c}" class="ol"/>`;
const billB = (t='R$') => `<rect x="-60" y="-80" width="120" height="160" rx="8" fill="#fff" class="ol"/>${[-50,-25,0].map(y=>`<rect x="-40" y="${y}" width="80" height="10" rx="5" fill="#E8ECF5"/>`).join('')}${T(0,50,30,t,{c:'r9',fill:K.navy})}`;
const pvB = () => `<rect x="-80" y="-45" width="160" height="90" rx="6" fill="${K.blue}" class="ol"/><path d="M-27,-45 V45 M27,-45 V45 M-80,0 H80" stroke="#7FA2FF" stroke-width="4"/>`;
const IT=[['linha da BANDEIRA e consumo FATURADO',`<g transform="scale(.2)">${billB()}</g>`],['TAXA MÍNIMA paga bandeira',T(0,10,20,'50',{c:'r9',fill:K.orange})],['Lei 14.300: parte do FIO B',T(0,10,18,'fio B',{c:'r9',fill:K.blue})],['crédito é ENERGIA, não dinheiro',T(0,10,20,'kWh',{c:'r9',fill:'#22A55A'})]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'BANDEIRA VERMELHA') + T(540,495,84,'COM SOLAR?') +
    T(540,640,100,'SÓ NO QUE SOBRA',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-110,10)">${flagB()}</g><g transform="translate(90,20) scale(.9)">${pvB()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR'),
  titles: [[0,2,'Todo mundo paga?','paga'],[3,4,'Mas atenção!','atenção'],[5,5,'Mais compensa','compensa'],[6,6,'Fica até o final!','final'],[7,7,'A bandeira','bandeira'],
    [8,11,'A conta','conta'],[12,16,'4 pontos','pontos'],[17,17,'Muda todo mês','mês'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-60,20) scale(1.3)">${flagB()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Todo mundo','paga igual!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('kw', box(880,460,'bandeira em cima do kWh',`<g transform="translate(-270,20)">${billB('kWh')}</g><g transform="translate(-130,20) scale(.7)">${flagB()}</g>${T(170,-50,36,'cobrada nos kWh',{c:'r9',fill:K.navy})}${T(170,15,36,'que você PAGA',{c:'r9',fill:K.orange})}${T(170,80,36,'o crédito TIRA kWh',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('mc', box(440,440,'mais compensa',`<g transform="translate(0,-40) scale(.9)">${pvB()}</g>${T(0,90,32,'mais COMPENSA,',{c:'r9',fill:'#22A55A'})}${T(0,135,32,'menos BANDEIRA',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A bandeira',`<g transform="translate(-20,60) scale(.4)">${flagB()}</g>`],['2','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['3','O que sobra',T(0,72,56,'?',{c:'r9',fill:K.orange})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('bd', box(880,460,'a bandeira',`<g transform="translate(-290,20) scale(.9)">${flagB('#FFC21A')}</g><g transform="translate(-170,20) scale(.9)">${flagB()}</g>${T(170,-50,36,'extra a cada 100 kWh',{c:'r9',fill:K.navy})}${T(170,15,36,'vermelha patamar 2:',{c:'r9',fill:'#E0301E'})}${T(170,80,44,'~R$ 8',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'400 kWh sem solar: ~R$ 32 de bandeira')}`+sub('c1',0,0,`${T(0,-95,40,'solar compensa 350: sobram 50 kWh',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,44,'bandeira ~R$ 4 → ~R$ 28 A MENOS',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'crédito em kWh, não em reais',{c:'r9',fill:K.navy})}${T(0,185,44,'tarifa sobe: VALE MAIS',{c:'r9',fill:K.orange})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('mm', box(880,460,'muda todo mês',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'a bandeira muda',{c:'r9',fill:K.navy})}${T(170,15,40,'TODO MÊS',{c:'r9',fill:K.orange})}${T(170,80,36,'confere na ANEEL',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'o solar não acaba com a bandeira',{c:'r9',fill:K.navy})}${T(0,10,48,'SÓ NO QUE SOBRA',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'crédito em kWh',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-290,20)">${flagB()}</g>${T(-160,-60,36,'~R$ 8 por 100 kWh',{a:'start',c:'r9',fill:'#E0301E'})}${T(-160,0,36,'~R$ 28 a menos',{a:'start',c:'r9',fill:'#22A55A'})}${T(-160,60,36,'crédito VALE MAIS',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
