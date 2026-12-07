/* EletriK - Disjuntor esquentando */
const qdr = (hot=false) => `<rect x="-170" y="-140" width="340" height="280" rx="16" fill="#E8ECF5" class="ol"/><rect x="-140" y="-60" width="280" height="110" rx="8" fill="#fff" class="ol" style="stroke-width:4"/>${[-105,-35,35,105].map((x,i)=>`<g transform="translate(${x},-5) scale(.42)">${breakerIcon('qd'+i)}</g>`).join('')}${hot?`<rect x="-176" y="-146" width="352" height="292" rx="20" fill="none" stroke="#E0301E" stroke-width="10" opacity=".7"/>`:''}`;
const fio = (c='#2A2A2A') => `<path d="M-150,0 H150" stroke="${K.navy}" stroke-width="30" stroke-linecap="round"/><path d="M-150,0 H150" stroke="${c}" stroke-width="18" stroke-linecap="round"/>`;
const screw = (loose) => `<circle r="60" fill="#C9D3F0" class="ol"/><path d="M-40,0 H40" stroke="${K.navy}" stroke-width="12" stroke-linecap="round" transform="rotate(${loose?30:0})"/>${loose?`<circle r="80" fill="none" stroke="#E0301E" stroke-width="8" stroke-dasharray="12 10"/>`:''}`;
const lamina = () => `<path d="M-14,-90 V60 Q-14,90 20,90" stroke="#D9822B" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M14,-90 V60" stroke="#9AA3BD" stroke-width="16" stroke-linecap="round"/>`;
const SG=[['tampa QUENTE, não só morna',thermoIcon()],['cheiro de queimado',stainIcon()],['escurecido ou deformado',stainIcon()],['desarma sozinho no calor',alertIcon()],['estalos ou chiado',sparkIcon()]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'DISJUNTOR') + T(540,495,84,'ESQUENTANDO?') +
    T(540,640,100,'CUIDADO!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(0,30) scale(1.1)">${qdr(true)}</g><g transform="translate(160,-150) scale(.7)">${thermoIcon()}</g>`)}</g>` + kikoCover() + coverBanner('DISJUNTOR QUENTE'),
  titles: [[0,2,'Disjuntor quente?','quente'],[3,4,'Mas atenção!','atenção'],[5,5,'Fogo na parede','Fogo'],[6,6,'Fica até o final!','final'],[7,7,'Morno é normal','normal'],
    [8,10,'Vamos fazer uma conta','conta'],[11,16,'5 sinais de alerta','sinais'],[17,18,'O que fazer','fazer'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[7,7],[8,8],[17,17],[19,19]], worry: [[4,4],[10,10],[13,13]], drop: [[s(10),s(11)]], sizzle: [[s(10),s(11)]], events: [],
  specs: () => {
    el('dA', box(480,460,null,`<g transform="translate(0,30) scale(1.1)">${qdr(true)}</g><g id="dahw">${heatWaves('dhw',[-60,0,60],-150)}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Troca por um maior,','que para de desarmar!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(340,84,'solução?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('pf', box(880,460,'o disjuntor protege o FIO',`<g transform="translate(-280,0) scale(1.1)">${breakerIcon('pf')}</g>${T(-150,-60,40,'disjuntor maior,',{a:'start'})}<g transform="translate(110,10) scale(.8)">${fio()}</g>${T(-150,90,40,'fio continua o MESMO',{a:'start',c:'r9',fill:K.blue})}${T(-150,150,36,'e esquenta sem proteção',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('fg', box(440,440,'fogo na parede',`<g transform="translate(0,0) scale(1.4)">${sparkIcon()}</g>`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O normal',`<g transform="translate(0,45) scale(.5)">${thermoIcon()}</g>`],['2','Borne frouxo',`<g transform="translate(0,45) scale(.4)">${screw(true)}</g>`],['3','O que fazer',`<g transform="translate(0,40) scale(.6)">${helmetIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('mor', box(880,460,'morno é normal',`<g transform="translate(-230,10) scale(1.1)">${lamina()}</g>${T(-100,-50,40,'perto do limite: MORNO',{a:'start',c:'r9',fill:'#22A55A'})}${T(-100,20,40,'a lâmina esquenta',{a:'start'})}${T(-100,80,40,'de propósito',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('cB', box(880,200,null,`<g transform="translate(-330,0) scale(.6)">${screw(false)}</g>${T(-230,-20,40,'disjuntor bom',{a:'start'})}${T(-230,50,36,'na corrente nominal',{a:'start',c:'r9',fill:K.navy})}${T(400,30,60,'~2-3 W',{a:'end',c:'r9',fill:'#22A55A'})}`), {x:540,y:560, in:s(8), out:s(11)});
    el('cL', box(880,200,null,`<g transform="translate(-330,0) scale(.6)">${screw(true)}</g>${T(-230,-20,40,'borne frouxo: ~0,05 Ω',{a:'start'})}`+sub('cw',0,0,`${T(-230,50,36,'20² × 0,05 = 7× mais',{a:'start',c:'r9',fill:'#E0301E'})}${T(400,30,60,'20 W',{a:'end',c:'r9',fill:'#E0301E'})}`)), {x:540,y:790, in:s(9), out:s(11), subs:[['cw',s(10)]]});
    el('sinais', box(900,580,null,SG.map(([l,ic],i)=>sub('sg'+i,0,-220+i*110,`<rect x="-420" y="-46" width="840" height="92" rx="22" fill="#FFE4D2"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-280,0) scale(.42)">${ic}</g>${T(-220,14,38,l,{a:'start'})}`)).join('')), {x:540,y:630, in:s(11,.3), out:s(17), subs:SG.map((g,i)=>['sg'+i,s(12+i)])});
    el('el', box(880,480,'o que fazer: eletricista',`<g transform="translate(-280,-20) scale(1.2)">${helmetIcon()}</g>${T(-150,-80,40,'reaperta os bornes',{a:'start'})}${T(-150,-10,40,'confere fio × disjuntor',{a:'start',c:'r9',fill:K.blue})}${T(-150,60,40,'troca o danificado',{a:'start'})}`+sub('dv',0,0,`${T(-150,140,40,'no limite? divide cargas',{a:'start',c:'r9',fill:K.orange})}`)), {x:540,y:620, in:s(17), out:s(19), subs:[['dv',s(18)]]});
    el('rule', box(880,440,null,`${T(0,-80,48,'NUNCA um disjuntor maior',{c:'r9',fill:'#E0301E'})}${T(0,10,64,'SEM TROCAR O FIO',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(420,80,'quente é aviso',K.orange,'#fff',38))), {x:540,y:620, in:s(19), out:s(20), subs:[['rr',s(19,.6)]]});
    el('resumo', box(880,440,null,`${T(-200,-30,44,'morno')}${T(-200,50,56,'NORMAL',{c:'r9',fill:'#22A55A'})}${T(200,-30,44,'quente + cheiro')}${T(200,50,56,'NÃO É',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => { animWaves('dhw',t,1); },
});
