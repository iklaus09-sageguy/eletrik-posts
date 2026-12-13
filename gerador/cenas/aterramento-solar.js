/* EletriK - Aterramento do sistema solar */
const pvA = () => `<g transform="skewX(-12)"><rect x="-100" y="-60" width="200" height="120" rx="8" fill="${K.blue}" stroke="#9AA3B5" stroke-width="12"/>${[-50,0,50].map(x=>`<path d="M${x},-54 V54" stroke="#7FA2FF" stroke-width="3"/>`).join('')}<path d="M-94,0 H94" stroke="#7FA2FF" stroke-width="3"/></g>`;
const gnd = () => `<path d="M0,-40 V0 M-40,0 H40 M-26,14 H26 M-12,28 H12" stroke="#22A55A" stroke-width="8" stroke-linecap="round"/>`;
const invA = () => `<rect x="-70" y="-90" width="140" height="180" rx="12" fill="#E8ECF5" class="ol"/><rect x="-45" y="-65" width="90" height="45" rx="6" fill="#1E2433"/>${[10,30,50].map(y=>`<path d="M-45,${y} H45" stroke="#9AA3B5" stroke-width="6"/>`).join('')}`;
const hs = () => `<path d="M-110,0 L0,-90 L110,0 Z" fill="${K.orange}" class="ol"/><rect x="-90" y="0" width="180" height="110" fill="#fff" class="ol"/><rect x="-25" y="45" width="50" height="65" fill="${K.navy}"/>`;
const bolt = () => `<path d="M10,-60 L-25,5 H0 L-15,60 L30,-10 H5 Z" fill="#FFD84D" class="ol" style="stroke-width:4"/>`;
const phA = () => `<rect x="-50" y="-90" width="100" height="180" rx="16" fill="${K.navy}" class="ol"/><rect x="-38" y="-72" width="76" height="134" rx="6" fill="#fff"/><g transform="translate(0,-5) scale(.6)">${alertIcon()}</g>`;
const IT=[['MOLDURA e ESTRUTURA no terra',`<g transform="scale(.25)">${pvA()}</g>`],['INVERSOR aterrado',`<g transform="scale(.28)">${invA()}</g>`],['tudo no MESMO terra da casa',`<g transform="scale(.6)">${gnd()}</g>`],['DPS com cabo de terra CURTO',`<g transform="scale(.45)">${sparkIcon()}</g>`]];
VIDEO({
  cover: () => coverBase() + T(540,410,84,'SOLAR') + T(540,495,84,'PRECISA DE TERRA?') +
    T(540,640,100,'PRECISA!',{c:'r9',fill:K.orange,extra:'paint-order="stroke" stroke="#fff" stroke-width="12"'}) +
    `<g transform="translate(600,1000) scale(.85)">${box(480,460,null,`<g transform="translate(-40,-50) scale(1.1)">${pvA()}</g><path d="M-40,20 V100" stroke="#22A55A" stroke-width="8"/><g transform="translate(-40,140)">${gnd()}</g><g transform="translate(150,60) scale(.9)">${bolt()}</g>`)}</g>` + kikoCover() + coverBanner('ATERRAMENTO SOLAR'),
  titles: [[0,2,'Terra pra quê?','Terra'],[3,4,'Mas atenção!','atenção'],[5,5,'E o DPS?','DPS'],[6,6,'Fica até o final!','final'],[7,7,'O que é aterrar','aterrar'],
    [8,11,'A conta do perigo','perigo'],[12,16,'4 pontos','pontos'],[17,17,'Alarme no app','Alarme'],[18,18,'Regra de ouro','ouro'],[19,19,'Resumindo',''],[20,21,null,null]].map(([a,b,txt,kw])=>[S[a], b+1<S.length?S[b+1]:D+1, txt, kw]),
  clacks: [], palp: {in:s(1), out:s(3)}, kikoIn: s(3), cta: 20,
  point: [[3,3],[7,7],[8,8],[12,12],[18,18]], worry: [[4,4],[11,11]], drop: [], sizzle: [], events: [],
  specs: () => {
    el('nA', box(480,460,null,`<g transform="translate(-30,-40) scale(1.1)">${pvA()}</g><g transform="translate(-30,110) scale(.6)">${hs()}</g><g transform="translate(160,-110) scale(.6)">${bigQ()}</g>`), {x:540,y:560, in:s(0), out:s(4)});
    el('bubble', bubbleSVG('Ninguém encosta.','Terra pra quê?'), {x:540,y:880, in:s(1,.2), out:s(2,.1), sfx:'boing'});
    el('jTag', pill(320,84,'faz sentido?',K.navy,'#fff',42), {x:540,y:880, in:s(2,.1), out:s(4)});
    el('mt', box(880,460,'moldura de metal',`<g transform="translate(-210,0) scale(1.3)">${pvA()}</g><g transform="translate(-100,-60) scale(.9)">${sparkIcon()}</g>${T(200,-40,40,'cabo sem isolação',{c:'r9',fill:K.navy})}${T(200,30,44,'metal ENERGIZADO',{c:'r9',fill:'#E0301E'})}`), {x:540,y:620, in:s(4), out:s(5)});
    el('dp', box(440,440,'e o DPS?',`<g transform="translate(0,-40) scale(1.1)">${bolt()}</g>${T(0,90,34,'sem terra,',{c:'r9',fill:K.navy})}${T(0,140,34,'não funciona',{c:'r9',fill:'#E0301E'})}`), {x:470,y:620, in:s(5,.1), out:s(6)});
    [['1','O perigo',`<g transform="translate(0,40) scale(.6)">${alertIcon()}</g>`],['2','O que aterrar',`<g transform="translate(0,45) scale(.7)">${gnd()}</g>`],['3','O erro',T(0,70,60,'≠',{c:'r9',fill:K.blue})]]
      .forEach(([n,l,ic],i)=>el('prev'+i, previewCard(n,l,ic), {x:[195,540,885][i], y:620, in:s(6,[.2,.45,.72][i]), out:s(7)}));
    el('cm', box(880,460,'caminho fácil',`<g transform="translate(-250,-40)">${pvA()}</g><path d="M-250,30 V120 H200" stroke="#22A55A" stroke-width="10" fill="none"/><g transform="translate(240,140)">${gnd()}</g>${T(130,-50,36,'falha vai pro TERRA',{c:'r9',fill:'#22A55A'})}${T(130,10,36,'e não pelo corpo',{c:'r9',fill:K.navy})}`), {x:540,y:620, in:s(7), out:s(8)});
    el('ct', box(880,500,null,`${T(0,-170,44,'string de 10 placas: ~490 V CC')}`+sub('c1',0,0,`${T(0,-100,34,'moldura energizada + mão molhada (~1.000 Ω)',{c:'r9',fill:K.navy})}`)+sub('c2',0,0,`${T(0,-25,56,'≈ 490 mA',{c:'r9',fill:'#E0301E'})}${T(0,30,36,'> 15× o limite de 30 mA',{c:'r9',fill:K.orange})}`)+sub('c3',0,0,`<rect x="-400" y="70" width="800" height="4" fill="#E8ECF5"/>${T(0,140,40,'aterrado: corrente vai pelo terra',{c:'r9',fill:'#22A55A'})}${T(0,195,40,'e o inversor DESLIGA',{c:'r9',fill:K.blue})}`)), {x:540,y:640, in:s(8), out:s(12), subs:[['c1',s(9)],['c2',s(10)],['c3',s(11)]]});
    el('ol', box(900,540,null,IT.map(([l,ic],i)=>sub('it'+i,0,-180+i*120,`<rect x="-420" y="-50" width="840" height="100" rx="22" fill="#E8ECF5"/><circle cx="-370" cy="0" r="32" fill="${K.blue}" class="ol" style="stroke-width:4"/>${T(-370,13,36,i+1,{c:'r9',fill:'#fff'})}<g transform="translate(-275,0)">${ic}</g>${T(-215,12,32,l,{a:'start'})}`)).join('')), {x:540,y:640, in:s(12,.3), out:s(17), subs:IT.map((g,i)=>['it'+i,s(13+i)])});
    el('al', box(880,460,'alarme de isolação',`<g transform="translate(-250,0) scale(1.1)">${phA()}</g>${T(120,-50,40,'é o inversor avisando',{c:'r9',fill:K.navy})}${T(120,10,44,'que tem FUGA',{c:'r9',fill:'#E0301E'})}${T(120,100,40,'chame o instalador',{c:'r9',fill:K.blue})}`), {x:540,y:620, in:s(17), out:s(18)});
    el('rule', box(880,440,null,`${T(0,-80,40,'placa, estrutura e inversor:')}${T(0,10,60,'MESMO TERRA',{c:'r9',fill:K.blue})}`+sub('rr',0,120,pill(360,80,'da casa',K.orange,'#fff',36))), {x:540,y:620, in:s(18), out:s(19), subs:[['rr',s(18,.6)]]});
    el('resumo', box(880,460,null,`<g transform="translate(-260,0)">${gnd()}</g>${T(-190,-30,34,'ninguém encosta... até encostar',{a:'start',c:'r9',fill:K.navy})}${T(-190,50,42,'terra é OBRIGATÓRIO',{a:'start',c:'r9',fill:'#22A55A'})}`), {x:540,y:620, in:s(19), out:s(20)});
  },
  fx: (t) => {},
});
