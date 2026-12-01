/* EletriK - Inversor solar */
const panel = () => `<rect x="-120" y="-80" width="240" height="160" rx="10" fill="#1F3FA8" class="ol"/>${[-60,0,60].map(x=>`<path d="M${x},-80 V80" stroke="#7FA2FF" stroke-width="4"/>`).join('')}<path d="M-120,0 H120" stroke="#7FA2FF" stroke-width="4"/>`;
const inv = (id, err=false) => `<rect x="-90" y="-110" width="180" height="220" rx="18" fill="#fff" class="ol"/><rect x="-60" y="-80" width="120" height="60" rx="8" fill="${err?'#FFD9D2':'#C8F0D4'}" class="ol" style="stroke-width:4"/>${T(0,-40,26,err?'ERRO':'ON',{c:'r9',fill:err?'#E0301E':K.navy})}<circle cx="0" cy="40" r="18" fill="${err?'#E0301E':'#22A55A'}" class="ol" style="stroke-width:3"/>${[-50,50].map(x=>`<path d="M${x},70 V95" stroke="#9AA3BD" stroke-width="8"/>`).join('')}`;
const heart = () => `<path d="M0,40 C-80,-10 -60,-80 0,-40 C60,-80 80,-10 0,40 Z" fill="#E0301E" class="ol"/>`;
const dcWave = () => `<path d="M-120,0 H120" stroke="${K.orange}" stroke-width="10" stroke-linecap="round"/>${T(0,-26,30,'contínua',{c:'r9',fill:K.orange})}`;
const acWave = () => `<path d="M-120,0 Q-90,-50 -60,0 T0,0 T60,0 T120,0" stroke="${K.blue}" stroke-width="10" fill="none" stroke-linecap="round"/>${T(0,-50,30,'alternada',{c:'r9',fill:K.blue})}`;
const LV=[['placas','25+ anos',560,'#22A55A'],['inversor','10 a 15 anos',280,K.orange]];
VIDEO({
  cover: () => coverBase() + T(540,410,78,'INVERSOR SOLAR') + T(540,495,78,'QUANTO DURA?') +
    T(540,640,100,'O CORAÇÃO!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(520,440,null,`<g transform="translate(-130,-30) scale(.7)">${panel()}</g><g transform="translate(110,20) scale(1.1)">${inv('cv')}</g>`)}</g>` + kikoCover() + coverBanner('INVERSOR'),
  titles: [[0,2,'A peça esquecida','esquecida'],[3,4,'Mas atenção!','atenção'],[5,5,'Dura menos','menos'],[6,6,'Fica até o final!','final'],[7,9,'O que ele faz','faz'],
    [10,14,'Vamos fazer uma conta','conta'],[15,18,'3 cuidados','cuidados'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[6,6],[10,10],[15,15],[19,19]], worry: [[13,13],[18,18]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('iA', box(560,440,null,`<g transform="translate(-140,-20) scale(.8)">${panel()}</g><g transform="translate(140,20) scale(1.2)">${inv('ia')}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('O principal é a placa,','o resto é caixinha!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(300,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('nada', box(860,440,'a caixinha é o inversor',`<g transform="translate(-250,10) scale(1.2)">${inv('nd')}</g>${T(-110,-20,46,'sem ele, a placa',{a:'start'})}${T(-110,60,56,'não serve pra NADA',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('menos', box(440,460,'dura menos',`<g transform="translate(0,30)"><circle r="100" fill="#fff" class="ol"/><path d="M0,0 V-70 M0,0 L50,30" stroke="${K.navy}" stroke-width="10" stroke-linecap="round"/></g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('menosQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','O que faz',`<g transform="translate(0,40) scale(.45)">${inv('p1')}</g>`],['2','Quanto dura',T(0,65,70,'15',{c:'r9',fill:K.blue})],['3','Durar mais',`<g transform="translate(0,25) scale(1.3)">${badgeOK('pv3')}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('conv', box(900,440,'ele converte',`<g transform="translate(-280,20) scale(.9)">${dcWave()}</g><g transform="translate(0,20) scale(.7)">${inv('cvv')}</g><g transform="translate(280,30) scale(.9)">${acWave()}</g>${T(-280,130,30,'placa',{c:'r8'})}${T(280,130,30,'casa',{c:'r8'})}`), {x:540,y:620, in:s(7), out:s(9)});
    el('mppt', pill(520,76,'+ acha o ponto de máximo',K.blue,'#fff',36), {x:470,y:940, in:s(8), out:s(9)});
    el('desl', box(860,420,'quando a rede cai',`<g transform="translate(-250,0) scale(1.1)">${inv('ds',true)}</g>${T(-110,-10,52,'ele DESLIGA',{a:'start',c:'r9',fill:K.orange})}${T(-110,60,40,'pra proteger quem',{a:'start'})}${T(-110,110,40,'trabalha no poste',{a:'start'})}`), {x:540,y:620, in:s(9), out:s(10)});
    el('ef', box(880,440,'eficiência ~97%',`${sub('f0',0,-70,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#FFE4D2"/>${T(-360,16,44,'entram (placas)',{a:'start'})}${T(360,18,56,'300 kWh',{a:'end',c:'r9',fill:K.orange})}`)}${sub('f1',0,80,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#E3F6EA"/>${T(-360,16,44,'saem (casa)',{a:'start'})}${T(360,18,56,'~291 kWh',{a:'end',c:'r9',fill:'#22A55A'})}`)}`), {x:540,y:620, in:s(10), out:s(12), subs:[['f0',s(10,.1)],['f1',s(11,.3)]]});
    el('vida', box(900,440,'vida útil média',LV.map(([l,v,w,c],i)=>sub('lv'+i,0,-60+i*140,`${T(-410,-20,38,l,{a:'start'})}<rect x="-410" y="0" width="560" height="56" rx="14" fill="#EEF1FA"/><rect id="lvb${i}" x="-410" y="0" width="0" height="56" rx="14" fill="${c}"/>${T(410,40,44,v,{a:'end',c:'r9',fill:c})}`)).join('')), {x:540,y:640, in:s(12), out:s(15), subs:[['lv0',s(12,.2)],['lv1',s(12,.6)]]});
    el('troca', starBadge('1x','troca em 25 anos'), {x:200,y:960,s:.85,r:-8, in:s(13), out:s(15), sfx:'ding'});
    el('gar', pill(440,68,'confere a garantia do inversor',K.navy,'#fff',27), {x:560,y:950, in:s(14), out:s(15)});
    el('e0', row(1,'Ventilado e na sombra','calor reduz potência e envelhece',`<g transform="scale(.6)">${thermoIcon()}</g>`), {x:540,y:450, in:s(16), out:s(19)});
    el('e1', row(2,'Sem poeira','saídas de ar livres',`<g transform="scale(.32)">${inv('e1')}</g>`), {x:540,y:620, in:s(17), out:s(19)});
    el('e2', row(3,'Acompanha no app','erro ou zerado? assistência',`<g transform="scale(.32)">${inv('e2',true)}</g>`), {x:540,y:790, in:s(18), out:s(19)});
    el('rule', box(880,440,null,`<g transform="translate(-280,-60) scale(.6)">${panel()}</g>${T(-180,-50,50,'+',{c:'r9'})}<g transform="translate(-90,-50) scale(.6)">${inv('rl',true)}</g>${T(130,-40,50,'=',{c:'r9'})}${T(280,-30,46,'RUIM',{c:'r9',fill:'#E0301E'})}${T(0,140,40,'escolhe os dois com cuidado',{fill:K.blue})}`), {x:540,y:620, in:s(19), out:s(20)});
    el('resumo', box(880,480,null,`<g transform="translate(-120,-90) scale(.9)">${inv('rs')}</g><g transform="translate(120,-100) scale(1.1)">${heart()}</g>${T(0,90,50,'o coração do sistema:')}${T(0,180,72,'CUIDA E PLANEJA',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => { LV.forEach(([l,v,w],i)=>$('lvb'+i).setAttribute('width',w*eo(C(s(12,.3+i*.4),s(12,.3+i*.4)+.8,t)))); },
});
