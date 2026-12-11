/* EletriK - Cerca elétrica */
const muro = () => `<rect x="-200" y="-40" width="400" height="140" fill="#D9C7A8" class="ol"/>${[-200,-120,-40,40,120,200].map(x=>`<path d="M${x},-40 V-130" stroke="#5A6275" stroke-width="8"/>`).join('')}${[-110,-90,-70].map(y=>`<path d="M-200,${y} H200" stroke="#9AA3B5" stroke-width="3"/>`).join('')}`;
const cent = () => `<rect x="-70" y="-60" width="140" height="120" rx="12" fill="#3A4152" class="ol"/><rect x="-50" y="-40" width="60" height="30" rx="4" fill="#1E2433"/><circle cx="35" cy="-25" r="10" fill="#22A55A"/>${T(0,35,20,'CENTRAL',{c:'r9',fill:'#fff'})}`;
const sign = () => `<rect x="-60" y="-40" width="120" height="80" rx="8" fill="#FFD84D" class="ol"/><path d="M-6,-28 L-20,4 H0 L-10,30 L18,-6 H0 L8,-28 Z" fill="${K.navy}"/>`;
const pulse = () => `<path d="M-160,40 H-120 V-50 H-112 V40 H-30 V-50 H-22 V40 H60 V-50 H68 V40 H150 V-50 H158 V40 H180" stroke="${K.orange}" stroke-width="6" fill="none"/>`;
const flatW = () => `<path d="M-160,-30 C-130,-70 -100,-70 -70,-30 S-10,10 20,-30 S80,-70 110,-30 S160,10 180,-30" stroke="#E0301E" stroke-width="6" fill="none"/>`;
const IT=[['central CERTIFICADA (nunca direto na rede)',`<g transform="scale(.32)">${cent()}</g>`],['ATERRAMENTO próprio com hastes',`<path d="M0,-26 V0 M-26,0 H26 M-16,10 H16 M-6,20 H6" stroke="${K.navy}" stroke-width="6" stroke-linecap="round"/>`],['placas de AVISO visíveis',`<g transform="scale(.38)">${sign()}</g>`],['ALTURA conforme a lei, longe da calçada',T(0,12,26,'↕',{c:'r9',fill:K.blue})]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'CERCA ELÉTRICA') + T(540,495,84,'ASSUSTA OU MATA?') +
    T(540,640,100,'DEPENDE!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,60) scale(1)">${muro()}</g><g transform="translate(-130,-150) scale(.8)">${sign()}</g><g transform="translate(140,-150) scale(.8)">${sparkIcon()}</g>`)}</g>` + kikoCover() + coverBanner('CERCA ELÉTRICA'),
  titles: [[0,2,'Cerca: assusta ou mata?','mata'],[3,4,'Mas atenção!','atenção'],[5,5,'Direto na tomada','tomada'],[6,6,'Fica até o final!','final'],[7,7,'A central','central'],
    [8,11,'A conta do pulso','pulso'],[12,16,'Instalação correta','correta'],[17,17,'Quanto gasta?','gasta'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[11,11]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(0,60) scale(1)">${muro()}</g><g transform="translate(160,-110) scale(.6)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Liga direto','na tomada!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'mais forte?',K.navy,'#fff',42), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pl', box(880,460,'cerca de verdade',`<g transform="translate(-260,-20) scale(1.2)">${cent()}</g><g transform="translate(150,-50) scale(1.1)">${pulse()}</g>${T(150,60,36,'pulsos CURTOS',{c:'r9',fill:K.orange})}${T(150,110,36,'energia LIMITADA',{c:'r9',fill:K.blue})}${T(0,180,34,'assusta, mas dá tempo de soltar',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('dt', box(440,440,'direto na tomada',`<g transform="translate(0,-60) scale(.9)">${flatW()}</g>${T(0,40,36,'corrente NÃO PARA',{c:'r9',fill:'#E0301E'})}${T(0,100,36,'o músculo TRAVA',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O pulso',`<g transform="translate(0,45) scale(.35)">${pulse()}</g>`],['2','Instalação',`<g transform="translate(0,45) scale(.6)">${sign()}</g>`],['3','O gasto',T(0,70,60,'R$',{c:'r9',fill:K.blue})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cn', box(880,460,'a central',`<g transform="translate(-300,0) scale(.6)">${plugIcon()}</g><path d="M-240,0 H-170" stroke="${K.orange}" stroke-width="10"/><g transform="translate(-70,0) scale(1.1)">${cent()}</g><path d="M30,0 H90" stroke="${K.orange}" stroke-width="10"/><g transform="translate(260,20) scale(.8)">${pulse()}</g>${T(0,170,34,'~1 pulso de alta tensão por segundo',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,48,'pulso: ~8.000 V',{c:'r9',fill:K.orange})}`+sub('c1',0,0,`${T(0,-105,38,'dura < 1 milésimo de segundo',{c:'r9',fill:K.navy})}${T(0,-55,38,'energia limitada pela norma',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`<rect x="-400" y="-20" width="800" height="4" fill="#E8ECF5"/>${T(0,50,44,'tomada: 127 V SEM PARAR',{c:'r9',fill:'#E0301E'})}${T(0,105,38,'> 100 mA no corpo (pele molhada)',{c:'r9',fill:K.navy})}`)+sub('c3',0,0,`${T(0,185,46,'sem pausa = MATA',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,29,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('gs', box(880,460,'quanto gasta?',`<g transform="translate(-250,0) scale(1.3)">${cent()}</g>${T(150,-60,48,'~5 W',{c:'r9',fill:K.blue})}${T(150,10,40,'≈ 3,6 kWh/mês',{c:'r9',fill:K.navy})}${T(150,90,56,'≈ R$ 3',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'cerca elétrica é pra')}${T(0,10,60,'ASSUSTAR',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(460,80,'central certificada',K.orange,'#fff',34))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`${T(-200,-40,44,'pulso curto',{c:'r9',fill:K.navy})}${T(-200,30,52,'AFASTA',{c:'r9',fill:'#22A55A'})}${T(200,-40,44,'tomada direto',{c:'r9',fill:K.navy})}${T(200,30,52,'MATA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
