/* EletriK - Lâmpada fantasma */
const bulb = (id, glow=1) => `<circle id="${id}_g" r="120" fill="#FFE07A" opacity="${glow*.35}"/><path d="M-70,-20 A70,70 0 1,1 70,-20 Q70,20 40,45 V70 H-40 V45 Q-70,20 -70,-20 Z" fill="#FFF3C4" class="ol"/><rect x="-40" y="70" width="80" height="22" rx="6" fill="#B9C2DA" class="ol" style="stroke-width:4"/><rect x="-36" y="92" width="72" height="20" rx="6" fill="#B9C2DA" class="ol" style="stroke-width:4"/>`;
const sw = (led=false) => `<rect x="-80" y="-120" width="160" height="240" rx="22" fill="#fff" class="ol"/><rect x="-40" y="-70" width="80" height="140" rx="12" fill="#EEF1FA" class="ol" style="stroke-width:4"/><rect x="-34" y="0" width="68" height="64" rx="10" fill="#C9D3F0" class="ol" style="stroke-width:3"/>${led?`<circle cx="0" cy="95" r="12" fill="${K.orange}"/>`:''}`;
const ghost = () => `<path d="M-60,60 V-10 A60,60 0 0,1 60,-10 V60 L40,45 L20,60 L0,45 L-20,60 L-40,45 Z" fill="#fff" class="ol"/><circle cx="-22" cy="-10" r="9" fill="${K.navy}"/><circle cx="22" cy="-10" r="9" fill="${K.navy}"/>`;
const conduit = () => `<rect x="-200" y="-50" width="400" height="100" rx="50" fill="#EEF1FA" class="ol"/>${[['#E0301E',-22],['#4FA3E0',0],['#2A2A2A',22]].map(([c,y])=>`<path d="M-190,${y} H190" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`).join('')}`;
VIDEO({
  cover: () => coverBase() + T(540,410,78,'LÂMPADA ACESA') + T(540,495,78,'COM TUDO DESLIGADO?') +
    T(540,640,100,'NÃO É FANTASMA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(500,460,null,`<g transform="translate(-80,0) scale(1.05)">${bulb('cv',.5)}</g><g transform="translate(130,30) scale(.8)">${sw()}</g>`)}</g>` + kikoCover() + coverBanner('LÂMPADA FANTASMA'),
  titles: [[0,2,'Lâmpada fantasma?','fantasma'],[3,4,'Mas atenção!','atenção'],[5,5,'Uma é perigosa','perigosa'],[6,6,'Fica até o final!','final'],[7,9,'Vamos fazer uma conta','conta'],
    [10,14,'As 3 causas','causas'],[15,18,'Como resolver','resolver'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [[s(14,.5),820,420,8,'ZAP!','buzz']], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[6,6],[7,7],[10,10],[19,19]], worry: [[5,5],[14,14]], drop: [[s(14),s(15)]], sizzle: [], events: [],
  specs: () => {
    el('lA', box(520,460,null,`<g transform="translate(-90,0) scale(1.1)">${bulb('la',.5)}</g><g transform="translate(140,30) scale(.85)">${sw()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('É fantasma!','Ou é defeito.'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(340,84,'mistério?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pouco', box(860,420,null,`<g transform="translate(-250,0) scale(.9)">${bulb('pc',.6)}</g>${T(-90,-20,48,'a LED gasta tão pouco',{a:'start'})}${T(-90,60,48,'que um fiozinho de',{a:'start'})}${T(-90,120,48,'corrente já acende',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('per', box(440,460,'uma é perigosa',`<g transform="translate(0,30) scale(1.2)">${alertIcon()}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('perQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','A conta',T(0,60,120,'÷',{c:'r9',fill:K.blue})],['2','3 causas',T(0,70,110,'3',{c:'r9',fill:K.orange})],['3','Resolver',`<g transform="translate(0,25) scale(1.3)">${badgeOK('pv3')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('k0', box(880,400,'LED de 9 W em 127 V',`<g transform="translate(-260,0) scale(.85)">${bulb('k0',1)}</g>${T(-110,30,96,'~70 mA',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('k1', box(880,440,'pra brilhar fraquinho',`<g transform="translate(-260,0) scale(.85)">${bulb('k1',.3)}</g>${T(-110,-10,96,'1 a 2 mA',{a:'start',c:'r9',fill:K.orange})}${T(-110,70,44,'~2% do normal',{a:'start'})}`), {x:540,y:620, in:s(8), out:s(9)});
    el('k2', box(880,440,'a antiga, de 60 W',`<g transform="translate(-260,0) scale(.85)">${bulb('k2',0)}</g>${T(-110,-20,80,'~470 mA',{a:'start',c:'r9',fill:K.blue})}${T(-110,60,40,'com 2 mA nem esquentava',{a:'start'})}`), {x:540,y:620, in:s(9), out:s(10)});
    el('c1', box(880,440,'1: interruptor com luzinha',`<g transform="translate(-250,0) scale(1.1)">${sw(true)}</g>${T(-110,-10,46,'pra luzinha acender,',{a:'start'})}${T(-110,60,46,'passa corrente',{a:'start'})}${T(-110,120,46,'pela lâmpada',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(11), out:s(12)});
    el('c2', box(880,440,'2: fio comprido',`<g transform="translate(-180,-20) scale(.8)">${conduit()}</g>${T(-340,120,40,'fios lado a lado',{a:'start'})}${T(120,-10,48,'eles',{a:'start'})}${T(120,60,56,'INDUZEM',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(12), out:s(13)});
    el('c3', box(880,480,'3: interruptor no neutro',`${sub('n0',0,-70,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#E3F6EA"/>${T(-360,16,42,'certo: corta a',{a:'start'})}${T(360,18,56,'FASE',{a:'end',c:'r9',fill:'#22A55A'})}`)}${sub('n1',0,80,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#FFE4D2"/>${T(-360,16,42,'errado: corta o',{a:'start'})}${T(360,18,56,'NEUTRO',{a:'end',c:'r9',fill:'#E0301E'})}`)}`), {x:540,y:620, in:s(13), out:s(15), subs:[['n0',s(13,.1)],['n1',s(13,.35)]]});
    el('choque', stampSVG('TROCOU A LÂMPADA?','CHOQUE NO BOCAL!','#E0301E',680), {x:460,y:960,r:-4, in:s(14,.3), out:s(15), sfx:'buzz'});
    el('r0', row(1,'Luzinha','interruptor sem luz',`<g transform="scale(.3)">${sw(true)}</g>`), {x:540,y:450, in:s(16), out:s(19)});
    el('r1', row(2,'Fio comprido','driver melhor ou componente',`<g transform="scale(.3)">${conduit()}</g>`), {x:540,y:620, in:s(17), out:s(19)});
    el('r2', row(3,'Neutro','eletricista: corte na fase',`<g transform="scale(.6)">${helmetIcon()}</g>`), {x:540,y:790, in:s(18), out:s(19)});
    el('rule', box(880,460,null,`<g transform="translate(-260,0) scale(1.3)">${breakerIcon('rb')}</g>${T(-120,-40,46,'vai trocar a lâmpada?',{a:'start'})}${T(-120,40,46,'desliga o DISJUNTOR',{a:'start',c:'r9',fill:K.orange})}${T(-120,100,40,'não só o interruptor',{a:'start'})}`), {x:540,y:620, in:s(19), out:s(20)});
    el('resumo', box(880,480,null,`<g transform="translate(-200,-80) scale(1.1)">${ghost()}</g>${T(-200,30,110,'✕',{c:'r9',fill:'#E0301E'})}<g transform="translate(160,-70) scale(.8)">${bulb('rs',.4)}</g>${T(0,110,46,'corrente pequena, ou')}${T(0,190,72,'LIGAÇÃO ERRADA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => { const f=.5+.2*Math.sin(t*3); ['la'].forEach(i=>$(i+'_g').setAttribute('opacity',f*.35)); },
});
