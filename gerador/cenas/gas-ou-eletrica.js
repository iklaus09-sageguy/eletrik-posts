/* EletriK - Gás ou panela elétrica */
const burner = () => `<rect x="-120" y="40" width="240" height="30" rx="6" fill="#3A4152" class="ol"/>${[-60,-30,0,30,60].map(x=>`<path d="M${x},40 q-10,-25 0,-45 q10,20 0,45" fill="#4DA8FF" opacity=".9"/>`).join('')}<path d="M-90,0 H90 V-60 Q90,-80 70,-80 H-70 Q-90,-80 -90,-60 Z" fill="#9AA3B5" class="ol"/>`;
const ecook = () => `<rect x="-80" y="-70" width="160" height="140" rx="30" fill="#E8ECF5" class="ol"/><rect x="-60" y="-100" width="120" height="40" rx="14" fill="#C9CED9" class="ol"/><rect x="-30" y="10" width="60" height="26" rx="6" fill="#1E2433"/>${T(0,30,18,'1000W',{c:'r9',fill:'#7FD49A'})}`;
const gasB = () => `<path d="M-50,-60 Q-50,-80 0,-80 Q50,-80 50,-60 V60 Q50,80 0,80 Q-50,80 -50,60 Z" fill="${K.blue}" class="ol"/><rect x="-18" y="-100" width="36" height="22" fill="#9AA3B5" class="ol" style="stroke-width:3"/><path d="M-50,-10 H50" stroke="#fff" stroke-width="6"/>`;
const lid = () => `<path d="M-60,0 Q0,-40 60,0 Z" fill="#9AA3B5" class="ol"/><rect x="-10" y="-34" width="20" height="12" rx="4" fill="${K.navy}"/>`;
const IT=[['panela de PRESSÃO elétrica',`<g transform="scale(.3)">${ecook()}</g>`],['gás: chama BAIXA, panela do TAMANHO certo',`<g transform="scale(.25)">${burner()}</g>`],['1.000 W ≈ 8 A: sem BENJAMIM',`<g transform="scale(.35)">${breakerIcon('ge')}</g>`],['use a TAMPA',`<g transform="scale(.5)">${lid()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'GÁS OU ELÉTRICA:') + T(540,495,84,'QUAL É MAIS BARATO?') +
    T(540,640,100,'ELÉTRICA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-100,30) scale(.8)">${burner()}</g><g transform="translate(120,30) scale(.9)">${ecook()}</g>`)}</g>` + kikoCover() + coverBanner('GÁS × ELÉTRICA'),
  titles: [[0,2,'Elétrica é mais cara?','cara'],[3,4,'Mas atenção!','atenção'],[5,5,'Calor fechado','fechado'],[6,6,'Fica até o final!','final'],[7,7,'Não compare só o preço','preço'],
    [8,11,'A conta do feijão','feijão'],[12,16,'4 dicas','dicas'],[17,17,'Sua tarifa','tarifa'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-100,40) scale(.8)">${burner()}</g><g transform="translate(110,40) scale(.85)">${ecook()}</g><g transform="translate(170,-140) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Elétrica é muito','mais cara que gás!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('fg', box(880,460,'no fogão',`<g transform="translate(-220,40) scale(1.3)">${burner()}</g><path d="M-360,-60 q-30,-30 -10,-70 M-80,-60 q30,-30 10,-70" stroke="#E0301E" stroke-width="8" fill="none" stroke-linecap="round"/>${T(220,-40,40,'calor ESCAPA',{c:'r9',fill:'#E0301E'})}${T(220,40,56,'só ~45%',{c:'r9',fill:K.orange})}${T(220,100,32,'chega na comida',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('pe', box(440,440,'panela elétrica',`<g transform="translate(0,-20) scale(1)">${ecook()}</g>${T(0,120,40,'~80%',{c:'r9',fill:'#22A55A'})}${T(0,165,30,'calor fechado',{c:'r9',fill:K.navy})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O feijão',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','Compensa?',T(0,70,56,'✓',{c:'r9',fill:'#22A55A'})],['3','A tomada',`<g transform="translate(0,40) scale(.35)">${breakerIcon('gt')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('pc', box(880,460,'não compare só o preço',`${sub('p0',-210,0,`<g transform="translate(0,-40) scale(.8)">${gasB()}</g>${T(0,100,34,'preço do botijão',{c:'r9',fill:'#9AA3B5'})}`)}${sub('p1',210,0,`${T(0,-40,60,'🍲',{c:'r9'})}${T(0,60,34,'calor que chega',{c:'r9',fill:K.blue})}${T(0,105,34,'na COMIDA',{c:'r9',fill:K.blue})}`)}`), {x:540,y:620, in:s(7), out:s(8), subs:[['p0',s(7,.1)],['p1',s(7,.5)]]});
    el('ct', box(880,500,null,`${T(0,-170,44,'feijão na pressão, 40 min na boca')}`+sub('c1',0,0,`${T(0,-95,46,'≈ 90 g de gás ≈ R$ 0,80',{c:'r9',fill:K.orange})}${T(0,-45,30,'(botijão 13 kg a R$ 110)',{c:'r9',fill:K.navy})}`)+sub('c2',0,0,`${T(0,30,44,'panela elétrica 1.000 W ≈ 0,5 kWh',{c:'r9',fill:K.blue})}${T(0,85,50,'≈ R$ 0,45',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="120" width="800" height="4" fill="#E8ECF5"/>${T(0,185,44,'quase METADE do preço',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('tr', box(880,460,'os preços mudam',`<g transform="translate(-250,0) scale(1)">${gasB()}</g>${T(150,-40,40,'faça a conta com',{c:'r9',fill:K.navy})}${T(150,20,40,'a SUA tarifa',{c:'r9',fill:K.blue})}${T(150,80,40,'e o SEU botijão',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'compare o calor que chega')}${T(0,10,64,'NA COMIDA',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,460,null,`<g transform="translate(-270,10) scale(1)">${ecook()}</g>${T(-130,-30,40,'a panela elétrica',{a:'start',c:'r9',fill:K.navy})}${T(-130,50,40,'pode sair MAIS BARATA',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
