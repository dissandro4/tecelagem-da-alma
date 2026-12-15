let budgetTA=+auriProfile.budget||600000,firstTA=''
const brTA=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})
function showTA(){
 if(/^#simular-[1-9][0-9]{0,8}$/.test(location.hash))budgetTA=Number(location.hash.split('-')[1])
 openPanel('Tecelagem da Alma • 3 dias',`<h2>Simulador dos 3 dias</h2>
 <p>Dia 1 · Lançamento, recepção, livros, arte e música<br>Dia 2 · Palestra sobre escuta, cuidado e prevenção<br>Dia 3 · Imprensa, coautores e conversa responsável</p>
 <label for="totalTA">Orçamento total em reais · exemplo editável</label>
 <input style="display:block;width:100%;font-size:21px;margin:10px 0" type=number inputmode=numeric id=totalTA min=1 max=999999999 value="${budgetTA}">
 <div id=compareTA aria-live=polite></div>
 <h3>Quando enviar?</h3><label for="startTA">Primeiro dia do evento</label><input style="display:block;width:100%;box-sizing:border-box;margin:12px 0" type=date id=startTA value="${firstTA}" onchange="calendarTA()"><div id=datesTA aria-live=polite></div><h3>Patrocínio direto</h3><p>Sem teto publicado nas páginas consultadas. Apresente cotas por atividade, público estimado, acessibilidade e contrapartidas. Só desconte valores após a formalização.</p>
 ${[
 ['Banestes • ES','Enviar projeto, documentação e formulário assinado a patrocinio@banestes.com.br ao menos 45 dias antes do início.',A[0].u],
 ['Vale • recursos próprios','De janeiro a dezembro, com 45 dias de antecedência. Para a seleção direta incentivada, reabertura prevista em 01/03/2027.','https://vale.com/pt/patrocinio'],
 ['Santander • cultura','Encaminhar a patrocinios@santander.com.br ao menos 90 dias antes. Detalhar circulação e formação de público.','https://www.santander.com.br/institucional-santander/cultura/projetos-e-patrocinios'],
 ['Transpetro • escolha direta','Somente PJ. A cartilha pede 120 dias e envio por e-mail, mas o site indica Prosas. Confirmar com patrocinio@transpetro.com.br. Treinamentos estão excluídos.','https://transpetro.com.br/transpetro-institucional/sustentabilidade/patrocinio/escolha-direta.htm']
 ,['Havan • ano inteiro',A[169].n,A[169].u],['AXIA Energia • formulário',A[191].n,A[191].u],['Nubank • incentivo fiscal',A[276].p+' '+A[276].n,A[276].u]
 ].map(([t,b,u])=>box(t,b)+'<a target=_blank rel=noopener href="'+u+'">Consultar canal oficial ↗</a>').join('')}
 <h3>Próximo ciclo</h3><button onclick="taDetail(5)">Neoenergia • ver banco e chamadas</button>
 <p>O prêmio Cepe é para obra inédita. A PNAB de Jardim do Seridó prevê R$ 4 mil por projeto local. Ambos ficam fora da comparação para custear o encontro inteiro.</p>
 <p>Recorte editorial de 15/12/2026. Confirme eventuais retificações nas fontes.</p>`)
 $('totalTA').oninput=compareTA;compareTA();calendarTA()
}
function compareTA(){
 const n=$('totalTA').valueAsNumber
 if(!Number.isInteger(n)||n<1||n>999999999){$('compareTA').textContent='Digite o total em reais inteiros, de 1 a 999.999.999.';return}
 budgetTA=n;auriProfile.budget=n;refreshMatches();render(false)
 function option(i,v,txt){
 const a=A[i],pct=Math.min(100,100*v/n)
 return '<div class=box><b>'+h(a.t)+'</b><p>'+ (a.d<now?'Encerrado • comparação histórica':'Até '+date(a.d))+'</p><strong style="font-size:27px;color:#ffd699">'+(pct<0.1?'&lt;0,1':pct.toLocaleString('pt-BR',{maximumFractionDigits:1}))+'% de cobertura</strong><div style="background:#35414b;margin:12px 0"><div style="background:linear-gradient(90deg,#5ac6c2,#f4c58c);height:5px;width:'+pct+'%"></div></div>Faltariam '+brTA(Math.max(0,n-v))+'<p>'+txt+'</p><button onclick="taDetail('+i+')">Regras e fonte ↗</button></div>'
 }
 $('compareTA').innerHTML='<p>Média diária de '+brTA(n/3)+'. Cada percentual divide o recurso potencial pelo orçamento, limitado a 100%. Não mede probabilidade de aprovação. Compare as alternativas separadamente.</p>'+option(3,240000,'Teto de R$ 240 mil. Exige vínculo real com comunidades portuárias ou a relação porto-cidade. PJ, inclusive MEI. Pagamento após execução comprovada. É preciso antecipar os custos.')+option(1,228000,'Para sede no ES ou SP, meta máxima de R$ 240 mil. R$ 120 mil do público e R$ 120 mil do BNDES. Após taxa de 10% nas doações, sobram R$ 228 mil antes dos custos da campanha. Exige entidade sem fins lucrativos há três anos e protagonismo dos grupos do item 3.1. Campanha prevista para julho e agosto de 2027.')
}
if(location.hash==='#tres-dias'||location.hash.startsWith('#simular-'))showTA()
if(location.hash==='#neoenergia')detail(5)
$('panel').addEventListener('close',()=>{if(['#tres-dias','#neoenergia'].includes(location.hash))history.replaceState(null,'',location.pathname)})
function taDetail(i){detail(i);$('body').insertAdjacentHTML('afterbegin','<button onclick="showTA()">← Voltar aos 3 dias</button>')}

function calendarTA(){
 firstTA=$('startTA').value
 $('datesTA').innerHTML=firstTA?[[120,'Transpetro'],[90,'Santander'],[45,'Banestes e Vale • recursos próprios']].map(([days,org])=>{
 const dt=new Date(firstTA+'T12:00:00Z');dt.setUTCDate(dt.getUTCDate()-days)
 const iso=dt.toISOString().slice(0,10)
 return box(org,date(iso)+' • '+days+' dias antes'+(iso<now?' • antecedência já insuficiente':''))
 }).join('')+'<p>Estimativa em dias corridos. Se o projeto começar antes do evento, use a data de início do projeto. Antecipe para evitar feriados.</p>':'<p>Escolha a data para calcular a antecedência de quatro patrocinadores.</p>'
}
if(location.hash==='#tecelagem')requestAnimationFrame(focusTA)
document.querySelectorAll('#paths a').forEach(a=>a.addEventListener('pointerdown',()=>{a.classList.add('lit');setTimeout(()=>a.classList.remove('lit'),450)}))

function checkCurrent(){
 if(document.hidden)return
 const before=A.filter(x=>x.expired).length
 refreshMatches()
 if(A.filter(x=>x.expired).length!==before)render(false)
}
document.addEventListener('visibilitychange',checkCurrent)
setInterval(checkCurrent,60000)
