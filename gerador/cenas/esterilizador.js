/* EletriK - Esterilizador de mamadeira */
const sterE = (steam=true) => `<rect x="-80" y="-30" width="160" height="100" rx="18" fill="#fff" class="ol"/><path d="M-80,-30 Q0,-100 80,-30 Z" fill="#CFE3FF" class="ol"/><circle cx="50" cy="40" r="8" fill="#22A55A"/>${steam?`<path d="M-30,-80 q10,-15 0,-30 M0,-85 q10,-15 0,-30 M30,-80 q10,-15 0,-30" stroke="#9AA3B5" stroke-width="6" fill="none" stroke-linecap="round"/>`:''}`;
const botE = () => `<rect x="-24" y="-40" width="48" height="100" rx="12" fill="#fff" class="ol"/><rect x="-24" y="10" width="48" height="50" rx="10" fill="#FFF3D6"/><path d="M-14,-40 Q0,-80 14,-40" fill="${K.orange}" class="ol" style="stroke-width:4"/>`;
const IT=[['ESPERA esfriar, tampa longe do ROSTO',`<path d="M-12,-6 q6,-10 0,-20 M8,-6 q6,-10 0,-20" stroke="#9AA3B5" stroke-width="4" fill="none"/>`],['água do MANUAL (de menos: seca)',`<g transform="scale(.3)">${dropIcon()}</g>`],['CALCÁRIO sai com vinagre',`<circle r="12" fill="#E8ECF5" class="ol" style="stroke-width:3"/>`],['no FUNDO, fio LONGE da criança',`<g transform="scale(.35)">${plugIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'ESTERILIZADOR') + T(540,495,84,'DE MAMADEIRA') +
    T(540,640,100,'< R$ 10/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-80,30) scale(1.1)">${sterE()}</g><g transform="translate(130,30) scale(1.1)">${botE()}</g>`)}</g>` + kikoCover() + coverBanner('BEBÊ'),
  titles: [[0,2,'Não tem perigo?','perigo'],[3,4,'Mas atenção!','atenção'],[5,5,'Fio pendurado','pendurado'],[6,6,'Fica até o final!','final'],[7,7,'A resistência','resistência'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Teste no pulso','pulso'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,40) scale(1.3)">${sterE(false)}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('É só um potinho,','não tem perigo!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('vp', box(880,460,'vapor a 100 °C',`<g transform="translate(-250,40)">${sterE()}</g>${T(170,-50,40,'VAPOR a 100 °C',{c:'r9',fill:K.orange})}${T(170,15,36,'abrir logo depois',{c:'r9',fill:K.navy})}${T(170,80,40,'QUEIMA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('fp', box(440,440,'fio pendurado',`<g transform="translate(0,-40)">${sterE(false)}</g><path d="M60,10 Q90,80 60,120" stroke="${K.navy}" stroke-width="6" fill="none"/>${T(0,140,30,'criança PUXA o fio',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O gasto',T(0,70,60,'R$',{c:'r9',fill:'#22A55A'})],['2','A temperatura',T(0,72,48,'37°',{c:'r9',fill:K.orange})],['3','Os cuidados',`<g transform="translate(0,60) scale(.35)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('rs', box(880,460,'a resistência',`<g transform="translate(-300,40) scale(.8)">${sterE()}</g><g transform="translate(-140,30) scale(.9)">${botE()}</g>${T(170,-50,36,'RESISTÊNCIA aquece',{c:'r9',fill:K.navy})}${T(170,15,36,'esterilizador: FERVE',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'aquecedor: ~37 °C',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'600 W × 10 min × 2/dia = 0,2 kWh/dia')}`+sub('c1',0,0,`${T(0,-95,44,'mês: 6 kWh ≈ R$ 5,40',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,40,'aquecedor 200 W × 30 min ≈ R$ 2,70',{c:'r9',fill:K.orange})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'juntos: < R$ 10 por mês',{c:'r9',fill:'#22A55A'})}${T(0,185,42,'cuidado: ÁGUA QUENTE',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('tp', box(880,460,'teste no pulso',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,38,'testa no PULSO',{c:'r9',fill:K.navy})}${T(170,15,36,'micro-ondas: NÃO',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'cria pontos QUENTES',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'gasta pouco, mas é FERVENDO',{c:'r9',fill:K.orange})}${T(0,10,46,'LONGE DA CRIANÇA',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'espera esfriar',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,40) scale(.8)">${sterE(false)}</g>${T(-140,-60,36,'< R$ 10 por mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-140,0,36,'tampa longe do rosto',{a:'start',c:'r9',fill:K.navy})}${T(-140,60,36,'testa no PULSO',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
