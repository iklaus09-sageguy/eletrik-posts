/* EletriK - Esteira ergométrica */
const tread = () => `<path d="M-140,40 L120,20" stroke="${K.navy}" stroke-width="26" stroke-linecap="round"/><path d="M-140,40 L120,20" stroke="#3A4152" stroke-width="16" stroke-linecap="round"/><path d="M100,20 L80,-110 H130" stroke="${K.navy}" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="95" y="-130" width="70" height="36" rx="8" fill="#1E2433" class="ol" style="stroke-width:4"/><circle cx="-140" cy="55" r="12" fill="#5A6275"/><circle cx="120" cy="35" r="12" fill="#5A6275"/>`;
const benj = () => `<rect x="-60" y="-30" width="120" height="60" rx="14" fill="#fff" class="ol"/>${[-30,0,30].map(x=>`<circle cx="${x}" cy="0" r="10" fill="#E8ECF5" class="ol" style="stroke-width:3"/>`).join('')}`;
const keyE = () => `<circle r="22" fill="#E0301E" class="ol" style="stroke-width:4"/><path d="M0,22 V60" stroke="${K.navy}" stroke-width="5"/>`;
const IT=[['tomada de 20 A (ou circuito PRÓPRIO)',`<g transform="scale(.35)">${breakerIcon('es')}</g>`],['SEM benjamim nem extensão fina',`<g transform="scale(.4)">${benj()}</g>`],['tomada com TERRA ligado',`<path d="M0,-24 V0 M-22,0 H22 M-14,9 H14 M-5,18 H5" stroke="#22A55A" stroke-width="5" stroke-linecap="round"/>`],['tire a CHAVE e o plugue depois do uso',`<g transform="scale(.6)">${keyE()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'ESTEIRA EM CASA') + T(540,495,84,'GASTA MUITO?') +
    T(540,640,100,'R$ 22/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-20,60) scale(1.2)">${tread()}</g>`)}</g>` + kikoCover() + coverBanner('ESTEIRA'),
  titles: [[0,2,'Mais que chuveiro?','chuveiro'],[3,4,'Mas atenção!','atenção'],[5,5,'No benjamim?','benjamim'],[6,6,'Fica até o final!','final'],[7,7,'O motor','motor'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Lubrifique a lona','lona'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[11,11]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-30,70) scale(1.2)">${tread()}</g><g transform="translate(160,-130) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Gasta mais que','chuveiro!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pk', box(880,460,'pouco × pico',`${sub('k0',-210,0,`${T(0,-50,40,'no MÊS',{c:'r9',fill:K.navy})}${T(0,30,60,'POUCO',{c:'r9',fill:'#22A55A'})}`)}${sub('k1',210,0,`${T(0,-50,40,'na PARTIDA',{c:'r9',fill:K.navy})}${T(0,30,60,'ALTA',{c:'r9',fill:'#E0301E'})}`)}${T(0,150,32,'corrente na partida e na subida',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(4), out:s(5), subs:[['k0',s(4,.1)],['k1',s(4,.45)]]});
    el('bj', box(440,440,'no benjamim',`<g transform="translate(0,-20) scale(1.5)">${benj()}</g><g transform="translate(60,-70) scale(.8)">${sparkIcon()}</g>${T(0,110,32,'esteira + TV + ventilador',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O consumo',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','O pico',T(0,70,56,'A',{c:'r9',fill:'#E0301E'})],['3','A tomada',`<g transform="translate(0,40) scale(.35)">${breakerIcon('et')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('mt', box(880,460,'o motor',`<g transform="translate(-220,50) scale(1)">${tread()}</g>${T(200,-60,48,'~2 CV',{c:'r9',fill:K.navy})}${T(190,10,32,'caminhando: usa MENOS',{c:'r9',fill:'#22A55A'})}${T(200,70,36,'arrancando/subindo:',{c:'r9',fill:K.navy})}${T(200,120,40,'puxa FORTE',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'~800 W × 1 h/dia × 30 dias')}`+sub('c1',0,0,`${T(0,-95,48,'≈ 24 kWh ≈ R$ 22/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`<rect x="-400" y="-55" width="800" height="4" fill="#E8ECF5"/>${T(0,10,46,'pico ~2.000 W ÷ 127 V ≈ 16 A',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`${T(0,120,48,'tomada de 10 A: NÃO aguenta',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ln', box(880,460,'lubrifique a lona',`<g transform="translate(-230,50) scale(1)">${tread()}</g><g transform="translate(-260,-60) scale(.9)">${dropIcon()}</g>${T(190,-40,40,'lona SECA:',{c:'r9',fill:K.navy})}${T(190,20,40,'o motor FORÇA',{c:'r9',fill:'#E0301E'})}${T(190,80,36,'e a corrente sobe',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-70,44,'gasta POUCO, puxa FORTE',{c:'r9',fill:K.navy})}${T(0,20,52,'TOMADA DE 20 A',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(360,80,'sem benjamim',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,40) scale(.8)">${tread()}</g>${T(-110,-50,40,'~R$ 22/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-110,10,36,'tomada CERTA + terra',{a:'start',c:'r9',fill:K.blue})}${T(-110,70,36,'lona lubrificada',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
