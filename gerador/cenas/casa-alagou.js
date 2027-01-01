/* EletriK - Casa alagou */
const roomA = (lvl=60) => `<rect x="-140" y="-100" width="280" height="200" rx="8" fill="#fff" class="ol"/><rect x="-136" y="${96-lvl}" width="272" height="${lvl}" rx="4" fill="#6FA8FF" opacity=".75"/><path d="M-136,${96-lvl} q34,-10 68,0 t68,0 t68,0 t68,0" stroke="#3A8DFF" stroke-width="5" fill="none"/><g transform="translate(-80,50) scale(.35)">${outletIcon()}</g>`;
const IT=[['DESLIGA o geral, se você está no SECO',`<g transform="scale(.3)">${breakerIcon()}</g>`],['quadro MOLHADO: DISTRIBUIDORA',T(0,10,20,'tel',{c:'r9',fill:K.blue})],['TIRA da tomada, seca ~2 DIAS',T(0,10,22,'48h',{c:'r9',fill:K.orange})],['ELETRICISTA mede a isolação',`<g transform="scale(.35)">${helmetIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'CASA ALAGOU') + T(540,495,84,'E A ELÉTRICA?') +
    T(540,640,100,'NÃO LIGA NA HORA',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,10) scale(1.2)">${roomA(80)}</g>`)}</g>` + kikoCover() + coverBanner('CHUVA'),
  titles: [[0,2,'Já secou?','secou'],[3,4,'Mas atenção!','atenção'],[5,5,'Energia ligada','ligada'],[6,6,'Fica até o final!','final'],[7,7,'Água conduz','conduz'],
    [8,11,'A conta','conta'],[12,16,'4 passos','passos'],[17,17,'Nunca na água','água'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,30) scale(1.3)">${roomA(20)}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('A água baixou,','liga tudo!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('dt', box(880,460,'por dentro',`<g transform="translate(-250,20) scale(1.6)">${outletIcon()}</g>${T(170,-50,38,'por fora: SECO',{c:'r9',fill:'#22A55A'})}${T(170,15,36,'dentro: ÁGUA e barro',{c:'r9',fill:K.orange})}${T(170,80,38,'CURTO e CHOQUE',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('el', box(440,440,'energia ligada',`<g transform="translate(0,-30) scale(.9)">${roomA(80)}</g>${T(0,120,30,'cômodo alagado',{c:'r9',fill:K.navy})}${T(0,160,32,'PERIGO',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Antes',`<path d="M0,40 V90 M-18,72 L0,92 L18,72" stroke="${K.blue}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`],['2','Durante',`<g transform="translate(0,58) scale(.3)">${roomA(60)}</g>`],['3','Depois',T(0,72,48,'✓',{c:'r9',fill:'#22A55A'})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cd', box(880,460,'água conduz',`<g transform="translate(-250,20) scale(.9)">${roomA(70)}</g>${T(170,-50,38,'água suja CONDUZ',{c:'r9',fill:K.navy})}${T(170,15,36,'tomada na água:',{c:'r9',fill:K.blue})}${T(170,80,38,'cômodo ENERGIZADO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'tomada baixa: ~30 cm do chão')}`+sub('c1',0,0,`${T(0,-95,44,'30 cm de água já COBREM',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,42,'revisão ~R$ 300 · geladeira ~R$ 3 mil',{c:'r9',fill:K.blue})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'ESPERAR e REVISAR',{c:'r9',fill:'#22A55A'})}${T(0,185,44,'sai muito mais BARATO',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('nn', box(880,460,'nunca na água',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'NUNCA anda na água',{c:'r9',fill:'#E0301E'})}${T(170,15,36,'com energia LIGADA',{c:'r9',fill:K.navy})}${T(170,80,36,'aparelho se COMPRA',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'água subiu: DESLIGA',{c:'r9',fill:'#E0301E'})}${T(0,10,46,'BAIXOU: SÓ COM REVISÃO',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'seca ~2 dias',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,20) scale(.7)">${roomA(60)}</g>${T(-120,-60,36,'30 cm cobrem a tomada',{a:'start',c:'r9',fill:'#E0301E'})}${T(-120,0,36,'quadro: DISTRIBUIDORA',{a:'start',c:'r9',fill:K.navy})}${T(-120,60,36,'seca e REVISA',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
