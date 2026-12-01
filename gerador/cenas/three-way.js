/* EletriK - Interruptor paralelo */
const bulb = (id) => `<circle id="${id}_g" r="110" fill="#FFE07A" opacity="0"/><path d="M-70,-20 A70,70 0 1,1 70,-20 Q70,20 40,45 V70 H-40 V45 Q-70,20 -70,-20 Z" id="${id}_b" fill="#E8ECF5" class="ol"/><rect x="-40" y="70" width="80" height="22" rx="6" fill="#B9C2DA" class="ol" style="stroke-width:4"/>`;
/* diagram: switch A at x=-260, switch B at x=160, two travelers y=-50 and y=50 */
const diag = (id) => `<path d="M-400,0 H-300" stroke="#E0301E" stroke-width="10"/>${T(-400,-20,28,'fase',{a:'start',c:'r9',fill:'#E0301E'})}
  <circle cx="-300" cy="0" r="14" fill="${K.navy}"/><path d="M-220,-60 H120 M-220,60 H120" stroke="${K.navy}" stroke-width="8"/>${T(-50,-75,26,'retorno 1',{c:'r8',fill:'#55608A'})}${T(-50,100,26,'retorno 2',{c:'r8',fill:'#55608A'})}
  <circle cx="-220" cy="-60" r="10" fill="${K.navy}"/><circle cx="-220" cy="60" r="10" fill="${K.navy}"/><circle cx="120" cy="-60" r="10" fill="${K.navy}"/><circle cx="120" cy="60" r="10" fill="${K.navy}"/>
  <path id="${id}_A" d="M-300,0 L-222,-60" stroke="${K.orange}" stroke-width="12" stroke-linecap="round"/><path id="${id}_B" d="M200,0 L122,-60" stroke="${K.orange}" stroke-width="12" stroke-linecap="round"/>
  <circle cx="200" cy="0" r="14" fill="${K.navy}"/><path d="M200,0 H300" stroke="${K.navy}" stroke-width="8"/><g transform="translate(350,-10) scale(.5)">${bulb(id+'_l')}</g>${T(-260,150,28,'paralelo A',{c:'r9',fill:K.blue})}${T(160,150,28,'paralelo B',{c:'r9',fill:K.blue})}`;
