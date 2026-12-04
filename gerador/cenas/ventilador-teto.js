/* EletriK - Ventilador de teto */
const fan = (id='f', rot=0) => `<rect x="-8" y="-160" width="16" height="90" fill="#9AA3BD" class="ol" style="stroke-width:4"/><rect x="-40" y="-176" width="80" height="22" rx="8" fill="#E8ECF5" class="ol" style="stroke-width:4"/><g id="${id}_bl" transform="rotate(${rot})">${[-1,1].map(d=>`<path d="M0,-60 Q${d*120},-90 ${d*200},-62 L${d*200},-48 Q${d*120},-44 0,-44 Z" fill="#C9A27A" class="ol" style="stroke-width:5"/>`).join('')}</g><ellipse cx="0" cy="-50" rx="48" ry="30" fill="#fff" class="ol"/><ellipse cx="0" cy="-12" rx="34" ry="18" fill="#FFF3B8" class="ol" style="stroke-width:4"/>`;
const ceil = () => `<rect x="-260" y="-210" width="520" height="34" fill="#9AA3BD" class="ol" style="stroke-width:4"/>`;
const caixa = () => `<path d="M-50,-30 L-25,-50 H25 L50,-30 V20 H-50 Z" fill="#FFD84D" class="ol" style="stroke-width:5"/>`;
const capac = () => `<rect x="-40" y="-55" width="80" height="110" rx="16" fill="#3A4152" class="ol"/>${T(0,10,26,'µF',{c:'r9',fill:'#FFD84D'})}<path d="M-14,-55 V-80 M14,-55 V-80" stroke="${K.navy}" stroke-width="6"/>`;
const rotArrow = (cw) => `<path d="M-90,0 A90,40 0 1 ${cw?1:0} 90,0" fill="none" stroke="${K.orange}" stroke-width="10"/><path d="M${cw?78:-102},-6 l24,12 l-6,-26 Z" fill="${K.orange}" transform="${cw?'translate(12,0)':'translate(-12,0)'}"/>`;
const CU=[['fixa na LAJE / estrutura',`<g transform="scale(.36)">${caixa()}</g>`],['pás a ≥ 2,30 m do piso',T(0,12,34,'↕',{c:'r9',fill:K.blue})],['disjuntor off · fase no interruptor',`<g transform="scale(.42)">${breakerIcon('cu2')}</g>`],['pás balanceadas',`<g transform="scale(.42)">${alertIcon()}</g>`],['devagar ou zumbindo: capacitor',`<g transform="scale(.42)">${capac()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'VENTILADOR') + T(540,495,84,'DE TETO') +
    T(540,640,100,'NA CAIXA DA LUZ?',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(520,460,null,`<g transform="translate(0,110) scale(1.05)">${ceil()}${fan('cv')}</g><g transform="translate(170,120) scale(.8)">${bigQ()}</g>`)}</g>` + kikoCover() + coverBanner('VENTILADOR DE TETO'),
  titles: [[0,2,'Ventilador de teto','teto'],[3,4,'Mas atenção!','atenção'],[5,5,'Acidente sério','sério'],[6,6,'Fica até o final!','final'],[7,7,'Quanto gasta','gasta'],
    [8,10,'Vamos fazer uma conta','conta'],[11,16,'5 cuidados','cuidados'],[17,18,'Truque de inverno','inverno'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[7,7],[8,8],[11,11],[19,19]], worry: [[5,5]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('vA', box(520,460,null,`<g transform="translate(0,120) scale(1.1)">${ceil()}${fan('va')}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Pendura na caixa','da luz e liga!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'fácil?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('peso', box(880,460,null,`<g transform="translate(-220,40) scale(1.6)">${caixa()}</g>${T(-220,150,34,'caixinha de plástico',{c:'r9',fill:'#E0301E'})}${T(20,-60,46,'ele PESA,',{a:'start'})}${T(20,10,46,'gira e VIBRA',{a:'start',c:'r9',fill:K.orange})}${T(20,90,36,'a caixa não segura',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('ac', box(440,440,'acidente sério',`<g transform="translate(0,10) scale(1.3)">${alertIcon()}</g>`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Consumo',T(0,70,100,'W',{c:'r9',fill:K.blue})],['2','5 cuidados',T(0,70,110,'5',{c:'r9',fill:K.orange})],['3','Truque',`<g transform="translate(0,55) scale(.5)">${rotArrow(true)}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('pou', box(880,460,'gasta pouco',`<g transform="translate(-220,110) scale(.85)">${fan('pf')}</g>${T(20,-40,44,'comum: ~100 W',{a:'start',c:'r9',fill:K.blue})}${T(20,40,40,'motor moderno:',{a:'start'})}${T(20,100,40,'menos da metade',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(860,440,null,`${T(0,-110,46,'100 W × 8 h × 30 dias')}`+sub('kw',0,0,`${T(0,0,76,'~24 kWh/mês',{c:'r9',fill:K.blue})}${T(0,100,72,'≈ R$ 22',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:620, in:s(8), out:s(10), subs:[['kw',s(9)]]});
    el('amp', box(860,420,null,`<g transform="translate(-260,0) scale(1.2)">${breakerIcon('am')}</g>${T(-120,-40,44,'127 V: < 1 A',{a:'start',c:'r9',fill:K.blue})}${T(-120,30,40,'cabe no circuito',{a:'start'})}${T(-120,90,40,'de iluminação',{a:'start'})}`), {x:540,y:620, in:s(10), out:s(11)});
    el('cui', box(900,580,null,CU.map(([l,ic],i)=>sub('cu'+i,0,-220+i*110,`<rect x="-420" y="-46" width="840" height="92" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-280,0)">${ic}</g>${T(-220,13,34,l,{a:'start'})}`)).join('')), {x:540,y:630, in:s(11,.3), out:s(17), subs:CU.map((g,i)=>['cu'+i,s(12+i)])});
    el('ver', card('vC','verão', `<g transform="translate(0,50) scale(.75)">${fan('vv')}</g><g transform="translate(0,-110) scale(.7)">${rotArrow(false)}</g>${T(0,125,30,'ar pra BAIXO',{c:'r9',fill:K.blue})}${T(0,165,26,'anti-horário (de baixo)',{c:'r9',fill:K.navy})}`), {x:290,y:640, in:s(17), out:s(19)});
    el('inv', card('iC','inverno', `<g transform="translate(0,50) scale(.75)">${fan('vi')}</g><g transform="translate(0,-110) scale(.7)">${rotArrow(true)}</g>${T(0,125,30,'ar pra CIMA',{c:'r9',fill:K.orange})}${T(0,165,26,'espalha o ar quente',{c:'r9',fill:K.navy})}`), {x:790,y:640, in:s(18), out:s(19)});
    el('rule', box(880,440,null,`${T(0,-80,46,'ventilador de teto é preso na')}${T(0,10,80,'ESTRUTURA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(500,80,'não na caixinha da luz',K.orange,'#fff',36))), {x:540,y:620, in:s(19), out:s(20), subs:[['rr',s(19,.6)]]});
    el('resumo', box(880,480,null,`<g transform="translate(0,40) scale(.8)">${fan('rs')}</g>${T(-220,120,44,'gasta POUCO',{c:'r9',fill:'#22A55A'})}${T(220,120,44,'fixação FIRME',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => { ['va','pf','vv','vi','rs'].forEach(k=>{const g=$(k+'_bl'); if(g) g.setAttribute('transform',`scale(${(0.4+0.6*Math.abs(Math.cos(t*6))).toFixed(3)},1)`);}); },
});
