/* EletriK - Pressurizador de água */
const pumpP = () => `<path d="M-150,-10 H-90 M90,-10 H150" stroke="#9AA3B5" stroke-width="18"/><rect x="-90" y="-60" width="130" height="110" rx="22" fill="${K.blue}" class="ol"/><rect x="40" y="-45" width="50" height="80" rx="8" fill="#9AA3B5" class="ol"/><circle cx="-25" cy="-80" r="26" fill="#fff" class="ol" style="stroke-width:4"/><path d="M-25,-80 L-10,-92" stroke="#E0301E" stroke-width="5" stroke-linecap="round"/>${[-55,-25,5].map(x=>`<path d="M${x},-35 V25" stroke="#7FA2FF" stroke-width="5"/>`).join('')}`;
const tapP = () => `<path d="M-60,-40 H20 Q40,-40 40,-20 V0" stroke="#9AA3B5" stroke-width="22" fill="none" stroke-linecap="round"/><rect x="-30" y="-70" width="20" height="30" rx="4" fill="${K.navy}"/><g transform="translate(40,45) scale(.4)">${dropIcon()}</g>`;
const moonP = () => `<path d="M10,-40 A40,40 0 1,0 40,20 A32,32 0 1,1 10,-40 Z" fill="#FFD46B" class="ol" style="stroke-width:4"/>`;
const IT=[['tomada com TERRA e DR',`<g transform="scale(.45)">${plugIcon()}</g>`],['lugar SECO e ventilado',T(0,12,30,'☂',{c:'r9',fill:K.blue})],['chuveiro: PRESSÃO MÁXIMA',`<g transform="translate(5,8) scale(.35)">${showerIcon()}</g>`],['caixa VAZIA estraga a bomba',`<g transform="scale(.3)">${pumpP()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PRESSURIZADOR') + T(540,495,84,'GASTA MUITO?') +
    T(540,640,100,'R$ 7/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,30) scale(1.2)">${pumpP()}</g>`)}</g>` + kikoCover() + coverBanner('PRESSURIZADOR'),
  titles: [[0,2,'Gasta uma fortuna?','fortuna'],[3,4,'Mas atenção!','atenção'],[5,5,'Liga sozinho?','sozinho'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Liga de madrugada?','madrugada'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-10,40) scale(1.1)">${pumpP()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Pressurizador gasta','uma fortuna de luz!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ab', box(880,460,'só liga com a água aberta',`<g transform="translate(-300,0) scale(1.1)">${tapP()}</g><g transform="translate(-60,20) scale(.8)">${pumpP()}</g>${T(250,-40,38,'abriu: LIGA',{c:'r9',fill:'#22A55A'})}${T(250,20,38,'fechou:',{c:'r9',fill:K.navy})}${T(250,75,40,'DESLIGA',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('ls', box(440,440,'liga sozinho?',`<g transform="translate(0,-60) scale(.8)">${pumpP()}</g>${T(0,60,40,'VAZAMENTO',{c:'r9',fill:'#E0301E'})}${T(0,120,32,'gasta água e luz',{c:'r9',fill:K.navy})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quanto gasta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','A ligação',`<g transform="translate(0,35) scale(.5)">${plugIcon()}</g>`],['3','Cuidados',`<g transform="translate(0,60) scale(.4)">${dropIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fn', box(880,460,'como funciona',`<g transform="translate(-210,30) scale(1.2)">${pumpP()}</g>${T(-210,150,28,'sensor de pressão',{c:'r9',fill:'#E0301E'})}${T(210,-40,38,'abriu a água:',{c:'r9',fill:K.navy})}${T(210,15,38,'a PRESSÃO CAI',{c:'r9',fill:K.blue})}${T(210,85,38,'liga a BOMBA',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'pressurizador ≈ 250 W')}`+sub('c1',0,0,`${T(0,-95,46,'~1 h/dia × 30 ≈ 7,5 kWh',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,56,'≈ R$ 7/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'com VAZAMENTO:',{c:'r9',fill:K.navy})}${T(0,185,48,'> R$ 50/mês',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('md', box(880,460,'liga de madrugada?',`<g transform="translate(-300,-80)">${moonP()}</g><g transform="translate(-200,60) scale(.9)">${pumpP()}</g>${T(200,-50,40,'procure',{c:'r9',fill:K.navy})}${T(200,10,44,'VAZAMENTO',{c:'r9',fill:'#E0301E'})}${T(200,80,32,'descarga, boia, cano',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'pressurizador gasta POUCO',{c:'r9',fill:'#22A55A'})}${T(0,10,46,'LIGA SOZINHO = VAZAMENTO',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(380,80,'ouvido atento',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(.85)">${pumpP()}</g>${T(-110,-60,38,'~R$ 7/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-110,0,38,'terra e DR',{a:'start',c:'r9',fill:K.blue})}${T(-110,60,34,'liga sozinho? VAZAMENTO',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
