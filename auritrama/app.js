const $=x=>document.getElementById(x),h=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),now=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date()),date=x=>x?x.slice(0,10).split('-').reverse().join('/')+x.slice(10,16).replace('T',' '):'Sem data confirmada',money=x=>x.amount>0?'Estimativa da compra · '+Number(x.amount).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}):(x.values||[]).slice(0,2).join(' • '),names=Object.keys(D.geo).sort(),A=D.rows
for(const x of (window.ROTAS||[]))if(!A.some(z=>z.u===x.u))A.push(x)
let onlyTA=false,trail=false,index=0,spin=false;let motion=!matchMedia('(prefers-reduced-motion:reduce)').matches,marked=false,saved=[],limit=16,results=[],stats={},redraw=()=>{}
try{saved=JSON.parse(localStorage.getItem('auritrama-stars')||'[]')}catch{}
function toggle(){document.body.classList.toggle('still',!motion);if(!motion){spin=false;$('roll').textContent='Girar'}$('motion').textContent=motion?'Pausar':'Animar'}
toggle();$('motion').onclick=()=>{motion=!motion;toggle();redraw()}
$('hide').onclick=()=>{let on=document.body.classList.toggle('nomap');$('hide').textContent=on?'Ver mapa':'Ver lista ↓';redraw()}
function opts(id,title,values){$(id).add(new Option(title,''));for(let a of values)$(id).add(new Option(a,a))}
opts('uf','Todos os locais',[...names,'BR','OUT']);$('uf').options[28].text='Nacional / Brasil';$('uf').options[29].text='Outros territórios'
const funding='Fomento + concursos + patrocínios'
opts('kind','Modalidade',[funding,...[...new Set(A.map(a=>a.type))].sort()])
$('funding').onclick=()=>{$('kind').value=$('kind').value==funding?'':funding;render()}
$('week').onclick=()=>{$('due').value=$('due').value=='Até 7 dias'?'':'Até 7 dias';render()}
opts('tag','Área',['Cultura','Literatura','Música','Educação','Saúde mental','Saúde','Tecnologia','Inovação','Inteligência artificial'])
opts('proof','Verificação',['Página e regulamentos','Leitura editorial','Registro na fonte','Pista','Com trechos'])
opts('due','Prazos',['Até 7 dias','Até 30 dias','Com data futura','Sem data','Vencidos'])
opts('via','Proponente',['Pessoa física','Pessoa jurídica','Sem fins lucrativos','MEI'])
const vf=[null,/\bpf\b|pessoa[s]? fisica/,/\bpj\b|pessoa[s]? juridica|cnpj|\bosc\b|sem fins lucrativos/,/sem fins lucrativos|\bosc\b/,/\bmei\b/]
const controls=['uf','kind','tag','proof','due','via','sort','search']
$('stamp').textContent='Base de '+date(D.stamp)+'  •  '+A.length+' registros'
function title(x){let t=x.t.trim();if(t===t.toUpperCase())t=t[0]+t.slice(1).toLowerCase();return t}
for(let [i,x] of A.entries()){
 x.i=i;x.txt=norm([x.t,x.l,x.n,x.s,x.org,x.ref,x.p,x.type,x.canal,x.route,x.tags,x.programs?.flat(),...(x.quotes||[])].join(' '));x.days=x.d?Math.round((Date.parse(x.d)-Date.parse(now))/86400000):null
 x.expired=x.void||x.days!==null&&x.days<0||/^encerrado|inscricoes (encerradas|foram suspensas)|confira o resultado/i.test(norm(x.t))
 x.score=(x.evidence=='Leitura editorial'?10:0)+(x.quotes?4:0)+x.tags.length*2+(x.tags.includes('Literatura')?5:0)+(x.tags.includes('Saúde mental')?4:0)+(x.type=='Fomento'?4:0)+(x.type=='Contratação'?-5:0)+(x.d?3:0)+(x.uf=='BR'?1:0)
}
auriInit()
function status(x){if(x.label)return x.label;return x.expired?(x.d?'Prazo passado · '+date(x.d):'Rever vigência'):x.days===0?'Data limite hoje':x.days===1?'Até amanhã':x.days>1&&x.days<=7?'Em '+x.days+' dias':x.d?'Até '+date(x.d):'Prazo a confirmar'}
function setUF(v){$('uf').value=v;render();if(innerWidth<=900&&v)$('result').scrollIntoView({behavior:motion?'smooth':'instant'})}
$('br').onclick=()=>setUF('')
function clear(keep=false,fit=false){onlyTA=fit;$('branch').value='';for(let id of controls)$(id).value=id=='sort'?'Relevância':'';marked=keep;render()}
$('clear').onclick=$('all').onclick=()=>clear();$('fav').onclick=()=>{clear(true);if(innerWidth<=900)$('result').scrollIntoView()}
for(let id of controls)$(id).oninput=()=>render()
function shortText(t,n){
 if(t.length<=n)return t
 return t.slice(0,n).replace(/\s+\S*$/,'').replace(/[,;:.\s]+$/,'')+'…'
}
function reading(x){
 let raw=x.t.trim().replace(/\s+/g,' ')
 let t=raw.replace(/[A-ZÀ-Ý][A-ZÀ-Ýº\d .,°/–-]{20,}/g,v=>v[0]+v.slice(1).toLowerCase()).replace(/\b(pnab|mei|cnpj|osc|pf|pj|sus|bndes|lgbtqia|iphan|unifap|sgpi|es|rn|sp|mg|rj|ce|rs)\b/gi,m=>m.toUpperCase())
 if(/Nilópolis/.test(x.l)&&/coletivos culturais de carnaval/i.test(raw))return ['Fomento aos coletivos culturais de carnaval','Edital 007/2026 · Seleção de projetos para apoio financeiro.']
 if(/Lajeado do Bugre/.test(x.l)&&/PNAB/i.test(raw))return ['PNAB · Formação e oficinas culturais','Apoio a grupos culturais, eventos e equipamentos itinerantes. Inscrição presencial.']
 if(/Piquet Carneiro/.test(x.l)&&/Festival de M.sica/i.test(raw))return ['Festival de Música de Piquet Carneiro','Chamamento 002/2026 · Inscrições até 23h59.']
 if(t.length<=94)return [t,'']
 let cut=t.slice(0,94).search(/[:;]| [–—] |\. (?=[A-ZÀ-Ý])/)
 if(cut>26)return [t.slice(0,cut),shortText(t.slice(cut).replace(/^[:;. –—]+/,''),125)]
 return [shortText(t,94),'']
}
function resultCard(x,j){
 const [head,note]=reading(x),color=({'Fomento':'#80d5dc','Concurso':'#c4b5fa','Patrocínio':'#f1c58e','Contratação':'#e8a88e'})[x.type]||'#a6c4d4'
 const v=x.programs?'Análise sem aporte garantido':money(x)||x.org||x.route||x.tags.join(' · ')||x.s
 const urgent=x.days!==null&&x.days<=7&&!x.expired
 return '<article class="card" style="--accent:'+color+';animation-delay:'+Math.min(j*32,220)+'ms"><div class=bar><span class=tag><b>'+h(x.type)+'</b><span>'+h(x.l)+'</span></span><button aria-label="Salvar '+h(head)+'" class=save aria-pressed="'+saved.includes(x.u)+'" onclick="save('+x.i+')">'+(saved.includes(x.u)?'★':'☆')+'</button></div><button class=title onclick="detail('+x.i+')">'+h(head)+'</button>'+($('sort').value==='Afinidade local'&&x.localWords?'<small class="tag">'+h(x.localWords)+'</small>':'')+(onlyTA?'<div class=auriscore>'+x.assessment.score+'% de aderência · '+x.assessment.proof+'% da ficha documentada</div>':'')+'<p class=cardNote>'+h(onlyTA?x.fit:note)+'</p><div class=sub>'+h(shortText(v,105))+'</div><footer class=bar><b class="date '+(urgent?'urgent':'')+'">'+h(status(x))+(urgent?'<time>'+date(x.d)+'</time>':'')+'</b><small>'+h(x.evidence)+'</small></footer></article>'
}
function removeFilter(id){$(id).value='';render()}
// TF-IDF with a Rocchio-style profile and optional positive examples.
const auriLocal=(()=>{
 const terms=text=>norm(text).match(/[a-z]{4,}/g)?.filter(w=>!['para','como','com','pela','pelo','entre','cada','mais','este','esta','sobre','edital','publica','chamada','projeto','projetos','selecao'].includes(w)).map(w=>w.replace(/ais$/,'al').replace(/s$/,''))||[]
 let docs,weights,query,cache
 function vector(text){
  const v=new Map()
  for(const w of terms(text))if(weights.has(w))v.set(w,(v.get(w)||0)+1)
  let size=0
  for(const [w,n] of v){const val=(1+Math.log(n))*weights.get(w);size+=val*val;v.set(w,val)}
  for(const [w,n] of v)v.set(w,n/Math.sqrt(size))
  return v
 }
 function fit(){
  const key=JSON.stringify([auriProfile.goal,auriProfile.areas,saved])
  if(cache===key)return
  if(!docs){
   const corpus=A.map(x=>[x.t,x.t,(x.tags||[]).join(' '),String(x.n||'').slice(0,700)].join(' '))
   weights=new Map()
   for(const doc of corpus)for(const w of new Set(terms(doc)))weights.set(w,1+(weights.get(w)||0))
   for(const [w,n] of weights)weights.set(w,Math.log((1+A.length)/(1+n))+1)
   docs=corpus.map(vector)
  }
  query=vector([auriProfile.goal,...auriProfile.areas,...auriProfile.areas].join(' '))
  const fav=A.filter(x=>saved.includes(x.u))
  for(const x of fav)for(const [w,n] of docs[x.i])query.set(w,(query.get(w)||0)+0.65*n/fav.length)
  A.forEach(x=>{
   const matches=[]
   let score=0
   for(const [w,n] of docs[x.i])if(query.has(w)){const value=n*query.get(w);score+=value;matches.push([w,value])}
   x.localRank=score
   x.localWords=matches.sort((a,b)=>b[1]-a[1]).slice(0,3).map(([w])=>w).join(' · ')
  })
  cache=key
 }
 return fit
})()

