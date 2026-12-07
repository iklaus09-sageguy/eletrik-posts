/* EletriK - Placa solar e granizo */
const panel = (crack=false) => `<rect x="-120" y="-80" width="240" height="160" rx="10" fill="#1F3FA8" class="ol"/>${[-60,0,60].map(x=>`<path d="M${x},-80 V80" stroke="#7FA2FF" stroke-width="4"/>`).join('')}<path d="M-120,0 H120" stroke="#7FA2FF" stroke-width="4"/>${crack?`<path d="M20,-30 L0,-5 L30,15 L5,45 M0,-5 L-35,10 M30,15 L60,5" stroke="#fff" stroke-width="5" fill="none"/>`:''}`;
const hail = (r=14) => `<circle r="${r}" fill="#E8F4FF" class="ol" style="stroke-width:4"/><circle cx="${-r/3}" cy="${-r/3}" r="${r/4}" fill="#fff"/>`;
const cloud = () => `<path d="M-90,20 A45,45 0 0 1 -60,-40 A60,60 0 0 1 50,-50 A45,45 0 0 1 100,20 Z" fill="#9AA3BD" class="ol"/>${[-50,0,50].map((x,i)=>`<g transform="translate(${x},${55+i*8})">${hail(9)}</g>`).join('')}`;
const app = () => `<rect x="-70" y="-120" width="140" height="240" rx="20" fill="#1E2433" class="ol"/><rect x="-55" y="-95" width="110" height="180" rx="8" fill="#fff"/>${[[-35,70],[-10,66],[15,30],[40,32]].map(([x,h],i)=>`<rect x="${x-9}" y="${70-h}" width="18" height="${h}" rx="3" fill="${i>1?'#E0301E':K.blue}"/>`).join('')}`;
const shield = () => `<path d="M0,-70 L60,-45 V10 C60,45 30,65 0,75 C-30,65 -60,45 -60,10 V-45 Z" fill="#22A55A" class="ol"/><path d="M-25,5 l18,18 l32,-36" stroke="#fff" stroke-width="10" fill="none"/>`;
const PS=[['olha de LONGE, do chão',`<g transform="scale(.42)">${helmetIcon()}</g>`],['compara a geração no APP',`<g transform="scale(.3)">${app()}</g>`],['vidro quebrado: NÃO encosta',`<g transform="scale(.42)">${alertIcon()}</g>`],['geração caiu? inspeção',`<g transform="scale(.24)">${panel(true)}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'GRANIZO QUEBRA') + T(540,495,84,'PLACA SOLAR?') +
    T(540,640,100,'DEPENDE!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-20,70) scale(1.1)">${panel()}</g><g transform="translate(60,-130) scale(.9)">${cloud()}</g>`)}</g>` + kikoCover() + coverBanner('ENERGIA SOLAR'),
  titles: [[0,2,'Granizo quebra placa?','placa'],[3,5,'Mas atenção!','atenção'],[6,6,'Fica até o final!','final'],[7,7,'Vidro temperado','temperado'],
    [8,11,'A conta do impacto','impacto'],[12,16,'Depois do granizo','granizo'],[17,17,'E a proteção?','proteção'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[5,5],[10,10],[15,15]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('gA', box(480,460,null,`<g transform="translate(-20,70) scale(1.1)">${panel()}</g><g transform="translate(60,-130) scale(.9)">${cloud()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Placa é vidro,','qualquer pedra quebra!'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'lógico?',K.navy,'#fff',46), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('tst', box(880,460,'placa certificada é testada',`<g transform="translate(-200,40) scale(.9)">${panel()}</g><g transform="translate(-200,-110)">${hail(20)}</g><path d="M-200,-80 V-50" stroke="${K.navy}" stroke-width="6"/>${T(30,-40,44,'gelo de 25 mm',{a:'start'})}${T(30,30,52,'a > 80 km/h',{a:'start',c:'r9',fill:K.blue})}${T(30,100,36,'e tem que aguentar',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('gr', box(440,440,'granizo grande',`<g transform="translate(0,40) scale(.8)">${panel(true)}</g><g transform="translate(40,-90)">${hail(50)}</g>`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O impacto',T(0,70,100,'J',{c:'r9',fill:K.blue})],['2','Depois da chuva',`<g transform="translate(0,45) scale(.5)">${cloud()}</g>`],['3','Proteção',`<g transform="translate(0,45) scale(.6)">${shield()}</g>`]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('vid', box(880,440,'vidro temperado',`<g transform="translate(-200,0) scale(1.1)">${panel()}</g>${T(80,-20,48,'~3 mm',{a:'start',c:'r9',fill:K.blue})}${T(80,50,40,'bem mais forte',{a:'start'})}${T(80,110,40,'que vidro comum',{a:'start'})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('fe', pill(620,84,'energia = ½ × massa × velocidade²',K.navy,'#fff',34), {x:540,y:410, in:s(8), out:s(12)});
    el('e1', box(880,210,null,`<g transform="translate(-340,0)">${hail(18)}</g>${T(-280,-20,40,'25 mm · ~7 g',{a:'start'})}${T(-280,50,36,'(teste)',{a:'start',c:'r9',fill:K.navy})}${T(400,30,64,'~2 J',{a:'end',c:'r9',fill:'#22A55A'})}`), {x:540,y:570, in:s(9), out:s(12)});
    el('e2', box(880,210,null,`<g transform="translate(-330,0)">${hail(36)}</g>${T(-270,-20,40,'5 cm · 8× mais pesada',{a:'start'})}${T(-270,50,36,'15× mais energia',{a:'start',c:'r9',fill:'#E0301E'})}${T(400,30,64,'~30 J',{a:'end',c:'r9',fill:'#E0301E'})}`), {x:540,y:800, in:s(10), out:s(12)});
    el('pq', pill(560,76,'pequena: aguenta · grande: pode quebrar',K.orange,'#fff',28), {x:450,y:1010, in:s(11), out:s(12)});
    el('ps', box(900,540,null,PS.map(([l,ic],i)=>sub('ps'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-210,14,36,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:PS.map((g,i)=>['ps'+i,s(13+i)])});
    el('seg', box(880,460,'e a proteção?',`<g transform="translate(-260,0) scale(1.3)">${shield()}</g>${T(-120,-40,40,'garantia: em geral',{a:'start'})}${T(-120,20,44,'NÃO cobre granizo',{a:'start',c:'r9',fill:'#E0301E'})}${T(-120,100,44,'confere o SEGURO',{a:'start',c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(-210,-40,40,'granizo comum')}${T(-210,40,56,'AGUENTA',{c:'r9',fill:'#22A55A'})}${T(210,-40,40,'granizo grande')}${T(210,40,56,'SEGURO',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(18), out:s(19)});
    el('resumo', box(880,480,null,`<g transform="translate(-200,-40) scale(.8)">${panel()}</g><g transform="translate(200,-40) scale(1.1)">${shield()}</g>${T(-200,110,40,'pequeno: tranquilo',{c:'r9',fill:'#22A55A'})}${T(200,110,40,'grande: seguro',{c:'r9',fill:K.orange})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
