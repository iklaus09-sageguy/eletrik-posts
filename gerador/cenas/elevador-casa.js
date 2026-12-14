/* EletriK - Elevador e plataforma em casa */
const lift = () => `<rect x="-80" y="-130" width="160" height="260" rx="10" fill="#C9CED9" class="ol"/><rect x="-60" y="-110" width="120" height="220" fill="#E8ECF5" class="ol" style="stroke-width:4"/><path d="M0,-110 V110" stroke="#9AA3B5" stroke-width="5"/><path d="M-20,-150 l20,-20 l20,20 Z M-20,150 l20,20 l20,-20 Z" fill="${K.orange}" class="ol" style="stroke-width:3"/>`;
const motorE = () => `<rect x="-80" y="-50" width="140" height="100" rx="24" fill="#2B6CD8" class="ol"/>${[-50,-25,0,25].map(x=>`<path d="M${x},-50 V50" stroke="#1E4FA8" stroke-width="5"/>`).join('')}<rect x="60" y="-10" width="45" height="20" rx="4" fill="#9AA3B5" class="ol" style="stroke-width:3"/>`;
const batt = () => `<rect x="-60" y="-35" width="110" height="70" rx="8" fill="#22A55A" class="ol"/><rect x="50" y="-14" width="14" height="28" fill="${K.navy}"/>${T(-5,12,34,'+',{c:'r9',fill:'#fff'})}`;
const sensorE = () => `<rect x="-20" y="-50" width="40" height="100" rx="8" fill="${K.navy}" class="ol" style="stroke-width:4"/><circle cx="0" cy="-20" r="9" fill="#FF6A13"/><path d="M25,-20 H90" stroke="#E0301E" stroke-width="5" stroke-dasharray="10 8"/>`;
const IT=[['circuito EXCLUSIVO direto do quadro',`<g transform="scale(.35)">${breakerIcon('ea')}</g>`],['disjuntor CERTO (curva C) + DR',`<g transform="scale(.35)">${breakerIcon('eb')}</g>`],['estrutura e cabine ATERRADAS',`<path d="M0,-28 V0 M-26,0 H26 M-16,10 H16 M-6,20 H6" stroke="#22A55A" stroke-width="6" stroke-linecap="round"/>`],['bateria / descida de EMERGÊNCIA',`<g transform="scale(.45)">${batt()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'ELEVADOR EM CASA') + T(540,495,84,'NA TOMADA?') +
    T(540,640,100,'NÃO!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,0) scale(1.1)">${lift()}</g><g transform="translate(130,90) scale(.8)">${motorE()}</g><g transform="translate(130,-60) scale(.9)">${sparkIcon()}</g>`)}</g>` + kikoCover() + coverBanner('ELEVADOR EM CASA'),
  titles: [[0,2,'Liga na tomada?','tomada'],[3,4,'Mas atenção!','atenção'],[5,5,'E se faltar luz?','luz'],[6,6,'Fica até o final!','final'],[7,7,'O motor','motor'],
    [8,11,'A conta','conta'],[12,16,'4 pontos','pontos'],[17,17,'Sem gambiarra','gambiarra'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-60,10) scale(1.1)">${lift()}</g><g transform="translate(120,110) scale(.7)">${motorE()}</g><g transform="translate(160,-110) scale(.6)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Liga na garagem','e pronto!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'pronto?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pt', box(880,460,'a partida',`<g transform="translate(-230,0) scale(1.4)">${motorE()}</g>${T(170,-60,34,'na partida, o motor puxa',{c:'r9',fill:K.navy})}${T(180,20,60,'5 a 6×',{c:'r9',fill:'#E0301E'})}${T(180,90,36,'a corrente normal',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('fl', box(440,440,'falta luz?',`<g transform="translate(0,-5) scale(.6)">${lift()}</g>${T(0,150,34,'alguém DENTRO?',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O motor',`<g transform="translate(0,45) scale(.45)">${motorE()}</g>`],['2','Quanto gasta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['3','Segurança',`<g transform="translate(0,45) scale(.5)">${batt()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('mo', box(880,460,'o motor',`<g transform="translate(-250,0) scale(1.3)">${motorE()}</g>${T(150,-60,48,'~2.200 W',{c:'r9',fill:K.navy})}${T(150,10,40,'em 220 V',{c:'r9',fill:K.blue})}${T(150,90,52,'≈ 12 A rodando',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'partida: 5 a 6× → mais de 60 A')}`+sub('c1',0,0,`${T(0,-100,44,'disjuntor CURVA C, pelo fabricante',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`<rect x="-400" y="-60" width="800" height="4" fill="#E8ECF5"/>${T(0,10,42,'20 viagens × 30 s ≈ 10 min/dia',{c:'r9',fill:K.navy})}`)+sub('c3',0,0,`${T(0,100,56,'≈ 11 kWh ≈ R$ 10/mês',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('gb', box(880,460,'sem gambiarra',`<g transform="translate(-280,0) scale(1.4)">${sensorE()}</g>${T(150,-50,44,'NUNCA mexa no',{c:'r9',fill:'#E0301E'})}${T(150,15,40,'sensor de porta',{c:'r9',fill:K.navy})}${T(150,70,40,'e no fim de curso',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'elevador é')}${T(0,10,60,'SEGURANÇA DE VIDA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(460,80,'manutenção em dia',K.orange,'#fff',34))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-280,0) scale(.85)">${lift()}</g>${T(-150,-60,38,'gasta POUCO',{a:'start',c:'r9',fill:'#22A55A'})}${T(-150,0,32,'circuito exclusivo + curva C',{a:'start',c:'r9',fill:K.navy})}${T(-150,60,38,'terra + emergência',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
