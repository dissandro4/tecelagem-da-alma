const choices=[
{find:'BNDES+',tab:'BNDES+',type:'Captação',head:'Diversidade',em:'Cultural',inst:'BNDES + Benfeitoria',sub:'Financiamento coletivo para projetos culturais liderados por grupos previstos no regulamento.',amount:'R$ 30 a 240 mil',when:'10 fev 2027',kind:'Meta da campanha',why:'Quem decide o que será publicado?',note:'Uma antologia com oficinas e gravações pode fazer sentido se as pessoas representadas participarem da escolha das obras e da direção artística. Antes de escrever, confirme quem conduz a curadoria e se a entidade sem fins lucrativos tem três anos de CNPJ e estatuto compatível.',tool:'Meta da campanha · sede no ES ou em SP',buttons:['30 mil','60 mil','120 mil','240 mil'],answer:i=>{let value=[30,60,120,240][i]*500,br=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});return '<b>'+br(value)+' do público</b><p>Com a contrapartida do BNDES de '+br(value)+', restariam '+br(value*1.9)+' após a taxa de 10% sobre as doações.</p><small>Simulação da regra geral para o Sudeste, antes de outros custos. O aporte depende da seleção, da meta e das regras de mobilização.</small>'}},
{find:'9º Prêmio Cepe',tab:'Prêmio Cepe',type:'Literatura',head:'Poesia',em:'inédita',inst:'Cepe Editora • 9ª edição',sub:'Uma via para um original individual em português. Verifique a autoria antes de propor uma coletânea.',amount:'R$ 20 mil',when:'18 jan 2027',kind:'Por categoria',why:'O poema já saiu em uma rede social?',note:'Mesmo um trecho publicado pode comprometer o ineditismo. Revise o histórico de cada texto antes de montar o original. A categoria poesia pede pelo menos 25 mil caracteres com espaços. Verifique o pseudônimo e o item 4.8 sobre uso de IA na criação.',tool:'O que já circulou?',buttons:['Nada','Um trecho','A obra'],answer:i=>['<b>Conferir a extensão</b><p>Conte os caracteres com espaços e revise as regras de anonimato antes de enviar.</p>','<b>Risco de impedimento</b><p>O item 4.6.1 inclui publicação parcial. Separe os textos já divulgados e consulte a organização.</p>','<b>Rever o original</b><p>Publicação anterior compromete o requisito de ineditismo. Avalie outra obra.</p>'][i]},
{find:'Porto de Santos',tab:'Porto de Santos',type:'Patrocínio',head:'Porto &',em:'comunidade',inst:'Autoridade Portuária de Santos',sub:'Patrocínio para ações ligadas à relação porto-cidade ou às comunidades portuárias.',amount:'Até R$ 240 mil',when:'23 dez 2026',kind:'Por projeto',why:'Quem financia as oficinas até o pagamento?',note:'O pagamento ocorre após a execução comprovada. Antes de convidar artistas ou escolas, identifique o capital de giro e um vínculo real com a comunidade portuária. Um projeto de memória oral com trabalhadores do porto é uma hipótese a construir com eles.',tool:'O projeto dispõe de caixa?',buttons:['Sim','Parcial','Não'],answer:i=>['<b>Documentar a capacidade</b><p>Conferir habilitação da pessoa jurídica, certidões e a relação com o território.</p>','<b>Dimensionar a diferença</b><p>Cote produção, licenças, acessibilidade e equipe antes de definir a parcela ainda sem cobertura.</p>','<b>Pagamento posterior</b><p>Não assumir compromissos contando com adiantamento. Buscar uma fonte de custeio inicial.</p>'][i]}
]
let pickId=0,twist=0
document.querySelector('.seal svg').innerHTML=Array.from({length:9},(_,n)=>'<ellipse cx="24" cy="14" rx="5.7" ry="12" transform="rotate('+40*n+' 24 24)"/>').join('')
$('tabs').innerHTML=choices.map((v,i)=>'<button onclick="present('+i+')"><small>'+v.type+'</small>'+v.tab+'</button>').join('')
function present(i){
 pickId=i;let c=choices[i],x=A.find(a=>a.t.startsWith(c.find));if(!x)return
 twist=1
 document.querySelectorAll('#tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i==j))
 $('story').innerHTML='<div class="eyebrow">'+c.inst+'</div><h1>'+c.head+'<i>'+c.em+'</i></h1><p>'+c.sub+'</p><div class="facts"><div><small>'+c.kind+'</small><b>'+c.amount+'</b></div><div><small>'+(x.expired?'Prazo passado':'Prazo informado')+'</small><b>'+c.when+'</b></div></div><button onclick="detail('+x.i+')">Ver ficha completa</button><a href="#decision">'+(i?'Avaliar requisitos':'Simular captação')+'</a>'
 $('plan').innerHTML='<div class="eyebrow">Tecelagem da Alma</div><h2>'+c.why+'</h2><p>'+c.note+'</p>'
 $('tool').innerHTML='<div class="eyebrow">'+c.tool+'</div><div class="switches">'+c.buttons.map((l,j)=>'<button onclick="answer('+j+')">'+l+'</button>').join('')+'</div><div id=answer aria-live="polite"></div><small><a href="'+h(x.u)+'" target="_blank" rel="noopener">Consultar a fonte original</a></small>'
 answer(0)
 for(let el of [$('story'),$('plan')]){el.classList.remove('in');void el.offsetHeight;el.classList.add('in')}
}
function campaign(i){
 const total=[30000,60000,120000,240000][i],br=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})
 const row=(label,v,color,extra='')=>'<div class="moneyline '+extra+'" style="--thread:'+color+'"><span>'+label+'</span><b>'+br(v)+'</b></div>'
 let paths=''
 for(let n=0;n<24;n++){
 let y=7+n*.85
 paths+='<path d="M0 '+y+' C105 '+y+' 150 '+(88-y)+' 237 '+(42+n*.64)+' S344 '+(29+n*.4)+' 400 '+(32+n*.6)+'" stroke="#74d4da" opacity=".65"/>'
 paths+='<path d="M0 '+(74-y)+' C117 '+(75-y)+' 132 '+(-13+n)+' 235 '+(21+n*.6)+' S350 '+(48-n*.45)+' 400 '+(38-n*.56)+'" stroke="#ffc791" opacity=".79"/>'
 }
 return '<svg class=flow aria-hidden="true" viewBox="0 0 400 80" preserveAspectRatio="none">'+paths+'</svg>'+row('Doações do público',total/2,'#74d4da')+row('Aporte do BNDES',total/2,'#ffc791')+row('Taxa sobre doações',-total*.05,'#e49585')+row('Após a taxa',total*.95,'transparent','net')+'<small>Estimativa antes dos demais custos. A taxa é de 10% sobre as doações. O aporte depende da seleção e do cumprimento das regras de mobilização.</small>'
}
function answer(i){$('answer').innerHTML=pickId===0?campaign(i):choices[pickId].answer(i);document.querySelectorAll('.switches button').forEach((b,n)=>(b.classList.toggle('active',n==i),b.setAttribute('aria-pressed',n==i)))}
present(0)
$('my').onclick=()=>{clear(true);$('result').scrollIntoView()}
function syncStop(){$('stopper').textContent=motion?'Pausar':'Animar';$('stopper').setAttribute('aria-label',motion?'Pausar animação':'Ativar animação')}
$('stopper').onclick=()=>$('motion').click();$('motion').addEventListener('click',syncStop);syncStop()
function textile(){
 const el=$('knot'),ctx=el.getContext('2d'),pi=Math.PI,TAU=2*pi,V=THREE.Vector3
 let w,hg,dpr,rot=0,lift=0,down=null,clock=0,last=0,dirty=true,prev=-1,bands=[]
 const colors=[[44,158,178],[112,210,214],[227,143,118],[255,224,176],[154,138,206]]
 function resize(){w=el.clientWidth;hg=el.clientHeight;dpr=Math.min(devicePixelRatio||1,2);el.width=w*dpr;el.height=hg*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);dirty=true}
 new ResizeObserver(resize).observe(el);resize()
 el.onpointerdown=e=>{down=[e.clientX,e.clientY,rot,lift];el.setPointerCapture(e.pointerId)}
 el.onpointermove=e=>{if(down){rot=down[2]+(e.clientX-down[0])*.014;lift=down[3]+(e.clientY-down[1])*.01;dirty=true}}
 el.onpointerup=el.onpointercancel=()=>down=null
 function form(t){
  let a=2+Math.cos(3*t)
  if(pickId===1)return new V(2.45*Math.cos(t),1.49*Math.sin(2*t),1.2*Math.sin(t))
  if(pickId===2)return new V((1.98+.77*Math.cos(5*t))*Math.cos(2*t),(1.98+.77*Math.cos(5*t))*Math.sin(2*t),1.1*Math.sin(5*t))
  return new V(a*Math.cos(2*t),a*Math.sin(2*t),1.18*Math.sin(3*t))
 }
 function mesh(){
  bands=[];let L=264,F=52
  for(let i=0;i<=L;i++){
   let t=TAU*i/L,o=form(t),tangent=form(t+.001).sub(form(t-.001)).normalize(),normal=new V(-tangent.y,tangent.x,0).normalize(),binormal=new V().crossVectors(tangent,normal),row=[]
   for(let j=0;j<F;j++){
    let f=TAU*j/F+t*2,r=.55+.04*Math.cos(6*t)+.018*Math.sin(20*t+4*f)
    let n=normal.clone().multiplyScalar(Math.cos(f)).addScaledVector(binormal,Math.sin(f))
    row.push([o.clone().addScaledVector(n,r),n])
   }
   bands.push(row)
  }
 }
 function paint(ms){
  requestAnimationFrame(paint)
  if(el.getBoundingClientRect().top>innerHeight||document.hidden||!w||!hg||el.getBoundingClientRect().bottom<0||ms-last<39)return
  if(prev!==pickId){mesh();prev=pickId;dirty=true}
  if(!motion&&!dirty)return
  dirty=false;clock+=motion?Math.min(ms-last,65)*.001:0;last=ms;twist=motion?twist*.79:0
  let angle=clock*.14+rot+twist*.65,scale=Math.min(w*.132,hg*.125)*(1-twist*.22)
  let mat=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(.48+lift+.17*Math.sin(clock*.61),.21*Math.cos(clock*.4)+rot*.3,angle,'XYZ'))
  ctx.clearRect(0,0,w,hg);ctx.save();ctx.translate(w*.49,hg*.5)
  let rr=Math.min(w*.42,hg*.44);ctx.lineWidth=.65
  for(let r of [rr,rr*1.045]){ctx.strokeStyle='rgba(240,201,144,.24)';ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke()}
  for(let j=0;j<96;j++){
   let t=TAU*j/96;ctx.strokeStyle='rgba(234,211,160,.43)';ctx.beginPath();ctx.moveTo(Math.cos(t)*rr,Math.sin(t)*rr);ctx.lineTo(Math.cos(t)*(rr+(j%8?2:7)),Math.sin(t)*(rr+(j%8?2:7)));ctx.stroke()
  }
  for(let i=0;i<82;i++){let x=Math.sin(i*298.316)*w*.46,y=Math.cos(i*34.82)*hg*.45;ctx.fillStyle='rgba(255,211,118,'+(.27+.24*Math.cos(clock+i))+')';ctx.fillRect(x,y,1.5,1.5)}
  let v=new V(),n=new V(),sections=[]
  for(let i=0;i<bands.length;i++){
   let row=bands[i],p=[]
   for(let j=0;j<row.length;j++){
    v.copy(row[j][0]).applyMatrix4(mat);n.copy(row[j][1]).applyMatrix4(mat)
    let k=scale*17/(17-v.z)
    p.push([v.x*k,v.y*k,v.z,n.z,Math.max(.13,.41+.53*n.z-.38*n.y-.25*n.x+.11*Math.sin(i*.26+j*.56+clock))])
   }
   sections.push(p)
  }
  let spans=[]
  for(let i=0;i<sections.length-1;i++)for(let j=0;j<52;j++){
   let a=sections[i][j],b=sections[i+1][j]
   if(a[3]<-.08)continue
   spans.push([a[2],a,b,i,j])
  }
  spans.sort((a,b)=>a[0]-b[0]);ctx.lineCap='round'
  for(let [z,a,b,i,j] of spans){
   let c=colors[(j<12?0:j<24?1:j<34?2:j<46?3:4)],q=a[4]*(.92+.055*z)*(j%3?.87:1.2)
   ctx.strokeStyle='rgb('+Math.round(c[0]*q)+','+Math.round(c[1]*q)+','+Math.round(c[2]*q)+')'
   ctx.lineWidth=Math.max(.73,scale*.068*(a[3]*.73+.37))
   ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()
  }
  ctx.restore()
 }
 requestAnimationFrame(paint)
}
textile()
