/* EletriK - Solar na casa de praia */
const houseP = (c='#fff',pv=true) => `<path d="M-90,-10 L0,-90 L90,-10" fill="${K.orange}" class="ol"/><rect x="-75" y="-12" width="150" height="100" rx="6" fill="${c}" class="ol"/><rect x="-18" y="30" width="36" height="58" rx="4" fill="${K.navy}"/>${pv?`<g transform="translate(-30,-52) rotate(-42)"><rect x="-26" y="-12" width="52" height="24" rx="3" fill="${K.blue}" stroke="#7FA2FF" stroke-width="3"/></g>`:''}`;
const sunP = () => `<circle r="26" fill="#FFC21A" class="ol" style="stroke-width:4"/>`;
const waveP = () => `<path d="M-100,0 q25,-18 50,0 t50,0 t50,0 t50,0" stroke="#3A8DFF" stroke-width="8" fill="none" stroke-linecap="round"/>`;
const arrP = () => `<path d="M-60,0 H50" stroke="#22A55A" stroke-width="10" stroke-linecap="round"/><path d="M35,-18 L60,0 L35,18" fill="none" stroke="#22A55A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
const pair = () => `<g transform="translate(-150,0)">${houseP('#FFF3D6')}</g><g transform="translate(-150,110)">${waveP()}</g><g transform="translate(150,0)">${houseP('#fff',false)}</g><g transform="translate(0,10)">${arrP()}</g>`;
const IT=[['ALUMÍNIO e INOX: maresia',`<g transform="scale(.3)">${waveP()}</g>`],['inversor PROTEGIDO e coberto',`<rect x="-14" y="-18" width="28" height="36" rx="5" fill="#fff" class="ol" style="stroke-width:4"/>`],['lava com ÁGUA DOCE',`<g transform="scale(.3)">${dropIcon()}</g>`],['confere no APLICATIVO',`<rect x="-12" y="-20" width="24" height="40" rx="5" fill="${K.navy}"/>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'SOLAR NA') + T(540,495,84,'CASA DE PRAIA?') +
    T(540,640,100,'CRÉDITO P/ CASA',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="scale(.75)">${pair()}</g><g transform="translate(-160,-150)">${sunP()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR'),
  titles: [[0,2,'Dinheiro jogado fora?','fora'],[3,4,'Mas atenção!','atenção'],[5,5,'Mesmo CPF','CPF'],[6,6,'Fica até o final!','final'],[7,7,'Autoconsumo remoto','remoto'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Desligou o geral?','geral'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,0) scale(1.3)">${houseP('#FFF3D6')}</g><g transform="translate(-20,150)">${waveP()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Casa vazia?','Dinheiro fora!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ga', box(880,460,'gera o ano inteiro',`<g transform="translate(-250,30) scale(.8)">${houseP('#FFF3D6')}</g><g transform="translate(-170,-100)">${sunP()}</g>${T(170,-50,38,'com ou sem GENTE',{c:'r9',fill:K.navy})}${T(170,15,36,'o crédito que sobra',{c:'r9',fill:K.blue})}${T(170,80,38,'vai pra sua CASA',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('cpf', box(440,440,'mesmo titular',`<g transform="translate(0,-30)"><rect x="-90" y="-60" width="180" height="110" rx="10" fill="#fff" class="ol"/>${T(0,10,44,'CPF',{c:'r9',fill:K.blue})}</g>${T(0,110,30,'mesmo CPF e',{c:'r9',fill:K.navy})}${T(0,155,30,'mesma DISTRIBUIDORA',{c:'r9',fill:K.orange})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','A maresia',`<g transform="translate(0,62) scale(.5)">${waveP()}</g>`],['3','O erro',T(0,75,60,'✕',{c:'r9',fill:'#E0301E'})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('ar', box(880,460,'autoconsumo remoto',`<g transform="translate(0,-40) scale(.85)">${pair()}</g>${T(-150,130,30,'praia 30%',{c:'r9',fill:K.orange})}${T(150,130,30,'casa 70%',{c:'r9',fill:'#22A55A'})}${T(0,185,30,'você escolhe a PORCENTAGEM',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'praia: ~100 kWh − taxa mínima = 50')}`+sub('c1',0,0,`${T(0,-95,42,'sozinha: ~R$ 45/mês, NÃO compensa',{c:'r9',fill:'#E0301E'})}`)+sub('c2',0,0,`${T(0,-15,42,'+ casa de 400 kWh ≈ 7 placas',{c:'r9',fill:K.blue})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,48,'UM sistema',{c:'r9',fill:'#22A55A'})}${T(0,185,42,'paga as DUAS contas',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('dg', box(880,460,'desligou o geral?',`<g transform="translate(-250,0) scale(.9)">${breakerIcon()}</g>${T(170,-50,36,'sem rede, o inversor',{c:'r9',fill:K.navy})}${T(170,15,42,'PARA',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'perde o MÊS inteiro',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'a placa trabalha o ano TODO',{c:'r9',fill:K.navy})}${T(0,10,48,'CRÉDITO PRA SUA CASA',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'mesmo CPF',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(.75)">${houseP('#FFF3D6')}</g>${T(-140,-75,36,'mesmo CPF',{a:'start',c:'r9',fill:K.blue})}${T(-140,-20,36,'autoconsumo remoto',{a:'start',c:'r9',fill:'#22A55A'})}${T(-140,35,36,'contra MARESIA',{a:'start',c:'r9',fill:K.navy})}${T(-140,90,36,'disjuntor LIGADO',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
