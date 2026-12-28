/* EletriK - Cobertor elétrico */
const blkB = () => `<rect x="-130" y="-70" width="260" height="140" rx="20" fill="#B49BFF" class="ol"/><path d="M-110,-40 H110 M-110,0 H110 M-110,40 H110" stroke="#FF8A3D" stroke-width="4" stroke-dasharray="14 8"/><rect x="130" y="-14" width="50" height="28" rx="8" fill="#fff" class="ol" style="stroke-width:4"/><circle cx="155" cy="0" r="6" fill="#E0301E"/>`;
const heaterB = () => `<rect x="-70" y="-90" width="140" height="180" rx="16" fill="#fff" class="ol"/>${[-50,-20,10,40].map(y=>`<rect x="-50" y="${y}" width="100" height="16" rx="8" fill="#FF6A13"/>`).join('')}`;
const IT=[['esquenta ANTES, desliga ou TIMER',`<circle r="16" fill="#fff" class="ol" style="stroke-width:4"/>`],['enrolado FROUXO, sem peso',`<g transform="scale(.18)">${blkB()}</g>`],['BEBÊ ou quem não sente: NÃO',`<g transform="scale(.35)">${alertIcon()}</g>`],['não MOLHA, lavar só se o manual deixar',`<g transform="scale(.3)">${dropIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'COBERTOR ELÉTRICO') + T(540,495,84,'GASTA MUITO?') +
    T(540,640,100,'≈ R$ 6,50/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-20,20) scale(1.1)">${blkB()}</g>`)}</g>` + kikoCover() + coverBanner('INVERNO'),
  titles: [[0,2,'Gasta igual aquecedor?','aquecedor'],[3,4,'Mas atenção!','atenção'],[5,5,'Dobrar e amassar','amassar'],[6,6,'Fica até o final!','final'],[7,7,'Por dentro','dentro'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Mancha escura','escura'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-30,20) scale(1.1)">${blkB()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Gasta igual','aquecedor!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('cp', box(880,460,'cobertor × aquecedor',`<g transform="translate(-270,30) scale(.6)">${blkB()}</g>${T(-270,-80,36,'~80 W',{c:'r9',fill:'#22A55A'})}<g transform="translate(40,30) scale(.7)">${heaterB()}</g>${T(40,-110,36,'~1.500 W',{c:'r9',fill:'#E0301E'})}${T(280,-20,30,'esquenta',{c:'r9',fill:K.navy})}${T(280,20,30,'VOCÊ',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('dd', box(440,440,'dobrar e amassar',`<g transform="translate(0,-40) scale(.8)">${blkB()}</g>${T(0,80,32,'quebra o fio de dentro',{c:'r9',fill:K.navy})}${T(0,130,32,'pode QUEIMAR',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','Quem não usa',T(0,75,60,'✕',{c:'r9',fill:'#E0301E'})],['3','Cuidados',`<g transform="translate(0,60) scale(.35)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('pd', box(880,460,'por dentro',`<g transform="translate(-230,20) scale(.9)">${blkB()}</g>${T(170,-50,36,'fio de RESISTÊNCIA',{c:'r9',fill:K.orange})}${T(170,15,36,'espalhado no tecido',{c:'r9',fill:K.navy})}${T(170,80,36,'e um CONTROLE',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'80 W × 3 h × 30 ≈ 7 kWh')}`+sub('c1',0,0,`${T(0,-95,48,'≈ R$ 6,50/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`${T(0,-15,38,'aquecedor 1.500 W ≈ 135 kWh ≈ R$ 120',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,48,'~20 vezes MENOS',{c:'r9',fill:'#22A55A'})}${T(0,185,40,'pra cama: COBERTOR',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('me', box(880,460,'mancha escura?',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'fio aparecendo, mancha',{c:'r9',fill:K.navy})}${T(170,15,38,'ou cheiro de QUEIMADO',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'para de usar na HORA',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'esquenta você gastando POUCO',{c:'r9',fill:'#22A55A'})}${T(0,10,48,'DESLIGADO AO DORMIR',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(380,80,'sem dobrar',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-250,20) scale(.7)">${blkB()}</g>${T(-80,-60,38,'~R$ 6,50/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-80,0,38,'20× menos',{a:'start',c:'r9',fill:K.blue})}${T(-80,60,38,'sem DOBRAR',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
