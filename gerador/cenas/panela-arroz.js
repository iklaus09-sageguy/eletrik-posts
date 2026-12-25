/* EletriK - Panela elétrica de arroz */
const potP = (lit='#22A55A') => `<ellipse cx="0" cy="-70" rx="100" ry="26" fill="#E8ECF5" class="ol"/><rect x="-20" y="-104" width="40" height="18" rx="6" fill="${K.navy}"/><path d="M-100,-70 V50 Q-100,80 -70,80 H70 Q100,80 100,50 V-70" fill="#fff" class="ol"/><rect x="-40" y="10" width="80" height="34" rx="8" fill="#E8ECF5" class="ol" style="stroke-width:4"/><circle cx="-18" cy="27" r="7" fill="#E0301E"/><circle cx="18" cy="27" r="7" fill="${lit}"/>`;
const steamP = () => [-30,0,30].map(x=>`<path d="M${x},30 q-12,-18 0,-36 q12,-18 0,-36" stroke="#9AA3B5" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('');
const IT=[['serviu? TIRA da tomada',`<g transform="scale(.45)">${plugIcon()}</g>`],['SECA a panela por fora',`<g transform="scale(.3)">${dropIcon()}</g>`],['base: só PANO úmido',`<rect x="-28" y="-14" width="56" height="28" rx="6" fill="#BFE3FF" class="ol" style="stroke-width:4"/>`],['tomada DIRETA, sem benjamim',`<g transform="scale(.45)">${outletIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PANELA DE ARROZ') + T(540,495,84,'NO AQUECER?') +
    T(540,640,100,'DOBRA O GASTO',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,40) scale(1.3)">${potP()}</g><g transform="translate(0,-110) scale(.8)">${steamP()}</g>`)}</g>` + kikoCover() + coverBanner('COZINHA'),
  titles: [[0,2,'Aquecer não gasta?','Aquecer'],[3,4,'Mas atenção!','atenção'],[5,5,'Arroz ressecado','ressecado'],[6,6,'Fica até o final!','final'],[7,7,'Como ela funciona','funciona'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Arroz fora da geladeira','geladeira'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,50) scale(1.3)">${potP()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('No aquecer','não gasta nada!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ck', box(880,460,'cozinhar × aquecer',`<g transform="translate(-280,40)">${potP('#C9CED9')}</g>${T(-280,-110,40,'~600 W',{c:'r9',fill:'#E0301E'})}<g transform="translate(0,40)">${potP()}</g>${T(0,-110,40,'~50 W',{c:'r9',fill:'#22A55A'})}${T(280,-20,30,'por HORAS',{c:'r9',fill:K.navy})}${T(280,20,30,'vai SOMANDO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('rs', box(440,440,'arroz ressecado',`<g transform="translate(0,-10)">${potP()}</g>${T(0,120,30,'horas no aquecer:',{c:'r9',fill:K.navy})}${T(0,165,34,'RESSECA',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','O aquecer',`<g transform="translate(0,65) scale(.35)">${potP()}</g>`],['3','Cuidados',`<g transform="translate(0,55) scale(.4)">${plugIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fn', box(880,460,'como ela funciona',`<g transform="translate(-250,40)">${potP()}</g><rect x="-330" y="100" width="160" height="12" rx="6" fill="#FF6A13"/>${T(170,-50,36,'RESISTÊNCIA no fundo',{c:'r9',fill:K.orange})}${T(170,10,36,'e TERMOSTATO',{c:'r9',fill:K.navy})}${T(170,80,34,'água acaba: AQUECER',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'600 W × 25 min × 30 ≈ 7 kWh')}`+sub('c1',0,0,`${T(0,-95,44,'+ 4 h no aquecer ≈ +6 kWh',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-15,48,'≈ R$ 12/mês',{c:'r9',fill:'#E0301E'})}${T(0,30,30,'quase METADE é o aquecer',{c:'r9',fill:K.navy})}`)+sub('c3',0,0,`<rect x="-400" y="60" width="800" height="4" fill="#E8ECF5"/>${T(0,130,42,'desliga depois de servir',{c:'r9',fill:K.navy})}${T(0,190,50,'≈ R$ 6',{c:'r9',fill:'#22A55A'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('gl', box(880,460,'arroz fora da geladeira',`<g transform="translate(-250,0) scale(.9)">${alertIcon()}</g>${T(170,-50,36,'muitas horas FORA',{c:'r9',fill:K.navy})}${T(170,15,40,'pode ESTRAGAR',{c:'r9',fill:'#E0301E'})}${T(170,80,36,'sobrou? GELADEIRA',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'aquecer: o dia todo PESA',{c:'r9',fill:K.orange})}${T(0,10,52,'SERVIU, DESLIGA',{c:'r9',fill:'#22A55A'})}`+sub('rr',0,120,pill(380,80,'panela seca',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,40) scale(.85)">${potP()}</g>${T(-110,-60,38,'~R$ 6 cozinhando',{a:'start',c:'r9',fill:'#22A55A'})}${T(-110,0,38,'aquecer DOBRA',{a:'start',c:'r9',fill:'#E0301E'})}${T(-110,60,38,'panela SECA por fora',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
