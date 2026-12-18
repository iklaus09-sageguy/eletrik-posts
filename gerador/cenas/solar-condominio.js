/* EletriK - Solar em condomínio */
const bldg = (pv=true) => `<rect x="-90" y="-130" width="180" height="260" fill="#E8ECF5" class="ol"/>${[-95,-45,5,55].map(y=>[-55,-15,25].map(x=>`<rect x="${x}" y="${y}" width="28" height="30" fill="#BFE3FF" class="ol" style="stroke-width:2"/>`).join('')).join('')}<rect x="-20" y="95" width="40" height="35" fill="${K.navy}"/>${pv?[-70,-20,30].map(x=>`<rect x="${x}" y="-155" width="42" height="20" fill="${K.blue}" class="ol" style="stroke-width:2" transform="skewX(-12)"/>`).join(''):''}`;
const pvC = () => `<g transform="skewX(-12)"><rect x="-100" y="-60" width="200" height="120" rx="8" fill="${K.blue}" class="ol"/>${[-50,0,50].map(x=>`<path d="M${x},-54 V54" stroke="#7FA2FF" stroke-width="3"/>`).join('')}<path d="M-94,0 H94" stroke="#7FA2FF" stroke-width="3"/></g>`;
const liftC = () => `<rect x="-50" y="-70" width="100" height="140" rx="8" fill="#C9CED9" class="ol"/><path d="M0,-70 V70" stroke="#9AA3B5" stroke-width="5"/>`;
const doc = () => `<rect x="-45" y="-60" width="90" height="120" rx="8" fill="#fff" class="ol"/>${[-35,-15,5,25].map(y=>`<path d="M-28,${y} H28" stroke="#9AA3B5" stroke-width="5"/>`).join('')}`;
const IT=[['aprovar em ASSEMBLEIA (quórum)',`<g transform="scale(.35)">${doc()}</g>`],['LAUDO da estrutura',`<g transform="scale(.22)">${bldg(false)}</g>`],['empresa habilitada, com ART',`<g transform="scale(.45)">${helmetIcon()}</g>`],['GARANTIA, manutenção e seguro',T(0,12,30,'✓',{c:'r9',fill:'#22A55A'})]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'SOLAR NO PRÉDIO') + T(540,495,84,'DÁ CERTO?') +
    T(540,640,100,'DÁ, MAS...',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-40,30) scale(1.1)">${bldg()}</g><g transform="translate(150,-100) scale(.5)">${pvC()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR NO PRÉDIO'),
  titles: [[0,2,'Zera todo mundo?','todo'],[3,4,'Mas atenção!','atenção'],[5,5,'Não cabe','cabe'],[6,6,'Fica até o final!','final'],[7,7,'Áreas comuns','comuns'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Só pro seu apto?','apto'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-40,40) scale(1.1)">${bldg()}</g><g transform="translate(160,-120) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Zera a conta','de todos os aptos!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'de todos?',K.navy,'#fff',44), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('tp', box(880,460,'telhado × consumo',`<g transform="translate(-270,30) scale(.9)">${bldg()}</g>${T(120,-60,40,'40 apartamentos',{c:'r9',fill:K.navy})}${T(120,0,48,'≈ 8.000 kWh/mês',{c:'r9',fill:K.orange})}${T(120,80,36,'telhado PEQUENO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('nc', box(440,440,'precisaria de',`${T(0,-30,70,'≈ 130',{c:'r9',fill:K.blue})}${T(0,30,40,'placas',{c:'r9',fill:K.navy})}${T(0,120,32,'em geral NÃO CABE',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Por onde',`<g transform="translate(0,50) scale(.25)">${bldg()}</g>`],['2','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['3','Cuidados',`<g transform="translate(0,45) scale(.4)">${doc()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('ac', box(880,460,'áreas comuns',`<g transform="translate(-280,10) scale(.8)">${liftC()}</g>${T(-280,120,30,'elevador',{c:'r9',fill:K.navy})}<g transform="translate(-100,10) scale(.6)">${showerIcon()}</g>${T(-100,120,30,'bombas',{c:'r9',fill:K.navy})}${T(80,20,60,'💡',{c:'r9'})}${T(80,120,30,'luz',{c:'r9',fill:K.navy})}${T(270,0,34,'a conta que',{c:'r9',fill:K.blue})}${T(270,45,34,'todos dividem',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'áreas comuns ≈ 3.000 kWh ≈ R$ 2.700/mês')}`+sub('c1',0,0,`${T(0,-95,44,'25 kWp (≈ 45 placas) ≈ 2.700 kWh',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`${T(0,-15,44,'≈ R$ 100 mil ÷ 40 ≈ R$ 2.500/apto',{c:'r9',fill:K.orange})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,120,46,'condomínio −R$ 60/mês',{c:'r9',fill:'#22A55A'})}${T(0,180,40,'paga em 3 a 4 anos',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('gr', box(880,460,'só pro seu apto?',`<g transform="translate(-280,20) scale(.7)">${bldg(false)}</g><path d="M-190,20 H-20" stroke="${K.orange}" stroke-width="8" stroke-dasharray="14 10"/><g transform="translate(60,20) scale(.6)">${pvC()}</g>${T(260,-20,40,'geração',{c:'r9',fill:K.navy})}${T(260,30,44,'REMOTA',{c:'r9',fill:K.blue})}${T(0,170,32,'placas em outro lugar, créditos no seu apto',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'no prédio, o solar começa pelas')}${T(0,10,64,'ÁREAS COMUNS',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,460,null,`<g transform="translate(-270,30) scale(.8)">${bldg()}</g>${T(-140,-30,38,'não zera a de todos,',{a:'start',c:'r9',fill:K.navy})}${T(-140,50,38,'mas baixa o CONDOMÍNIO',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
