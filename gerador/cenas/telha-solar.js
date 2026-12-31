/* EletriK - Telha solar */
const pvT = () => `<rect x="-80" y="-45" width="160" height="90" rx="6" fill="${K.blue}" class="ol"/><path d="M-27,-45 V45 M27,-45 V45 M-80,0 H80" stroke="#7FA2FF" stroke-width="4"/>`;
const tileT = (solar=true) => [...Array(3)].map((_,r)=>[...Array(4)].map((_,c)=>`<path d="M${c*40-80+(r%2)*20},${r*30-45} q20,-14 40,0 v26 h-40 Z" fill="${solar&&(r+c)%2===0?'#1A2A6C':K.orange}" class="ol" style="stroke-width:3"/>`).join('')).join('');
const roofT = (inner) => `<path d="M-200,60 L0,-90 L200,60" fill="none" stroke="${K.navy}" stroke-width="8"/>${inner}`;
const IT=[['obra NOVA: substitui telha comum',`<g transform="scale(.25)">${tileT(false)}</g>`],['CONDOMÍNIO proíbe placa?',T(0,10,24,'cond',{c:'r9',fill:K.navy})],['quem faz a MANUTENÇÃO?',`<g transform="scale(.4)">${screwIcon()}</g>`],['compara R$ por kWp e GERAÇÃO',T(0,10,24,'R$',{c:'r9',fill:'#22A55A'})]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'TELHA SOLAR') + T(540,495,84,'OU PLACA COMUM?') +
    T(540,640,100,'2 A 3× O PREÇO',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-100,0) scale(.9)">${pvT()}</g><g transform="translate(110,10) scale(1)">${tileT()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR'),
  titles: [[0,2,'Gera igual?','igual'],[3,4,'Mas atenção!','atenção'],[5,5,'O preço','preço'],[6,6,'Fica até o final!','final'],[7,7,'Watts por m²','m²'],
    [8,11,'A conta','conta'],[12,16,'4 pontos','pontos'],[17,17,'Projeto também','Projeto'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,20) scale(1.6)">${tileT()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Fica bonita','e gera igual!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('gm', box(880,460,'telha × placa',`<g transform="translate(-250,20) scale(1.3)">${tileT()}</g>${T(170,-50,38,'gera MENOS por m²',{c:'r9',fill:K.orange})}${T(170,15,36,'colada no TELHADO',{c:'r9',fill:K.navy})}${T(170,80,38,'esquenta e PERDE',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('pc', box(440,440,'o preço',`${T(0,-30,90,'R$ R$',{c:'r9',fill:'#E0301E'})}${T(0,100,32,'custa bem MAIS',{c:'r9',fill:K.navy})}${T(0,145,32,'por kWp',{c:'r9',fill:K.blue})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Área e preço',T(0,72,48,'m²',{c:'r9',fill:K.blue})],['2','Manutenção',`<g transform="translate(0,60) scale(.5)">${screwIcon()}</g>`],['3','Quando vale',T(0,72,56,'?',{c:'r9',fill:K.orange})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('wm', box(880,460,'watts por m²',`<g transform="translate(-300,-30) scale(.7)">${pvT()}</g>${T(-300,60,30,'~210 W/m²',{c:'r9',fill:'#22A55A'})}<g transform="translate(-130,-30) scale(.9)">${tileT()}</g>${T(-130,60,30,'~130 W/m²',{c:'r9',fill:K.orange})}${T(200,-30,36,'emendas e forma',{c:'r9',fill:K.navy})}${T(200,30,36,'de telha: MENOS',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'3 kWp em placa comum: ~14 m²')}`+sub('c1',0,0,`${T(0,-95,44,'em telha solar: ~23 m²',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-15,40,'placa ~R$ 12 mil · telha ~R$ 30 mil',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,44,'mesma ECONOMIA na conta',{c:'r9',fill:'#22A55A'})}${T(0,185,42,'retorno bem mais LENTO',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('pj', box(880,460,'projeto também',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,38,'telha também precisa',{c:'r9',fill:K.navy})}${T(170,15,38,'PROJETO e aterramento',{c:'r9',fill:K.blue})}${T(170,80,38,'e HOMOLOGAÇÃO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'placa comum: mais por REAL',{c:'r9',fill:'#22A55A'})}${T(0,10,46,'TELHA: ESTÉTICA',{c:'r9',fill:K.orange})}`+sub('rr',0,120,pill(380,80,'não economia',K.navy,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,20) scale(1.1)">${tileT()}</g>${T(-120,-60,36,'mais ÁREA',{a:'start',c:'r9',fill:K.blue})}${T(-120,0,36,'2 a 3× o preço',{a:'start',c:'r9',fill:'#E0301E'})}${T(-120,60,36,'vale pela estética',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
