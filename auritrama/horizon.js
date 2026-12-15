(()=>{
const c=document.querySelector('#horizon'),hero=document.querySelector('#portal'),T=THREE
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let mx=0,my=0,ax=0,ay=0,t=0,last=-90,scroll=0,need=true
const stop=document.querySelector('#freeze')
function reflect(){stop.textContent=motion?'Pausar movimento':'Animar paisagem';need=true}
stop.onclick=()=>document.querySelector('#motion').click()
document.querySelector('#motion').addEventListener('click',reflect);reflect()
let renderer
try{renderer=new T.WebGLRenderer({canvas:c,alpha:true,antialias:false,powerPreference:'high-performance'})}catch(e){stop.hidden=true;return}
const scene=new T.Scene(),camera=new T.PerspectiveCamera(53,1,.04,120)
const U={clock:{value:0},scale:{value:1},sun:{value:new T.Vector2(0,.5)},screen:{value:new T.Vector2()},touch:{value:new T.Vector2()},aspect:{value:1}}
function resize(){
 const w=hero.clientWidth,h=hero.clientHeight,d=Math.min(devicePixelRatio,1.65,1700/Math.max(w,h))
 renderer.setPixelRatio(d);renderer.setSize(w,h,false);U.screen.value.set(w*d,h*d);U.scale.value=h*d/820
 camera.aspect=w/h;U.aspect.value=w/h;camera.updateProjectionMatrix();need=true
}
new ResizeObserver(resize).observe(hero);resize()
const common=`
uniform float clock,scale,aspect;
uniform vec2 touch;
varying vec3 tint;
varying float blur,lightness;
float heightAt(vec2 p){
 float x=p.x,z=p.y,s=clock*.33;
 float drift=sin(z*.37+s*.42)*1.7+.52*sin(z*.86-s);
 float bank=smoothstep(.35,4.8,abs(x-drift));
 float wave=sin(x*.93+z*.38+s)*.6+.42*cos(x*.6-z*.74-s*.8)+.12*sin(z*1.8+x*1.64+s);
 float hills=bank*(1.38+wave+1.05*sin(z*.42+x*.16+s*.45));
 return hills+.08*sin(x*1.8+z*.68+s)+.043*cos(z*2.1+x*2.+s)+.19*sin(z*.85-s);
}
`
const vertexShader=common+`
attribute float seed;
void main(){
 vec2 p=position.xz;
 float z=p.y;
 float h=heightAt(p);
 vec3 pos=vec3(p.x,h,z);
 float dx=heightAt(p+vec2(.04,0.))-h,dz=heightAt(p+vec2(0.,.04))-h;
 vec3 normal=normalize(vec3(-dx,.04,-dz));
 vec3 view=normalize(cameraPosition-pos);
 vec3 sunDir=normalize(vec3(-.04,.19,-1.));
 float f=pow(1.-max(0.,dot(normal,view)),3.);
 float diff=max(.0,dot(normal,sunDir));
 float glint=pow(max(0.,dot(normal,normalize(view+sunDir))),14.);
 float fog=smoothstep(8.,40.,-z);
 float swirl=sin(z*.37+clock*.1386)*1.7+.52*sin(z*.86-clock*.33);
 float width=abs(p.x-swirl);
 float warm=1.-smoothstep(.45,1.74,width);
 float stripe=pow(.5+.5*cos(width*36.+z*.48-clock*.7),4.);
 float b=diff*.8+f*.36+glint*1.4+.125;
 vec3 sea=mix(vec3(.024,.23,.245),vec3(.21,.95,.84),diff);
 vec3 gold=mix(vec3(.83,.32,.083),vec3(1.,.9,.63),glint*.8+seed*.36);
 tint=mix(sea,gold,warm);
 float pulse=.7+.3*sin(seed*456.+clock*1.6);
 float star=pow(seed,10.)*pulse;
 lightness=(.35+star*1.4+stripe*.28)*(b+warm*.52);
 tint=mix(tint*lightness,vec3(.56,.39,.23),fog*.65);
 vec4 mv=modelViewMatrix*vec4(pos,1.);
 gl_Position=projectionMatrix*mv;
 blur=1.-smoothstep(3.,10.,-mv.z);
 gl_PointSize=clamp(scale*(1.4+(18.+star*37.)/max(.3,-mv.z)+blur*4.),1.,15.);
}
`
const frag=`varying vec3 tint;varying float blur,lightness;
void main(){
 float d=length(gl_PointCoord-.5)*2.;
 if(d>1.)discard;
 float alpha=(1.-smoothstep(.08,.99,d))*(1.-.76*blur);
 gl_FragColor=vec4(tint,alpha);
}`
let seed=1843
const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
let positions=[],seeds=[]
const mobile=innerWidth<750,N=mobile?84000:176000
for(let i=0;i<N;i++){
 let q=rnd(),z=10.-48*q*q,span=(mobile?4:9)+(10-z)*(mobile?.38:1.04)
 positions.push((rnd()*2-1)*span,0,z);seeds.push(rnd())
}
const g=new T.BufferGeometry()
g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('seed',new T.Float32BufferAttribute(seeds,1))
const pts=new T.Points(g,new T.ShaderMaterial({uniforms:U,vertexShader,fragmentShader:frag,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));pts.frustumCulled=false
const floorGeo=new T.PlaneGeometry(96,55,230,230);floorGeo.rotateX(-Math.PI/2);floorGeo.translate(0,0,-16)
const ground=new T.Mesh(floorGeo,new T.ShaderMaterial({uniforms:U,vertexShader:common+`
void main(){
 vec2 p=position.xz;float h=heightAt(p);
 float slope=(heightAt(p+vec2(0.,.04))-h)*23.;
 float fog=smoothstep(6.,41.,-p.y);
 float v=abs(p.x-sin(p.y*.37+clock*.1386)*1.7-.52*sin(p.y*.86-clock*.33));
 tint=mix(vec3(.009,.034,.052)+vec3(.012,.085,.088)*max(.0,slope+.23),vec3(.185,.084,.026),1.-smoothstep(.1,2.,v));
 tint=mix(tint,vec3(.22,.155,.115),fog*.75);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,h-.045,p.y,1.);
}`,fragmentShader:`varying vec3 tint; void main(){gl_FragColor=vec4(tint,1.);}`,side:T.DoubleSide}))
scene.add(ground,pts)
const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
 uniforms:U,depthTest:false,depthWrite:false,
 vertexShader:`void main(){gl_Position=vec4(position.xy,1.,1.);}`,
 fragmentShader:`uniform vec2 screen,sun;uniform float clock,aspect;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){
 vec2 uv=gl_FragCoord.xy/screen;
 vec2 p=(uv-sun)*vec2(aspect,1.);
 float d=length(p);float r=min(.047,.072*aspect);
 vec3 col=mix(vec3(.012,.033,.058),vec3(.045,.155,.173),exp(-abs(p.y)*5.));
 col+=.87*vec3(.94,.39,.106)*(.35*exp(-6.*d)+.43*exp(-17.*d)+.42*exp(-abs(p.y)*39.-abs(p.x)*3.));
 col+=.87*vec3(1.,.62,.32)*(.53*exp(-58.*abs(d-r))+.14*exp(-14.*d));
 col+=.87*vec3(1.,.94,.69)*(1.-smoothstep(r-.001,r+.001,d));
 vec2 field=(p+vec2(clock*.0006,0.))*260.;
 float id=hash(floor(field));
 float star=step(.993,id)*(1.-smoothstep(0.,.22,length(fract(field)-.5)));
 col+=star*(.5+.36*sin(id*12432.+clock))+.027*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(col,1.);
}`}))
sky.frustumCulled=false;sky.renderOrder=-10;scene.add(sky)
let threads=[]
for(let j=0;j<34;j++){
 const verts=[]
 for(let i=0;i<=240;i++)verts.push(j/33,0,10-45*i/240)
 let tg=new T.BufferGeometry();tg.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 const line=new T.Line(tg,new T.ShaderMaterial({uniforms:U,vertexShader:common+`
 void main(){float z=position.z,s=clock*.33,q=position.x;float x=sin(z*.37+s*.42)*1.7+.52*sin(z*.86-s)+(q-.5)*1.64;
 float y=heightAt(vec2(x,z))+.035+.06*sin(q*16.+z*.9+clock);
 lightness=.32+.5*pow(.5+.5*sin(z*.78+clock*1.38+q*3.),6.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(x,y,z,1.);}`,
 fragmentShader:`varying float lightness;void main(){gl_FragColor=vec4(1.,.61,.22,lightness);}`,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 line.frustumCulled=false;scene.add(line)
}
hero.addEventListener('pointermove',e=>{let box=hero.getBoundingClientRect();mx=(e.clientX/box.width-.5)*2;my=((e.clientY-box.top)/box.height-.5)*2})
hero.addEventListener('pointerleave',()=>{mx=my=0})
function loop(ms){
 requestAnimationFrame(loop)
 if(document.hidden||scrollY>hero.clientHeight||(!motion&&!need)||ms-last<(mobile?32:22))return
 let delta=Math.min(65,ms-last);last=ms;need=false
 if(motion){t+=delta*.001;ax+=(mx-ax)*.045;ay+=(my-ay)*.045;scroll+=(Math.min(1,scrollY/hero.clientHeight)-scroll)*.095}
 U.clock.value=t
 camera.position.set(ax*1.6+.38*Math.sin(t*.28),3.2+ay*.55+.26*Math.cos(t*.42)+scroll*.8,11.4-scroll*7)
 camera.lookAt(.35*ax,1.0,-15-scroll*8)
 U.sun.value.set(.5-ax*.036,.55+ay*.023+scroll*.07)
 renderer.render(scene,camera)
}
requestAnimationFrame(loop)
})()
