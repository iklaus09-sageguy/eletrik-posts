/* EletriK - Câmera de segurança e nobreak */
const cam = () => `<rect x="-70" y="-30" width="130" height="60" rx="14" fill="#fff" class="ol"/><circle cx="40" cy="0" r="20" fill="#1E2433" class="ol" style="stroke-width:4"/><circle cx="40" cy="0" r="8" fill="#4DA8FF"/><path d="M-50,30 V70 H-90" stroke="${K.navy}" stroke-width="8" fill="none"/>`;
const dvr = () => `<rect x="-90" y="-30" width="180" height="60" rx="8" fill="#1E2433" class="ol"/><circle cx="-60" cy="0" r="6" fill="#22A55A"/><circle cx="-40" cy="0" r="6" fill="#E0301E"/><rect x="0" y="-10" width="70" height="20" rx="4" fill="#3A4152"/>`;
const ups = () => `<rect x="-60" y="-80" width="120" height="160" rx="12" fill="#3A4152" class="ol"/><rect x="-40" y="-60" width="80" height="40" rx="6" fill="#7FD49A"/><path d="M-10,0 L-25,30 H0 L-10,60 L20,20 H-5 Z" fill="#FFD84D"/>`;
const battN = () => `<rect x="-70" y="-40" width="130" height="80" rx="8" fill="#22A55A" class="ol"/><rect x="60" y="-15" width="14" height="30" fill="${K.navy}"/>${T(-5,14,30,'12 V',{c:'r9',fill:'#fff'})}`;
const thief = () => `<circle cx="0" cy="-50" r="30" fill="#1E2433" class="ol"/><rect x="-22" y="-58" width="44" height="12" rx="6" fill="#fff"/><rect x="-35" y="-20" width="70" height="90" rx="16" fill="#1E2433" class="ol"/>`;
const IT=[['NOBREAK dedicado (câmeras + gravador)',`<g transform="scale(.3)">${ups()}</g>`],['tomada própria com DPS (raio)',`<g transform="scale(.45)">${sparkIcon()}</g>`],['cabo SEPARADO e conector protegido',`<g transform="scale(.3)">${cam()}</g>`],['interfone e portão na RESERVA também',`<g transform="scale(.3)">${battN()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'CÂMERA DE SEGURANÇA') + T(540,495,84,'E SE FALTAR LUZ?') +
    T(540,640,100,'NOBREAK!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-60,-80) scale(1.3)">${cam()}</g><g transform="translate(-60,100) scale(1)">${dvr()}</g><g transform="translate(140,50) scale(.9)">${ups()}</g>`)}</g>` + kikoCover() + coverBanner('CÂMERAS'),
  titles: [[0,2,'Liga num benjamim?','benjamim'],[3,4,'Mas atenção!','atenção'],[5,5,'Energia reserva','reserva'],[6,6,'Fica até o final!','final'],[7,7,'Fonte nobreak','nobreak'],
    [8,11,'A conta','conta'],[12,16,'4 pontos','pontos'],[17,17,'Esconda o gravador','gravador'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[4,4]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-40,-60) scale(1.3)">${cam()}</g><g transform="translate(-40,110)">${dvr()}</g><g transform="translate(160,-130) scale(.5)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Liga num benjamim','atrás da TV!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(360,84,'e se faltar luz?',K.navy,'#fff',38), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('lr', box(880,460,'o ladrão sabe',`<g transform="translate(-280,20) scale(1.2)">${thief()}</g><g transform="translate(-140,10) scale(.7)">${breakerIcon('cl')}</g>${T(160,-60,40,'desligou o disjuntor:',{c:'r9',fill:K.navy})}<g transform="translate(90,40) scale(.8)" opacity=".4">${cam()}</g>${T(200,140,40,'câmeras APAGADAS',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('rv', box(440,440,'precisa de',`<g transform="translate(0,-30) scale(1.1)">${battN()}</g>${T(0,90,40,'ENERGIA',{c:'r9',fill:'#22A55A'})}${T(0,140,40,'RESERVA',{c:'r9',fill:'#22A55A'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','Quanto gasta',T(0,70,60,'R$',{c:'r9',fill:K.blue})],['2','A bateria',`<g transform="translate(0,45) scale(.5)">${battN()}</g>`],['3','A instalação',`<g transform="translate(0,45) scale(.4)">${cam()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('fn', box(880,460,'fonte nobreak 12 V',`<g transform="translate(-260,0) scale(1.1)">${ups()}</g><path d="M-190,0 H-40" stroke="${K.navy}" stroke-width="6"/>${[-80,0,80,160].map((y,i)=>`<g transform="translate(${60+(i%2)*170},${-60+Math.floor(i/2)*110}) scale(.6)">${cam()}</g>`).join('')}${T(140,170,32,'sem inversor: menos perda',{c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,40,'4 câmeras × 5 W + gravador 15 W ≈ 35 W')}`+sub('c1',0,0,`${T(0,-95,46,'24 h × 30 dias ≈ 25 kWh ≈ R$ 23',{c:'r9',fill:K.orange})}`)+sub('c2',0,0,`<rect x="-400" y="-55" width="800" height="4" fill="#E8ECF5"/>${T(0,10,42,'bateria 12 V 7 Ah ≈ 84 Wh × 80%',{c:'r9',fill:K.navy})}`)+sub('c3',0,0,`${T(0,110,56,'≈ 2 HORAS sem luz',{c:'r9',fill:'#22A55A'})}${T(0,170,34,'quer mais? bateria maior',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,30,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('gv', box(880,460,'esconda o gravador',`<g transform="translate(-230,20) scale(1.3)">${dvr()}</g>${T(180,-40,40,'levou o gravador,',{c:'r9',fill:K.navy})}${T(180,30,44,'levou as IMAGENS',{c:'r9',fill:'#E0301E'})}${T(180,110,34,'(ou grave na nuvem)',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,44,'câmera sem energia reserva')}${T(0,10,60,'NÃO PROTEGE',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,460,null,`<g transform="translate(-270,0) scale(1)">${ups()}</g>${T(-160,-30,40,'gasta ~R$ 23/mês,',{a:'start',c:'r9',fill:K.navy})}${T(-160,50,40,'+ BATERIA e DPS',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
