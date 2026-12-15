const coords={AC:[-70,-9.2],AM:[-64.5,-4.1],AP:[-51.6,1],PA:[-52.8,-4],RR:[-61.5,2.1],RO:[-63,-11],MT:[-55.7,-12.5],MS:[-54.6,-20.6],GO:[-50.3,-16.2],DF:[-47,-15.8],TO:[-48.4,-10],MA:[-45.3,-5.3],PI:[-42.8,-7.8],CE:[-39.5,-4.7],RN:[-35,-5],PB:[-34,-7.1],PE:[-37.5,-8.5],AL:[-34.9,-10.4],SE:[-37.2,-11.7],BA:[-41.9,-12.8],MG:[-44.3,-18.7],ES:[-39,-19.5],RJ:[-42,-22.8],SP:[-48.7,-22.4],PR:[-51.6,-24.6],SC:[-50,-27.2],RS:[-53.5,-30]}
const stage=$('stage'),canvas=document.querySelector('#stage canvas'),pins={},polys=u=>D.geo[u].type=='Polygon'?[D.geo[u].coordinates]:D.geo[u].coordinates
for(let u of names){
 let b=document.createElement('button');b.textContent=u;b.onclick=()=>setUF($('uf').value==u?'':u);$('pins').append(b);pins[u]=b
}
function color(n){return n===0?'#173b43':['#224359','#2b647b','#408e99','#63bbb9','#c19780','#ecc38f'][Math.min(5,Math.floor(Math.log(n+1)*1.12))]}
function label(u){let b=pins[u];b.className=$('uf').value==u?'hit':stats[u]?'':'zero';b.title=u+' • '+stats[u]+' registros';b.setAttribute('aria-label',b.title)}
function flat(){
 document.querySelector('.switch').hidden=true;
 canvas.hidden=true;$('tools').hidden=true;$('fallback').hidden=false;$('hint').textContent='Modo 2D • toque em uma UF para filtrar.'
 redraw=()=>{
 $('fallback').innerHTML=names.map(u=>'<path data-uf="'+u+'" fill="'+($('uf').value==u?'#ebbf76':color(stats[u]))+'" d="'+polys(u).map(p=>'M'+p[0].map(([x,y])=>x+','+(-y)).join(' L')+'Z').join(' ')+'"/>').join('')
 $('fallback').querySelectorAll('path').forEach(p=>p.onclick=()=>setUF(p.dataset.uf))
 let w=stage.clientWidth,a=stage.clientHeight,f=Math.min(w/42,a/41);for(let u of names){label(u);pins[u].style.left=w/2+(coords[u][0]+54)*f+'px';pins[u].style.top=a/2+(-coords[u][1]-14.5)*f+'px'}
 };redraw();new ResizeObserver(redraw).observe(stage)
}
function spatial(){
 const T=THREE,R=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'}),s=new T.Scene(),g=new T.Group(),cam=new T.PerspectiveCamera(37,1,.1,220),V=T.Vector3
 s.add(g);cam.position.z=66
 const pieces={},ray=new T.Raycaster(),targets=[],glow=new T.MeshBasicMaterial({color:0xffe19c}),line=new T.LineBasicMaterial({color:0xabe0eb,transparent:true,opacity:.65}),side=new T.MeshStandardMaterial({color:0x032e35,roughness:.35,metalness:.38})
 function lamp(x,y,z,c,i){let l=new T.DirectionalLight(c,i);l.position.set(x,y,z);s.add(l)}
 lamp(-18,21,43,0xfff1d8,2);lamp(25,-25,12,0x89dcd8,1.25);s.add(new T.AmbientLight(0xc2f5ed,.8))
 function pt(x,y,z=0){return new V((x+54.5)*.96,y+14.8,z)}
 for(let u of names){
  let group=new T.Group(),m=new T.MeshStandardMaterial({metalness:.19,roughness:.49}),a=pt(...coords[u]);g.add(group)
  for(let p of polys(u)){
   let shape=new T.Shape(p[0].map(v=>{let q=pt(...v);return new T.Vector2(q.x,q.y)}))
   let geo=new T.ExtrudeGeometry(shape,{depth:1.4,bevelEnabled:false}),mesh=new T.Mesh(geo,[m,side]);group.add(mesh);mesh.userData.uf=u;targets.push(mesh)
   group.add(new T.Line(new T.BufferGeometry().setFromPoints(p[0].map(v=>pt(v[0],v[1],1.42))),line))
  }
  pieces[u]={group,m,a,target:0};group.position.z=-2.6
 }
 let curves=[]
 for(let [a,b,z] of [['RS','AM',8],['SP','CE',9],['MG','PA',6],['PR','BA',5],['ES','AM',12],['AC','MA',7],['RS','ES',5]]){
  let p=pieces[a].a.clone(),q=pieces[b].a.clone();p.z=q.z=4.3;let mid=p.clone().lerp(q,.5);mid.z=z+5;mid.x-=5
  let path=new T.QuadraticBezierCurve3(p,mid,q)
  let obj=new T.Line(new T.BufferGeometry().setFromPoints(path.getPoints(65)),new T.LineBasicMaterial({color:0xffce75,transparent:true,opacity:.6}))
  let gem=new T.Mesh(new T.OctahedronGeometry(.166),glow);g.add(obj,gem);curves.push([path,gem,obj,a,b])
 }
 for(let r of [19.9,20.3,23.2]){
  let pts=Array.from({length:257},(_,j)=>new V(r*Math.cos(j*Math.PI/128),r*Math.sin(j*Math.PI/128),-2.3))
  g.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xb5b984,transparent:true,opacity:.23})))
 }
 let dust=new T.BufferGeometry(),arr=[];for(let i=0;i<570;i++)arr.push((Math.random()-.5)*65,(Math.random()-.5)*52,Math.random()*9-3)
 dust.setAttribute('position',new T.Float32BufferAttribute(arr,3));let stars=new T.Points(dust,new T.PointsMaterial({size:.064,color:0xffcd87,transparent:true,opacity:.7}));g.add(stars)
 const world=new T.Group();s.add(world)
 const gold=new T.MeshStandardMaterial({color:0xfabb56,metalness:.45,roughness:.32}), jade=new T.MeshStandardMaterial({color:0x1ac598,metalness:.5,roughness:.32}),hot=new T.MeshStandardMaterial({color:0xffdd88,emissive:0xb57523,metalness:.16}),edges=new T.LineBasicMaterial({color:0xffedbe,transparent:true,opacity:.74})
 const blocks=[],city=new T.Group(),road=new T.Group();world.add(road,city);city.scale.set(.96,.71,1);city.position.y=2.1
 let slide=0,track=0,lastTouch=0
 function path(t){return new V(7*Math.sin(t*.54-.85),-6+t*1.56,16-t*3)}
 for(let i=0;i<21;i++){
  let shape=new T.BoxGeometry(7.35,1.23,2.55),m=new T.Mesh(shape,gold)
  let e=new T.LineSegments(new T.EdgesGeometry(shape),edges);m.add(e);road.add(m);blocks.push(m)
 }
 let ribbon=new T.LineBasicMaterial({color:0xf4c378,transparent:true,opacity:.43})
 for(let j=-7;j<=7;j++)if(j){
  let curve=[];for(let i=-40;i<190;i++){let p=path(i*.1);p.x+=Math.sign(j)*(4.6+.39*Math.abs(j));p.y+=.65*Math.sin(.15*i+.4*j)-1;curve.push(p)}
  world.add(new T.Line(new T.BufferGeometry().setFromPoints(curve),ribbon))
 }
 for(let j=-12;j<=12;j++){
  let x=j*1.22,y=4+12*Math.exp(-x*x/42)+Math.sin(j*13)*2.5,z=-31+Math.sin(j*3)*3
  let tower=new T.Mesh(new T.CylinderGeometry(.66,1.26,y,5),jade);tower.position.set(x,11+y/2,z);tower.add(new T.LineSegments(new T.EdgesGeometry(tower.geometry),new T.LineBasicMaterial({color:0x83ecc1,transparent:true,opacity:.45})));city.add(tower)
  let tip=new T.Mesh(new T.ConeGeometry(.69,2.5,5),gold);tip.position.set(x,11+y+1.25,z);city.add(tip)
 }
 let halo=new T.Mesh(new T.TorusGeometry(11,.06,6,128),glow);halo.position.set(0,16,-38);city.add(halo)
 function showStep(){
  $('selected').textContent=results.length?(index+1)+' / '+results.length+'  ·  '+results[index].l+'  ·  '+title(results[index]).slice(0,93)+' →':'Sem resultados neste recorte'
  $('prev').disabled=index===0;$('next').disabled=index>=results.length-1
 }
 function move(v){let to=Math.max(0,Math.min(index+v,results.length-1));slide+=Math.max(-3,Math.min(3,to-index));index=to;dirty=true;showStep()}
 function mode(a){
  trail=a;track=motion?1:0;spin=false;dx=tilt=0;z=1;dirty=true;slide=0;$('roll').textContent='Girar'
  $('step').hidden=!a;$('tools').hidden=$('pins').hidden=a
  $('roll').hidden=a;$('mapview').classList.toggle('active',!a);$('pathview').classList.toggle('active',a)
  $('hint').textContent=a?'Cada degrau é um resultado. Toque nele ou deslize de lado.':'Toque em um estado para filtrar. Arraste para girar.'
  showStep()
 }
 $('mapview').onclick=()=>mode(false);$('pathview').onclick=()=>mode(true)
 $('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('selected').onclick=()=>{if(results.length)detail(results[index].i)}
 $('roll').onclick=()=>{if(!motion){motion=true;toggle()}spin=!spin;$('roll').textContent=spin?'Parar giro':'Girar';if(!spin)dx=0;dirty=true}
 canvas.addEventListener('wheel',e=>{if(trail&&e.deltaY&&index+Math.sign(e.deltaY)>=0&&index+Math.sign(e.deltaY)<results.length)e.preventDefault();if(trail&&Math.abs(e.deltaY)>1&&performance.now()-lastTouch>230){move(Math.sign(e.deltaY));lastTouch=performance.now()}},{passive:false})
 function renderTrail(f){
  slide*=1-f;world.rotation.y=Math.sin(anim*.00031)*.09+slide*.048+track*.54;world.rotation.x=.12;world.position.y=-2.6;world.scale.setScalar(Math.min(.94,cam.aspect*.98))
  blocks.forEach((o,i)=>{
   let off=i-4,n=off+index,t=off+slide
   o.visible=n>=0&&n<results.length&&t>-3.5&&t<=11
   o.userData.n=n;o.position.copy(path(t));o.rotation.y=Math.atan(1.26*Math.cos(t*.54-.85))*.64
   o.material=off==0?hot:off%3==0?jade:gold
   o.position.y+=off==0?1.25+.16*Math.sin(anim*.003):0;o.scale.setScalar(off==0?1.1:1)
  })
 }
 let w=0,hg=0,dx=0,angle=motion?-.84:0,tilt=0,z=1,zoom=motion?.58:1,drag=null,hover='',dirty=true,last=-1,lastId='',anim=0
 function size(){w=stage.clientWidth;hg=stage.clientHeight;if(!w||!hg)return;R.setPixelRatio(Math.min(2,devicePixelRatio));R.setSize(w,hg,false);cam.aspect=w/hg;cam.updateProjectionMatrix();dirty=true}
 new ResizeObserver(size).observe(stage);size()
 function apply(){
 showStep();let sel=$('uf').value;for(let u of names){let x=pieces[u];label(u);x.target=sel==u?4.5:hover==u?3.1:Math.min(2.7,Math.log(stats[u]+1)*.47);x.m.color.set(sel==u||hover==u?'#f4bd6a':color(stats[u]));if(names.includes(sel)&&sel!=u)x.m.color.multiplyScalar(.48)}
 dirty=true
 }
 redraw=apply;apply()
 function hit(e){
 let b=canvas.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/w*2-1,y:1-(e.clientY-b.top)/hg*2},cam);return ray.intersectObjects(targets,false)[0]?.object.userData.uf||''}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,dx,tilt];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(trail)return;if(drag){dx=Math.max(-.92,Math.min(.92,drag[2]+(e.clientX-drag[0])*.007));tilt=Math.max(-.25,Math.min(.48,drag[3]+(e.clientY-drag[1])*.004));dirty=true}else if(e.pointerType=='mouse'){let u=hit(e);if(u!=hover){hover=u;apply();$('hint').textContent=u?u+' · '+stats[u]+' registros • clique para filtrar':'Toque em um estado para filtrar. Arraste para girar.'}}}
 canvas.onpointerup=e=>{if(trail&&drag){
 if(Math.abs(e.clientX-drag[0])>32)move(e.clientX<drag[0]?1:-1)
 else{hit(e);let match=ray.intersectObjects(blocks.filter(o=>o.visible),false)[0];if(match)detail(results[match.object.userData.n].i)}
 drag=null;return}
 if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6){let u=hit(e);if(u)setUF($('uf').value==u?'':u)}drag=null}
 canvas.onpointercancel=()=>drag=null;canvas.onpointerleave=()=>{hover='';apply()}
 $('plus').onclick=()=>{z=Math.min(1.85,z+.22);dirty=true};$('minus').onclick=()=>{z=Math.max(.75,z-.22);dirty=true};$('home').onclick=()=>{dx=tilt=0;z=1;dirty=true}
 function frame(ms){
 requestAnimationFrame(frame);if(stage.getBoundingClientRect().top>innerHeight||!w||!hg||document.hidden||stage.getBoundingClientRect().bottom<0||ms-last<32||!motion&&!dirty)return
 if(motion)anim+=Math.min(50,ms-last);last=ms;dirty=false
 let f=motion?.17:1,t=anim/1000;angle+=(dx-angle)*f;zoom+=(z-zoom)*f;world.visible=trail;g.visible=!trail;g.rotation.set(-.59-tilt+Math.sin(t*.45)*.023,angle+Math.sin(.43*t)*.13+(spin?t*.55:0),-.025)
 track=motion?track*.875:0;cam.position.z=(trail?61:64*Math.max(.95,1/cam.aspect)/zoom)+track*34;if(trail){renderTrail(f);R.render(s,cam);return}
 for(let u of names){let x=pieces[u];x.group.position.z+=(x.target-x.group.position.z)*f}
 stars.rotation.z=t*.015
 curves.forEach(([path,gem,obj,a,b],j)=>{gem.position.copy(path.getPoint((t*.15+j*.23)%1));obj.visible=gem.visible=!!(stats[a]&&stats[b])})
 R.render(s,cam)
 for(let u of names){let x=pieces[u],b=pins[u],q=x.a.clone();q.z=x.group.position.z+1.45;q.applyMatrix4(g.matrixWorld).project(cam);let X=(q.x+1)*w*.5,Y=(1-q.y)*hg*.5;b.style.left=X+'px';b.style.top=Y+'px';b.hidden=spin&&Math.cos(g.rotation.y)<.3||X<8||X>w-8||Y<0||Y>hg}
 }
 requestAnimationFrame(frame)
}
try{spatial()}catch(e){console.warn(e);flat()}