function render(reset=true){
 if(reset){limit=16;index=0}
 const [u,k,t,e,d,v,sort,q]=controls.map(id=>$(id).value),words=norm(q).split(/\s+/),rg=vf[$('via').selectedIndex]
 if(sort==='Afinidade local')auriLocal()
 let base=A.filter(x=>(!$("branch").value||($("branch").value==="Fluxo contínuo"?/fluxo continuo|ano inteiro|cadastro permanente|janeiro a dezembro/.test(norm(x.label||""))&&!x.expired:x.branch===$("branch").value))&&(!onlyTA||x.fit&&!x.expired)&&(!marked||saved.includes(x.u))&&(!k||x.type==k||k==funding&&['Fomento','Concurso','Patrocínio'].includes(x.type))&&(!t||x.tags.includes(t))&&(!e||x.evidence==e||e=='Com trechos'&&x.quotes?.length)&&(!rg||rg.test(x.txt))&&words.every(w=>x.txt.includes(w))&&(!d||[true,x.days!=null&&!x.expired&&x.days<=7,x.days!=null&&!x.expired&&x.days<=30,x.days>0&&!x.expired,!x.d,x.expired][$('due').selectedIndex]))
 $('funding').classList.toggle('active',k==funding);$('week').classList.toggle('active',d=='Até 7 dias')
 stats=Object.fromEntries(names.map(n=>[n,base.filter(x=>x.uf==n).length]))
 results=base.filter(x=>!u||x.uf==u).sort((a,b)=>Number(a.expired)-Number(b.expired)||(sort==='Afinidade local'?b.localRank-a.localRank:sort=='Relevância'?(onlyTA?b.assessment.score-a.assessment.score:b.score-a.score):sort=='UF e município'?a.l.localeCompare(b.l):0)||(a.d||'Z').localeCompare(b.d||'Z'))
 $('all').classList.toggle('active',!marked);$('fav').classList.toggle('active',marked);$('fav').textContent='Salvos'+(saved.length?' '+saved.length:'')
 $('count').textContent=results.length+' registros'+(u?' · '+u:'')
 $('explain').textContent='Classificação por termos. Verifique o prazo e o perfil na fonte.'+(v?' Proponente por menção no texto.':'')
 $('fitTA').setAttribute('aria-pressed',String(onlyTA))
 $('fitTA').textContent=(onlyTA?'✓ ':'')+(auriProfile.name==='Tecelagem da Alma'?'Só para a Tecelagem':'Para '+auriProfile.name)+(onlyTA?' · Ver todos':'')
 if(onlyTA)$('explain').textContent='Seleção por perfil e análise editorial. As regras automáticas indicam possibilidades. Confirme a elegibilidade antes de inscrever.'
 if(sort==='Afinidade local')$('explain').textContent='Semelhança de texto com seu perfil e salvos · cálculo local TF-IDF. As palavras destacadas explicam a ordem. Não verifica elegibilidade, prazo ou aprovação.'
 $('metrics').innerHTML=[[results.length,'No recorte'],[results.filter(x=>x.days!=null&&x.days<=7&&!x.expired).length,'Até 7 dias'],[new Set(results.filter(x=>x.l.includes(' · ')).map(x=>x.l)).size,'Locais citados']].map(([n,l])=>'<div><b>'+n+'</b><small>'+l+'</small></div>').join('')
 $('mapLabel').textContent=u?u+' · '+results.length+' registros':'UFs com registros · '+Object.values(stats).filter(Boolean).length+'/27'
 const active=controls.slice(0,6).filter(id=>$(id).value)
 $('filterCount').textContent='Filtros'+(active.length?' ('+active.length+')':'')
 $('activeFilters').innerHTML=active.map(id=>{let el=$(id),label=el.options[el.selectedIndex]?.text||el.value;return '<button aria-label="Remover '+h(label)+'" onclick="removeFilter(&quot;'+id+'&quot;)">'+h(label)+'　×</button>'}).join('')
 $('cards').innerHTML=results.slice(0,limit).map(resultCard).join('')||'<p class=box>Nenhum registro neste recorte. Limpe os filtros ou pesquise outro território.</p>'
 $('more').hidden=results.length<=limit;redraw()
}
$('more').onclick=()=>{limit+=24;render(false)}
function save(i){let u=A[i].u;saved=saved.includes(u)?saved.filter(a=>a!=u):[...saved,u];try{localStorage.setItem('auritrama-stars',JSON.stringify(saved))}catch{}render(false)}
function file(s,type,name){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
$('csv').onclick=()=>file('\ufeff'+[['Oportunidade','Território','Modalidade','Tema','Início','Fim','Valor citado','Condições','Proponente','Órgão','Fonte','URL','Verificação','Trechos'],...results.map(x=>[x.t,x.l,x.type,x.tags.join(', '),x.start,x.until||x.d,money(x),x.programs?x.programs.flat().join(' • '):x.n,x.p,x.org,x.s,x.u,x.evidence,x.quotes?.join(' ')])].map(r=>r.map(v=>'"'+String(v||'').replace(/^\s*[+@=-]/,"'$&").replaceAll('"','""')+'"').join(';')).join('\r\n'),'text/csv','Auritrama.csv')
function openPanel(t,b){$('heading').textContent=t;$('body').innerHTML=b;if(!$('panel').open)$('panel').showModal();$('panel').scrollTop=0}
$('close').onclick=()=>$('panel').close()
function box(k,v){return '<div class=box><b>'+h(k)+'</b><p>'+h(v)+'</p></div>'}
const drafts={}
function detail(i){
 let x=A[i],d=x.until||x.d
 openPanel(x.type+' • '+x.l,'<h2>'+h(reading(x)[0])+'</h2><p class=tag>'+h(x.org||x.s)+' · '+x.evidence+'</p><div class=actions><a class=action target=_blank rel=noopener href="'+h(x.u)+'">Abrir publicação</a><button onclick="save('+i+');this.textContent=saved.includes(A['+i+'].u)?\'★ Salvo\':\'☆ Salvar\'">'+(saved.includes(x.u)?'★ Salvo':'☆ Salvar')+'</button></div>'+'<button class=primary onclick="showKit('+i+')">Preparar proposta e comando ↗</button>'+auriReport(x)+(x.fit?box('Por que se encaixa',x.fit):'')+(reading(x)[0]!==x.t?box('Texto da fonte',x.t):'')+ (x.programs?dossier(x):box('Calendário', x.label|| (x.start?'Início informado • '+date(x.start)+'\n':'')+'Término • '+date(d)+' '+(x.zone||'')+'\n'+status(x)+(x.published?'\nPublicação no PNCP • '+date(x.published):''))+box('Valores', (money(x)||'Valor não identificado')+(x.amount?'\nA estimativa refere-se à contratação completa.':'\nConfira teto individual, valor global e contrapartida.'))+box('Quem pode participar',x.p)+box('Objeto e condições',[x.route,x.n,x.canal,x.ref].filter(s=>s&&!['data','continuo'].includes(s)).join('\n')||'Consulte os requisitos e os anexos na publicação.')+'<p>'+h(x.tags.join(' • '))+'</p>'+(x.quotes?.length?'<h3>Trechos do Diário Municipal</h3><small>Extraídos por expressão. Leia o texto integral antes de decidir.</small>'+x.quotes.map(y=>'<p>'+h(y)+'</p>').join(''):'')+(x.attachments?'<a target=_blank rel=noopener href="'+h(x.attachments)+'">Consultar índice de anexos do PNCP (JSON)</a>':''))+ '<h3>Checklist da candidatura</h3>'+(x.programs?['Definir público, município e impacto das oficinas','Confirmar perfil e anexos no cadastro','Separar proposta espontânea da futura seleção de 2027']:['Confirmar a versão e as retificações','Validar sede, atuação e proponente','Verificar anexos, orçamento e contrapartidas','Conferir prazo, horário e canal de inscrição']).map((l,j)=>'<p><label><input style="width:auto" type=checkbox data-j="'+j+'"> '+l+'</label></p>').join('')+'<button class=primary id=prepare>Preparar consulta e arte</button><div id=pack></div>')
 document.querySelectorAll('[data-j]').forEach(c=>{let key='check-'+x.u+c.dataset.j;try{c.checked=localStorage.getItem(key)=='1';c.onchange=()=>localStorage.setItem(key,+c.checked)}catch{}})
 $('prepare').onclick=()=>{
 let v='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 360"><rect width="760" height="360" fill="#08282b"/><g stroke="#f5c886" fill="none">'+Array.from({length:36},(_,j)=>'<path d="M0 '+(205+j*4)+' Q225 '+(450-j*9)+' 400 263 T760 '+(235+j*3)+'"/>').join('')+'</g><text x="38" y="90" font-family="Georgia" font-size="53" fill="#fff0cc">Tecelagem da Alma</text><text x="38" y="150" fill="#f5c886" font-size="23">'+h(x.tags.slice(0,3).join(' • ')||'Cultura e educação')+'</text></svg>'
 $('pack').innerHTML='<p>Minuta local para revisão. Nenhum envio.</p>'+v+'<textarea aria-label="Minuta" id=text></textarea><div class=actions><button id=txt>Baixar texto</button><button id=svg>Baixar arte</button></div>'
 $('text').value=drafts[i]??('Olá, equipe responsável,\n\nGostaria de confirmar as regras para '+x.t.slice(0,220)+' ('+x.l+').\n\nA Tecelagem da Alma propõe oficinas de escrita, criação musical e formação de educadores para promover conversas responsáveis sobre saúde mental. Poderiam indicar os requisitos para participação, a documentação necessária e o prazo vigente?\n\nAgradeço pela orientação.\n[Nome e contato]')
 $('text').oninput=()=>drafts[i]=$('text').value;$('txt').onclick=()=>file($('text').value,'text/plain','consulta.txt');$('svg').onclick=()=>file(v,'image/svg+xml','arte.svg');$('pack').scrollIntoView()
 }
}
$('cities').onclick=()=>{
 openPanel('IBGE • '+D.cities.length+' localidades','<h2>Encontrar município</h2><p>Selecione uma cidade para consultar as menções na base. Cidades cadastradas no IBGE podem estar sem registros.</p><input id=town placeholder="Nome ou UF"><div id=towns></div>')
 let match=()=>{$('towns').innerHTML=D.cities.filter(c=>norm(c.join(' ')).includes(norm($('town').value))).slice(0,50).map(c=>'<button style="margin:5px" data-code="'+c[2]+'">'+h(c[1]+' · '+c[0])+'</button>').join('');document.querySelectorAll('[data-code]').forEach(b=>b.onclick=()=>{let c=D.cities.find(a=>a[2]==b.dataset.code);$('panel').close();clear();$('search').value=c[1];setUF(c[0])})};$('town').oninput=match;match()
}
$('coverage').onclick=()=>openPanel('Cobertura • '+date(D.stamp),'<h2>O que foi pesquisado</h2><p>'+A.length+' links únicos, incluindo pistas, prazos passados e documentos de contratação. Um link pode reunir mais de um edital. A seleção por palavras pode trazer itens fora do escopo.</p>'+box('IBGE • 27 UFs',D.cities.length+' localidades cadastradas. A malha é do IBGE. A contagem por UF inclui históricos e contratações de áreas distintas. Nacional e outros territórios ficam fora das contagens estaduais. As linhas douradas são ilustrativas.')+Object.entries(D.pages).map(([k,a])=>box('PNCP • '+(k==3?'concursos':'credenciamentos'),a[0]+' de '+a[1]+' páginas recebidas · '+a[2]+' registros brutos avaliados antes da triagem. Consulta de propostas até dezembro do próximo ano.')).join('')+box('Diários municipais',D.docs+' textos recuperados, '+A.filter(x=>x.quotes?.length).length+' com trechos. Busca nacional do DOU ainda não integrada.')+box('Leitura das fichas','Leitura editorial = condições específicas lidas. Registro na fonte = campos importados. Pista = precisa de validação. Confira documentos e datas antes de participar. Os horários sem fuso reproduzem a fonte.')+'<h3>Último lote do coletor inicial</h3><p>Antes de juntar o lote ampliado do PNCP, os Mapas Culturais de ES, CE, PA e PB e canais de patrocínio. Fotografia da coleta, sem atualização ao vivo.</p>'+D.logs.map(([k,t,n,m])=>box(k,date(t)+' · '+n+' itens · '+m)).join(''))
render()

function dossier(x){return box('Tecelagem da Alma • proposta direta','Apresentar a antologia, a formação docente e o encontro musical com público, orçamento e indicadores de participação. Não reservar verba no orçamento até haver compromisso formal.')+x.programs.map(([t,b,u],i)=>box(t,b)+'<a class=action target=_blank rel=noopener href="'+h(u)+'">'+(i?'Consultar documento ou programa ↗':'Acessar plataforma de projetos ↗')+'</a>').join('')}
function focusTA(){if($('panel').open)$('panel').close();clear(false,true);$('result').scrollIntoView({block:'start'})}
$('fitTA').onclick=()=>onlyTA?clear():focusTA()
