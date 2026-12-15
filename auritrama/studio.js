function showStudio(){
 const run=window.AURIRUN||{}, sources=Array.isArray(run.sources)?run.sources:[],history=Array.isArray(run.history)?run.history:[]
 const fmt=n=>Number.isFinite(n)?n.toLocaleString('pt-BR'):'—'
 const stamp=t=>t&&Number.isFinite(Date.parse(t))?new Date(t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Sao_Paulo'}):'Sem registro'
 const localDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date())
 const days=x=>(Date.parse(x.d)-Date.parse(localDay))/86400000
 const selected=A.filter(x=>x.fit&&!x.expired&&!x.void&&(!x.d||days(x)>=0))
 const dated=selected.filter(x=>/^\d{4}-\d\d-\d\d$/.test(x.d)).sort((a,b)=>a.d.localeCompare(b.d))
 const alerts=dated.filter(x=>days(x)<=14)
 const issue=s=>Boolean(s.error)||s.ok===false
 const stages=[
 ['Descoberta',run.at?fmt(sources.length)+' fontes no último processamento. '+fmt(sources.filter(issue).length)+' com falha informada. Veja o histórico abaixo.':'Ainda não há registro de coleta.'],
 ['Investigação',fmt(A.filter(x=>x.attachments).length)+' fichas têm índice de anexos. O índice indica onde procurar o documento. A leitura integral precisa ser conferida.'],
 ['Curadoria',fmt(A.filter(x=>x.evidence==='Leitura editorial'||x.evidence==='Página e regulamentos').length)+' fichas têm indicação de leitura editorial ou de regulamentos. Confira a versão e os critérios da fonte.'],
 ['Compatibilidade',fmt(selected.length)+' registros no recorte do perfil, incluindo canais de proposta. O enquadramento depende de documentos, território e regras.'],
 ['Prazos',fmt(alerts.length)+' registros do recorte vencem nos próximos 14 dias, incluindo hoje. '+fmt(selected.length-dated.length)+' sem data de encerramento utilizável.'],
 ['Criação','Abra uma ficha e use a ferramenta de preparação para montar uma minuta. Revise o material antes de compartilhar.'],
 ['Auditoria',fmt(A.filter(x=>x.void).length)+' registros marcados como inválidos. A verificação humana de retificações e documentos continua necessária.']
 ]
 if(window.fluxoTA)stages.forEach((stage,i)=>stage[1]+=' Lote de '+stamp(fluxoTA.at)+' • '+fmt(fluxoTA.counts[i])+' '+['domínios no catálogo.','fichas sem algum campo de prazo, valor, proponente ou anexos.','fichas com temas cadastrados.','correspondências temáticas do perfil base antes dos prazos.','prazos em até 14 dias no catálogo.','minutas de triagem geradas no banco local.','fichas com proponente, prazo, título e endereço HTTPS. Isso não valida o conteúdo.'][i])
 const pts=stages.map((_,i)=>[50+39*Math.sin(i*2*Math.PI/7),50-37*Math.cos(i*2*Math.PI/7)])
 const nodes=pts.map(([x,y],i)=>'<button type="button" data-stage="'+i+'" aria-label="'+(i+1)+' · '+stages[i][0]+'" aria-pressed="'+(i===0)+'" style="left:'+x+'%;top:'+y+'%">'+(i+1)+'</button>').join('')
 const paths=pts.map(([x,y],i)=>Array.from({length:6},(_,j)=>'<path d="M50 50 Q'+((50+x)/2+(y-50)*(.27+j*.055))+' '+((50+y)/2-(x-50)*(.27+j*.055))+' '+x+' '+y+'" stroke="'+(i%2?'#ffc674':'#5cebd7')+'"/>').join('')).join('')
 const link=(text,href)=>'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+text+' ↗</a>'
 const lines=alerts.map((x,i)=>'<button class="strow" data-record="'+i+'"><b>'+h(date(x.d))+' · '+(days(x)===0?'Hoje':days(x)===1?'Amanhã':days(x)+' dias')+'</b>'+h(x.t.slice(0,160))+'</button>').join('')
 const src=sources.map(s=>'<li><b>'+h(s.name)+'</b> · '+(issue(s)?'Falha na consulta':fmt(s.read)+' itens recebidos · '+fmt(s.added)+' inclusões')+'</li>').join('')
 const past=history.filter(r=>r&&r.at&&r.at!==run.at).slice(-20).sort((a,b)=>Date.parse(b.at)-Date.parse(a.at)).map(r=>'<li>'+stamp(r.at)+' · '+fmt(r.added)+' inclusões · '+fmt(r.changed)+' alterações</li>').join('')
 openPanel('Auritrama • Ateliê de Inteligência','<section id="stloom"><div class="sttools"><button id="stprof">Perfil</button><button id="stlinks">Conexões</button><button id="stfit">Ver seleção ↗</button></div>'+
 '<h2>Última coleta</h2><small>'+stamp(run.at)+' · Brasília</small><div class="ststats">'+[[A.length,'No Atlas'],[run.added,'Inclusões'],[run.changed,'Alterações']].map(([n,l])=>'<div><b>'+fmt(n)+'</b>'+l+'</div>').join('')+'</div>'+
 '<div class="stglass"><div class="stscene"><div class="stplane"><svg viewBox="0 0 100 100" fill="none" stroke-width=".22" aria-hidden="true">'+paths+'</svg><i></i>'+nodes+'</div></div><div aria-live="polite" id="stnote"></div></div>'+
 '<p>Toque nos números para explorar as sete funções. Os dados são do último lote e do seu perfil. Este mapa não exibe atividade ao vivo.</p>'+
 '<details><summary>Fontes e histórico</summary><ul>'+src+'</ul>'+(src?'':'Nenhuma fonte registrada.')+'<p>'+(Number.isFinite(run.meanDays)?'Média entre coletas com novidades · '+run.meanDays.toLocaleString('pt-BR',{maximumFractionDigits:2})+' dias.':'Sem série suficiente para estimar o intervalo entre novidades.')+'</p><h3>Coletas anteriores</h3>'+(past?'<ul>'+past+'</ul>':'Sem histórico anterior.')+'</details>'+
 '<h3>Agenda do perfil</h3><p>Alertas nesta tela por dias corridos. Confira horário e fuso na fonte.</p><div class="ststats">'+[[0,2],[3,7],[8,14]].map(([a,b])=>'<div><b>'+alerts.filter(x=>days(x)>=a&&days(x)<=b).length+'</b>'+a+'–'+b+' dias</div>').join('')+'</div>'+
 (dated.length?'<button id="stics">Baixar calendário · '+dated.length+' prazos (.ics)</button><p>Arquivo local de dia inteiro com lembretes 14, 7 e 2 dias antes. Depende do aplicativo de calendário. Reimporte se as datas mudarem.</p>':'')+(lines||'<p>Nenhum vencimento no recorte de 14 dias.</p>')+
 '<details><summary>Como distinguir as formas de apoio?</summary><p><b>PNAB · Política Nacional Aldir Blanc</b><br>A União transfere recursos a estados, DF e municípios. Busque a chamada do território e confira residência, atuação e categoria. '+link('Ministério da Cultura','https://www.gov.br/cultura/pt-br/assuntos/pnab')+'</p><p><b>Lei Rouanet · incentivo federal</b><br>No incentivo fiscal, a autorização para captar permite buscar patrocinadores. A aprovação por si só não paga o projeto. '+link('Lei 8.313','https://www.planalto.gov.br/ccivil_03/leis/l8313cons.htm')+'</p><p><b>B2B · proposta a empresas</b><br>A empresa pode usar verba própria ou incentivo fiscal. Consulte antecedência, contrapartidas e exigência de aprovação prévia.</p><p><b>Fluxo contínuo</b><br>Indica como as propostas são recebidas. Pode existir em canais públicos ou privados e não garante contratação.</p></details></section>')
 const buttons=$('stloom').querySelectorAll('[data-stage]')
 function choose(i){
  buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)))
  $('stnote').innerHTML='<b>0'+(i+1)+' · '+h(stages[i][0])+'</b><p>'+h(stages[i][1])+'</p>'
 }
 buttons.forEach((btn,i)=>btn.onclick=()=>choose(i));choose(0)
 $('stloom').querySelectorAll('[data-record]').forEach((btn,i)=>btn.onclick=()=>detail(alerts[i].i))
 $('stprof').onclick=()=>showProfile()
 $('stlinks').onclick=()=>showLinks()
 $('stfit').onclick=()=>{$('panel').close();focusTA()}
 if(dated.length)$('stics').onclick=()=>{
  const esc=s=>String(s).replaceAll('\\','\\\\').replace(/[\r\n\u0000-\u001f]/g,' ').replace(/[,;]/g,'\\$&')
  const dt=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
  const fold=s=>{let out='',n=0;for(const c of s){const size=new TextEncoder().encode(c).length;if(n+size>74){out+='\r\n ';n=1}out+=c;n+=size}return out}
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Auritrama//Prazos//PT-BR']
  dated.forEach(x=>{
   const uid=Array.from(x.u).reduce((v,c)=>Math.imul(v^c.codePointAt(0),16777619)>>>0,2166136261)
   lines.push('BEGIN:VEVENT','UID:'+uid+'@auritrama','DTSTAMP:'+dt,'DTSTART;VALUE=DATE:'+x.d.replaceAll('-',''),'SUMMARY:'+esc(x.t),'DESCRIPTION:Confira o prazo oficial em '+esc(x.u))
   for(const d of [14,7,2])if(days(x)>=d)lines.push('BEGIN:VALARM','TRIGGER:-P'+d+'D','ACTION:DISPLAY','DESCRIPTION:'+esc(x.t),'END:VALARM')
   lines.push('END:VEVENT')
  })
  lines.push('END:VCALENDAR','')
  file(lines.map(fold).join('\r\n'),'text/calendar;charset=utf-8','auritrama.ics')
 }
}
