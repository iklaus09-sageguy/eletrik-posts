/* EletriK - Purificador e bebedouro */
const puri = () => `<rect x="-90" y="-150" width="180" height="300" rx="20" fill="#E8ECF5" class="ol"/><rect x="-60" y="-120" width="120" height="70" rx="12" fill="#fff" class="ol" style="stroke-width:4"/>${T(0,-75,24,'8°C',{c:'r9',fill:K.blue})}<rect x="-20" y="-20" width="40" height="30" rx="6" fill="#9AA3BD" class="ol" style="stroke-width:3"/><rect x="-60" y="90" width="120" height="20" rx="6" fill="#C9D3F0" class="ol" style="stroke-width:3"/>`;
const comp = () => `<ellipse cx="0" cy="10" rx="60" ry="46" fill="#3A4152" class="ol"/><rect x="-14" y="-50" width="28" height="30" fill="#3A4152" class="ol" style="stroke-width:4"/>`;
const pelt = () => `<rect x="-60" y="-40" width="120" height="80" rx="6" fill="#fff" class="ol"/>${[-36,-12,12,36].map(x=>`<rect x="${x-8}" y="-26" width="16" height="52" fill="#C9D3F0"/>`).join('')}<path d="M-60,40 V70 M60,40 V70" stroke="#E0301E" stroke-width="6"/>`;
const bebe = () => `<rect x="-80" y="-60" width="160" height="210" rx="16" fill="#E8ECF5" class="ol"/><path d="M-60,-60 Q-70,-170 0,-170 Q70,-170 60,-60 Z" fill="#9FC2FF" class="ol" opacity=".9"/><circle cx="-30" cy="0" r="14" fill="#5BB6F0" class="ol" style="stroke-width:3"/><circle cx="30" cy="0" r="14" fill="#E0301E" class="ol" style="stroke-width:3"/>`;
const DI=[['não usa quente? desliga',`<circle r="22" fill="#E0301E" class="ol" style="stroke-width:3"/>`],['longe do calor, grade ventilada',`<g transform="scale(.42)">${thermoIcon()}</g>`],['etiqueta INMETRO e kWh/mês',T(0,12,28,'kWh',{c:'r9',fill:K.blue})],['troca o refil no prazo',`<g transform="scale(.42)">${alertIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'PURIFICADOR') + T(540,495,84,'GASTA MUITO?') +
    T(540,640,100,'DEPENDE DO TIPO!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,20) scale(1)">${puri()}</g><g transform="translate(140,-110) scale(.8)">${bigQ()}</g>`)}</g>` + kikoCover() + coverBanner('PURIFICADOR'),
  titles: [[0,2,'Gasta muito?','muito'],[3,4,'Mas atenção!','atenção'],[5,5,'O tipo muda tudo','tipo'],[6,6,'Fica até o final!','final'],[7,7,'Os 2 tipos','tipos'],
    [8,10,'Vamos fazer uma conta','conta'],[11,15,'4 dicas','dicas'],[16,16,'Na tomada','tomada'],[17,17,'Regra de ouro','ouro'],[18,18,'Resumindo',''],[19,20,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 19,
  point: [[3,3],[7,7],[8,8],[11,11],[17,17]], worry: [[9,9]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('pA', box(480,460,null,`<g transform="translate(0,20)">${puri()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Não gasta nada,','é só um filtro!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(360,84,'verdade?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('gl', box(880,460,null,`<g transform="translate(-260,0) scale(.9)">${puri()}</g>${T(-110,-60,42,'filtro: não gasta',{a:'start',c:'r9',fill:'#22A55A'})}${T(-110,10,42,'o que GELA, sim',{a:'start',c:'r9',fill:'#E0301E'})}${T(-110,90,48,'24 h por dia',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('tp', box(440,440,'o tipo muda tudo',`<g transform="translate(-90,0) scale(.9)">${comp()}</g><g transform="translate(90,0) scale(.9)">${pelt()}</g>${T(0,140,60,'?',{c:'r9',fill:K.orange})}`), {x:470,y:620, in:s(5), out:s(6)});
    [['1','Os 2 tipos',`<g transform="translate(0,45) scale(.6)">${comp()}</g>`],['2','A conta',T(0,70,90,'R$',{c:'r9',fill:K.orange})],['3','4 dicas',T(0,70,110,'4',{c:'r9',fill:K.blue})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('ti', box(880,460,'dois jeitos de gelar',`${sub('t0',-210,0,`<g transform="translate(0,-40) scale(1.2)">${comp()}</g>${T(0,80,40,'COMPRESSOR',{c:'r9',fill:K.blue})}${T(0,130,32,'igual geladeira',{c:'r9',fill:K.navy})}`)}${sub('t1',210,0,`<g transform="translate(0,-40) scale(1.2)">${pelt()}</g>${T(0,80,40,'PLACA ELETRÔNICA',{c:'r9',fill:K.orange})}${T(0,130,32,'menos eficiente',{c:'r9',fill:'#E0301E'})}`)}`), {x:540,y:620, in:s(7), out:s(8), subs:[['t0',s(7,.15)],['t1',s(7,.55)]]});
    el('cC', box(880,200,null,`<g transform="translate(-350,0) scale(.6)">${comp()}</g>${T(-260,14,40,'compressor: ~15 kWh',{a:'start'})}${T(400,18,56,'R$ 13',{a:'end',c:'r9',fill:'#22A55A'})}`), {x:540,y:500, in:s(8), out:s(11)});
    el('cP', box(880,200,null,`<g transform="translate(-350,0) scale(.6)">${pelt()}</g>${T(-260,14,40,'placa: ~30 kWh (2×)',{a:'start'})}${T(400,18,56,'R$ 27',{a:'end',c:'r9',fill:'#E0301E'})}`), {x:540,y:720, in:s(9), out:s(11)});
    el('cB', pill(620,80,'bebedouro com quente: > 40 kWh',K.orange,'#fff',32), {x:470,y:900, in:s(10), out:s(11)});
    el('dic', box(900,540,null,DI.map(([l,ic],i)=>sub('di'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E3F6EA"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-210,14,36,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(11,.3), out:s(16), subs:DI.map((g,i)=>['di'+i,s(12+i)])});
    el('tom', box(860,420,'tomada com terra',`<g transform="translate(-240,0) scale(.8)">${bebe()}</g>${T(-90,-20,44,'água + metal',{a:'start'})}${T(-90,60,48,'pedem TERRA',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(16), out:s(17)});
    el('rule', box(880,440,null,`${T(0,-80,44,'na compra, prefira')}${T(0,10,72,'COMPRESSOR',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(500,80,'desliga o quente sem uso',K.orange,'#fff',34))), {x:540,y:620, in:s(17), out:s(18), subs:[['rr',s(17,.6)]]});
    el('resumo', box(880,480,null,`<g transform="translate(-220,0) scale(.8)">${puri()}</g>${T(60,-40,40,'filtro: NÃO gasta',{a:'start',c:'r9',fill:'#22A55A'})}${T(60,30,40,'gelar e esquentar:',{a:'start'})}${T(60,100,56,'GASTAM',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(18), out:s(19)});
  },
  fx: (t) => {},
});
