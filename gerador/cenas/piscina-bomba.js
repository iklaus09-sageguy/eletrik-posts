/* EletriK - Bomba e filtro da piscina */
const poolP = () => `<rect x="-150" y="-60" width="300" height="120" rx="20" fill="#7FC8FF" class="ol"/>${[-20,15].map(y=>`<path d="M-120,${y} q20,-12 40,0 q20,12 40,0 q20,-12 40,0 q20,12 40,0 q20,-12 40,0 q20,12 40,0" stroke="#fff" stroke-width="6" fill="none"/>`).join('')}`;
const pumpPi = () => `<path d="M-150,-10 H-90 M90,-10 H150" stroke="#9AA3B5" stroke-width="18"/><rect x="-90" y="-60" width="130" height="110" rx="22" fill="${K.blue}" class="ol"/><rect x="40" y="-45" width="50" height="80" rx="8" fill="#9AA3B5" class="ol"/>${[-55,-25,5].map(x=>`<path d="M${x},-35 V25" stroke="#7FA2FF" stroke-width="5"/>`).join('')}`;
const filtPi = () => `<rect x="-55" y="-90" width="110" height="170" rx="50" fill="#C9CED9" class="ol"/><circle cx="0" cy="-90" r="22" fill="#9AA3B5" class="ol" style="stroke-width:4"/>`;
const clkPi = () => `<circle r="60" fill="#fff" class="ol"/><path d="M0,0 V-38 M0,0 L26,14" stroke="${K.navy}" stroke-width="9" stroke-linecap="round"/><circle r="7" fill="${K.navy}"/>`;
const IT=[['TIMER com as horas da conta',`<g transform="scale(.6)">${clkPi()}</g>`],['limpa o CESTO do pré-filtro',`<g transform="scale(.3)">${filtPi()}</g>`],['circuito com DR e ATERRAMENTO',pill(70,44,'DR',K.blue,'#fff',24)],['nunca ligar a SECO',`<g transform="scale(.28)">${pumpPi()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'BOMBA DA PISCINA') + T(540,495,84,'LIGADA O DIA TODO?') +
    T(540,640,100,'−R$ 250/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,-70) scale(1.1)">${poolP()}</g><g transform="translate(-20,110) scale(.9)">${pumpPi()}</g>`)}</g>` + kikoCover() + coverBanner('PISCINA'),
  titles: [[0,2,'Ligada o dia inteiro?','inteiro'],[3,4,'Mas atenção!','atenção'],[5,5,'Ligada 24 h','24 h'],[6,6,'Fica até o final!','final'],[7,7,'A conta das horas','horas'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Segurança na piscina','Segurança'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,-40)">${poolP()}</g><g transform="translate(-20,120) scale(.8)">${pumpPi()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Bomba da piscina','liga o dia todo!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('vz', box(880,460,'basta passar pelo filtro',`<g transform="translate(-230,-30) scale(.9)">${poolP()}</g><g transform="translate(-230,120) scale(.5)">${filtPi()}</g>${T(200,-50,40,'a água toda',{c:'r9',fill:K.navy})}${T(200,10,40,'1 VEZ por dia',{c:'r9',fill:K.blue})}${T(200,80,34,'(2 no calor)',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('h24', box(440,440,'ligada 24 h',`<g transform="translate(0,-60) scale(.8)">${clkPi()}</g>${T(0,70,36,'bomba de meio cavalo',{c:'r9',fill:K.navy})}${T(0,135,48,'~R$ 300/mês',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','As horas',`<g transform="translate(0,55) scale(.45)">${clkPi()}</g>`],['2','O custo',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['3','Segurança',`<g transform="translate(0,60)">${pill(90,52,'DR',K.blue,'#fff',28)}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('hr', box(880,460,'a conta das horas',`${T(0,-60,56,'HORAS = VOLUME ÷ VAZÃO',{c:'r9',fill:K.blue})}${T(0,30,36,'volume: m³ da piscina',{c:'r9',fill:K.navy})}${T(0,90,36,'vazão: m³/h, no manual da bomba',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'30 m³ ÷ 6 m³/h = 5 h por dia')}`+sub('c1',0,0,`${T(0,-95,44,'~500 W × 5 h × 30 ≈ 75 kWh',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,48,'≈ R$ 68 contra R$ 324',{c:'r9',fill:K.navy})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,56,'−R$ 250/mês',{c:'r9',fill:'#22A55A'})}${T(0,185,40,'água igualmente LIMPA',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('sg', box(880,460,'segurança na piscina',`<g transform="translate(-230,0) scale(.9)">${poolP()}</g>${T(-230,-100,40,'12 V',{c:'r9',fill:K.orange})}${T(200,-50,38,'só equipamento',{c:'r9',fill:K.navy})}${T(200,10,40,'PRÓPRIO',{c:'r9',fill:K.blue})}${T(200,80,36,'luz em 12 V',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'filtre pelo VOLUME',{c:'r9',fill:K.blue})}${T(0,10,48,'NÃO PELO DIA INTEIRO',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(380,80,'e DR sempre',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-280,10) scale(.75)">${pumpPi()}</g>${T(-130,-60,38,'VOLUME ÷ VAZÃO',{a:'start',c:'r9',fill:K.blue})}${T(-130,0,38,'timer e DR',{a:'start',c:'r9',fill:K.navy})}${T(-130,60,38,'−R$ 250/mês',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
