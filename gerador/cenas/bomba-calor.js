/* EletriK - Bomba de calor para piscina */
const pool = () => `<path d="M-200,-20 H200 V60 Q200,90 170,90 H-170 Q-200,90 -200,60 Z" fill="#fff" class="ol"/><path d="M-190,-5 H190 V55 Q190,80 165,80 H-165 Q-190,80 -190,55 Z" fill="#4DA8FF" opacity=".8"/><path d="M-170,20 q20,-10 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0" stroke="#fff" stroke-width="4" fill="none"/>`;
const hp = () => `<rect x="-110" y="-90" width="220" height="180" rx="14" fill="#E8ECF5" class="ol"/><circle cx="-20" cy="0" r="60" fill="#fff" class="ol" style="stroke-width:4"/>${[0,90,180,270].map(a=>`<path d="M-20,0 C-10,-15 -10,-45 -20,-50 C-30,-45 -30,-15 -20,0" fill="${K.blue}" transform="rotate(${a} -20 0)"/>`).join('')}<rect x="60" y="-60" width="30" height="40" rx="4" fill="#1E2433"/>`;
const res = () => `<path d="M-90,0 q15,-30 30,0 t30,0 t30,0 t30,0 t30,0 t30,0" stroke="#E0301E" stroke-width="10" fill="none"/>`;
const cover = () => `<rect x="-180" y="-20" width="360" height="40" rx="10" fill="#22A55A" class="ol"/>${[-120,-60,0,60,120].map(x=>`<circle cx="${x}" cy="0" r="8" fill="#7FD49A"/>`).join('')}`;
const sunB = () => `<circle r="40" fill="#FFC21A" class="ol"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0,-55 V-75" stroke="#FFC21A" stroke-width="8" stroke-linecap="round" transform="rotate(${a})"/>`).join('')}`;
const IT=[['CAPA TÉRMICA à noite',`<g transform="scale(.15)">${cover()}</g>`],['circuito EXCLUSIVO, DR e EQUIPOTENCIAL',`<g transform="scale(.35)">${breakerIcon('bc')}</g>`],['dimensionar pelo VOLUME e CLIMA',`<g transform="scale(.14)">${pool()}</g>`],['confira o COP em dia FRIO',`<g transform="scale(.45)">${thermoIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PISCINA AQUECIDA') + T(540,495,84,'NA ELETRICIDADE?') +
    T(540,640,100,'5× MENOS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,90) scale(1)">${pool()}</g><g transform="translate(0,-80) scale(.8)">${hp()}</g>`)}</g>` + kikoCover() + coverBanner('PISCINA'),
  titles: [[0,2,'Piscina aquecida: quanto custa?','custa'],[3,4,'Mas atenção!','atenção'],[5,5,'Calor do ar','ar'],[6,6,'Fica até o final!','final'],[7,7,'O COP','COP'],
    [8,11,'A conta','conta'],[12,16,'4 dicas','dicas'],[17,17,'Tem solar?','solar'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(0,90) scale(1)">${pool()}</g><g transform="translate(0,-80) scale(.8)">${hp()}</g><g transform="translate(170,-140) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Vai custar','uma fortuna!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('rv', box(880,460,'depende de como',`${sub('r0',-210,0,`<g transform="translate(0,-60) scale(1)">${res()}</g>${T(0,20,36,'resistência',{c:'r9',fill:K.navy})}${T(0,100,56,'1 → 1',{c:'r9',fill:'#E0301E'})}`)}${sub('r1',210,0,`<g transform="translate(0,-60) scale(.55)">${hp()}</g>${T(0,20,36,'bomba de calor',{c:'r9',fill:K.navy})}${T(0,100,56,'1 → ~5',{c:'r9',fill:'#22A55A'})}`)}`), {x:540,y:620, in:s(4), out:s(5), subs:[['r0',s(4,.2)],['r1',s(4,.55)]]});
    el('ar', box(440,440,'calor do ar',`<g transform="translate(0,-30) scale(.8)">${hp()}</g>${T(0,110,32,'ar-condicionado',{c:'r9',fill:K.navy})}${T(0,155,32,'ao contrário',{c:'r9',fill:K.orange})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Como funciona',`<g transform="translate(0,45) scale(.35)">${hp()}</g>`],['2','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['3','Gastar menos',`<g transform="translate(0,45) scale(.3)">${cover()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cop', box(880,460,'o COP',`${T(0,-60,40,'calor que sai ÷ energia que entra',{c:'r9',fill:K.navy})}${T(0,40,96,'COP ≈ 5',{c:'r9',fill:K.blue})}${T(0,130,32,'em dia ameno',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'piscina 30.000 L: 1 °C ≈ 35 kWh')}`+sub('c1',0,0,`${T(0,-100,46,'+5 °C ≈ 175 kWh de calor',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-25,38,'resistência: 175 kWh ≈ R$ 157',{c:'r9',fill:'#E0301E'})}${T(0,35,38,'bomba de calor: 35 kWh ≈ R$ 31',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="80" width="800" height="4" fill="#E8ECF5"/>${T(0,165,56,'5× MENOS',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('sl', box(880,460,'tem solar?',`<g transform="translate(-260,-40) scale(1.1)">${sunB()}</g><g transform="translate(-200,100) scale(.5)">${hp()}</g>${T(150,-30,44,'roda a bomba DE DIA',{c:'r9',fill:K.blue})}${T(150,50,40,'calor quase de graça',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'pra piscina:')}${T(0,10,52,'BOMBA DE CALOR',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(420,80,'+ capa térmica',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-250,0) scale(.7)">${hp()}</g>${T(-110,-30,42,'mesmo calor,',{a:'start',c:'r9',fill:K.navy})}${T(-110,50,42,'~5× MENOS',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
