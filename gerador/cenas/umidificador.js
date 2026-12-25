/* EletriK - Umidificador */
const humU = () => `<path d="M-60,80 L-50,-40 Q0,-70 50,-40 L60,80 Z" fill="#BFE3FF" class="ol"/><rect x="-70" y="70" width="140" height="30" rx="10" fill="#fff" class="ol"/><circle cx="0" cy="85" r="7" fill="#22A55A"/><rect x="-10" y="-62" width="20" height="16" rx="4" fill="${K.navy}"/>`;
const mistU = (hot=false) => [-20,0,20].map(x=>`<path d="M${x},-70 q-12,-18 0,-36 q12,-18 0,-36" stroke="${hot?'#FF6A13':'#9FD4FF'}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
const vapU = () => `<rect x="-60" y="-40" width="120" height="120" rx="20" fill="#fff" class="ol"/><rect x="-40" y="-20" width="80" height="50" rx="8" fill="#FFD9C4"/><rect x="-10" y="-62" width="20" height="24" rx="4" fill="#5A6275"/>`;
const IT=[['água FILTRADA no ultrassônico',`<g transform="scale(.3)">${dropIcon()}</g>`],['lava o reservatório toda SEMANA',`<g transform="scale(.22)">${humU()}</g>`],['longe de TOMADA e eletrônicos',`<g transform="scale(.45)">${outletIcon()}</g>`],['abastece DESLIGADO',`<g transform="scale(.45)">${plugIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'UMIDIFICADOR') + T(540,495,84,'GASTA MUITO?') +
    T(540,640,100,'DEPENDE DO TIPO',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-90,40)">${humU()}${mistU()}</g><g transform="translate(100,40)">${vapU()}${mistU(true)}</g>`)}</g>` + kikoCover() + coverBanner('UMIDIFICADOR'),
  titles: [[0,2,'Tudo igual?','igual'],[3,4,'Mas atenção!','atenção'],[5,5,'Vapor quente','quente'],[6,6,'Fica até o final!','final'],[7,7,'Umidade certa','certa'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Criança e pet','Criança'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,60) scale(1.2)">${humU()}${mistU()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Umidificador é','tudo igual!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('tp', box(880,460,'ultrassônico × vaporizador',`<g transform="translate(-280,60) scale(.85)">${humU()}${mistU()}</g>${T(-280,-110,36,'~30 W',{c:'r9',fill:'#22A55A'})}<g transform="translate(0,60) scale(.85)">${vapU()}${mistU(true)}</g>${T(0,-110,36,'~300 W',{c:'r9',fill:'#E0301E'})}${T(270,-20,30,'névoa FRIA',{c:'r9',fill:K.blue})}${T(270,20,30,'× vapor QUENTE',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('vq', box(440,440,'vapor quente',`<g transform="translate(0,30)">${vapU()}${mistU(true)}</g>${T(0,160,30,'perto de criança: QUEIMA',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','A água',`<g transform="translate(0,60) scale(.35)">${dropIcon()}</g>`],['3','Cuidados',`<g transform="translate(0,60) scale(.35)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('um', box(880,460,'umidade certa',`<g transform="translate(-250,20)"><rect x="-40" y="-120" width="80" height="240" rx="40" fill="#fff" class="ol"/><rect x="-26" y="-20" width="52" height="60" rx="8" fill="#22A55A"/>${T(70,10,30,'40–60%',{a:'start',c:'r9',fill:'#22A55A'})}</g>${T(170,-50,38,'boa: 40 a 60%',{c:'r9',fill:'#22A55A'})}${T(170,15,38,'acima disso:',{c:'r9',fill:K.navy})}${T(170,80,44,'MOFO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'ultrassônico 30 W × 8 h × 30 ≈ 7 kWh')}`+sub('c1',0,0,`${T(0,-95,48,'≈ R$ 6/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`${T(0,-15,42,'vaporizador 300 W ≈ 72 kWh ≈ R$ 65',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,50,'DEZ vezes mais',{c:'r9',fill:'#E0301E'})}${T(0,185,40,'quarto: ULTRASSÔNICO',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('cr', box(880,460,'criança e pet',`<g transform="translate(-250,30)">${vapU()}${mistU(true)}</g>${T(170,-50,38,'vaporizador no ALTO',{c:'r9',fill:K.blue})}${T(170,15,36,'longe de CRIANÇA e pet',{c:'r9',fill:K.navy})}${T(170,80,40,'vapor QUEIMA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'ultrassônico: 10× MENOS',{c:'r9',fill:'#22A55A'})}${T(0,10,50,'UMIDADE 40 A 60%',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(380,80,'sem exagero',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,50) scale(.9)">${humU()}${mistU()}</g>${T(-110,-60,38,'~R$ 6/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-110,0,38,'água FILTRADA',{a:'start',c:'r9',fill:K.blue})}${T(-110,60,38,'reservatório LIMPO',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
