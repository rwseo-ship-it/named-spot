// 로그인 배경 열 가지. 같은 연희동, 같은 색(통합 페이지와 같은 #16262A와 #FF6A3C), 장면만 다르다.
// 쓰는 법: ngBg(canvas, 데이터, 번호 1~10) → {stop()}. three.js r128이 먼저 있어야 한다.
window.NG_BG=['솟는 N','버퍼와 발길','공고 신호','잇는 선','층 쌓기','켜지는 창','도면이 일어서다','사람의 궤도','열지도','골목 걷기'];
window.NG_LIGHT=[5,7,9]; // 밝은 회색 장면
window.ngBg=(cv,D,M)=>{
const LT=NG_LIGHT.includes(M),BG=LT?'.894,.882,.851':'.086,.149,.165';
const T=THREE,small=()=>innerWidth<900,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,small()?2:1.6));
const S=new T.Scene();S.background=new T.Color(LT?'#E4E1D9':'#16262A');const cam=new T.PerspectiveCamera(M==10?52:30,1,M==10?1:10,5000);
let seed=7+M;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const pts=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(new T.Vector2(a[i]/10,a[i+1]/10));return o};
const area=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a.x*b.y-b.x*a.y},0);
const geo=o=>{const g=new T.BufferGeometry();for(const k in o)g.setAttribute(k,new T.Float32BufferAttribute(o[k][0],o[k][1]));return g};
const O=M==1?new T.Vector2(150,-15):new T.Vector2(60,0),PN=24;
const U={m:{value:O.clone()},O:{value:O},t:{value:0},e:{value:0},p:{value:O.clone()},pins:{value:Array.from({length:PN},()=>new T.Vector3(0,0,0))},eye:{value:new T.Vector3()}};
const add=(o)=>{o.frustumCulled=false;S.add(o);return o};
// 건물마다 얼마나 주황인지(x), 얼마나 들리는지(y), 높이를 얼마나 남길지(z)
const G=`#define M ${M}
uniform vec2 m,O,p;uniform float t,e;uniform vec3 pins[${PN}],eye;
float hs(vec2 c){return fract(sin(dot(c,vec2(12.9,78.2)))*43758.5);}
float inN(vec2 c){vec2 q=(c-O)/vec2(150.,170.);return step(abs(q.y),1.)*step(abs(q.x),1.)*max(step(.54,abs(q.x)),step(abs(q.x-q.y*.77),.25));}
vec3 mo(vec2 c){float a=hs(c);vec3 r=vec3(0.,0.,1.);
#if M==1
 float g=smoothstep(0.,1.,clamp(e/3.4*1.6-a*.6,0.,1.));r.x=inN(c)*g;r.y=r.x*(20.+5.*sin(t*.8+a*6.3));
#elif M==2
 float d=length(c-p),w=mod(e,5.)/5.;r.x=.9*exp(-d*d/3200.)+.45*exp(-pow((d-w*230.)/16.,2.))*(1.-w);r.y=r.x*12.;
#elif M==3||M==4||M==8
 for(int i=0;i<${PN};i++){float d=length(c-pins[i].xy);r.x=max(r.x,pins[i].z*exp(-d*d/${M==8?'500':'900'}.));}r.y=r.x*10.;
#elif M==5
 float d=length(c-O);r.z=d<1.?0.:mix(.35,1.,smoothstep(60.,220.,d));
#elif M==7
 float s=c.x+c.y*.35-p.x;r.z=mix(.015,1.,1.-smoothstep(-130.,0.,s));r.x=.85*exp(-s*s/420.);
#endif
 return r;}
vec3 fade(vec3 c,vec2 w){
#if M==10
 return mix(c,vec3(.086,.149,.165),smoothstep(60.,330.,length(w-eye.xz)));
#else
 return mix(c,vec3(${BG}),smoothstep(330.,600.,length(w-O)));
#endif
}`;
const mat=(vs,fs,x={})=>new T.ShaderMaterial({uniforms:U,vertexShader:G+vs,fragmentShader:G+fs,extensions:{derivatives:true},...x});
if(M!=9)city();
function city(){
 const P=[],N=[],C=[],W=[],L=[],LC=[];
 for(const [h,a] of D.b){const p=pts(a);if(area(p)<0)p.reverse();const cx=p.reduce((s,v)=>s+v.x,0)/p.length,cz=p.reduce((s,v)=>s+v.y,0)/p.length;
  const v=(x,y,z,nx,ny,nz,u)=>{P.push(x,y,z);N.push(nx,ny,nz);C.push(cx,cz);W.push(u)};
  p.forEach((a,i)=>{const b=p[(i+1)%p.length],dx=b.x-a.x,dz=b.y-a.y,l=Math.hypot(dx,dz)||1,nx=dz/l,nz=-dx/l;
   for(const [q,y,u] of [[a,0,0],[a,h,0],[b,h,l],[a,0,0],[b,h,l],[b,0,l]])v(q.x,y,q.y,nx,0,nz,u);
   L.push(a.x,h,a.y,b.x,h,b.y,a.x,0,a.y,a.x,h,a.y);for(let k=0;k<4;k++)LC.push(cx,cz)});
  for(const f of T.ShapeUtils.triangulateShape(p,[])){const q=f.map(i=>p[i]);if(area(q)>0)q.reverse();for(const s of q)v(s.x,h,s.y,0,1,0,0)}}
 const flat=(tri,y)=>geo({position:[tri.flatMap(v=>[v[0],y,v[1]]),3]}),road=[],water=[];
 for(const [w,a] of D.r){const p=pts(a);for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],dx=b.x-a.x,dz=b.y-a.y,l=Math.hypot(dx,dz);if(!l)continue;
  const ux=dx/l*w*.35,uz=dz/l*w*.35,nx=-dz/l*w/2,nz=dx/l*w/2,q=[[a.x-ux+nx,a.y-uz+nz],[a.x-ux-nx,a.y-uz-nz],[b.x+ux-nx,b.y+uz-nz],[b.x+ux+nx,b.y+uz+nz]];for(const k of [0,2,1,0,3,2])road.push(q[k])}}
 for(const a of D.w){const p=pts(a);for(const f of T.ShapeUtils.triangulateShape(p,[])){const q=f.map(i=>p[i]);if(area(q)>0)q.reverse();for(const s of q)water.push([s.x,s.y])}}
 const gv='varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const gf=(c,n)=>`varying vec3 w;void main(){float d=length(w.xz-m);vec3 c=vec3(${c});c+=vec3(${LT?'.06,-.02,-.06':'.30,.15,.08'})*exp(-d*d/9000.)*${M==10?'0.':'.55'};
 #if M==1
  c=mix(c,vec3(${n}),inN(w.xz)*smoothstep(.4,3.,e));
 #elif M==2
  float r=length(w.xz-p),q=mod(e,5.)/5.,l=0.,f=fwidth(r);for(int i=1;i<4;i++)l=max(l,1.-smoothstep(f,f*2.2,abs(r-float(i)*75.)));
  c=mix(c,vec3(.9,.93,.92),l*.5);c+=vec3(1.,.416,.235)*(.10*step(r,225.)+.55*exp(-pow((r-q*230.)/5.,2.))*(1.-q));
 #elif M==3||M==4||M==8
  for(int i=0;i<${PN};i++){float r=length(w.xz-pins[i].xy),q=fract(t*.28+float(i)*.37);c+=vec3(1.,.416,.235)*pins[i].z*(.3*exp(-r*r/420.)+${M==3?'.7*exp(-pow((r-q*46.)/2.2,2.))*(1.-q)':'0.'});}
 #elif M==7
  float s=w.x+w.z*.35-p.x;c=mix(c,vec3(1.,.416,.235),min(1.,.95*exp(-s*s/16.)+.22*exp(-s*s/1600.)));vec2 g=abs(fract(w.xz/25.)-.5);c-=vec3(.07,.06,.05)*smoothstep(-20.,60.,s)*step(.485,max(g.x,g.y));
 #elif M==10
  float r=length(w.xz-eye.xz);c+=vec3(.34,.17,.09)*exp(-r*r/900.);
 #endif
 gl_FragColor=vec4(fade(c,w.xz),1.);}`;
 add(new T.Mesh(flat([[-3000,-3000],[-3000,3000],[3000,3000],[-3000,-3000],[3000,3000],[3000,-3000]],0),mat(gv,gf(BG,'.34,.14,.08'))));
 add(new T.Mesh(flat(water,.15),mat(gv,gf(LT?'.77,.83,.83':'.07,.17,.19','.34,.14,.08'))));
 add(new T.Mesh(flat(road,.3),mat(gv,gf(LT?'.965,.955,.93':'.125,.208,.228','.48,.2,.11'),{polygonOffset:true,polygonOffsetFactor:-1})));
 const up=`attribute vec2 c;varying vec3 w;varying vec3 r;varying float k,h;void main(){r=mo(c);w=position;h=position.y;w.y=w.y*r.z+step(.01,position.y)*r.y;k=exp(-dot(c-m,c-m)/9000.);`;
 add(new T.Mesh(geo({position:[P,3],normal:[N,3],c:[C,2],u:[W,1]}),mat('attribute float u;varying vec3 n;varying float uu;varying float a;'+up+'n=normal;uu=u;a=hs(c);gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}',
 `varying vec3 n,w,r;varying float k,h,uu,a;void main(){float roof=step(.5,n.y),sun=.5+.5*max(0.,dot(n,normalize(vec3(-.55,0.,.83))));
  vec3 cold=${LT?'vec3(.93,.915,.88)*(roof>.5?1.+.06*a:.62+.32*sun)':'vec3(.145,.24,.265)*(roof>.5?1.05+.25*a:.55+.45*sun)'};cold+=vec3(${LT?'.05,-.01,-.05':'.30,.16,.09'})*k*(roof>.5?.5:sun*.9)*${M==10?'0.':'1.'};
 #if M==6
  if(roof<.5){vec2 q=vec2(uu/2.6,h/3.1),i=floor(q),f=fract(q);float z=hs(i+floor(a*991.+.5)*.37),on=step(z,.5*smoothstep(0.,14.,e-a*6.)+.35*k)*step(.12,fract(z*7.3+t*.012));
   float b=smoothstep(.2,.26,f.x)*smoothstep(.8,.74,f.x)*smoothstep(.28,.34,f.y)*smoothstep(.82,.76,f.y);cold+=mix(vec3(1.,.72,.42),vec3(1.,.416,.235),step(.72,fract(z*3.7)))*on*b*.95;}
 #elif M==10
  vec3 L=eye+vec3(0.,-1.,0.)-w;float d=length(L);cold=cold*.8+vec3(1.,.55,.3)*(.12+.88*max(0.,dot(n,L/d)))*exp(-d*d/1500.)*.42;
  if(roof<.5){vec2 q=vec2(uu/2.6,h/3.1),i=floor(q),f=fract(q);float z=hs(i+floor(a*991.+.5)*.37),b=step(.22,f.x)*step(f.x,.78)*step(.3,f.y)*step(f.y,.8);cold+=vec3(1.,.66,.36)*step(z,.16)*b*.75;cold*=1.-.3*b*step(.2,z);}
 #endif
  vec3 hot=vec3(1.,.416,.235)*(roof>.5?1.:sun*mix(.4,1.,smoothstep(0.,26.,w.y)));gl_FragColor=vec4(fade(mix(cold,hot,min(1.,r.x)),w.xz),1.);}`,{polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1})));
 if(M!=10)add(new T.LineSegments(geo({position:[L,3],c:[LC,2]}),mat(up+'gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}',
 `varying vec3 w,r;varying float k,h;void main(){vec3 c=mix(vec3(${LT?'.66,.64,.6':'.21,.34,.37'}),vec3(.8,.5,.32),k*.6);
 #if M==7
  c=mix(vec3(.36,.42,.43),c,smoothstep(.0,.8,r.z));
 #endif
  gl_FragColor=vec4(fade(mix(c,vec3(${LT?'.75,.25,.1':'1.,.68,.5'}),min(1.,r.x)),w.xz),1.);}`)));
}
// 길을 따라 걷는 사람들: 네거리마다 가려는 곳에 가까운 쪽을 고른다
const nodes=[],ix={},nb=[];const nid=(x,z)=>{const k=Math.round(x)+','+Math.round(z);if(!(k in ix)){ix[k]=nodes.length;nodes.push([x,z]);nb.push([])}return ix[k]};
if(M==2||M==10)for(const [w,a,rail] of D.r){if(rail)continue;const p=pts(a);for(let i=1;i<p.length;i++){const a=nid(p[i-1].x,p[i-1].y),b=nid(p[i].x,p[i].y);if(a!=b){nb[a].push(b);nb[b].push(a)}}}
const step=[];const line=(n,op=1,col='#FF6A3C')=>{const a=new Float32Array(n*6),c=new Float32Array(n*6),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('color',new T.BufferAttribute(c,3));
 add(new T.LineSegments(g,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:op,blending:T.AdditiveBlending,depthWrite:false})));return{a,c,g,done(){g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true}}};
const dots=(n,size,tex=true)=>{const a=new Float32Array(n*3),c=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('color',new T.BufferAttribute(c,3));
 const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.35,'rgba(255,255,255,.85)');q.addColorStop(.5,'rgba(255,255,255,.2)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);
 add(new T.Points(g,new T.PointsMaterial({size,map:new T.CanvasTexture(k),vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending})));return{a,c,g,done(){g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true}}};
const bs=D.b.map(([h,a])=>{const p=pts(a);return{h,p,x:p.reduce((s,v)=>s+v.x,0)/p.length,z:p.reduce((s,v)=>s+v.y,0)/p.length,s:Math.abs(area(p))/2}});
const near=(r0,r1)=>{const k=bs.filter(b=>{const d=Math.hypot(b.x-O.x,b.z-O.y);return d>=r0&&d<r1&&b.s>90});return k[(rnd()*k.length)|0]};
const OR=[1,.416,.235],PA=[.75,.86,.85];
if(M==2){const n=small()?500:1000,K=nodes.map((_,i)=>i).filter(i=>nb[i].length&&Math.hypot(nodes[i][0]-O.x,nodes[i][1]-O.y)<430),A=[],tr=line(n,.95),hd=dots(n,7);
 const birth=a=>{let i;for(let k=0;k<9;k++){i=K[(rnd()*K.length)|0];if(Math.hypot(nodes[i][0]-U.p.value.x,nodes[i][1]-U.p.value.y)>150)break}a.i=i;a.j=nb[i][(rnd()*nb[i].length)|0];a.s=0;a.v=16+rnd()*22;a.life=6+rnd()*14;return a};
 for(let i=0;i<n;i++){const a=birth({});a.life*=rnd();A.push(a)}
 step.push((t,dt)=>{const c=U.p.value;A.forEach((a,q)=>{let p=nodes[a.i],r=nodes[a.j],l=Math.hypot(r[0]-p[0],r[1]-p[1])||1;a.s+=a.v*dt;a.life-=dt;
  if(a.s>=l){a.s-=l;const o=a.i;a.i=a.j;let b=1e9,j=-1;for(const k of nb[a.i]){const w=Math.hypot(nodes[k][0]-c.x,nodes[k][1]-c.y)+rnd()*26+(k==o?60:0);if(w<b){b=w;j=k}}a.j=j<0?o:j;p=nodes[a.i];r=nodes[a.j];l=Math.hypot(r[0]-p[0],r[1]-p[1])||1;a.s=Math.min(a.s,l)}
  const u=a.s/l,x=p[0]+(r[0]-p[0])*u,z=p[1]+(r[1]-p[1])*u,d=Math.hypot(x-c.x,z-c.y);if(a.life<0||d<14)birth(a);
  const w=Math.max(0,Math.min(1,(250-d)/60)),f=Math.max(0,1-Math.max(0,Math.hypot(x-O.x,z-O.y)-330)/200)*Math.min(1,Math.max(0,a.life)),b=Math.min(a.s,15)/l;
  const i=q*6;tr.a.set([x-(r[0]-p[0])*b,2,z-(r[1]-p[1])*b,x,2,z],i);const C=OR.map((v,k)=>(v*w+PA[k]*(1-w)*.45)*f);tr.c.set([0,0,0,...C],i);hd.a.set([x,2,z],q*3);hd.c.set(C,q*3)});tr.done();hd.done()})}
if(M==3){const n=PN,q=Array.from({length:n},(_,i)=>({b:near(0,230),t:-i*.35-.2,l:12+rnd()*9})),g=new T.CylinderGeometry(1.9,1.9,1,10,1,true);g.translate(0,.5,0);
 const I=add(new T.InstancedMesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:'varying float y;void main(){y=position.y;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying float y;void main(){gl_FragColor=vec4(vec3(1.,.45,.26)*pow(1.-y,.9),1.);}'}),n)),o=new T.Object3D(),hd=dots(n,26);
 step.push((t,dt)=>{q.forEach((a,i)=>{a.t+=dt;if(a.t>a.l){a.b=near(0,230);a.t=-rnd();a.l=12+rnd()*9}const v=Math.max(0,Math.min(1,a.t/1.1))*Math.max(0,Math.min(1,(a.l-a.t)/1.5)),E=v*v*(3-2*v);
  U.pins.value[i].set(a.b.x,a.b.z,E);const H=(90+(i*37%95))*E;o.position.set(a.b.x,a.b.h,a.b.z);o.scale.set(1,Math.max(.01,H),1);o.updateMatrix();I.setMatrixAt(i,o.matrix);hd.a.set([a.b.x,a.b.h+3+10*E,a.b.z],i*3);hd.c.set(OR.map(c=>c*E),i*3)});I.instanceMatrix.needsUpdate=true;hd.done()})}
if(M==4){const n=20,seg=46,ln=line(n*seg,1),hd=dots(n,22),q=Array.from({length:n},(_,i)=>({t:-i*.3})),hub=[near(0,50),near(110,160),near(130,190)];
 const reset=(a,i)=>{a.a=hub[i%3];a.b=near(70,250);a.h=22+Math.hypot(a.a.x-a.b.x,a.a.z-a.b.z)*.2};q.forEach(reset);
 step.push((t,dt)=>{hub.forEach((h,i)=>U.pins.value[n+i].set(h.x,h.z,1));q.forEach((a,i)=>{a.t+=dt;if(a.t>10){a.t=-rnd();reset(a,i)}const u=Math.max(0,Math.min(1,a.t/2.4)),e=u*u*(3-2*u),out=Math.max(0,Math.min(1,(10-a.t)/1.6));
  const at=s=>[a.a.x+(a.b.x-a.a.x)*s,a.a.h+(a.b.h-a.a.h)*s+a.h*4*s*(1-s),a.a.z+(a.b.z-a.a.z)*s];
  for(let k=0;k<seg;k++){const s=k/seg*e,r=(k+1)/seg*e,g=(.5+.5*Math.pow(k/seg,3)*(u<1?1:.25))*out*(a.t>0?1:0);ln.a.set([...at(s),...at(r)],(i*seg+k)*6);const c=OR.map(v=>v*g);ln.c.set([...c,...c],(i*seg+k)*6)}
  hd.a.set(at(e),i*3);hd.c.set(OR.map(v=>v*out*(a.t>0?1:0)),i*3);U.pins.value[i].set(a.b.x,a.b.z,Math.max(0,Math.min(1,(a.t-2.2)/.6))*out)});ln.done();hd.done()})}
if(M==5){const b=bs.filter(b=>b.s>380&&b.s<900&&b.p.length<9&&Math.hypot(b.x-60,b.z)<230).sort((a,b)=>b.s-a.s)[0];O.set(b.x,b.z);U.m.value.copy(O);
 const sh=new T.Shape(b.p.map(v=>new T.Vector2((v.x-b.x)*1.15,-(v.y-b.z)*1.15))),fl=[],n=9;
 for(let i=0;i<n;i++){const g=new T.ExtrudeGeometry(sh,{depth:3.1,bevelEnabled:false});g.rotateX(-Math.PI/2);const hot=i==0||i==1||i==n-1,ma=new T.ShaderMaterial({uniforms:{c:{value:new T.Color(hot?'#FF6A3C':'#F7F4EC')},a:{value:0}},transparent:true,vertexShader:'varying vec3 n;void main(){n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float a;varying vec3 n;void main(){float s=n.y>.5?1.12:.5+.4*max(0.,dot(n,normalize(vec3(-.55,0.,.83))));gl_FragColor=vec4(c*s,a);}'});
  const o=add(new T.Mesh(g,ma)),ed=new T.LineSegments(new T.EdgesGeometry(g,20),new T.LineBasicMaterial({color:hot?'#B8431C':'#9C968A',transparent:true}));o.add(ed);o.position.set(b.x,0,b.z);fl.push([o,ma,ed.material])}
 step.push((t,dt,x,y)=>{const e=U.e.value,gap=3.6+(still?2:(.5-.5*Math.cos(Math.max(0,e-6)*.42))*(5+3*(x+1)));fl.forEach(([o,ma,l],i)=>{const u=Math.max(0,Math.min(1,(e-.3-i*.42)/1.1)),q=1-Math.pow(1-u,3);o.position.y=.5+i*gap+(1-q)*70;o.rotation.y=0;ma.uniforms.a.value=q;l.opacity=q*.9})})}
if(M==7)step.push(t=>{const e=U.e.value%19,u=e<9?e/9:e<13?1:1-(e-13)/6;U.p.value.set(O.x-430+860*(still?.55:u*u*(3-2*u)),0)});
if(M==8){const ring=[[70,7],[125,12],[185,18],[250,24]],q=[];ring.forEach(([r,n],k)=>{for(let i=0;i<n;i++)q.push({r,k,a:i/n*6.283+rnd()*.2,v:(.11-.02*k)*(k%2?-1:1),y:70+k*7+rnd()*22,hot:(i*5+k)%6==0})});
 const n=q.length,hd=dots(n,17),lk=line(n*3,.8),dr=line(n,.6);const rg=line(4*96,.32);ring.forEach(([r],k)=>{for(let i=0;i<96;i++){const a=i/96*6.283,b=(i+1)/96*6.283,y=78+k*7;rg.a.set([O.x+Math.cos(a)*r,y,O.y+Math.sin(a)*r,O.x+Math.cos(b)*r,y,O.y+Math.sin(b)*r],(k*96+i)*6);rg.c.set([...PA,...PA],(k*96+i)*6)}});rg.done();
 step.push((t)=>{const e=Math.min(1,U.e.value/3),hot=[];q.forEach((a,i)=>{const w=a.a+t*a.v;a.x=O.x+Math.cos(w)*a.r*e;a.z=O.y+Math.sin(w)*a.r*e;a.d=Math.hypot(a.x-U.m.value.x,a.z-U.m.value.y);const g=a.hot?1:Math.max(.0,1-a.d/80);const c=OR.map((v,k)=>v*g+PA[k]*(1-g)*.75);hd.a.set([a.x,a.y,a.z],i*3);hd.c.set(c,i*3);if(a.hot)hot.push(a);
   dr.a.set([a.x,a.y,a.z,a.x,0,a.z],i*6);dr.c.set([...OR.map(v=>v*(a.hot?.7:g*.5)),0,0,0],i*6)});
  let k=0;for(let i=0;i<n;i++){const a=q[i];const N=q.map(b=>[Math.hypot(a.x-b.x,a.z-b.z),b]).filter(v=>v[0]>1&&v[1].k!=a.k).sort((x,y)=>x[0]-y[0]);for(let j=0;j<3;j++){if(!N[j])continue;const [d,b]=N[j],f=j==0||a.hot?Math.max(0,1-d/130):0,c=(a.hot?OR:PA).map(v=>v*f*(a.hot?.9:.4));lk.a.set([a.x,a.y,a.z,b.x,b.y,b.z],k*6);lk.c.set([...c,...c],k*6);k++}}
  hot.slice(0,PN).forEach((a,i)=>U.pins.value[i].set(a.x,a.z,.8*e));hd.done();lk.done();dr.done()})}
if(M==9){const s=9.2,g=new T.CylinderGeometry(s*.93,s*.93,1,6);g.translate(0,.5,0);const P=[];for(let i=-32;i<33;i++)for(let j=-34;j<35;j++){const x=(i+(j&1?.5:0))*s*1.732,z=j*s*1.5;if(Math.hypot(x,z)<470)P.push([x+O.x,z+O.y])}
 const I=add(new T.InstancedMesh(g,mat('attribute float v;varying float vv,y;varying vec3 n;varying vec2 w;void main(){vv=v;y=position.y;n=normal;w=(instanceMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
 `varying float vv,y;varying vec3 n;varying vec2 w;void main(){float s=n.y>.5?1.:(.42+.4*max(0.,dot(n,normalize(vec3(-.55,0.,.83)))))*mix(.55,1.,y);s=.45+.55*s;vec3 a=vec3(.91,.9,.87),b=vec3(.86,.80,.73),c=vec3(1.,.416,.235),h=vec3(.86,.26,.1);
  vec3 q=vv<.45?mix(a,b,vv/.45):vv<.8?mix(b,c,(vv-.45)/.35):mix(c,h,(vv-.8)/.5);gl_FragColor=vec4(fade(q*s,w),1.);}`),P.length)),o=new T.Object3D(),va=new T.InstancedBufferAttribute(new Float32Array(P.length),1);g.setAttribute('v',va);
 const H=[[-150,-60,70,.2],[80,-120,60,.31],[130,90,85,.17],[-60,130,55,.27],[10,0,50,.23]];
 step.push(t=>{const e=1-Math.pow(1-Math.min(1,U.e.value/2.5),3);P.forEach(([x,z],i)=>{let v=.10+.05*Math.sin(x*.03+t*.5)*Math.cos(z*.027-t*.4);H.forEach(([a,b,r,w],k)=>{const d=(x-O.x-a-40*Math.sin(t*w+k))**2+(z-O.y-b-40*Math.cos(t*w*.8+k*2))**2;v+=(.55+.2*Math.sin(t*w*2+k))*Math.exp(-d/(r*r))});
  const d=(x-U.m.value.x)**2+(z-U.m.value.y)**2;v=(v+.6*Math.exp(-d/2600))*e;va.array[i]=Math.min(1.25,v);o.position.set(x,0,z);o.scale.set(1,1+v*92,1);o.updateMatrix();I.setMatrixAt(i,o.matrix)});va.needsUpdate=true;I.instanceMatrix.needsUpdate=true})}
let walk;if(M==10){ // 가장 곧고 긴 길을 골라 걷는다
 let best=[0];for(let i=0;i<nodes.length;i++)for(const j0 of nb[i]){let a=i,b=j0,L=0,ps=[a,b];const seen=new Set([a]);for(;;){L+=Math.hypot(nodes[b][0]-nodes[a][0],nodes[b][1]-nodes[a][1]);seen.add(b);if(Math.hypot(...nodes[b])>480||L>520)break;let k=-1,c=.93;for(const n of nb[b]){if(seen.has(n))continue;const u=[nodes[b][0]-nodes[a][0],nodes[b][1]-nodes[a][1]],v=[nodes[n][0]-nodes[b][0],nodes[n][1]-nodes[b][1]],q=(u[0]*v[0]+u[1]*v[1])/(Math.hypot(...u)*Math.hypot(...v)||1);if(q>c){c=q;k=n}}if(k<0)break;a=b;b=k;ps.push(k)}
   if(L>200){const q=ps.map(p=>nodes[p]);let cl=0,m=0;for(let s=0;s<q.length;s+=2){m++;cl+=bs.filter(b=>b.h>6&&Math.hypot(b.x-q[s][0],b.z-q[s][1])<22).length}const sc=Math.min(L,420)*Math.min(5,cl/m);if(sc>best[0])best=[sc,q]}}
 const cu=new T.CatmullRomCurve3(best[1].map(p=>new T.Vector3(p[0],0,p[1])),false,'centripetal'),len=cu.getLength();const dk=add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,uniforms:{a:{value:1}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform float a;void main(){gl_FragColor=vec4(.086,.149,.165,a);}'})));dk.renderOrder=9;
 walk=(x,y)=>{const go=len-70,s=(still?40:U.e.value*5.5)%go,p=cu.getPointAt((s+5)/len),q=cu.getPointAt(Math.min(1,(s+38)/len));cam.position.set(p.x,5.2+.12*Math.sin(s*1.3),p.z);cam.lookAt(q.x,7-y*3,q.z);cam.rotateY(-x*.28);U.eye.value.copy(cam.position);dk.material.uniforms.a.value=Math.max(0,1-Math.min(s,go-s)/8)}}
const V={1:[930,57,.2],2:[900,60,.12],3:[860,42,.35],4:[860,40,-.3],5:[330,30,.6],6:[620,24,.5],7:[900,50,.25],8:[900,34,.2],9:[860,44,.4]}[M];
const size=()=>{const w=cv.clientWidth||innerWidth,h=cv.clientHeight||innerHeight;R.setSize(w,h,false);cam.aspect=w/h;small()?cam.setViewOffset(w,h,0,h*(M==10?.12:.27),w,h):cam.setViewOffset(w,h,-w*.17,0,w,h);cam.updateProjectionMatrix()};
addEventListener('resize',size);size();
let px=0,py=0,x=0,y=0,last=-1e9,t0=performance.now(),pt=t0;const move=e=>{px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;last=performance.now()};addEventListener('pointermove',move);
const ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),-6),hit=new T.Vector3(),nd=new T.Vector2();
R.setAnimationLoop(now=>{const t=now/1000,dt=Math.min(.05,(now-pt)/1000);pt=now;U.t.value=still?0:t;U.e.value=still?8:U.e.value+dt;
 if(now-last>4000){px=still?.3:.2+Math.sin(t*.16)*.5;py=still?0:Math.sin(t*.23+1)*.45}x+=(px-x)*.05;y+=(py-y)*.05;
 if(walk)walk(x,y);else{const [d0,el0,az0]=V,d=d0*Math.max(1,(M==5?.62:M==1?.95:.78)/cam.aspect*.86),el=el0*Math.PI/180-y*.035,az=az0+x*.08+(still?0:Math.sin(t*.05)*.1+(M==5||M==6?t*.03:0)),ty=M==5?26:M==8?40:M==6?-20:0;
  cam.position.set(O.x+Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d+ty,O.y+Math.cos(az)*Math.cos(el)*d);cam.lookAt(O.x,ty,O.y);cam.updateMatrixWorld();
  ray.setFromCamera(nd.set(x,-y),cam);if(ray.ray.intersectPlane(pl,hit)){nd.set(hit.x,hit.z);U.m.value.lerp(nd,.1);if(M==2){nd.sub(O).clampLength(0,190).add(O);U.p.value.lerp(nd,.03)}}}
 step.forEach(f=>f(t,still?.016:dt,x,y));R.render(S,cam)});
return{stop(){R.setAnimationLoop(null);removeEventListener('resize',size);removeEventListener('pointermove',move);S.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()});R.dispose()}}};
// 로그인 배경 11~20. 앞의 열 가지(내려다본 동네)와 시점·재료·움직임이 다른 장면. 색은 같은 것만 쓴다.
// 쓰는 법은 bg.js의 ngBg와 같다: ngBg2(canvas, 데이터, 11~20) → {stop()}
window.NG_BG2=['글자의 파도','종이 접기','땅속 단면','물결과 빛','하루의 그림자','손그림 골목','바람과 천','점으로 모이다','노선도','타일'];
window.NG_LIGHT2=[11,12,15,16,20];
window.ngBg2=(cv,D,M)=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,small=()=>innerWidth<900;
const INK='#16262A',PAPER='#E4E1D9',OR='#FF6A3C',PALE='#E6EEEC',SL='#3B5359',GR='#7F9396';
let W=1,H=1,px=0,py=0,mx=0,my=0,last=-1e9,raf=0,t0=performance.now(),pt=t0,dead=false;
const F=()=>small()?[W*.5,H*.26]:[W*.67,H*.48]; // 그림의 가운데(로그인 칸을 피한 자리)
const lerp=(a,b,u)=>a+(b-a)*u,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=u=>{u=cl(u);return u*u*(3-2*u)};
let seed=M*7919;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const n1=x=>{const i=Math.floor(x),f=x-i,h=k=>{const s=Math.sin(k*127.1)*43758.5453;return s-Math.floor(s)};return lerp(h(i),h(i+1),f*f*(3-2*f))};
let draw,resize=()=>{},free=()=>{};
const move=e=>{px=e.clientX;py=e.clientY;last=performance.now()};
const base=()=>{W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight};base();[mx,my]=F();
const flat=()=>{const g=cv.getContext('2d'),r=Math.min(devicePixelRatio,2);resize=()=>{cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0)};resize();return g};
const gl=(persp=30)=>{const T=THREE,R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,small()?2:1.6));const S=new T.Scene(),cam=new T.PerspectiveCamera(persp,1,1,6000);
 resize=()=>{R.setSize(W,H,false);if(cam.isPerspectiveCamera){cam.aspect=W/H;const f=F();cam.setViewOffset(W,H,W/2-f[0],H/2-f[1],W,H);cam.updateProjectionMatrix()}};
 free=()=>{S.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()});R.dispose()};resize();return{T,R,S,cam}};
const NOISE=`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`;
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).join(',').replace(/(^|,)(\d)(?=,|$)/g,'$1$2.');
const fonts='"Pretendard Variable",Pretendard,system-ui,sans-serif';

if(M==12){ // 종이 접기: 한 장의 종이가 접혔다 펴진다
 const{T,R,S,cam}=gl(28);S.background=new T.Color(PAPER);const nx=small()?30:46,nz=34,s=17,P=[],I=[],U={t:{value:0},m:{value:new T.Vector2()}};
 const v=(i,j)=>{P.push((i-nx/2)*s,(j-nz/2)*s);I.push(((i%2)+2)%2,((j%2)+2)%2)};for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){v(i,j);v(i,j+1);v(i+1,j);v(i+1,j);v(i,j+1);v(i+1,j+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P.flatMap((_,k)=>k%2?[]:[P[k],0,P[k+1]]),3));g.setAttribute('q',new T.Float32BufferAttribute(I,2));
 const me=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:U,extensions:{derivatives:true},vertexShader:`attribute vec2 q;uniform float t;uniform vec2 m;varying vec3 w;varying float f;${NOISE}
  void main(){vec3 p=position;float d=length(p.xz-m);f=clamp(.12+.95*smoothstep(.32,.72,n(p.xz*.0062+vec2(t*.09,-t*.06)))+.75*exp(-d*d/9000.),0.,1.);
  p.y+=q.y*f*20.+f*10.*n(p.xz*.004+t*.05);p.z+=(q.x-.5)*f*17.;p.x*=1.-.1*f;w=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader:`varying vec3 w;varying float f;void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w)));if(N.y<0.)N=-N;float l=dot(N,normalize(vec3(-.55,.62,.42)));vec3 c=mix(vec3(.47,.53,.54),vec3(.965,.955,.925),smoothstep(-.05,.82,l));
  float o=smoothstep(.13,.07,l)*smoothstep(.45,.6,f);c=mix(c,vec3(1.,.416,.235),o);c=mix(c,vec3(${rgb(PAPER)}),smoothstep(230.,390.,length(w.xz)));gl_FragColor=vec4(c,1.);}`}));me.frustumCulled=false;S.add(me);
 const ray=new T.Raycaster(),pl=new T.Plane(new T.Vector3(0,1,0),0),h=new T.Vector3();
 draw=t=>{U.t.value=t;const k=Math.max(1,.9/(W/H));cam.position.set(Math.sin(.5+Math.sin(t*.05)*.12)*330*k,520*k,Math.cos(.5)*430*k);cam.lookAt(0,0,0);cam.updateMatrixWorld();ray.setFromCamera({x:mx/W*2-1,y:1-my/H*2},cam);if(ray.ray.intersectPlane(pl,h))U.m.value.set(h.x,h.z);R.render(S,cam)};
}
if(M==13){ // 땅속 단면: 옆에서 자른 땅. 마우스 아래에서 땅이 부풀어 새 땅이 된다
 const g=flat(),B=[];let x=-200;while(x<3200){const w=34+rnd()*74,h=26+rnd()**2*150;B.push({x,w,h,k:rnd(),b:rnd()<.35?18+rnd()*34:0});x+=w+(rnd()<.18?40:5)}
 const L=[[0,'#2C4046'],[62,'#243A40'],[128,'#2B4147'],[205,'#1F3439'],[292,'#293E44'],[385,'#1B2E33'],[500,'#22363B']],bits=Array.from({length:260},()=>({x:rnd()*3000-100,d:rnd()*560+18,k:rnd(),r:rnd()*6.3}));
 draw=t=>{g.fillStyle=INK;g.fillRect(0,0,W,H);const gy=small()?H*.2:H*.4,ox=-t*7-(mx/W-.5)*60,wrap=v=>((v+ox)%3000+3000)%3000-200,z=small()?.62:1;
  const up=(sx,d=0)=>{const u=(sx-mx)/(small()?90:190);return(-46*Math.exp(-u*u)*(1-cl(d/620))-5*Math.sin(sx*.006+t*.3))*z};
  const sky=g.createRadialGradient(mx,gy-20,10,mx,gy-20,H*.6);sky.addColorStop(0,'rgba(255,106,60,.26)');sky.addColorStop(1,'rgba(255,106,60,0)');g.fillStyle=sky;g.fillRect(0,0,W,gy+30);
  for(const b of B){const sx=wrap(b.x*z),w=b.w*z,h=b.h*z,y=gy+up(sx+w/2);if(sx>W+20||sx+w<-20)continue;const near=Math.exp(-(((sx+w/2-mx)/(170*z))**2));g.fillStyle=near>.55?OR:'#35545C';g.fillRect(sx,y-h,w,h+8);
   g.fillStyle=near>.55?'rgba(255,240,225,.9)':'rgba(230,238,236,.55)';for(let i=0;i*13*z<w-12*z;i++)for(let j=0;j*17*z<h-16*z;j++)if(n1(i*3.1+j*7.7+b.k*90)>.6)g.fillRect(sx+(7+i*13)*z,y-h+(8+j*17)*z,5*z,7*z);
   if(b.b){g.fillStyle='#16262A'}}
  L.forEach(([d,c],i)=>{const e=y=>gy+d*z+up(y,d)+(i?(n1(y*.006+i*9+t*.02)-.5)*34*z:0);g.beginPath();g.moveTo(0,H);for(let q=0;q<=W+12;q+=12)g.lineTo(q,e(q-0)+(i?Math.sin((q-ox)*.009+i*2)*7*z:0));g.lineTo(W,H);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=i?'rgba(169,186,184,.22)':PALE;g.lineWidth=i?1:2;g.stroke()});
  for(const b of B)if(b.b){const sx=wrap(b.x*z),w=b.w*z,y=gy+up(sx+w/2);if(sx>W||sx+w<0)continue;g.fillStyle='#16262A';g.fillRect(sx+3,y+2,w-6,b.b*z);g.fillStyle='rgba(230,238,236,.35)';g.fillRect(sx+8,y+8*z,w-16,3)}
  for(const b of bits){const sx=wrap(b.x*z),y=gy+b.d*z+up(sx,b.d);if(sx<-10||sx>W+10)continue;g.save();g.translate(sx,y);g.rotate(b.r);g.strokeStyle=g.fillStyle=b.k>.93?OR:'rgba(169,186,184,.38)';g.lineWidth=1.4;g.beginPath();if(b.k<.45){g.arc(0,0,1.6,0,7);g.fill()}else if(b.k<.8){g.moveTo(-6,0);g.lineTo(6,0);g.stroke()}else{g.arc(0,0,7,.3,2.7);g.closePath();g.stroke()}g.restore()}
  const ty=y=>gy+246*z+up(y,246)*.35,rr=25*z;g.lineCap='round';const tube=(c,l)=>{g.strokeStyle=c;g.lineWidth=l;g.beginPath();for(let q=-40;q<=W+40;q+=20)q<0?g.moveTo(q,ty(q)):g.lineTo(q,ty(q));g.stroke()};tube('#4A666C',rr*2+4);tube('#0F1B1E',rr*2);
  const run=(o,v,c)=>{const p=((t*v+o)%(W+900)+W+900)%(W+900)-450;for(let i=0;i<6;i++){const q=p-i*62*z*Math.sign(v),y=ty(q);g.fillStyle=c;g.beginPath();g.rect(q-28*z,y-13*z,56*z,27*z);g.fill();g.fillStyle='#FFE3C2';for(let k=0;k<4;k++)g.fillRect(q-22*z+k*12*z,y-7*z,8*z,8*z)}};run(200,95,OR)};
}
if(M==14){ // 물결과 빛: 밤의 물 위에 떨어지는 빛
 const{T,R,S}=gl(),cam=new T.Camera(),N=10,U={r:{value:new T.Vector2()},t:{value:0},f:{value:new T.Vector2()},d:{value:Array.from({length:N},()=>new T.Vector3(0,0,-99))}};let k=0,next=0,lx=0,ly=0;
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform vec2 r,f;uniform float t;uniform vec3 d[${N}];${NOISE}
  float H(vec2 p){float v=.0;vec2 q=p*3.2;v+=.5*n(q*vec2(1.,2.3)+vec2(t*.12,t*.22));v+=.26*n(q*vec2(2.1,4.6)-vec2(t*.2,-t*.3));v+=.12*n(q*vec2(5.,10.)+t*.42);
   for(int i=0;i<${N};i++){float a=t-d[i].z,l=length((p-d[i].xy)*vec2(1.,1.75));float e=l-a*.23;v+=.30*sin(e*58.)*exp(-e*e*190.)*exp(-a*.62)*smoothstep(0.,.15,a);}return v;}
  void main(){vec2 p=gl_FragCoord.xy/r.y,F=f/r.y;float e=.0022;float h0=H(p);vec2 g=vec2(H(p+vec2(e,0.))-h0,H(p+vec2(0.,e))-h0)/e;
   vec3 c=mix(vec3(.05,.10,.115),vec3(.115,.185,.20),.5+.18*g.y);vec2 s=p+g*vec2(.055,.10);
   float sun=exp(-pow(length((s-F-vec2(0.,.17))*vec2(1.,1.15))/.105,4.)),w=.055+.20*clamp((F.y+.1-p.y),0.,1.),path=exp(-pow((s.x-F.x)/w,2.))*smoothstep(F.y+.12,F.y-.05,p.y);
   float glint=smoothstep(.15,1.15,g.y*.75+.35);c+=vec3(1.,.416,.235)*path*(.18+1.05*glint);c=mix(c,vec3(1.,.47,.28),sun);
   c+=vec3(.72,.77,.76)*pow(clamp(g.y*.36+g.x*.10,0.,1.),3.)*.55;gl_FragColor=vec4(c,1.);}`}));q.frustumCulled=false;S.add(q);
 draw=t=>{const r=R.getPixelRatio(),f=F();U.r.value.set(W*r,H*r);U.f.value.set(f[0]*r,(H-f[1])*r);U.t.value=t;if(t>next||Math.hypot(mx-lx,my-ly)>90){const auto=t>next&&Math.hypot(mx-lx,my-ly)<=90;U.d.value[k++%N].set((auto?W*(small()?Math.random():.4+.58*Math.random()):mx)/H,1-(auto?H*(.1+.85*Math.random()):my)/H,t);lx=mx;ly=my;next=t+1.5}R.render(S,cam)};
}
if(M==15){ // 하루의 그림자: 바로 위에서 본 동네. 건물은 가만히 있고 해만 지난다(서울의 오늘쯤 해 높이)
 const{T,R,S}=gl(),cam=new T.OrthographicCamera(-1,1,1,-1,1,900);const old=resize;const fit=()=>{const h=small()?520:560,w=h*W/H,f=F(),x=60-(f[0]/W-.5)*w,z=(small()?-.02:0)*h+(.5-f[1]/H)*h*(small()?1:1);R.setSize(W,H,false);cam.left=-w/2;cam.right=w/2;cam.top=h/2;cam.bottom=-h/2;cam.position.set(x,500,z);cam.up.set(0,0,-1);cam.lookAt(x,0,z);cam.updateProjectionMatrix()};resize=fit;fit();
 const pts=a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(new T.Vector2(a[i]/10,a[i+1]/10));return o},A=p=>p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a.x*b.y-b.x*a.y},0),roof=[],sh=[],road=[],wa=[];
 for(const[h,a]of D.b){const p=pts(a);if(A(p)<0)p.reverse();const f=T.ShapeUtils.triangulateShape(p,[]);for(const t of f)for(const i of t){roof.push(p[i].x,h,p[i].y);sh.push(p[i].x,h,p[i].y)}p.forEach((a,i)=>{const b=p[(i+1)%p.length];sh.push(a.x,0,a.y,a.x,h,a.y,b.x,h,b.y,a.x,0,a.y,b.x,h,b.y,b.x,0,b.y)})}
 for(const[w,a]of D.r){const p=pts(a);for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],dx=b.x-a.x,dz=b.y-a.y,l=Math.hypot(dx,dz);if(!l)continue;const ux=dx/l*w*.35,uz=dz/l*w*.35,nx=-dz/l*w/2,nz=dx/l*w/2,q=[[a.x-ux+nx,a.y-uz+nz],[a.x-ux-nx,a.y-uz-nz],[b.x+ux-nx,b.y+uz-nz],[b.x+ux+nx,b.y+uz+nz]];for(const k of[0,1,2,0,2,3])road.push(q[k][0],.1,q[k][1])}}
 for(const a of D.w){const p=pts(a);for(const t of T.ShapeUtils.triangulateShape(p,[]))for(const i of t)wa.push(p[i].x,.05,p[i].y)}
 const U={s:{value:new T.Vector2()},w:{value:0},m:{value:new T.Vector2()}},mk=(a,vs,fs,o)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));const m=new T.Mesh(g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:U,depthTest:false,vertexShader:'uniform vec2 s;varying float y;varying vec2 p;void main(){vec3 q=position;y=q.y;'+vs+'p=q.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}',fragmentShader:'uniform float w;uniform vec2 m;varying float y;varying vec2 p;void main(){'+fs+'}'}));m.frustumCulled=false;m.renderOrder=o;S.add(m)};
 S.background=new T.Color('#DDD9CF');mk(wa,'','gl_FragColor=vec4(mix(vec3(.76,.79,.78),vec3(.88,.80,.73),w*.5),1.);',1);mk(road,'','gl_FragColor=vec4(mix(vec3(.945,.935,.905),vec3(1.,.90,.80),w),1.);',2);
 mk(sh,'q.xz+=s*q.y;q.y=.2;','gl_FragColor=vec4(mix(vec3(.50,.56,.56),vec3(.36,.30,.31),w),1.);',3);mk(roof,'','float d=length(p-m);vec3 c=mix(vec3(.985,.975,.95),vec3(1.,.93,.85),w)-.05*smoothstep(12.,0.,y);c=mix(c,vec3(1.,.416,.235),smoothstep(46.,40.,d)*.92);gl_FragColor=vec4(c,1.);',4);
 draw=t=>{const h=cam.top*2,w=h*W/H;U.m.value.set(cam.position.x+(mx/W-.5)*w,cam.position.z+(my/H-.5)*h);const u=still?.3:(t%30)/30,hr=8.3+8.2*(.5-.5*Math.cos(u*Math.PI*2)),ha=(hr-12.55)*15*Math.PI/180,la=37.57*Math.PI/180,de=-23.2*Math.PI/180,al=Math.asin(Math.sin(la)*Math.sin(de)+Math.cos(la)*Math.cos(de)*Math.cos(ha)),e=-Math.cos(de)*Math.sin(ha),no=Math.cos(la)*Math.sin(de)-Math.sin(la)*Math.cos(de)*Math.cos(ha),l=Math.max(Math.tan(al),.12)*Math.hypot(e,no);
  U.s.value.set(-e/l,no/l);U.w.value=1-ez((al*57.3-7)/13);R.render(S,cam)};
}
if(M==18){ // 점으로 모이다: 흩어진 점이 사람, 나무, 집, 새 땅(N)으로 모였다 흩어진다
 const{T,R,S,cam}=gl(30);S.background=new T.Color(INK);cam.position.z=900;const n=small()?7000:15000,c=document.createElement('canvas');c.width=c.height=320;const g=c.getContext('2d',{willReadFrequently:true});
 const shape=f=>{g.clearRect(0,0,320,320);g.fillStyle=g.strokeStyle='#000';g.save();f();g.restore();const d=g.getImageData(0,0,320,320).data,o=[];for(let i=0;i<320*320;i++)if(d[i*4+3]>120)o.push(i);const a=new Float32Array(n*3);for(let i=0;i<n;i++){const k=o[(rnd()*o.length)|0];a[i*3]=((k%320)-160+rnd())*1.32;a[i*3+1]=(160-((k/320)|0)+rnd())*1.32;a[i*3+2]=(rnd()-.5)*46}return a};
 const poly=(...p)=>{g.beginPath();p.forEach(q=>g.lineTo(...q));g.closePath();g.fill()},cir=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 const Q=[()=>{for(const[x,s]of[[62,.86],[124,1],[192,.94],[256,.8]]){const y=292;cir(x,y-172*s,21*s);poly([x-27*s,y-142*s],[x+27*s,y-142*s],[x+20*s,y-68*s],[x-20*s,y-68*s]);g.fillRect(x-17*s,y-72*s,13*s,72*s);g.fillRect(x+4*s,y-72*s,13*s,72*s)}},
  ()=>{g.lineCap='round';const b=(x,y,a,l,w)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(l>13){b(X,Y,a-.42-.1*Math.sin(l),l*.77,w*.68);b(X,Y,a+.38,l*.75,w*.68)}else cir(X,Y,5.5)};b(160,302,-Math.PI/2,74,19)},
  ()=>{poly([20,290],[20,160],[80,104],[140,160],[140,290]);poly([150,290],[150,60],[222,60],[222,290]);poly([232,290],[232,190],[268,150],[304,190],[304,290]);g.globalCompositeOperation='destination-out';for(let y=84;y<260;y+=38)for(const x of[164,192])g.fillRect(x,y,17,20);g.fillRect(64,230,32,60);g.fillRect(40,180,24,24);g.fillRect(98,180,24,24);g.fillRect(256,240,24,50)},
  ()=>{poly([50,290],[50,30],[112,30],[208,182],[208,30],[270,30],[270,290],[208,290],[112,138],[112,290])}].map(shape);
 const P=new Float32Array(n*3),C=new Float32Array(n*3),K=Float32Array.from({length:n},rnd),B=new T.BufferGeometry();for(let i=0;i<n*3;i++)P[i]=(rnd()-.5)*1100;
 for(let i=0;i<n;i++){const k=rnd(),q=k<.4?[1,.416,.235]:k<.75?[.90,.933,.925]:[.50,.60,.62];C.set(q,i*3)}B.setAttribute('position',new T.BufferAttribute(P,3));B.setAttribute('color',new T.BufferAttribute(C,3));
 const k2=document.createElement('canvas');k2.width=k2.height=32;const q=k2.getContext('2d');q.fillStyle='#fff';q.beginPath();q.arc(16,16,14,0,7);q.fill();const pt2=new T.Points(B,new T.PointsMaterial({size:small()?9:7.5,map:new T.CanvasTexture(k2),vertexColors:true,transparent:true,depthWrite:false,opacity:.95}));pt2.frustumCulled=false;S.add(pt2);
 draw=(t,dt)=>{const cy=7.5,s=Math.floor(t/cy)%Q.length,ph=t%cy,out=still?0:ez((ph-5.7)/1.3)*(1-ez((ph-7)/.5)),A=Q[s],f=F(),wx=(mx-f[0])/H*482,wy=-(my-f[1])/H*482,rs=1-Math.exp(-dt*3.1);
  for(let i=0;i<n;i++){const j=i*3,e=K[i],l=rs*(.35+e*1.1),a=e*40+t*.35;let x=A[j]+Math.sin(a+A[j+1]*.02)*3,y=A[j+1]+Math.cos(a*1.1)*3,z=A[j+2];if(out>0){x+=Math.sin(e*511)*560*out;y+=(Math.cos(e*911)*330+90)*out;z+=Math.sin(e*313)*420*out}
   const dx=P[j]-wx,dy=P[j+1]-wy,d=dx*dx+dy*dy;if(d<5200){const w=(1-d/5200)*46/Math.sqrt(d+1);x+=dx*w;y+=dy*w}P[j]+=(x-P[j])*l;P[j+1]+=(y-P[j+1])*l;P[j+2]+=(z-P[j+2])*l}
  B.attributes.position.needsUpdate=true;const m=small()?.72:1;pt2.scale.setScalar(m*Math.min(1.12,Math.max(.75,W/H*.8)));pt2.rotation.y=Math.sin(t*.3)*.32;R.render(S,cam)};
}
const size=()=>{base();resize()};addEventListener('resize',size);addEventListener('pointermove',move);let T0=0;
const loop=now=>{if(dead)return;raf=requestAnimationFrame(loop);const dt=cl((now-pt)/1000,0,.05);pt=now;T0+=dt;const t=still?6:T0;if(now-last>4000){const f=F();px=f[0]+Math.sin(T0*.27)*W*(small()?.3:.2);py=f[1]+Math.sin(T0*.36+1)*H*(small()?.13:.24)}
 const k=1-Math.exp(-dt*4);mx+=(px-mx)*k;my+=(py-my)*k;draw(t,dt)};raf=requestAnimationFrame(loop);
return{stop(){dead=true;cancelAnimationFrame(raf);removeEventListener('resize',size);removeEventListener('pointermove',move);free()}}};
{const K=[12, 13, 14, 15, 18],one=window.ngBg;window.NG_LIGHT=[...NG_LIGHT,...K.flatMap((k,i)=>NG_LIGHT2.includes(k)?[11+i]:[])];window.NG_BG=[...NG_BG,...K.map(k=>NG_BG2[k-11])];
window.NG_MAP=[1,2,3,4,5,6,7,8,10,...K.flatMap((k,i)=>k==15?[11+i]:[])];window.ngBg=(c,D,n)=>n>10?ngBg2(c,D,K[n-11]):one(c,D,n)}
