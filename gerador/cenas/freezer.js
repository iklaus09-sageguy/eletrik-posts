/* EletriK - Freezer horizontal x vertical */
const fzH = (open=false) => `<rect x="-160" y="-70" width="320" height="160" rx="16" fill="#fff" class="ol"/>${open?`<path d="M-160,-70 L-140,-170 H180 L160,-70" fill="#E8ECF5" class="ol" style="stroke-width:5"/>`:`<rect x="-166" y="-90" width="332" height="30" rx="10" fill="#E8ECF5" class="ol" style="stroke-width:5"/>`}<rect x="-40" y="-56" width="80" height="12" rx="6" fill="#9AA3BD"/>`;
const fzV = (open=false) => `<rect x="-90" y="-160" width="180" height="320" rx="16" fill="#fff" class="ol"/>${open?`<path d="M90,-160 L170,-130 V190 L90,160" fill="#E8ECF5" class="ol" style="stroke-width:5"/>`:''}<rect x="60" y="-60" width="12" height="80" rx="6" fill="#9AA3BD"/>`;
const cold = (dir) => `${[0,1,2].map(i=>`<path d="M${-30+i*30},0 q10,${dir*20} 0,${dir*40} t0,${dir*40}" stroke="#5BB6F0" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}`;
const procel = () => `<rect x="-50" y="-60" width="100" height="120" rx="10" fill="#fff" class="ol"/><rect x="-36" y="-40" width="72" height="22" fill="#22A55A"/>${T(0,-22,18,'A',{c:'r9',fill:'#fff'})}<rect x="-36" y="-10" width="56" height="18" fill="#9BD15A"/><rect x="-36" y="14" width="40" height="18" fill="#FFD84D"/>`;
const DI=[['longe do calor, 10 cm de folga',`<g transform="scale(.42)">${thermoIcon()}</g>`],['teste da folha na borracha',`<rect x="-24" y="-30" width="48" height="60" rx="4" fill="#fff" class="ol" style="stroke-width:3"/>`],['nada de comida quente',`<g transform="scale(.42)">${alertIcon()}</g>`],['horizontal: degelo > 0,5 cm',T(0,12,30,'❄',{c:'r9',fill:'#5BB6F0'})],['selo PROCEL, etiqueta A',`<g transform="scale(.42)">${procel()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'FREEZER') + T(540,495,72,'HORIZONTAL OU VERTICAL?') +
    T(540,640,100,'NÃO É IGUAL!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(520,460,null,`<g transform="translate(-110,60) scale(.75)">${fzH()}</g><g transform="translate(140,10) scale(.75)">${fzV()}</g>`)}</g>` + kikoCover() + coverBanner('FREEZER'),
  titles: [[0,2,'Qual gasta menos?','menos'],[3,4,'Mas atenção!','atenção'],[5,5,'Aparece na conta','conta'],[6,6,'Fica até o final!','final'],[7,7,'Como funciona','funciona'],
    [8,10,'Vamos fazer uma conta','conta'],[11,11,'Vantagens do vertical','vertical'],[12,17,'5 dicas','dicas'],[18,18,'Na tomada','tomada'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[7,7],[8,8],[12,12],[19,19]], worry: [[5,5]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('fA', box(520,460,null,`<g transform="translate(-110,60) scale(.75)">${fzH()}</g><g transform="translate(140,10) scale(.75)">${fzV()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Tanto faz, só','muda o formato!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'lógico?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('ar', box(880,480,'o ar frio é pesado',`${sub('a0',-210,0,`<g transform="translate(0,-10) scale(.7)">${fzV(true)}</g><g transform="translate(110,40)">${cold(1)}</g>${T(0,190,34,'vertical: ESCORRE',{c:'r9',fill:'#E0301E'})}`)}${sub('a1',210,0,`<g transform="translate(0,40) scale(.75)">${fzH(true)}</g>${T(0,190,34,'horizontal: FICA',{c:'r9',fill:'#22A55A'})}`)}`), {x:540,y:620, in:s(4), out:s(5), subs:[['a0',s(4,.3)],['a1',s(4,.65)]]});
    el('cc', box(440,440,'aparece na conta',`${T(0,40,120,'R$',{c:'r9',fill:K.orange})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','A conta',T(0,70,90,'R$',{c:'r9',fill:K.blue})],['2','Vantagens',`<g transform="translate(0,45) scale(.3)">${fzV()}</g>`],['3','5 dicas',T(0,70,110,'5',{c:'r9',fill:K.orange})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cp', box(880,460,'compressor tira o calor',`<g transform="translate(-230,20) scale(.8)">${fzH()}</g>${T(-20,-30,42,'mais calor entrando',{a:'start'})}${T(-20,40,46,'= mais TRABALHO',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('cH', box(880,230,null,`<g transform="translate(-330,10) scale(.4)">${fzH()}</g>${T(-230,-20,38,'horizontal ~300 L: ~35 kWh',{a:'start'})}${T(400,50,56,'R$ 32',{a:'end',c:'r9',fill:'#22A55A'})}`), {x:540,y:540, in:s(8), out:s(11)});
    el('cV', box(880,230,null,`<g transform="translate(-340,0) scale(.32)">${fzV()}</g>${T(-230,-20,38,'vertical frost free: ~55 kWh',{a:'start'})}${T(400,50,56,'R$ 50',{a:'end',c:'r9',fill:'#E0301E'})}`), {x:540,y:790, in:s(9), out:s(11)});
    el('dif', pill(560,80,'~R$ 18/mês · > R$ 200/ano',K.orange,'#fff',34), {x:540,y:410, in:s(10), out:s(11)});
    el('van', box(880,460,'vantagens do vertical',`<g transform="translate(-250,0) scale(.85)">${fzV()}</g>${T(-90,-60,44,'ocupa menos CHÃO',{a:'start',c:'r9',fill:K.blue})}${T(-90,10,44,'organiza melhor',{a:'start'})}${T(-90,80,44,'frost free: sem degelo',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(11), out:s(12)});
    el('dic', box(900,580,null,DI.map(([l,ic],i)=>sub('di'+i,0,-220+i*110,`<rect x="-420" y="-46" width="840" height="92" rx="22" fill="#E3F6EA"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-210,14,36,l,{a:'start'})}`)).join('')), {x:540,y:630, in:s(12,.3), out:s(18), subs:DI.map((g,i)=>['di'+i,s(13+i)])});
    el('tom', box(860,420,'na tomada',`<g transform="translate(-240,0) scale(1.3)">${plugIcon()}</g>${T(-80,-30,44,'sem benjamim',{a:'start',c:'r9',fill:'#E0301E'})}${T(-80,30,44,'sem extensão',{a:'start',c:'r9',fill:'#E0301E'})}${T(-80,100,44,'com fio TERRA',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('rule', box(880,440,null,`${T(0,-80,44,'espaço livre + uso de estoque?')}${T(0,10,72,'HORIZONTAL',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(360,80,'gasta menos',K.orange,'#fff',38))), {x:540,y:620, in:s(19), out:s(20), subs:[['rr',s(19,.6)]]});
    el('resumo', box(880,480,null,`<g transform="translate(0,-60) scale(.8)">${fzH()}</g>${T(0,110,44,'o frio é pesado,')}${T(0,190,58,'o horizontal SEGURA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => {},
});
