/* EletriK - 127 V ou 220 V */
const tm2 = (lab='127') => `<rect x="-60" y="-80" width="120" height="160" rx="14" fill="${lab=='220'?'#FFE3D1':'#fff'}" class="ol"/><circle r="36" fill="#E8ECF5" class="ol" style="stroke-width:4"/><circle cx="-13" cy="-5" r="6" fill="${K.navy}"/><circle cx="13" cy="-5" r="6" fill="${K.navy}"/><circle cx="0" cy="16" r="6" fill="${K.navy}"/>${T(0,66,22,lab+' V',{c:'r9',fill:lab=='220'?'#E0301E':K.blue})}`;
const mtr = () => `<rect x="-70" y="-90" width="140" height="180" rx="14" fill="#E8ECF5" class="ol"/><rect x="-50" y="-60" width="100" height="50" rx="6" fill="#1E2433"/>${T(0,-25,26,'kWh',{c:'r9',fill:'#22A55A'})}<circle cx="0" cy="40" r="26" fill="#fff" class="ol" style="stroke-width:3"/>`;
const tag = () => `<rect x="-90" y="-60" width="180" height="120" rx="10" fill="#fff" class="ol"/>${T(0,-20,26,'127 V ~',{c:'r9',fill:K.navy})}${T(0,20,26,'1.000 W',{c:'r9',fill:K.navy})}<path d="M-70,40 H70" stroke="#C9CED9" stroke-width="5"/>`;
const sel = () => `<rect x="-60" y="-35" width="120" height="70" rx="12" fill="#3A4152" class="ol"/><rect x="-50" y="-25" width="50" height="50" rx="8" fill="${K.orange}"/>${T(25,8,18,'220',{c:'r9',fill:'#fff'})}`;
const IT=[['confira a ETIQUETA antes de ligar',`<g transform="scale(.3)">${tag()}</g>`],['tomada 220 V IDENTIFICADA',`<g transform="scale(.3)">${tm2('220')}</g>`],['chave SELETORA? confira antes',`<g transform="scale(.4)">${sel()}</g>`],['cargas grandes em 220 V esquentam MENOS',`<g transform="scale(.4)">${showerIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'127 V OU 220 V') + T(540,495,84,'QUAL GASTA MAIS?') +
    T(540,640,100,'NENHUM!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-100,20) scale(1.2)">${tm2('127')}</g><g transform="translate(100,20) scale(1.2)">${tm2('220')}</g><g transform="translate(0,-150) scale(.7)">${bigQ()}</g>`)}</g>` + kikoCover() + coverBanner('127 OU 220?'),
  titles: [[0,2,'220 gasta mais?','gasta'],[3,4,'Mas atenção!','atenção'],[5,5,'Muda a corrente','corrente'],[6,6,'Fica até o final!','final'],[7,7,'P = V × I','P'],
    [8,11,'A conta','conta'],[12,16,'4 cuidados','cuidados'],[17,17,'E o choque?','choque'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[11,11],[17,17]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-100,20) scale(1.2)">${tm2('127')}</g><g transform="translate(100,20) scale(1.2)">${tm2('220')}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('220 gasta','o dobro!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'faz sentido?',K.navy,'#fff',42), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('kw', box(880,460,'a conta cobra kWh',`<g transform="translate(-260,0) scale(1.1)">${mtr()}</g>${T(110,-60,48,'cobra kWh,',{c:'r9',fill:'#22A55A'})}${T(110,0,48,'não volt',{c:'r9',fill:'#E0301E'})}${T(110,90,32,'mesmo aparelho, mesmo tempo',{c:'r9',fill:K.navy})}${T(110,140,40,'= MESMO gasto',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('mc', box(440,440,'muda a corrente',`${T(0,-60,48,'127 V: I',{c:'r9',fill:K.blue})}${T(0,30,48,'220 V: ~½ I',{c:'r9',fill:K.orange})}${T(0,140,30,'quase metade',{c:'r9',fill:K.navy})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A corrente',T(0,70,64,'A',{c:'r9',fill:K.blue})],['2','Ligar errado',`<g transform="translate(0,40) scale(.6)">${alertIcon()}</g>`],['3','Cuidados',`<g transform="translate(0,40) scale(.35)">${tag()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('pv', box(880,460,'potência',`${T(0,-50,96,'P = V × I',{c:'r9',fill:K.blue})}${T(0,60,40,'mesma potência:',{c:'r9',fill:K.navy})}${T(0,130,44,'mais tensão → MENOS corrente',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`<g transform="translate(-340,-150) scale(.5)">${showerIcon()}</g>${T(30,-160,44,'chuveiro 5.500 W',{c:'r9',fill:K.navy})}${T(0,-95,44,'127 V: ~43 A',{c:'r9',fill:K.orange})}`+sub('c1',0,0,`${T(0,-30,44,'220 V: 25 A → fio mais fino',{c:'r9',fill:'#22A55A'})}`)+sub('c2',0,0,`<rect x="-400" y="20" width="800" height="4" fill="#E8ECF5"/>${T(0,90,40,'aparelho 127 V ligado em 220 V:',{c:'r9',fill:K.navy})}${T(0,150,44,'(220 ÷ 127)² ≈ 3× a potência',{c:'r9',fill:'#E0301E'})}`)+sub('c3',0,0,`${T(0,210,44,'QUEIMA',{c:'r9',fill:'#E0301E'})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('ch', box(880,460,'e o choque?',`<g transform="translate(-250,-10) scale(1.2)">${sparkIcon()}</g>${T(110,-50,44,'220 V: mais FORTE',{c:'r9',fill:K.orange})}${T(110,40,44,'127 V também MATA',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'o gasto é em')}${T(0,10,64,'kWh',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(560,80,'a tensão muda a corrente',K.orange,'#fff',34))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-270,0)">${tm2('220')}</g>${T(-160,-30,44,'220 NÃO gasta mais,',{a:'start',c:'r9',fill:'#22A55A'})}${T(-160,50,44,'só exige ATENÇÃO',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