const sw = () => `<rect x="-80" y="-120" width="160" height="240" rx="22" fill="#fff" class="ol"/><rect x="-40" y="-70" width="80" height="140" rx="12" fill="#EEF1FA" class="ol" style="stroke-width:4"/><rect x="-34" y="-64" width="68" height="64" rx="10" fill="#C9D3F0" class="ol" style="stroke-width:3"/>`;
const stairs = () => `<path d="M-150,100 H-90 V50 H-30 V0 H30 V-50 H90 V-100 H150" stroke="${K.navy}" stroke-width="12" fill="none" stroke-linejoin="round"/>`;
const tape = () => `<rect x="-80" y="-30" width="160" height="60" rx="30" fill="#2A2A2A" class="ol"/><path d="M-60,-10 H60" stroke="#555" stroke-width="6"/>`;
const COMB=[['A ↑','B ↑','ACENDE','#22A55A'],['A ↑','B ↓','APAGA','#E0301E'],['A ↓','B ↑','APAGA','#E0301E'],['A ↓','B ↓','ACENDE','#22A55A']];
VIDEO({
  cover: () => coverBase() + T(540,410,78,'LUZ DE DOIS') + T(540,495,78,'LUGARES?') +
    T(540,640,100,'O THREE-WAY!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(520,440,null,`<g transform="translate(-140,30) scale(.8)">${sw()}</g><g transform="translate(140,30) scale(.8)">${sw()}</g><g transform="translate(0,-110) scale(.55)">${bulb('cv')}</g>`)}</g>` + kikoCover() + coverBanner('PARALELO'),
  init: () => { $('cv_g').setAttribute('opacity',.6); $('cv_b').setAttribute('fill','#FFF3C4'); },
  titles: [[0,2,'Luz de dois lugares?','dois'],[3,4,'Mas atenção!','atenção'],[5,5,'O segredo','segredo'],[6,6,'Fica até o final!','final'],[7,9,'Como funciona','funciona'],
    [10,12,'Vamos fazer uma conta','conta'],[13,16,'3 erros de ligação','erros'],[17,17,'Dica de economia','economia'],[18,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [[s(9,.15),860,380,8,'CLICK!','clack'],[s(9,.55),860,380,-6,'CLICK!','clack']], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[6,6],[8,8],[10,10],[18,18]], worry: [[4,4],[15,15]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('tA', box(560,440,null,`<g transform="translate(-150,40) scale(.8)">${sw()}</g><g transform="translate(150,40) scale(.8)">${sw()}</g><g transform="translate(0,-90) scale(.55)">${bulb('ta')}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Dois interruptores','comuns e pronto!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'simples?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('serie', box(880,420,'dois comuns em série',`<path d="M-380,0 H380" stroke="${K.navy}" stroke-width="8"/>${[-150,100].map(x=>`<g transform="translate(${x},0)"><rect x="-50" y="-30" width="100" height="60" rx="10" fill="#fff" class="ol" style="stroke-width:5"/><path d="M-30,10 L30,-20" stroke="${K.orange}" stroke-width="8" stroke-linecap="round"/></g>`).join('')}${T(0,120,44,'só acende com os DOIS',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('seg', box(440,460,'o segredo',`<g transform="translate(0,30) scale(1.1)">${sw()}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('segQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','Como funciona',`<g transform="translate(0,40) scale(.5)">${sw()}</g>`],['2','A conta',T(0,70,110,'4',{c:'r9',fill:K.blue})],['3','Os erros',`<g transform="translate(0,25) scale(1.3)">${badgeX('pv3')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('tipo', box(880,420,null,`${sub('ty0',0,-70,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#EEF1FA"/>${T(-360,16,44,'comum',{a:'start'})}${T(360,18,48,'abre e fecha',{a:'end',c:'r9',fill:K.navy})}`)}${sub('ty1',0,80,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#FFE4D2"/>${T(-360,16,44,'paralelo',{a:'start'})}${T(360,18,48,'2 caminhos',{a:'end',c:'r9',fill:K.orange})}`)}`), {x:540,y:620, in:s(7), out:s(8), subs:[['ty0',s(7,.1)],['ty1',s(7,.45)]]});
    el('dg', box(900,440,'2 retornos = 2 pontes',`<g transform="translate(-20,0) scale(.95)">${diag('dg')}</g>`), {x:540,y:620, in:s(8), out:s(10)});
    el('comb', box(900,520,'4 combinações',COMB.map(([a,b,r,c],i)=>sub('cb'+i,0,-160+i*110,`<rect x="-410" y="-50" width="820" height="100" rx="22" fill="#EEF1FA"/>${T(-330,16,46,a,{c:'r9',fill:K.blue})}${T(-150,16,46,b,{c:'r9',fill:K.blue})}${T(360,18,50,r,{a:'end',c:'r9',fill:c})}`)).join('')), {x:540,y:650, in:s(10), out:s(12), subs:COMB.map((x,i)=>['cb'+i,s(10,.15+i*.15)])});
    el('troca', pill(560,76,'qualquer toque TROCA o estado',K.orange,'#fff',34), {x:470,y:950, in:s(11), out:s(12)});
    el('inter', box(880,420,'3 lugares? intermediário',`${[-280,0,280].map((x,i)=>`<g transform="translate(${x},-10) scale(.7)">${sw()}</g>${T(x,130,28,['paralelo','intermediário','paralelo'][i],{c:'r9',fill:i==1?K.orange:K.blue})}`).join('')}`), {x:540,y:620, in:s(12), out:s(13)});
    el('e0', row(1,'Comum no lugar errado','funciona de um lado só',`<g transform="scale(.3)">${sw()}</g>`), {x:540,y:450, in:s(14), out:s(17)});
    el('e1', row(2,'Cortando o neutro','o bocal fica com energia',`<g transform="scale(.6)">${alertIcon()}</g>`), {x:540,y:620, in:s(15), out:s(17)});
    el('e2', row(3,'Emenda só com fita','esquenta e dá mau contato',`<g transform="scale(.4)">${tape()}</g>`), {x:540,y:790, in:s(16), out:s(17)});
    el('eco', box(860,420,'corredor e escada',`<g transform="translate(-250,0) scale(.9)">${stairs()}</g>${T(-90,-20,48,'apaga de onde chegou',{a:'start'})}${T(-90,60,56,'nada de luz à toa',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(900,440,'regra do paralelo',`<g transform="translate(-20,0) scale(.95)">${diag('rl')}</g>`), {x:540,y:620, in:s(18), out:s(20)});
    el('desl', pill(620,76,'disjuntor desligado + eletricista',K.navy,'#fff',34), {x:470,y:950, in:s(19), out:s(20)});
    el('resumo', box(880,480,null,`<g transform="translate(0,-100) scale(.8)">${diag('rs')}</g>${T(0,110,46,'chave de 2 caminhos:')}${T(0,190,64,'MESMA PONTE ACENDE',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => {
    const setS=(id,a,b)=>{ $(id+'_A').setAttribute('d',a?'M-300,0 L-222,-60':'M-300,0 L-222,60'); $(id+'_B').setAttribute('d',b?'M200,0 L122,-60':'M200,0 L122,60'); const on=a===b; $(id+'_l_g').setAttribute('opacity',on?.7:0); $(id+'_l_b').setAttribute('fill',on?'#FFF3C4':'#E8ECF5'); };
    const ph=t<s(9,.15)?0:t<s(9,.55)?1:2; setS('dg', ph!==1, ph===0||ph===2?ph===0:true);
    setS('rl',true,true); setS('rs',true,true);
    const on=Math.floor(t*1.2)%2===0; $('ta_g').setAttribute('opacity',on?.6:0); $('ta_b').setAttribute('fill',on?'#FFF3C4':'#E8ECF5');
  },
});
