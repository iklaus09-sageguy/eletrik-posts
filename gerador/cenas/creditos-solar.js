/* EletriK - Créditos de energia solar */
const panel = () => `<rect x="-120" y="-80" width="240" height="160" rx="10" fill="#1F3FA8" class="ol"/>${[-60,0,60].map(x=>`<path d="M${x},-80 V80" stroke="#7FA2FF" stroke-width="4"/>`).join('')}<path d="M-120,0 H120" stroke="#7FA2FF" stroke-width="4"/>`;
const casa = () => `<path d="M-110,-10 L0,-100 L110,-10 Z" fill="#C0504D" class="ol"/><rect x="-90" y="-10" width="180" height="120" fill="#FBF8F1" class="ol"/><rect x="-25" y="40" width="50" height="70" fill="${K.blue}" class="ol" style="stroke-width:4"/><g transform="translate(-20,-62) rotate(-40) scale(.28,.2)">${panel()}</g>`;
const meter = () => `<rect x="-70" y="-90" width="140" height="180" rx="16" fill="#fff" class="ol"/><rect x="-50" y="-60" width="100" height="50" rx="8" fill="#C8F0D4" class="ol" style="stroke-width:4"/>${T(0,-26,26,'⇄',{c:'r9',fill:K.navy})}<circle cx="0" cy="40" r="22" fill="#EEF1FA" class="ol" style="stroke-width:4"/>`;
const tower = () => `<path d="M-50,120 L0,-120 L50,120 M-35,60 H35 M-20,0 H20 M-60,-60 H60" stroke="${K.navy}" stroke-width="8" fill="none"/>`;
const sunI = () => `<circle r="50" fill="#FFC21A" class="ol"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M${(Math.cos(a)*68).toFixed(0)},${(Math.sin(a)*68).toFixed(0)} L${(Math.cos(a)*90).toFixed(0)},${(Math.sin(a)*90).toFixed(0)}" stroke="#FFC21A" stroke-width="10" stroke-linecap="round"/>`}).join('')}`;
const moon = () => `<path d="M30,-60 A70,70 0 1,0 30,60 A55,55 0 1,1 30,-60 Z" fill="#FFD84D" class="ol"/>`;
const piggy = () => `<ellipse cx="0" cy="0" rx="100" ry="70" fill="#FFB6C8" class="ol"/><circle cx="80" cy="-10" r="26" fill="#FF9AB3" class="ol" style="stroke-width:4"/><rect x="-25" y="-80" width="50" height="10" rx="5" fill="${K.navy}"/>${T(-10,20,40,'kWh',{c:'r9',fill:K.navy})}`;
const flow = (id,dir) => `<g id="${id}">${[0,1,2].map(i=>`<circle r="10" fill="${dir>0?K.orange:K.blue}"/>`).join('')}</g>`;
const CT=[['consumo do mês','300 kWh',K.navy],['usa direto de dia','100 kWh','#22A55A'],['injeta na rede','220 kWh',K.orange],['puxa à noite (compensa)','200 kWh',K.blue]];
VIDEO({
  cover: () => coverBase() + T(540,410,78,'A ENERGIA SOLAR') + T(540,495,78,'QUE SOBRA...') +
    T(540,640,100,'VIRA CRÉDITO!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(540,440,null,`<g transform="translate(-120,30)">${casa()}</g><g transform="translate(130,20) scale(.9)">${piggy()}</g>`)}</g>` + kikoCover() + coverBanner('COMPENSAÇÃO'),
  titles: [[0,2,'Pra onde vai a sobra?','sobra'],[3,4,'Mas atenção!','atenção'],[5,5,'Tem validade','validade'],[6,6,'Fica até o final!','final'],[7,8,'Como funciona','funciona'],
    [9,12,'Vamos fazer uma conta','conta'],[13,14,'Validade e destino','Validade'],[15,19,'O que nunca zera','nunca'],[20,20,'Regra de ouro','ouro'],[21,21,'Resumindo',''],[22,23,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 22,
  point: [[3,3],[6,6],[9,9],[13,13],[20,20]], worry: [[15,15],[18,18]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('cA', box(560,440,null,`<g transform="translate(-130,40) scale(1.1)">${casa()}</g><g transform="translate(150,-60) scale(.8)">${sunI()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('A sobra se perde,','gasta tudo de dia!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'lógico?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('cred', box(880,440,'a sobra vai pra rede',`<g transform="translate(-280,20) scale(.8)">${casa()}</g><path d="M-170,0 H-60" stroke="${K.orange}" stroke-width="10" marker-end=""/><path d="M-80,-20 L-55,0 L-80,20" stroke="${K.orange}" stroke-width="10" fill="none"/><g transform="translate(20,0) scale(.6)">${tower()}</g>${T(110,-10,48,'e vira',{a:'start'})}${T(110,70,60,'CRÉDITO',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('val', box(440,460,'tem validade',`<g transform="translate(0,30) scale(1.1)">${piggy()}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('valQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','Como compensa',`<g transform="translate(0,40) scale(.5)">${meter()}</g>`],['2','A conta',T(0,60,120,'÷',{c:'r9',fill:K.blue})],['3','O que não zera',`<g transform="translate(0,40) scale(.7)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('dia', box(900,460,null,`<g transform="translate(-320,-80) scale(.6)">${sunI()}</g><g transform="translate(-180,40)">${casa()}</g><g transform="translate(60,40) scale(.8)">${meter()}</g><g transform="translate(300,20) scale(.7)">${tower()}</g>
      <path d="M140,10 H230" stroke="${K.orange}" stroke-width="8" stroke-dasharray="14 10"/>${T(185,-10,24,'sobra',{c:'r9',fill:K.orange})}`+sub('noite',0,0,`<path d="M230,90 H140" stroke="${K.blue}" stroke-width="8" stroke-dasharray="14 10"/>${T(185,120,24,'noite',{c:'r9',fill:K.blue})}<g transform="translate(320,-150) scale(.5)">${moon()}</g>`)+`${T(0,190,30,'usa direto: nem passa no medidor',{c:'r8',fill:'#22A55A'})}`), {x:540,y:640, in:s(7), out:s(9), subs:[['noite',s(8,.3)]]});
    el('ct', box(900,540,'casa de 300 kWh · gera 320',CT.map(([l,v,c],i)=>sub('ct'+i,0,-165+i*115,`<rect x="-410" y="-48" width="820" height="96" rx="22" fill="#EEF1FA"/>${T(-370,14,40,l,{a:'start'})}${T(380,18,50,v,{a:'end',c:'r9',fill:c})}`)).join('')), {x:540,y:630, in:s(9), out:s(13), subs:[['ct0',s(9,.2)],['ct1',s(10,.1)],['ct2',s(10,.55)],['ct3',s(11,.1)]]});
    el('sobra', starBadge('+20','kWh de crédito'), {x:200,y:960,s:.85,r:-8, in:s(12), out:s(13), sfx:'ding'});
    el('v60', box(880,420,'créditos valem',`<g transform="translate(-260,0) scale(.9)">${piggy()}</g>${T(-110,-10,96,'60 meses',{a:'start',c:'r9',fill:K.blue})}${T(-110,70,48,'= 5 anos',{a:'start'})}`), {x:540,y:620, in:s(13), out:s(14)});
    el('outro', box(880,420,'outro imóvel?',`<g transform="translate(-280,20) scale(.7)">${casa()}</g>${T(-150,20,60,'→',{c:'r9',fill:K.orange})}<g transform="translate(-30,20) scale(.7)">${casa()}</g>${T(110,-10,40,'mesmo titular,',{a:'start'})}${T(110,50,40,'mesma',{a:'start'})}${T(110,100,40,'distribuidora',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(14), out:s(15)});
    el('e0', row(1,'Custo mínimo','ou parcela da rede',T(0,16,40,'R$',{c:'r9',fill:K.orange})), {x:540,y:450, in:s(16), out:s(19)});
    el('e1', row(2,'Iluminação pública','vem na conta',`<g transform="scale(.5)">${alertIcon()}</g>`), {x:540,y:620, in:s(17), out:s(19)});
    el('e2', row(3,'Fio B (Lei 14.300)','cobrado aos poucos, sistemas novos',T(0,16,34,'14.300',{c:'r9',fill:K.blue})), {x:540,y:790, in:s(18), out:s(19)});
    el('simu', box(860,420,null,`${T(0,-50,48,'números de exemplo,')}${T(0,20,48,'regras variam')}`+sub('sm',0,120,pill(520,84,'peça a SIMULAÇÃO',K.orange,'#fff',40))), {x:540,y:620, in:s(19), out:s(20), subs:[['sm',s(19,.4)]]});
    el('rule', box(880,440,null,`<g transform="translate(-260,0)">${sunI()}</g>${T(-110,-20,52,'usar DE DIA',{a:'start',c:'r9',fill:K.orange})}${T(-110,60,44,'é o que mais rende',{a:'start'})}${T(-110,120,34,'máquina de lavar, ferro...',{a:'start',fill:K.blue})}`), {x:540,y:620, in:s(20), out:s(21)});
    el('resumo', box(880,480,null,`<g transform="translate(0,-110) scale(.8)">${piggy()}</g>${T(0,50,46,'a sobra vira crédito, mas')}${T(0,140,76,'NUNCA ZERA',{c:'r9',fill:K.orange})}${T(0,200,26,'valores de exemplo · peça simulação',{c:'f6',fill:'#55608A'})}`), {x:540,y:620, in:s(21), out:s(22)});
  },
  fx: (t) => {},
});
