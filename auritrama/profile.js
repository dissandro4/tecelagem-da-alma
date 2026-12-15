(()=>{
const defaults={name:'Tecelagem da Alma',goal:'Três dias de lançamento e distribuição de livros, música, escuta, prevenção do suicídio e imprensa. Metodologia dos 13, diário de bordo, oficinas docentes, curadoria, revisão científica, inclusão digital e IA.',legal:'A definir',uf:'',partner:'',budget:600000,areas:['Cultura','Literatura','Música','Educação','Saúde mental','Tecnologia'],years:'',port:false}
const areas=[...defaults.areas,'Saúde','Inovação','Inteligência artificial']
const key='auri.projeto.v1'
let prof={...defaults}
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&Array.isArray(saved.areas)&&saved.areas.length&&saved.budget>0)prof={...defaults,...saved}}catch{}
window.auriProfile=prof
const branch=x=>{
 if(/frontier for all/i.test(x.t))return 'Parceria técnica'
 if(/fapes|embrapii/i.test(x.t))return 'Governo e estatais'
 if(/transpetro|banestes|petrobras|copel|caixa |banco do brasil/i.test(x.t))return 'Governo e estatais'
 const b=norm(x.t+' '+(x.org||'')+' '+x.u)
 if(/pnab|aldir blanc/.test(b))return 'PNAB'
 if(x.type==='Contratação')return 'Contratação pública'
 if(/\.gov\.br|prefeitura|ministerio|secretaria|bndes|porto de santos/.test(b))return 'Governo e estatais'
 if(x.type==='Patrocínio'||x.programs||/sicoob/.test(b))return 'Empresas e institutos'
 return 'Outros editais'
}
const routes=['Fluxo contínuo','Parceria técnica','PNAB','Contratação pública','Governo e estatais','Empresas e institutos','Outros editais']
const clockDay=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(new Date());let day=clockDay()
const audit=x=>{
 const p=prof,raw=norm(x.t+' '+(x.n||'')),terms=norm(x.p||'')
 const at=x.tags.filter(t=>p.areas.includes(t)),i=x.i
 const pf=p.legal==='Pessoa física',pj=p.legal!=='A definir'&&!pf
 const reason=[]
 const stamp=(x.until||'').replace(' ','T')
 x.days=x.d?Math.round((Date.parse(x.d)-Date.parse(day))/86400000):null
 if(x.days!==null&&x.days<0||/T[0-9]{2}:[0-9]{2}/.test(stamp)&&Date.parse(/Z$|[+-][0-9]{2}:[0-9]{2}$/.test(stamp)?stamp:stamp+'-03:00')<=Date.now())x.expired=true
 if(x.expired||x.void||/^(resultado|homologacao|extrato de contrato|adjudicacao)|\b(anulado|anulada|revogado|revogada|suspenso|suspensa|cancelado|cancelada)\b/.test(norm(x.t)))reason.push('Encerramento ou impedimento registrado')
 if(/frontier for all/.test(raw)&&!['A definir','OSC'].includes(p.legal))reason.push('Organização sem fins lucrativos necessária')
 if(pf&&([0,1,3,194,276].includes(i)||/exclusiv\w* (?:para )?pessoa juridica|somente (?:pj|pessoa juridica)/.test(terms)))reason.push('Exige pessoa jurídica')
 if(pj&&/^pf$|exclusiv\w* (?:para )?pessoa fisica/.test(terms))reason.push('Exclusivo para pessoa física')
 if(i===1&&(['Empresa','MEI'].includes(p.legal)||(p.years!==''&&+p.years<3)))reason.push('Exige entidade sem fins lucrativos com três anos de CNPJ')
 if(/elas inovam/.test(raw)&&(p.legal==='OSC'||+p.years>1))reason.push('Verificar empresa de até 12 meses e representação exigida')
 if(/fapesp.*pipe/.test(raw)&&p.legal==='OSC')reason.push('A modalidade é de pesquisa empresarial')
 if(i===3&&p.port==='nao')reason.push('Sem vínculo portuário')
 const territory=x.uf==='BR'||x.uf===p.uf
 if(p.uf&&!territory&&/resid|sediad|domicili/.test(terms)&&/exclusiv|obrigatori/.test(terms))reason.push('Restrição territorial indicada')
 const cap=/elas inovam/.test(raw)?30000:i===3?240000:i===1&&['ES','SP'].includes(p.uf)?228000:i===1&&['AC','AL','AM','AP','BA','CE','DF','GO','MA','MT','MS','PA','PB','PE','PI','RN','RO','RR','SE','TO'].includes(p.uf)?232000:i===1?228000:i===4?4000:i===41&&at.includes('Música')?2000:x.individualCap||0
 const cov=cap?Math.min(100,100*cap/p.budget):null
 const structured=!!x.editorFit||x.evidence==='Leitura editorial'||x.evidence==='Página e regulamentos'
 const hasTerms=!!terms&&!/conferir|verificar|consultar|nao especifica/.test(terms)
 const validTime=x.days!==null&&x.days>=0
 const direct=!!x.editorFit&&!x.d
 const meaningful=at.length&&at.some(t=>t!=='Saúde'||!p.areas.includes('Saúde mental'))
 const tech=at.some(t=>['Tecnologia','Inteligência artificial','Inovação'].includes(t))
 const learning=/diario de bordo|mediacao de leitura|oficina de escrita|formacao de professores|educacao digital|curadoria de obras/.test(raw)
 const focus=learning||/literatur|poesia|escrita|livros?|musica|saude mental|prevencao do suicidio|formacao docente|inteligencia artificial|inclusao digital|inovacao social/.test(raw)
 const project=/edital|projeto|fomento|festival|premio|chamamento|patrocin|pnab|aldir blanc|concurso|mostra|selecao/.test(raw)
 const unfit=/hino municipal|pintura|fotografia|escolha de jurados|selecao publica de pessoas|autores ineditos|concurso de redacao|aquisicao de|fornecimento de|parecerista|contratacao de|curso de capacitacao para avaliadores|credenciamento de|carnaval|maracatu|premiacao por trajetoria|processo seletivo simplificado/.test(norm(x.t))
 const eligible=!reason.length&&meaningful&&(!p.uf||territory||!!x.editorFit&&!/resid|sediad/.test(terms))&&x.type!=='Contratação'&&!unfit
 const techOnly=p.areas.every(t=>['Tecnologia','Inovação','Inteligência artificial'].includes(t))
 const completeEvent=p.name===defaults.name&&!techOnly
 const national=x.uf==='BR'||/todo o brasil|ambito nacional/.test(raw)
 const canRoute=/fluxo continuo/.test(norm(x.label||''))&&techOnly
 const matched=x.editorFit||canRoute||(validTime&&project&&(!completeEvent||(![2,4,41].includes(i)&&x.type!=='Concurso'&&(national||p.uf===x.uf)&&/oficina|projetos? culturais?|literatur|festival|fomento|patrocinio|formacao|projetos? sociais?/.test(raw)))&&(focus||tech&&techOnly||at.length>=2&&structured)&&x.u.startsWith('https://')&&!['OUT'].includes(x.uf))
 const hit=eligible&&matched
 const pts=[['Tema',at.length?(focus||at.length>=2?25:15):0,25],['Financiamento',cov===null?0:Math.round(cov/4),25],['Perfil jurídico',p.legal==='A definir'||!hasTerms?0:i===1&&p.legal==='OSC'&&+p.years>=3?15:pj&&[0,3,194,276].includes(i)?20:pf&&terms==='pf'?20:0,20],['Território',territory?10:0,10],['Execução',structured&&hit?(p.port==='sim'&&i===3?10:5):0,10],['Prazo',validTime?(x.days>=14?5:x.days>=3?3:1):0,5],['Impacto',at.length>=2&&focus?5:0,5]]
 const proof=[x.u.startsWith('https://'),structured,validTime||direct&&!!x.label,hasTerms,cap>0]
 x.assessment={pts,score:reason.length?null:pts.reduce((s,r)=>s+r[1],0),coverage:cov,proof:proof.filter(Boolean).length*20,reason,cap}
 x.fit=hit?(x.editorFit||'Triagem automática • '+at.join(' e ')+'. Conferir proponente, anexos e local de execução.'):''
}
window.refreshMatches=()=>{day=clockDay();A.forEach(audit)}
window.auriInit=()=>{
 for(const x of A){
 if(x.i===286)x.label='Recursos próprios • janeiro a dezembro • antecedência de 45 dias';x.editorFit=x.fit||'';x.branch=branch(x)
 if(x.editorFit&&!x.tags.length)x.tags.push("Cultura")
 const b=norm(x.t+' '+(x.n||''))
 for(const [tag,re] of [['Tecnologia',/tecnolog|software|inovacao|digital|robotica|inteligencia artificial|\bia\b/],['Inovação',/inovacao/],['Inteligência artificial',/inteligencia artificial|\bia\b|aprendizado de maquina/]])if(re.test(b)&&!x.tags.includes(tag))x.tags.push(tag)
 x.txt+=' '+norm(x.tags.join(' '));audit(x)
 }
 opts('branch','Todas as vias',routes)
 $('branch').onchange=()=>render()
}
window.auriReport=x=>{
 const a=x.assessment
 if(!a)return ''
 const pct=n=>n===null?'Sem teto individual':n.toLocaleString('pt-BR',{maximumFractionDigits:1})+'%'
 return '<section class="assessment"><small>'+h(prof.name)+' · '+h(x.branch)+'</small><h3>'+(a.reason.length?h(a.reason.join(' · ')):a.score+'% de aderência estimada')+'</h3>'+
 (a.reason.length?'':a.pts.map(([k,v,max])=>'<div><span>'+k+'</span><meter max="'+max+'" value="'+v+'"></meter><b>'+v+'/'+max+'</b></div>').join(''))+
 '<p>Cobertura do orçamento · '+pct(a.coverage)+'<br>Documentação da ficha · '+a.proof+'%</p><details><summary>Como interpretar</summary><p>Triagem por regras, sem previsão de aprovação. Campos desconhecidos não pontuam. Tema usa as áreas escolhidas. Porte financeiro é proporcional à cobertura. O perfil jurídico considera requisitos explícitos, sem validar o estatuto. Território compara UF ou abrangência nacional. Execução considera análise editorial. Prazo cheio a partir de 14 dias. Impacto usa convergência temática.</p><p>A ficha soma 20 pontos para cada evidência disponível em cinco verificações básicas — link HTTPS, leitura editorial, data ou regra de canal, indicação de perfil e valor individual. A completude não garante exatidão.</p>'+(x.i===1?'<p>Estimativa da campanha máxima após taxa. Sem UF, usa-se o cenário 1:1 do Sudeste. Ver exceções do regulamento.</p>':'')+'</details><button onclick="showProfile()">Ajustar perfil</button></section>'
}
window.showProfile=()=>{
 const p=prof
 function sel(id,label,list,val){return '<label>'+label+'<select name="'+id+'">'+list.map(v=>'<option '+(v===val?'selected':'')+'>'+h(v)+'</option>').join('')+'</select></label>'}
 openPanel('Perfil • neste navegador',`<form id="apForm" class="assessment"><h2>O que você procura?</h2><p>Escolha quem vai se inscrever. Use só dados institucionais. O perfil fica neste navegador e pode ser visto por quem usa o aparelho.</p>
 <label>Nome do projeto<input name="name" required maxlength="52" value="${h(p.name)}"></label>
 <label>Objetivo para a proposta<textarea name="goal" maxlength="700">${h(p.goal)}</textarea></label>
 <fieldset><legend>1 · Áreas de interesse</legend>${areas.map(t=>'<label><input type=checkbox name=area value="'+t+'" '+(p.areas.includes(t)?'checked':'')+'> '+t+'</label>').join('')}</fieldset>
 ${sel('legal','2 · Quem se inscreve?',['A definir','Pessoa física','MEI','Empresa','OSC'],p.legal)}
 <label>Parceiro opcional · ex. I51<input maxlength="50" name=partner value="${h(p.partner)}" placeholder="Em branco para atuar sozinho"></label>
 <label>Anos completos do CNPJ proponente<input type=number min=0 max=250 name=years value="${h(p.years)}"></label>
 ${sel('uf','3 · UF de referência',['Todo o Brasil',...names],p.uf||'Todo o Brasil')}
 ${sel('port','Há vínculo com comunidades portuárias?',['A verificar','Sim','Não'],p.port==='nao'?'Não':p.port==='sim'?'Sim':'A verificar')}
 <label>4 · Orçamento total em R$<input name=budget type=number min=1 max=999999999 required value="${h(p.budget)}"></label>
 <p>R$ 600 mil é um exemplo. OSC significa organização da sociedade civil. Informar um parceiro não comprova sua autorização.</p><button class=primary>Salvar e ver oportunidades</button><button type=button id=apReset>Restaurar Tecelagem</button><p role=status id=apMsg></p></form>`)
 function apply(p,reset=false){
 try{if(reset)localStorage.removeItem(key);else localStorage.setItem(key,JSON.stringify(p))}catch{$('apMsg').textContent='Armazenamento indisponível neste navegador.';return}
 prof=window.auriProfile=p;budgetTA=p.budget;A.forEach(audit);$('panel').close();focusTA()
 }
 $('apReset').onclick=()=>apply({...defaults},true)
 $('apForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),obj=Object.fromEntries(f);obj.areas=f.getAll('area');if(!obj.areas.length||!obj.name.trim()){$('apMsg').textContent='Informe o nome e pelo menos uma área.';return}
 obj.uf=names.includes(obj.uf)?obj.uf:'';obj.budget=+obj.budget;obj.port=obj.port==='Não'?'nao':obj.port==='Sim'?'sim':'';apply(obj)}
}
})()