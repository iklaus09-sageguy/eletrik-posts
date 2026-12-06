/* EletriK - Luz de emergência */
const lum = (on=true) => `<rect x="-150" y="-60" width="300" height="120" rx="18" fill="#fff" class="ol"/><rect x="-120" y="-35" width="240" height="60" rx="10" fill="${on?'#FFF3B8':'#E8ECF5'}" class="ol" style="stroke-width:4"/>${[-90,-60,-30,0,30,60,90].map(x=>`<circle cx="${x}" cy="-5" r="9" fill="${on?'#FFD84D':'#C9D3F0'}"/>`).join('')}<circle cx="120" cy="45" r="6" fill="#22A55A"/>${on?`<path d="M-130,70 L-200,170 M0,70 V180 M130,70 L200,170" stroke="#FFD84D" stroke-width="10" stroke-linecap="round" opacity=".8"/>`:''}`;
const bat = (p=1) => `<rect x="-60" y="-30" width="120" height="60" rx="10" fill="#fff" class="ol"/><rect x="60" y="-12" width="12" height="24" rx="3" fill="${K.navy}"/><rect x="-50" y="-20" width="${100*p}" height="40" rx="6" fill="#22A55A"/>`;
const moon = () => `<path d="M20,-60 A60,60 0 1 0 20,60 A45,45 0 1 1 20,-60 Z" fill="#FFD84D" class="ol"/>`;
const inm = () => `<circle r="44" fill="#fff" class="ol"/>${T(0,-4,20,'SELO',{c:'r9',fill:K.navy})}${T(0,20,18,'INMETRO',{c:'r9',fill:'#22A55A'})}`;
const IT=[['LÚMENS: corredor 100 a 200',T(0,12,30,'lm',{c:'r9',fill:K.blue})],['AUTONOMIA em horas',T(0,12,30,'h',{c:'r9',fill:K.orange})],['bateria de LÍTIO',`<g transform="scale(.4)">${bat(.8)}</g>`],['INMETRO + tecla de teste',`<g transform="scale(.55)">${inm()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'LUZ DE') + T(540,495,84,'EMERGÊNCIA') +
    T(540,640,100,'NÃO CONTE LED!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,-40)">${lum()}</g><g transform="translate(150,-150) scale(.7)">${moon()}</g>`)}</g>` + kikoCover() + coverBanner('LUZ DE EMERGÊNCIA'),
  titles: [[0,2,'Luz de emergência','emergência'],[3,4,'Mas atenção!','atenção'],[5,5,'Tem que acender!','acender'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,11,'A conta da bateria','bateria'],[12,16,'O que olhar','olhar'],[17,18,'O teste','teste'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[7,7],[8,8],[12,12],[19,19]], worry: [[5,5]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('lA', box(480,460,null,`<g transform="translate(0,-40)">${lum()}</g><g transform="translate(150,-150) scale(.7)">${moon()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Quanto mais LED,','mais luz!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'óbvio?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('lm', box(880,460,null,`<g transform="translate(-230,-60) scale(.8)">${lum(false)}</g><path d="M-330,-160 L-130,40" stroke="#E0301E" stroke-width="12" stroke-linecap="round"/>${T(-230,110,36,'nº de LED: não diz',{c:'r9',fill:'#E0301E'})}${T(220,-50,40,'importa:')}${T(220,20,60,'LÚMEN',{c:'r9',fill:K.blue})}${T(220,90,48,'+ AUTONOMIA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('ac', box(440,440,'tem que acender',`<g transform="translate(0,-40) scale(.9)">${lum(false)}</g>${T(0,120,40,'senão não serve',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A bateria',`<g transform="translate(0,45) scale(.55)">${bat(.6)}</g>`],['2','O que olhar',T(0,70,90,'lm',{c:'r9',fill:K.orange})],['3','O teste',`<g transform="translate(0,40) scale(.6)">${breakerIcon('pv')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fu', box(880,460,'como funciona',`${sub('f0',-210,0,`<g transform="translate(0,-60) scale(.6)">${lum(false)}</g><g transform="translate(0,40)">${bat(.5)}</g>${T(0,130,34,'na tomada: carrega',{c:'r9',fill:K.navy})}`)}${sub('f1',210,0,`<g transform="translate(0,-60) scale(.6)">${lum(true)}</g>${T(0,130,34,'faltou luz: ACENDE',{c:'r9',fill:K.orange})}`)}`), {x:540,y:620, in:s(7), out:s(8), subs:[['f0',s(7,.1)],['f1',s(7,.6)]]});
    el('ct', box(880,480,null,`<g transform="translate(-290,-120) scale(1.1)">${bat(1)}</g>${T(-180,-105,40,'3,7 V × 2 Ah',{a:'start'})}`+sub('wh',0,0,`${T(0,-10,64,'≈ 7,4 Wh',{c:'r9',fill:K.blue})}`)+sub('hr',0,0,`${T(0,70,40,'LEDs de 2 W → ~3,7 h')}${T(0,150,56,'na prática ~3 h',{c:'r9',fill:K.orange})}`)), {x:540,y:640, in:s(8), out:s(11), subs:[['wh',s(9)],['hr',s(10)]]});
    el('cg', box(860,420,null,`<g transform="translate(-240,0) scale(1.3)">${plugIcon()}</g>${T(-80,-30,44,'carregando direto:',{a:'start'})}${T(-80,60,64,'< R$ 1/mês',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(11), out:s(12)});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-210,14,36,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('tst', box(880,460,'o teste: 1× por mês',`<g transform="translate(-260,0) scale(1.2)">${breakerIcon('ts')}</g>${T(-120,-40,40,'desliga o disjuntor',{a:'start'})}${T(-120,30,40,'ela ACENDE?',{a:'start',c:'r9',fill:K.blue})}${T(-120,100,40,'por quanto tempo?',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('bom', box(860,420,'prédio e comércio',`<g transform="translate(-250,0) scale(1.2)">${helmetIcon()}</g>${T(-110,-20,40,'projeto e regras do',{a:'start'})}${T(-110,50,44,'CORPO DE BOMBEIROS',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('rule', box(880,440,null,`${T(0,-80,44,'escolha por')}${T(0,10,64,'LÚMENS + AUTONOMIA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(420,80,'e testa todo mês',K.orange,'#fff',38))), {x:540,y:620, in:s(19), out:s(20), subs:[['rr',s(19,.6)]]});
    el('resumo', box(880,480,null,`<g transform="translate(0,-110) scale(.9)">${lum()}</g>${T(0,110,44,'boa é a que')}${T(0,190,50,'ACENDE QUANDO PRECISA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => {},
});
