/* EletriK - Esmerilhadeira e serra */
const grindE = () => `<rect x="-120" y="-24" width="180" height="48" rx="22" fill="#22A55A" class="ol"/><rect x="-150" y="-14" width="40" height="28" rx="8" fill="#3A4152" class="ol" style="stroke-width:4"/><circle cx="90" cy="0" r="46" fill="#C9CED9" class="ol"/><path d="M60,-40 A50,50 0 0,1 130,20" stroke="${K.navy}" stroke-width="10" fill="none"/><path d="M-160,0 H-200" stroke="${K.navy}" stroke-width="7"/>`;
const sawE = () => `<rect x="-110" y="-40" width="170" height="60" rx="16" fill="${K.orange}" class="ol"/><circle cx="20" cy="30" r="56" fill="#E8ECF5" class="ol"/>${[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>`<path d="M20,-28 l6,-10 l6,10" fill="#9AA3B5" transform="rotate(${a} 20 30)"/>`).join('')}<rect x="-140" y="-20" width="40" height="24" rx="6" fill="#3A4152"/>`;
const extE = (thin=true) => `<path d="M-120,0 C-60,${thin?-40:-20} 0,${thin?40:20} 60,0 S120,-20 140,0" stroke="${thin?'#FF6A13':'#22A55A'}" stroke-width="${thin?6:14}" fill="none" stroke-linecap="round"/>`;
const IT=[['extensão 2,5 mm² DESENROLADA',`<g transform="scale(.25)">${extE(false)}</g>`],['troca o DISCO fora da tomada',`<g transform="scale(.45)">${plugIcon()}</g>`],['disco CERTO pra rotação',`<circle r="16" fill="#C9CED9" class="ol" style="stroke-width:4"/>`],['ÓCULOS, luva e a CAPA no lugar',`<g transform="scale(.4)">${helmetIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'ESMERILHADEIRA') + T(540,495,84,'E SERRA ELÉTRICA') +
    T(540,640,100,'≈ 11 A',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(20,-80) scale(.9)">${grindE()}</g><g transform="translate(20,100) scale(.9)">${sawE()}</g>`)}</g>` + kikoCover() + coverBanner('REFORMA'),
  titles: [[0,2,'Qualquer extensão?','extensão'],[3,4,'Mas atenção!','atenção'],[5,5,'Extensão fina','fina'],[6,6,'Fica até o final!','final'],[7,7,'Watts ÷ volts','volts'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'Cabo cortado','cortado'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(20,30)">${sawE()}</g><g transform="translate(170,-150) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Liga em qualquer','extensão e corta!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pw', box(880,460,'potência',`<g transform="translate(-230,-60) scale(.7)">${grindE()}</g><g transform="translate(-240,90) scale(.7)">${sawE()}</g>${T(170,-50,36,'esmerilhadeira ~900 W',{c:'r9',fill:K.navy})}${T(170,15,36,'serra circular ~1.400 W',{c:'r9',fill:K.orange})}${T(170,80,36,'PICO na partida',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('ef', box(440,440,'extensão fina',`<g transform="translate(0,-40) scale(.9)">${extE()}</g>${T(0,60,32,'aquece, tensão CAI',{c:'r9',fill:K.orange})}${T(0,110,32,'motor PERDE força',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A corrente',T(0,72,56,'A',{c:'r9',fill:K.blue})],['2','A extensão',`<g transform="translate(0,65) scale(.4)">${extE(false)}</g>`],['3','Cuidados',`<g transform="translate(0,55) scale(.5)">${helmetIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('wv', box(880,460,'watts ÷ volts',`${T(-250,20,56,'A = W ÷ V',{c:'r9',fill:K.blue})}${T(170,-50,38,'1.400 W em 127 V',{c:'r9',fill:K.navy})}${T(170,10,48,'≈ 11 A',{c:'r9',fill:K.orange})}${T(170,80,36,'em 220 V ≈ 6,5 A',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,42,'11 A > tomada de 10 A')}`+sub('c1',0,0,`${T(0,-95,44,'127 V: tomada de 20 A',{c:'r9',fill:K.blue})}`)+sub('c2',0,0,`${T(0,-15,40,'20 m de 1 mm²: aquece · 2,5 mm²: FRIO',{c:'r9',fill:'#22A55A'})}`)+sub('c3',0,0,`<rect x="-400" y="40" width="800" height="4" fill="#E8ECF5"/>${T(0,125,42,'1 h/semana ≈ 6 kWh ≈ R$ 5',{c:'r9',fill:K.navy})}${T(0,185,44,'importa: SEGURANÇA',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('cc', box(880,460,'cabo cortado',`<g transform="translate(-250,0) scale(.9)">${sparkIcon()}</g>${T(170,-50,40,'PARA TUDO',{c:'r9',fill:K.navy})}${T(170,15,40,'é CHOQUE na mão',{c:'r9',fill:'#E0301E'})}${T(170,80,34,'troca o cabo antes',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,42,'tomada forte, extensão GROSSA',{c:'r9',fill:K.blue})}${T(0,10,48,'DISCO SÓ FORA DA TOMADA',{c:'r9',fill:'#E0301E'})}`+sub('rr',0,120,pill(380,80,'óculos e luva',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-240,20) scale(.8)">${sawE()}</g>${T(-90,-60,38,'~11 A',{a:'start',c:'r9',fill:K.orange})}${T(-90,0,38,'extensão 2,5 mm²',{a:'start',c:'r9',fill:K.blue})}${T(-90,60,38,'disco CERTO',{a:'start',c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
