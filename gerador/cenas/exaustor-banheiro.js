/* EletriK - Exaustor de banheiro */
const fanE = () => `<rect x="-70" y="-70" width="140" height="140" rx="16" fill="#fff" class="ol"/>${[-40,-20,0,20,40].map(y=>`<path d="M-50,${y} H50" stroke="#C9CED9" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle r="14" fill="#9AA3B5"/>`;
const steamE = () => [-40,0,40].map(x=>`<path d="M${x},40 q-18,-25 0,-50 q18,-25 0,-50" stroke="#B9C3D6" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('');
const moldE = () => [[-60,-10,16],[-25,8,10],[10,-6,13],[45,10,9],[70,-8,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#4F6B3A" opacity=".85"/>`).join('');
const swE = (on=true) => `<rect x="-40" y="-55" width="80" height="110" rx="12" fill="#fff" class="ol"/><rect x="-16" y="${on?-35:0}" width="32" height="36" rx="6" fill="${on?'#22A55A':'#9AA3B5'}"/>`;
const bulbE = (on) => `<circle r="34" fill="${on?'#FFD46B':'#E8ECF5'}" class="ol"/><rect x="-16" y="30" width="32" height="24" rx="4" fill="#9AA3B5" class="ol" style="stroke-width:4"/>`;
const ductE = () => `<path d="M-30,16 H0 V-16 H30" stroke="#9AA3B5" stroke-width="12" fill="none"/>`;
const IT=[['longe do JATO; p/ área ÚMIDA',`<g transform="translate(10,10) scale(.4)">${showerIcon()}</g>`],['circuito com DR (exigido)',pill(70,44,'DR',K.blue,'#fff',24)],['duto pra FORA, nunca pro forro',ductE()],['limpa grade e hélice: 3 meses',`<g transform="scale(.33)">${fanE()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'EXAUSTOR') + T(540,495,84,'DE BANHEIRO') +
    T(540,640,100,'R$ 0,50/MÊS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,-40) scale(1.3)">${fanE()}</g><g transform="translate(0,150)">${steamE()}</g>`)}</g>` + kikoCover() + coverBanner('EXAUSTOR'),
  titles: [[0,2,'Mofo? Só pintar?','Mofo'],[3,4,'Mas atenção!','atenção'],[5,5,'Ligado com a luz','luz'],[6,6,'Fica até o final!','final'],[7,7,'3 jeitos de ligar','ligar'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Hélice travada','travada'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<rect x="-200" y="-150" width="400" height="90" fill="#F2F0EA" class="ol"/><g transform="translate(-20,-105)">${moldE()}</g><g transform="translate(-20,70) scale(1.2)">${showerIcon()}</g><g transform="translate(170,-140) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Mofo no teto?','É só pintar de novo!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('vp', box(880,460,'de onde vem o mofo',`<g transform="translate(-250,-80)">${moldE()}</g><g transform="translate(-250,40)">${steamE()}</g><g transform="translate(-250,120) scale(.7)">${showerIcon()}</g>${T(150,-60,40,'VAPOR do banho',{c:'r9',fill:K.blue})}${T(150,0,36,'sem janela: fica PRESO',{c:'r9',fill:K.navy})}${T(150,70,40,'o mofo VOLTA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('lz', box(440,440,'ligado com a luz',`<g transform="translate(-90,-60)">${bulbE(false)}</g><g transform="translate(90,-60) scale(.7)">${fanE()}</g>${T(0,60,36,'apagou: PARA',{c:'r9',fill:'#E0301E'})}${T(0,120,34,'e o vapor FICA',{c:'r9',fill:K.navy})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quanto gasta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','A ligação',`<g transform="translate(0,55) scale(.55)">${swE()}</g>`],['3','Cuidados',`<g transform="translate(0,60) scale(.5)">${fanE()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('jl', box(880,460,'3 jeitos de ligar',[['com a LUZ',K.navy,false],['SEPARADO',K.navy,true],['TEMPORIZADOR',  '#22A55A',true]].map(([l,c,on],i)=>sub('j'+i,[-280,0,280][i],0,`<g transform="translate(0,-50)">${swE(on)}</g>${T(0,70,i==2?30:34,l,{c:'r9',fill:c})}${i==2?T(0,120,30,'+10 min ✓',{c:'r9',fill:'#22A55A'}):''}`)).join('')), {x:540,y:620, in:s(7), out:s(8), subs:[['j0',s(7,.1)],['j1',s(7,.35)],['j2',s(7,.6)]]});
    el('ct', box(880,500,null,`${T(0,-170,44,'exaustor comum ≈ 20 W')}`+sub('c1',0,0,`${T(0,-95,48,'1 h/dia × 30 ≈ 0,6 kWh',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,56,'≈ R$ 0,50/mês',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'mais barato que PINTAR',{c:'r9',fill:K.navy})}${T(0,185,40,'o teto todo ano',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ht', box(880,460,'hélice travada',`<g transform="translate(-250,0) scale(1.3)">${fanE()}</g><g transform="translate(-160,-90) scale(.6)">${sparkIcon()}</g>${T(170,-60,34,'barulho ou ESQUENTANDO',{c:'r9',fill:'#E0301E'})}${T(170,0,38,'hélice TRAVADA',{c:'r9',fill:K.navy})}${T(170,80,48,'DESLIGA!',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,48,'use TEMPORIZADOR',{c:'r9',fill:K.blue})}${T(0,10,52,'E AR PRA FORA',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(420,80,'gasta quase nada',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,0) scale(1.1)">${fanE()}</g>${T(-130,-60,38,'~R$ 0,50/mês',{a:'start',c:'r9',fill:'#22A55A'})}${T(-130,0,38,'temporizador + DR',{a:'start',c:'r9',fill:K.blue})}${T(-130,60,38,'duto pra FORA',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
