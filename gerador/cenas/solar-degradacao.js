/* EletriK - Degradação da placa solar */
const panel = (dim=0) => `<rect x="-120" y="-80" width="240" height="160" rx="10" fill="#1F3FA8" class="ol"/>${[-60,0,60].map(x=>`<path d="M${x},-80 V80" stroke="#7FA2FF" stroke-width="4"/>`).join('')}<path d="M-120,0 H120" stroke="#7FA2FF" stroke-width="4"/>${dim?`<rect x="-120" y="-80" width="240" height="160" rx="10" fill="#fff" opacity="${dim}"/>`:''}`;
const sunI = () => `<circle r="50" fill="#FFC21A" class="ol"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<path d="M${(Math.cos(a)*68).toFixed(0)},${(Math.sin(a)*68).toFixed(0)} L${(Math.cos(a)*90).toFixed(0)},${(Math.sin(a)*90).toFixed(0)}" stroke="#FFC21A" stroke-width="10" stroke-linecap="round"/>`}).join('')}`;
const docOk = () => `<rect x="-90" y="-120" width="180" height="240" rx="14" fill="#fff" class="ol"/>${[0,1,2,3].map(i=>`<rect x="-60" y="${-85+i*34}" width="${120-i*15}" height="12" rx="6" fill="#E3E8F6"/>`).join('')}<g transform="translate(20,70) rotate(-12)"><rect x="-80" y="-26" width="160" height="52" rx="8" fill="none" stroke="#22A55A" stroke-width="7"/>${T(0,12,28,'GARANTIA',{c:'r9',fill:'#22A55A'})}</g>`;
const tree = () => `<rect x="-14" y="20" width="28" height="90" fill="#8A6A52" class="ol" style="stroke-width:4"/><circle cy="-10" r="70" fill="#4FA85A" class="ol"/>`;
const inverter = () => `<rect x="-90" y="-110" width="180" height="220" rx="18" fill="#fff" class="ol"/><rect x="-60" y="-80" width="120" height="60" rx="8" fill="#FFD9D2" class="ol" style="stroke-width:4"/>${T(0,-40,26,'ERRO',{c:'r9',fill:'#E0301E'})}<circle cx="0" cy="40" r="18" fill="#E0301E" class="ol" style="stroke-width:3"/>`;
const dirt = () => `${panel()}${[[-80,-40],[30,20],[70,-50],[-20,50],[-60,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="18" fill="#8A6A52" opacity=".75"/>`).join('')}`;
const bars = [['novo','100%',300,K.blue],['10 anos','~93%',280,K.blue],['25 anos','~86%',258,'#22A55A']];
VIDEO({
  cover: () => coverBase() + T(540,410,78,'PLACA SOLAR') + T(540,495,78,'PERDE FORÇA?') +
    T(540,640,100,'A CONTA DE 25 ANOS',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(540,440,null,`<g transform="translate(-60,20) scale(1.1)">${panel()}</g><g transform="translate(150,-100) scale(.8)">${sunI()}</g>`)}</g>` + kikoCover() + coverBanner('DEGRADAÇÃO'),
  titles: [[0,2,'Placa perde força?','força'],[3,4,'Mas atenção!','atenção'],[5,5,'O papel','papel'],[6,6,'Fica até o final!','final'],[7,8,'Por que perde','perde'],
    [9,12,'Vamos fazer uma conta','conta'],[13,14,'As duas garantias','garantias'],[15,18,'O vilão de verdade','vilão'],[19,19,'Regra de ouro','ouro'],[20,20,'Resumindo',''],[21,22,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 21,
  point: [[3,3],[6,6],[9,9],[13,13],[19,19]], worry: [[1,1],[18,18]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('pA', box(560,440,null,`<g transform="translate(-50,30) scale(1.2)">${panel()}</g><g transform="translate(170,-90) scale(.8)">${sunI()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Em 10 anos vira','enfeite no telhado!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(300,84,'será?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('devagar', box(860,420,null,`<g transform="translate(-240,0) scale(.9)">${panel()}</g>${T(-80,-30,48,'perde, mas devagar:',{a:'start'})}${T(-80,60,72,'< 1% ao ano',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('pap', box(440,460,'o papel',`<g transform="translate(0,20) scale(1.2)">${docOk()}</g>`), {x:470,y:620, in:s(5,.2), out:s(6)});
    el('papQ', bigQ(), {x:860,y:480, in:s(5,.5), out:s(6), sfx:'boing'});
    [['1','Por que perde',`<g transform="translate(0,40) scale(.5)">${sunI()}</g>`],['2','Conta de 25 anos',T(0,65,70,'25',{c:'r9',fill:K.blue})],['3','O vilão',`<g transform="translate(0,40) scale(.7)">${alertIcon()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('pq', box(880,440,'por que perde',`<g transform="translate(-250,0)">${sunI()}</g>${T(-120,-30,46,'sol, calor,',{a:'start'})}${T(-120,30,46,'esquenta e esfria',{a:'start'})}${T(-120,100,56,'aos POUQUINHOS',{a:'start',c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('taxa', box(880,440,null,`${sub('t0',0,-80,`<rect x="-400" y="-60" width="800" height="120" rx="24" fill="#FFE4D2"/>${T(-360,16,44,'1º ano',{a:'start'})}${T(360,18,56,'~2%',{a:'end',c:'r9',fill:K.orange})}`)}${sub('t1',0,90,`<rect x="-400" y="-60" width="800" height="120" rx="24" fill="#E3F6EA"/>${T(-360,16,44,'depois, por ano',{a:'start'})}${T(360,18,56,'~0,5%',{a:'end',c:'r9',fill:'#22A55A'})}`)}`), {x:540,y:620, in:s(8), out:s(9), subs:[['t0',s(8,.1)],['t1',s(8,.5)]]});
    el('conta', box(900,520,'geração por mês',bars.map(([l,p,v,c],i)=>sub('cb'+i,0,-150+i*130,`${T(-410,-6,36,l,{a:'start'})}<rect x="-410" y="12" width="560" height="56" rx="14" fill="#EEF1FA"/><rect id="cbar${i}" x="-410" y="12" width="0" height="56" rx="14" fill="${c}"/>${T(-400+560*v/300-20,52,32,p,{a:'end',c:'r9',fill:'#fff'})}${T(410,52,44,v+' kWh',{a:'end',c:'r9',fill:c})}`)).join('')), {x:540,y:640, in:s(9), out:s(13), subs:[['cb0',s(9,.1)],['cb1',s(10,.3)],['cb2',s(11,.3)]]});
    el('enf', starBadge('86%','após 25 anos'), {x:200,y:960,s:.85,r:-8, in:s(12), out:s(13), sfx:'ding'});
    el('g1', card('g1C','desempenho', `<g transform="translate(0,-10) scale(.75)">${docOk()}</g>${T(0,150,36,'~80%+ em 25 anos',{c:'r9',fill:'#22A55A'})}`), {x:290,y:640, in:s(13), out:s(15)});
    el('g2', card('g2C','produto', `<g transform="translate(0,-10) scale(.8)">${alertIcon()}</g>${T(0,150,36,'defeito: 10 a 15 anos',{c:'r9',fill:K.blue})}`), {x:790,y:640, in:s(14), out:s(15)});
    el('vil', box(860,420,null,`${T(0,-40,52,'números variam por marca')}${T(0,60,64,'o vilão é OUTRO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(15), out:s(16)});
    el('e0', row(1,'Sujeira acumulada','veja o vídeo do painel sujo',`<g transform="scale(.3)">${dirt()}</g>`), {x:540,y:450, in:s(16), out:s(19)});
    el('e1', row(2,'Sombra nova','a árvore que cresceu',`<g transform="scale(.4)">${tree()}</g>`), {x:540,y:620, in:s(17), out:s(19)});
    el('e2', row(3,'Conexão ou inversor','pode zerar uma parte',`<g transform="scale(.38)">${inverter()}</g>`), {x:540,y:790, in:s(18), out:s(19)});
    el('rule', box(880,460,null,`${T(0,-110,46,'compara com o mesmo mês')}${T(0,-50,46,'do ano passado')}`+sub('ru',0,70,pill(560,84,'caiu muito? assistência',K.orange,'#fff',40))), {x:540,y:620, in:s(19), out:s(20), subs:[['ru',s(19,.6)]]});
    el('resumo', box(880,480,null,`<g transform="translate(0,-110) scale(.6)">${panel()}</g>${T(0,40,46,'envelhece devagar; o que derruba')}${T(0,140,84,'É DESCUIDO',{c:'r9',fill:K.orange})}${T(0,200,26,'valores aproximados · variam por fabricante',{c:'f6',fill:'#55608A'})}`), {x:540,y:620, in:s(20), out:s(21)});
  },
  fx: (t) => { bars.forEach(([l,p,v],i)=>$('cbar'+i).setAttribute('width',560*v/300*eo(C(s(9+i,.4),s(9+i,.4)+.7,t)))); },
});
