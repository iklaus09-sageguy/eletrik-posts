/* EletriK - Solar e chuveiro elétrico */
const pvC = () => `<g transform="skewX(-12)"><rect x="-100" y="-60" width="200" height="120" rx="8" fill="${K.blue}" class="ol"/>${[-50,0,50].map(x=>`<path d="M${x},-54 V54" stroke="#7FA2FF" stroke-width="3"/>`).join('')}<path d="M-94,0 H94" stroke="#7FA2FF" stroke-width="3"/></g>`;
const sunC = () => `<circle r="40" fill="#FFC21A" class="ol"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0,-55 V-75" stroke="#FFC21A" stroke-width="8" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}`;
const moonC = () => `<path d="M20,-45 A50,50 0 1 0 20,45 A38,38 0 1 1 20,-45 Z" fill="#FFE27A" class="ol"/>`;
const meterC = () => `<rect x="-70" y="-90" width="140" height="180" rx="14" fill="#E8ECF5" class="ol"/><rect x="-50" y="-60" width="100" height="40" rx="6" fill="#1E2433"/>${T(0,-32,24,'kWh',{c:'r9',fill:'#7FD49A'})}<path d="M-30,30 H30 M-30,55 H30" stroke="#9AA3B5" stroke-width="6"/>`;
const IT=[['dimensione pelo CONSUMO (kWh)',T(0,10,26,'kWh',{c:'r9',fill:K.blue})],['banho CURTO e posição VERÃO',`<g transform="scale(.45)">${showerIcon()}</g>`],['créditos valem 5 ANOS',`<g transform="scale(.3)">${sunC()}</g>`],['chuveiro em circuito PRÓPRIO',`<g transform="scale(.35)">${breakerIcon('sc')}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'SOLAR NO BANHO') + T(540,495,84,'DÁ PRA ZERAR?') +
    T(540,640,100,'2 PLACAS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-90,-40)">${pvC()}</g><g transform="translate(130,-120) scale(.8)">${sunC()}</g><g transform="translate(110,90) scale(1.1)">${showerIcon()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR E CHUVEIRO'),
  titles: [[0,2,'Placa aguenta o chuveiro?','chuveiro'],[3,4,'Mas atenção!','atenção'],[5,5,'Banho à noite?','noite'],[6,6,'Fica até o final!','final'],[7,7,'Os créditos','créditos'],
    [8,11,'A conta','conta'],[12,16,'4 dicas','dicas'],[17,17,'Não zera de vez','zera'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-80,-40)">${pvC()}</g><g transform="translate(80,110) scale(1.1)">${showerIcon()}</g><g transform="translate(160,-110) scale(.6)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Chuveiro é potente','demais pra placa!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pe', box(880,460,'potência × energia',`${sub('p0',-210,0,`${T(0,-60,40,'POTÊNCIA',{c:'r9',fill:'#9AA3B5'})}${T(0,10,56,'5.500 W',{c:'r9',fill:'#9AA3B5'})}${T(0,80,32,'não importa',{c:'r9',fill:'#E0301E'})}`)}${sub('p1',210,0,`${T(0,-60,40,'ENERGIA',{c:'r9',fill:K.blue})}${T(0,10,56,'kWh/mês',{c:'r9',fill:K.blue})}${T(0,80,32,'é o que conta',{c:'r9',fill:'#22A55A'})}`)}`), {x:540,y:620, in:s(4), out:s(5), subs:[['p0',s(4,.1)],['p1',s(4,.5)]]});
    el('nt', box(440,440,'dia e noite',`<g transform="translate(-90,-60) scale(.9)">${sunC()}</g><g transform="translate(100,-60) scale(.9)">${moonC()}</g>${T(0,80,34,'quem liga os dois:',{c:'r9',fill:K.navy})}${T(0,135,40,'CRÉDITOS',{c:'r9',fill:'#22A55A'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Como funciona',`<g transform="translate(0,45) scale(.5)">${sunC()}</g>`],['2','Quantas placas',`<g transform="translate(0,45) scale(.35)">${pvC()}</g>`],['3','O que paga',T(0,70,60,'R$',{c:'r9',fill:K.blue})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cr', box(880,460,'os créditos',`${sub('k0',0,0,`<g transform="translate(-320,-60) scale(.6)">${sunC()}</g>${T(-250,-45,34,'DIA: sobra vira CRÉDITO',{a:'start',c:'r9',fill:'#22A55A'})}`)}${sub('k1',0,0,`<g transform="translate(-320,60) scale(.6)">${moonC()}</g>${T(-250,75,34,'NOITE: chuveiro DESCONTA',{a:'start',c:'r9',fill:K.blue})}`)}<g transform="translate(360,10) scale(.55)">${meterC()}</g>`), {x:540,y:620, in:s(7), out:s(8), subs:[['k0',s(7,.1)],['k1',s(7,.5)]]});
    el('ct', box(880,500,null,`${T(0,-170,40,'chuveiro 5.500 W × 40 min/dia ≈ 3,7 kWh')}`+sub('c1',0,0,`${T(0,-95,48,'≈ 110 kWh/mês ≈ R$ 99',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-15,42,'1 placa 550 W ≈ 60 kWh/mês',{c:'r9',fill:K.blue})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,130,58,'2 PLACAS = banho pago',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('zr', box(880,460,'não zera de vez',`<g transform="translate(-260,0) scale(1.1)">${meterC()}</g>${T(120,-40,40,'fica a TAXA MÍNIMA',{c:'r9',fill:K.navy})}${T(120,30,40,'+ parte do FIO B',{c:'r9',fill:K.orange})}${T(120,100,32,'Lei 14.300',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'a placa paga')}${T(0,10,64,'kWh, não WATT',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,460,null,`<g transform="translate(-260,0) scale(.9)">${pvC()}</g>${T(-110,-30,42,'~110 kWh/mês',{a:'start',c:'r9',fill:K.navy})}${T(-110,50,42,'= 2 placas a mais',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
