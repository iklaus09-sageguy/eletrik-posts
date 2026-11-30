/* EletriK - Chuveiro: fio e disjuntor */
const wire = (w,c='#2A2A2A') => `<path d="M-160,0 H160" stroke="${K.navy}" stroke-width="${w+12}" stroke-linecap="round"/><path d="M-160,0 H160" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><circle cx="170" cy="0" r="${w/2.4}" fill="#D9822B"/>`;
const tab = [['2,5 mm²','~24 A','tomadas',10],['6 mm²','~41 A','chuveiro 220 V',20],['10 mm²','~57 A','chuveiro 127 V',28]];
VIDEO({
  cover: () => coverBase() + T(540,410,78,'O FIO DO CHUVEIRO') + T(540,495,78,'AGUENTA?') +
    T(540,640,100,'FAZ A CONTA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(500,460,null,`<g transform="translate(-70,10) scale(1.1)">${showerIcon()}</g><g transform="translate(130,40) scale(1.2)">${breakerIcon('cvb')}</g>`)}</g>` + kikoCover() + coverBanner('FIO + DISJUNTOR'),
  titles: [[0,2,'O fio aguenta?','fio'],[3,4,'Mas atenção!','atenção'],[5,5,'Tem que combinar','combinar'],[6,6,'Fica até o final!','final'],[7,9,'Vamos fazer uma conta','conta'],
    [10,13,'O fio certo','certo'],[14,14,'Disjuntor maior?','maior'],[15,19,'4 sinais de fio fino','sinais'],[20,20,'Regra de ouro','ouro'],[21,21,'Resumindo',''],[22,23,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 22,
  point: [[3,3],[6,6],[7,7],[10,10],[20,20]], worry: [[9,9],[14,14],[17,17]], drop: [[s(14),s(15)]], sizzle: [[s(14),s(15)]], events: [],
  specs: () => {
    el('cA', box(480,460,null,`<g transform="translate(0,-20) scale(1.4)">${showerIcon()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Fio é fio! Quem','esquenta é a água!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(300,84,'lógico?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('fino', box(880,440,'fio fino + corrente alta',`<g transform="translate(-170,0)"><g id="finoG">${heatWaves('fhw',[-100,0,100],-30)}</g>${wire(14,'#E0301E')}</g>${T(30,-10,48,'vira',{a:'start'})}${T(30,70,40,'RESISTÊNCIA',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('comb', box(440,460,'tem que combinar',`<g transform="translate(-60,30) scale(1.2)">${breakerIcon('cmb')}</g>${T(60,50,90,'=',{c:'r9',fill:K.blue})}<g transform="translate(110,30) rotate(90) scale(.35)">${wire(30,'#D9822B')}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('combQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','A conta',T(0,60,120,'÷',{c:'r9',fill:K.blue})],['2','O fio certo',`<g transform="translate(0,45) scale(.35)">${wire(30)}</g>`],['3','Os sinais',`<g transform="translate(0,40) scale(.7)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('form', pill(620,90,'corrente = potência ÷ tensão',K.navy,'#fff',40), {x:540,y:440, in:s(7), out:s(10)});
    el('k0', box(880,400,null,`${sub('a0',0,-70,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#E3E9FF"/>${T(-360,16,44,'7.500 W ÷ 220 V',{a:'start'})}${T(360,18,56,'~34 A',{a:'end',c:'r9',fill:K.blue})}`)}${sub('a1',0,80,`<rect x="-400" y="-55" width="800" height="110" rx="22" fill="#FFE4D2"/>${T(-360,16,44,'5.500 W ÷ 127 V',{a:'start'})}${T(360,18,56,'~43 A',{a:'end',c:'r9',fill:'#E0301E'})}`)}`), {x:540,y:700, in:s(8), out:s(10), subs:[['a0',s(8,.1)],['a1',s(9,.1)]]});
    el('tab', box(900,520,'fio (referência)',tab.map(([f,a,u,w],i)=>sub('tb'+i,0,-140+i*140,`<rect x="-410" y="-55" width="820" height="110" rx="22" fill="${i?'#E3F6EA':'#EEF1FA'}"/><g transform="translate(-300,0) scale(.45)">${wire(w,'#D9822B')}</g>${T(-180,-2,44,f,{a:'start',c:'r9'})}${T(-180,36,28,u,{a:'start',c:'f6',fill:'#55608A'})}${T(380,18,52,a,{a:'end',c:'r9',fill:i?'#22A55A':K.orange})}`)).join('')), {x:540,y:640, in:s(10), out:s(14), subs:[['tb0',s(10,.2)],['tb1',s(11,.1)],['tb2',s(12,.1)]]});
    el('dj1', pill(400,72,'6 mm² + disjuntor 40 A',K.blue,'#fff',32), {x:330,y:950, in:s(11,.5), out:s(13)});
    el('dj2', pill(420,72,'10 mm² + disjuntor 50 A',K.orange,'#fff',32), {x:330,y:1030, in:s(12,.5), out:s(13)});
    el('man', pill(560,76,'quem manda: manual + projeto',K.navy,'#fff',34), {x:330,y:950, in:s(13), out:s(14)});
    el('maior', box(880,440,'disjuntor maior?',`<g transform="translate(-260,0) scale(1.3)">${breakerIcon('mb')}</g>${T(-260,140,36,'63 A',{c:'r9',fill:'#E0301E'})}${T(-110,-20,48,'o fio esquenta',{a:'start'})}${T(-110,60,50,'e ninguém desliga',{a:'start',c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(14), out:s(15)});
    const SG=[['fio escurecido ou derretido',stainIcon()],['cheiro de queimado no banho',sparkIcon()],['disjuntor quente ou caindo',`<g transform="scale(.8)">${breakerIcon('sgb')}</g>`],['luzes piscam no banho',alertIcon()]];
    el('sinais', box(900,540,null,SG.map(([l,ic],i)=>sub('sg'+i,0,-195+i*130,`<rect x="-420" y="-52" width="840" height="104" rx="22" fill="#FFE4D2"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-280,0) scale(.42)">${ic}</g>${T(-220,14,38,l,{a:'start'})}`)).join('')), {x:540,y:630, in:s(15,.3), out:s(20), subs:SG.map((g,i)=>['sg'+i,s(16+i)])});
    el('rule', box(900,480,null,`${[['circuito só dele',K.blue],['fio e disjuntor do manual',K.blue],['com DR (NBR 5410)','#22A55A']].map(([l,c],i)=>sub('rl'+i,0,-120+i*120,`<rect x="-410" y="-50" width="820" height="100" rx="22" fill="#EEF1FA"/><g transform="translate(-350,0) scale(.5)">${badgeOK('rk'+i)}</g>${T(-290,14,42,l,{a:'start',c:'r9',fill:c})}`)).join('')}`), {x:540,y:620, in:s(20), out:s(21), subs:[['rl0',s(20,.15)],['rl1',s(20,.45)],['rl2',s(20,.75)]]});
    el('resumo', box(880,480,null,`<g transform="translate(0,-110) scale(.9)">${showerIcon()}</g>${T(0,60,52,'chuveiro forte pede')}${T(0,160,96,'FIO GROSSO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(21), out:s(22)});
  },
  fx: (t) => { animWaves('fhw',t,1); },
});
