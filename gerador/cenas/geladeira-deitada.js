/* EletriK - Geladeira deitada */
const frG = () => `<rect x="-70" y="-130" width="140" height="260" rx="14" fill="#fff" class="ol"/><path d="M-70,-40 H70" stroke="${K.navy}" stroke-width="5"/><rect x="45" y="-110" width="8" height="50" rx="4" fill="#9AA3B5"/><rect x="45" y="-20" width="8" height="70" rx="4" fill="#9AA3B5"/>`;
const lyG = () => `<g transform="rotate(-90)">${frG()}</g>`;
const compG = () => `<ellipse cx="0" cy="0" rx="50" ry="40" fill="#3A4152" class="ol"/><ellipse cx="0" cy="12" rx="40" ry="18" fill="#FFC21A" opacity=".85"/><path d="M40,-20 C70,-40 70,-70 40,-80" stroke="#9AA3B5" stroke-width="7" fill="none"/>`;
const clockG = () => `<circle r="44" fill="#fff" class="ol"/><path d="M0,0 V-28 M0,0 L20,10" stroke="${K.navy}" stroke-width="6" stroke-linecap="round"/>`;
const IT=[['deita de LADO, nunca de COSTAS',`<g transform="scale(.18)">${lyG()}</g>`],['o lado certo vem no MANUAL',`<rect x="-20" y="-24" width="40" height="48" rx="4" fill="#fff" class="ol" style="stroke-width:4"/>`],['prende a PORTA, tira prateleiras',`<rect x="-16" y="-24" width="32" height="48" rx="4" fill="#BFE3FF" class="ol" style="stroke-width:4"/>`],['leva HORAS pra gelar',`<g transform="scale(.35)">${clockG()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'GELADEIRA DEITADA') + T(540,495,84,'LIGA NA HORA?') +
    T(540,640,100,'ESPERA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,60) scale(.9)">${lyG()}</g><g transform="translate(140,-100) scale(.8)">${clockG()}</g>`)}</g>` + kikoCover() + coverBanner('GELADEIRA'),
  titles: [[0,2,'Liga na hora?','hora'],[3,4,'Mas atenção!','atenção'],[5,5,'Em pé é melhor','pé'],[6,6,'Fica até o final!','final'],[7,7,'O óleo volta','óleo'],
    [8,11,'Quanto esperar','esperar'],[12,16,'4 cuidados','cuidados'],[17,17,'Barulho estranho','estranho'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,40)">${lyG()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Mudou de casa?','Já pode ligar!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('oc', box(880,460,'o óleo do compressor',`<g transform="translate(-250,20) scale(1.3)">${compG()}</g>${T(170,-50,38,'deitada: óleo ESCORRE',{c:'r9',fill:K.orange})}${T(170,15,36,'pros canos do gás',{c:'r9',fill:K.navy})}${T(170,80,36,'liga na hora: DANIFICA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('ep', box(440,440,'em pé é melhor',`<g transform="translate(-90,0) scale(.6)">${frG()}</g>${T(-90,140,30,'ideal',{c:'r9',fill:'#22A55A'})}<g transform="translate(90,20) scale(.5)">${lyG()}</g>${T(90,140,30,'evite',{c:'r9',fill:K.orange})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quanto esperar',`<g transform="translate(0,60) scale(.5)">${clockG()}</g>`],['2','O lado certo',`<g transform="translate(0,65) scale(.2)">${lyG()}</g>`],['3','Cuidados',`<g transform="translate(0,60) scale(.35)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('vt', box(880,460,'o óleo volta',`<g transform="translate(-250,20) scale(1.3)">${compG()}</g><path d="M-250,-110 V-60 M-262,-74 L-250,-60 L-238,-74" stroke="#FFC21A" stroke-width="7" fill="none" stroke-linecap="round"/>${T(170,-50,38,'em pé, o óleo VOLTA',{c:'r9',fill:K.navy})}${T(170,15,36,'pela gravidade',{c:'r9',fill:K.blue})}${T(170,80,38,'precisa de TEMPO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'espera o MESMO tempo que ficou deitada')}`+sub('c1',0,0,`${T(0,-95,44,'2 h deitada → ~2 h em pé',{c:'r9',fill:K.blue})}${T(0,-50,30,'na dúvida: até 4 h',{c:'r9',fill:K.navy})}`)+sub('c2',0,0,`${T(0,15,42,'em pé: ~30 minutos',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="60" width="800" height="4" fill="#E8ECF5"/>${T(0,130,42,'compressor: CENTENAS de reais',{c:'r9',fill:'#E0301E'})}${T(0,190,44,'esperar: ZERO',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('br', box(880,460,'barulho estranho',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'ZUMBIDO estranho',{c:'r9',fill:K.navy})}${T(170,15,36,'ou liga e desliga',{c:'r9',fill:K.orange})}${T(170,80,38,'chama o TÉCNICO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'transportou deitada?',{c:'r9',fill:K.navy})}${T(0,10,48,'ESPERA O MESMO TEMPO',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'em pé, antes de ligar',K.orange,'#fff',32))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(.7)">${frG()}</g>${T(-160,-60,38,'em pé é melhor',{a:'start',c:'r9',fill:'#22A55A'})}${T(-160,0,38,'deitada só de LADO',{a:'start',c:'r9',fill:K.blue})}${T(-160,60,38,'ESPERA antes de ligar',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
