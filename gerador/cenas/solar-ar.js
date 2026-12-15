/* EletriK - Solar e ar-condicionado */
const pvR = () => `<g transform="skewX(-12)"><rect x="-100" y="-60" width="200" height="120" rx="8" fill="${K.blue}" class="ol"/>${[-50,0,50].map(x=>`<path d="M${x},-54 V54" stroke="#7FA2FF" stroke-width="3"/>`).join('')}<path d="M-94,0 H94" stroke="#7FA2FF" stroke-width="3"/></g>`;
const acR = () => `<rect x="-150" y="-50" width="300" height="100" rx="20" fill="#fff" class="ol"/><path d="M-130,25 H130" stroke="#9AA3B5" stroke-width="5"/><circle cx="110" cy="-20" r="7" fill="#22A55A"/>${[-80,-30,20,70].map(x=>`<path d="M${x},65 q-10,20 0,40" stroke="#7FD0FF" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}`;
const moonR = () => `<path d="M20,-45 A50,50 0 1 0 20,45 A38,38 0 1 1 20,-45 Z" fill="#FFE27A" class="ol"/>`;
const clockR = () => `<circle r="50" fill="#fff" class="ol"/><path d="M0,0 V-32 M0,0 L22,12" stroke="${K.navy}" stroke-width="7" stroke-linecap="round"/>`;
const filt = () => `<rect x="-60" y="-40" width="120" height="80" rx="8" fill="#C9CED9" class="ol"/>${[-40,-20,0,20,40].map(x=>`<path d="M${x},-40 V40" stroke="#9AA3B5" stroke-width="4"/>`).join('')}`;
const IT=[['conte as HORAS reais de uso',`<g transform="scale(.45)">${clockR()}</g>`],['na troca, prefira INVERTER',`<g transform="scale(.22)">${acR()}</g>`],['filtro LIMPO todo mês',`<g transform="scale(.4)">${filt()}</g>`],['regule em 23 a 24 °C',`<g transform="scale(.45)">${thermoIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'SOLAR PAGA') + T(540,495,84,'O AR-CONDICIONADO?') +
    T(540,640,100,'4 PLACAS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,-90) scale(.9)">${acR()}</g><g transform="translate(0,110)">${pvR()}</g>`)}</g>` + kikoCover() + coverBanner('SOLAR E AR'),
  titles: [[0,2,'Placa paga o ar?','ar'],[3,4,'Mas atenção!','atenção'],[5,5,'2 h ou a noite toda?','noite'],[6,6,'Fica até o final!','final'],[7,7,'O inverter','inverter'],
    [8,11,'A conta','conta'],[12,16,'4 dicas','dicas'],[17,17,'Ar depois do solar?','depois'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-20,-90) scale(.8)">${acR()}</g><g transform="translate(-20,110)">${pvR()}</g><g transform="translate(160,-110) scale(.6)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Só com um telhado','INTEIRO de placa!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('hr', box(880,460,'o que manda',`${sub('h0',-210,0,`<g transform="translate(0,-40) scale(1.2)">${clockR()}</g>${T(0,90,44,'HORAS',{c:'r9',fill:K.blue})}`)}${sub('h1',210,0,`<g transform="translate(0,-40) scale(.7)">${acR()}</g>${T(0,90,44,'INVERTER',{c:'r9',fill:'#22A55A'})}`)}${T(0,170,30,'não o tamanho do aparelho',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(4), out:s(5), subs:[['h0',s(4,.3)],['h1',s(4,.6)]]});
    el('nt', box(440,440,'uso diferente',`<g transform="translate(-90,-40) scale(.8)">${clockR()}</g>${T(-90,50,40,'2 h',{c:'r9',fill:'#22A55A'})}<g transform="translate(90,-40) scale(.9)">${moonR()}</g>${T(90,50,36,'8 h',{c:'r9',fill:'#E0301E'})}${T(0,140,32,'contas diferentes',{c:'r9',fill:K.navy})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','Quantas placas',`<g transform="translate(0,45) scale(.35)">${pvR()}</g>`],['3','Gastar menos',`<g transform="translate(0,40) scale(.6)">${thermoIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('iv', box(880,460,'o inverter',`${sub('i0',-210,0,`${T(0,-70,34,'convencional',{c:'r9',fill:K.navy})}<path d="M-150,40 h40 v-80 h40 v80 h40 v-80 h40 v80 h40" stroke="#E0301E" stroke-width="8" fill="none"/>${T(0,120,32,'liga e desliga',{c:'r9',fill:'#E0301E'})}`)}${sub('i1',210,0,`${T(0,-70,34,'inverter',{c:'r9',fill:K.navy})}<path d="M-150,40 C-110,-60 -60,-30 -20,0 S100,10 150,10" stroke="#22A55A" stroke-width="8" fill="none"/>${T(0,120,32,'reduz a rotação',{c:'r9',fill:'#22A55A'})}`)}`), {x:540,y:620, in:s(7), out:s(8), subs:[['i0',s(7,.1)],['i1',s(7,.45)]]});
    el('ct', box(880,500,null,`${T(0,-170,42,'12.000 BTU inverter: ~800 W × 8 h/noite')}`+sub('c1',0,0,`${T(0,-95,48,'≈ 192 kWh/mês ≈ R$ 173',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`${T(0,-15,42,'1 placa 550 W ≈ 60 kWh/mês',{c:'r9',fill:K.blue})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,120,58,'≈ 4 PLACAS',{c:'r9',fill:'#22A55A'})}${T(0,180,34,'sem inverter: ~5',{c:'r9',fill:K.navy})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('am', box(880,460,'ar depois do solar?',`<g transform="translate(-250,-30) scale(.9)">${pvR()}</g>${T(-250,90,60,'+',{c:'r9',fill:K.orange})}${T(140,-40,44,'AMPLIE o sistema',{c:'r9',fill:K.blue})}${T(140,30,36,'e confira se o inversor',{c:'r9',fill:K.navy})}${T(140,80,36,'aguenta mais placas',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'a placa paga')}${T(0,10,60,'POTÊNCIA × HORAS',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,460,null,`<g transform="translate(-260,0) scale(.6)">${acR()}</g>${T(-100,-30,40,'inverter, 8 h/noite',{a:'start',c:'r9',fill:K.navy})}${T(-100,50,42,'≈ 4 placas',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
