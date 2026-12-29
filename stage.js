// The 3D stage: an opening circle (silk, threads of light or liquid glass), and the Game of Life logo in 3D.
// Everything is measured in "u": the screen is always 390 u wide, so it fits any phone.
import * as T from './lib/three.min.js';

const SILK_V=`
uniform float uT,uI,uA,uSpin,uOpen,uW,uDraw,uGrow;uniform vec2 uC;
varying vec3 vN,vP;varying float vS,vV;
const float TAU=6.2831853;
vec3 P(float s,float v){
 float f=uI,t=uT,a=s*TAU,th=f*1.047+a+uSpin; // one full circle, and every wave repeats a whole number of times, so the join cannot be seen
 float w=(18.+4.*sin(f*2.3))*uW;w*=smoothstep(0.,.11,uDraw-s)*mix(smoothstep(0.,.16,s),1.,smoothstep(.98,1.12,uDraw)); // both ends stay pointed until they meet
 float off=w+4.+(5.-f)*7.5+8.*(1.+sin(th*2.+f*1.047+t*.5))+5.*(1.+sin(th*3.-t*.7+f*2.));
 vec2 d=vec2(sin(th),-cos(th));vec3 c=vec3(d*(uA+off)*(1.+uOpen),20.*sin(th+f*1.05+t*.4));
 float tw=.80*sin(th+f*1.05+t*.45)+.34*sin(th*3.-t*.55+f);
 vec3 R=vec3(d,0.),Z=vec3(0.,0.,1.),wd=cos(tw)*R+sin(tw)*Z,n=-sin(tw)*R+cos(tw)*Z;
 float q=.35+.65*v*v;float rip=sin(a*7.+v*2.4+t*1.5+f)*3.*q+sin(a*13.-v*3.2-t*1.9+f*2.)*1.2*q+sin(a*3.+f*3.-t*.8)*3.6;
 rip+=sin(v*6.2+a*2.+f*2.+t*.7)*3.1+sin(v*11.5-a*4.+f-t*.9)*1.25+sin(v*3.1-a*5.+f*4.+t*1.1)*1.7; // long soft pleats, like cloth being pulled
 return vec3(uC,0.)+c+wd*v*w*uGrow+n*(rip-7.*v*v);}
void main(){float s=uv.x,v=uv.y;vec3 p=P(s,v);float h=.0012;vec3 a=P(s+h,v)-P(s-h,v),b=P(s,v+.02)-P(s,v-.02);
 vN=normalize(cross(a,b)+1e-5);vP=p;vS=s;vV=v;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const SILK_F=`
uniform vec3 uCol;uniform float uDraw;varying vec3 vN,vP;varying float vS,vV;
void main(){if(vS>uDraw)discard;
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;N=normalize(vec3(N.xy,max(N.z,.03)));vec3 V=vec3(0.,0.,1.);
 vec3 L=normalize(vec3(-.45,.62,.66)),L2=normalize(vec3(.70,-.35,.45));
 float d=max(dot(N,L),0.),d2=max(dot(N,L2),0.);vec3 H=normalize(L+V),H2=normalize(L2+V);
 float satin=pow(max(dot(N,H),0.),9.),tight=pow(max(dot(N,H),0.),38.),s2=pow(max(dot(N,H2),0.),12.),fr=pow(1.-abs(N.z),3.);
 vec3 deep=uCol*uCol*uCol*.42+uCol*.045;vec3 c=mix(deep,uCol*.96,smoothstep(.12,.98,d*.96+d2*.16));
 c+=mix(uCol,vec3(1.,.95,.88),.38)*satin*.22+mix(uCol,vec3(1.,.97,.92),.62)*tight*.26+uCol*s2*.16+mix(uCol,vec3(1.),.30)*fr*.20;
 c*=mix(.42,1.06,smoothstep(-60.,40.,vP.z));c*=1.-.22*smoothstep(.86,1.,abs(vV));
 gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.94)),clamp((1.-abs(vV))/max(fwidth(vV)*1.2,1e-4),0.,1.));}`;

// Opening 2: a circle of fine threads of light. Light adds to light, so nothing can cut into anything.
const THREAD_V=`
attribute float aI;uniform float uT,uA,uSpin,uOpen,uDraw,uPx;uniform vec2 uC;uniform vec3 uCols[6];varying vec3 vC;varying float vE,vB;
const float TAU=6.2831853;
vec2 P(float s,float b,float k){float a=s*TAU+uSpin*.22+b*1.047,t=uT;
 float env=.5+.5*sin(a+b*1.047-t*.35);float r=uA+16.+(k-.5)*(10.+54.*env*env)+13.*sin(a*2.+b*1.3+t*.55+k*1.7)+7.*sin(a*3.-b*2.1-t*.7+k*3.1);
 return vec2(sin(a),-cos(a))*r*(1.+uOpen*(1.+k*.35));}
void main(){float s=uv.x,b=floor(aI/34.),k=fract(aI/34.);vec2 p=P(s,b,k),d=normalize(P(s+.002,b,k)-P(s-.002,b,k));
 float edge=1.-abs(k-.5)*2.;vE=uv.y;float w=(.42+.75*step(.93,k))*uPx;
 // The light travels from left to right along every thread, and the circle is also drawn from left to right
 float x=p.x/(uA+40.)/(1.+uOpen),run=.5+.5*sin(x*2.5-uT*1.45+b*.75+k*1.3);vB=(.09+.74*pow(run,3.2))*(.35+.65*edge)+.60*step(.93,k)*(.25+.75*run);
 float hd=uDraw*1.55-(x+1.3)/2.6-k*.10;vB=vB*smoothstep(0.,.10,hd)+.75*exp(-hd*hd*150.)*step(uDraw,.999);vC=mix(uCols[int(b)],vec3(1.,.96,.9),.16+.34*pow(run,6.));
 gl_Position=projectionMatrix*viewMatrix*vec4(uC+p+vec2(-d.y,d.x)*uv.y*w,0.,1.);}`;
const THREAD_F=`varying vec3 vC;varying float vE,vB;void main(){float g=1.-abs(vE);gl_FragColor=vec4(vC,1.)*vB*g*1.25;}`;
// Opening 3: a ring of the same liquid glass as the drop in the questions.
const RING_V=`varying vec2 vQ;uniform vec2 uC;void main(){vQ=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(position.xy+uC,0.,1.);}`;
const RING_F=`varying vec2 vQ;uniform float uT,uA,uOpen,uSpin,uDraw;
vec3 pal(float x){vec3 a=vec3(.13,.20,.86),b=vec3(.98,.32,.44),c=vec3(1.,.66,.16),d=vec3(1.,.47,.50),e=vec3(.36,.12,.72);x=fract(x)*5.;vec3 o=mix(a,e,smoothstep(0.,1.,x));o=mix(o,b,smoothstep(1.,2.,x));o=mix(o,c,smoothstep(2.,3.,x));o=mix(o,d,smoothstep(3.,4.,x));return mix(o,a,smoothstep(4.,5.,x));}
void main(){float t=uT,a=atan(vQ.x,-vQ.y),l=length(vQ),W=(23.+1.6*sin(a*2.+t*.6)+1.4*sin(a*3.-t*.8))*(1.+uOpen*.6)*smoothstep(0.,.35,uDraw),R=(uA+39.+1.0*sin(a*2.-t*.5+1.)+.7*sin(a*5.+t*.7))*(1.+uOpen);
 float x=(l-R)/W,d=abs(x);vec2 rd=vQ/max(l,1.);float glow=exp(-max(d-1.,0.)*1.5)*.34;vec3 gc=pal(a/6.2831853+t*.03);
 if(d>1.03){gl_FragColor=vec4(gc*glow,glow*.35);return;}
 float dm=min(d,1.),z=sqrt(max(0.,1.-dm*dm));vec3 N=normalize(vec3(rd*x,z+.0001));float T=t*.32;
 vec2 s=vec2(cos(a),sin(a))*2.3+N.xy*.75;s+=.42*vec2(sin(s.y*2.3+T),cos(s.x*2.-T*.9));s+=.26*vec2(sin(s.y*3.7-T*1.2+1.3),cos(s.x*3.3+T+.7));
 float ph=s.x*.55-s.y*.42,fold=.5+.5*sin(ph*4.2+1.4*sin(s.y*2.1+T)),fine=.5+.5*sin(ph*11.+3.*fold+T);
 vec3 c=pal(.02+.62*fold+.10*fine+.20*(1.-z));c*=c*.85+.18;c*=.40+.72*fold*fold+.26*fine*fold;
 c*=mix(.50,1.32,smoothstep(-.35,.95,dot(N,normalize(vec3(-.45,.65,.62)))));c+=vec3(.13,.20,.86)*.24*z;
 c=mix(c,mix(vec3(.22,.30,1.),vec3(1.,.56,.58),smoothstep(-.7,.8,N.x*.6-N.y*.8))*1.12,pow(1.-z,2.6)*.72);
 vec3 H=normalize(vec3(-.40,.62,.80));c+=pow(max(dot(N,H),0.),70.)*.85+pow(max(dot(N,normalize(vec3(.6,-.5,.7))),0.),40.)*vec3(1.,.85,.88)*.28;
 float k=smoothstep(1.03,.97,d);gl_FragColor=vec4(mix(gc*glow,c,k),mix(glow*.35,1.,k));}`;
// uA: the light that gathers, uB: the burst, uW: how far the wave has gone (0 to 1)
const BURST_F=`varying vec2 vQ;uniform float uA,uB,uW;
void main(){float l=length(vQ),a=atan(vQ.y,vQ.x);vec3 c=vec3(1.,.90,.70)*uA*(exp(-l*.085)*1.5+exp(-l*.018)*.30);
 float ray=pow(.5+.5*sin(a*9.+1.),6.)*.6+pow(.5+.5*sin(a*23.+2.),10.)*.5+.35;c+=mix(vec3(1.,.62,.22),vec3(1.,.96,.88),exp(-l*.010))*uB*(exp(-l*.0085)*.95+ray*exp(-l*.0060)*.42);
 float r=uW*640.,w=10.+uW*46.,k=exp(-pow((l-r)/w,2.))*(1.-uW)*(1.-uW)*step(.001,uW);c+=vec3(1.,.80,.46)*k*.9;gl_FragColor=vec4(c,0.);}`;
const SHADE_F=`uniform float uDraw;varying vec3 vN,vP;varying float vS,vV;void main(){if(vS>uDraw)discard;gl_FragColor=vec4(0.,0.,.03,.62*(1.-smoothstep(.45,1.,abs(vV)))*smoothstep(0.,.05,uDraw-vS));}`;
const own=r=>{r.state.buffers.depth.setMask(true);r.clearDepth()}; // every length of cloth is laid on top of the one before, so two can never cut into each other

export async function makeStage(cv,logoUrl){
 const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;
 const cam=new T.PerspectiveCamera(30,1,50,4000),scene=new T.Scene(),D=1500;let W=390,H=800,q=0;
 // Soft studio lights that reflect in the logo
 const env=new T.Scene();env.background=new T.Color('#0b0d2a');
 const box=(c,i,x,y,z,w,h)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)};
 box('#fff6e6',9,-5,6,5,5,3);box('#ffd9a0',6,6,2,4,1.6,6);box('#9fb4ff',4,-6,-2,2,2,6);box('#ff9ec8',3,3,-6,3,6,2);box('#ffffff',5,0,1,8,7,.7);
 scene.environment=new T.PMREMGenerator(r).fromScene(env,.035).texture;

 const cols=[[.36,.28,1],[.12,.46,1],[.08,.76,.50],[.96,.28,.27],[1,.60,.83],[1,.66,.10]],rib=[];
 const NS=520,NV=30,g=new T.BufferGeometry(),uv=[],ix=[];
 for(let i=0;i<=NS;i++)for(let j=0;j<=NV;j++)uv.push(i/NS,j/NV*2-1);
 for(let i=0;i<NS;i++)for(let j=0;j<NV;j++){const a=i*(NV+1)+j,b=a+NV+1;ix.push(a,b,a+1,b,b+1,a+1)}
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(uv.length/2*3),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2));g.setIndex(ix);
 const sh={uT:{value:0},uA:{value:140},uSpin:{value:0},uOpen:{value:0},uW:{value:1},uC:{value:new T.Vector2()}},shades=[];
 cols.forEach((c,i)=>{const u={...sh,uI:{value:i},uDraw:{value:0},uCol:{value:new T.Vector3(...c)}},add=(f,o,x)=>{const m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:SILK_V,fragmentShader:f,side:T.DoubleSide,transparent:true,forceSinglePass:true,uniforms:{...u,...o},...x}));m.frustumCulled=false;scene.add(m);return m};
  const d=add(SHADE_F,{uGrow:{value:1.75}},{depthTest:false,depthWrite:false});d.position.set(5,-15,0);d.renderOrder=i*2+1;shades.push(d);const m=add(SILK_F,{uGrow:{value:1}});m.renderOrder=i*2+2;m.onBeforeRender=own;rib.push(m)});

  // Threads: 6 colours, 34 threads each
 const NT=204,NQ=220,tg=new T.InstancedBufferGeometry(),tv=[],ti=[];for(let i=0;i<=NQ;i++)tv.push(i/NQ,-1,i/NQ,1);for(let i=0;i<NQ;i++){const a=i*2;ti.push(a,a+1,a+2,a+1,a+3,a+2)}
 tg.setAttribute('position',new T.BufferAttribute(new Float32Array(tv.length/2*3),3));tg.setAttribute('uv',new T.BufferAttribute(new Float32Array(tv),2));tg.setIndex(ti);tg.setAttribute('aI',new T.InstancedBufferAttribute(Float32Array.from({length:NT},(_,i)=>i+.5),1));tg.instanceCount=NT;
 const ud={value:0},upx={value:1},threads=new T.Mesh(tg,new T.ShaderMaterial({vertexShader:THREAD_V,fragmentShader:THREAD_F,transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,premultipliedAlpha:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:{...sh,uDraw:ud,uPx:upx,uCols:{value:cols.map(c=>new T.Vector3(...c))}}}));
 const ring=new T.Mesh(new T.PlaneGeometry(1600,1600),new T.ShaderMaterial({vertexShader:RING_V,fragmentShader:RING_F,transparent:true,depthTest:false,depthWrite:false,premultipliedAlpha:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...sh,uDraw:ud}}));
 for(const m of[threads,ring]){m.frustumCulled=false;m.visible=false;m.renderOrder=30;scene.add(m)}

 // Logo: real thickness, ivory face, gold bevel and sides
 const svg=await (await fetch(logoUrl)).text(),data=new T.SVGLoader().parse(svg),shapes=data.paths.flatMap(p=>T.SVGLoader.createShapes(p));
 const mats=[new T.MeshPhysicalMaterial({color:'#fffaf0',metalness:.04,roughness:.34,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.15}),new T.MeshPhysicalMaterial({color:'#f0a12c',metalness:1,roughness:.22,envMapIntensity:1.35})];
 const geos=shapes.map(s=>{const e=new T.ExtrudeGeometry(s,{depth:58,bevelEnabled:true,bevelThickness:11,bevelSize:4.2,bevelOffset:-3,bevelSegments:4,curveSegments:7});e.computeBoundingBox();return e}),bb=new T.Box3();geos.forEach(e=>bb.union(e.boundingBox));
 const mid=bb.getCenter(new T.Vector3()),LW=bb.max.x-bb.min.x,logo=new T.Group(),letters=geos.map(e=>{const c=e.boundingBox.getCenter(new T.Vector3());e.translate(-c.x,-c.y,-c.z);e.rotateX(Math.PI);const m=new T.Mesh(e,mats);m.userData={x:c.x-mid.x,y:-(c.y-mid.y)};logo.add(m);return m});
 // The letters land one after another, from left to right and top to bottom
 [...letters].sort((a,b)=>(b.userData.y>40)-(a.userData.y>40)||a.userData.x-b.userData.x).forEach((m,i)=>m.userData.n=i);scene.add(logo);
 // Light: gathers to a point, bursts, and is gone before the letters land
 const FX={uA:{value:0},uB:{value:0},uW:{value:0},uC:{value:new T.Vector2()}},burst=new T.Mesh(new T.PlaneGeometry(1800,1800),new T.ShaderMaterial({vertexShader:RING_V,fragmentShader:BURST_F,transparent:true,depthTest:false,depthWrite:false,premultipliedAlpha:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:FX}));burst.frustumCulled=false;burst.renderOrder=60;scene.add(burst);
 const key=new T.DirectionalLight('#fff6e8',2.3);key.position.set(-500,700,900);scene.add(key);const sweep=new T.PointLight('#fff0cf',0,900,0);scene.add(sweep);

 const S={kind:'silk',cx:195,cy:360,a:140,open:0,w:1,speed:1,spin:0,draw:0,drawTo:0,ribbons:true,logo:false,lx:195,ly:300,lw:226,tx:0,ty:0},N={...S};let t=2,T0=99,big=true;const out=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3),HIT=1.90;
 const api={S,N,reveal(b){T0=0;big=b},
  size(w,h){W=390;H=h*390/w;q=q||Math.min(devicePixelRatio||1,3);r.setPixelRatio(q);r.setSize(w,h,false);cam.aspect=w/h;cam.fov=2*Math.atan(H/2/D)*180/Math.PI;cam.position.set(0,0,D);cam.updateProjectionMatrix()},
  lower(){if(q>1.9){q*=.85;r.setPixelRatio(q)}},
  frame(dt){t+=dt*(.75+.5*N.speed);const k=1-Math.exp(-dt*3.4),ks=1-Math.exp(-dt*1.7);
   for(const n of['cx','cy','a','w'])N[n]+=(S[n]-N[n])*k;N.open+=(S.open-N.open)*(1-Math.exp(-dt*3));N.speed+=(S.speed-N.speed)*ks;N.spin+=dt*.16*N.speed;N.draw=Math.min(S.drawTo,N.draw+dt*.62);
   for(const n of['lx','ly','lw'])N[n]=S[n];N.tx+=(S.tx-N.tx)*k;N.ty+=(S.ty-N.ty)*k;
   sh.uT.value=t;sh.uA.value=N.a;sh.uSpin.value=N.spin;sh.uW.value=N.w;sh.uC.value.set(N.cx-W/2,H/2-N.cy);
   rib.forEach((m,i)=>{m.visible=shades[i].visible=S.ribbons&&(S.kind==='silk'||S.all);const x=Math.min(1,Math.max(0,(N.draw-i*.07)/.65));m.material.uniforms.uDraw.value=1.12*(1-Math.pow(1-x,2.2))});
   threads.visible=S.ribbons&&(S.kind==='threads'||S.all);ring.visible=S.ribbons&&(S.kind==='glass'||S.all);ud.value=N.draw;upx.value=Math.max(1,2.2/q);
   // The reveal. The circle draws in and light gathers, it bursts open, and the ten letters fly in from behind the viewer and land one by one.
   T0+=dt;const q0=big?.66:.10,gap=big?.085:.035,len=big?.62:.70,hit=big?HIT-.02:9;let pulse=0;
   if(S.logo&&big&&S.ribbons){pulse=-.26*out(T0/.60);if(T0>q0)pulse=-.26+(.62)*out((T0-q0)/.30)-.36*out((T0-q0-.22)/1.0);}
   sh.uOpen.value=N.open+pulse;
   const on=S.logo&&big;FX.uA.value=on?Math.pow(Math.min(1,T0/q0),3)*(T0<q0?1:Math.exp(-(T0-q0)*9)):0;FX.uB.value=on&&T0>q0?Math.exp(-(T0-q0)*3.4)*1.05:0;FX.uW.value=on?(T0>q0?Math.min(1,(T0-q0)/.9):0):0;burst.visible=S.all||(on&&T0<hit+1.4);FX.uC.value.set(N.lx-W/2,H/2-N.ly);
   logo.visible=S.logo&&T0>q0||!!S.all;if(logo.visible){const s=N.lw/LW,sett=out((T0-hit+.2)/1.2);logo.scale.setScalar(s);logo.position.set(N.lx-W/2,H/2-N.ly+Math.sin(t*.9)*2.2*(big?sett:1),0);
    logo.rotation.set((Math.sin(t*.7)*.07+N.ty*.35)*(big?sett:1),(Math.sin(t*.55)*.24+N.tx*.55)*(big?sett:1),0);
    for(const m of letters){const d=m.userData,x=S.all?1:(T0-q0-d.n*gap)/len,p=Math.min(1,Math.max(0,x)),e=1-Math.pow(1-p,big?2.6:3.4),back=x>1?Math.exp(-(x-1)*len*9)*Math.sin((x-1)*len*24):0,o=1-e,g=(d.n*2.4);m.visible=x>0;
     m.position.set(d.x*(1+o*.5)+Math.sin(g)*o*150,d.y*(1+o*.5)+Math.cos(g*1.7)*o*170,o*(big?1900:900)/s-back*26);m.rotation.set(Math.sin(g*1.3)*o*2.2,Math.cos(g)*o*2.6,Math.sin(g*2.1)*o*1.3)}
    const sw=(t*.32)%1.7;sweep.position.set((sw*2-1)*300+logo.position.x,logo.position.y+60,170);sweep.intensity=sw<1?3.4*Math.sin(sw*Math.PI):0}
   r.render(scene,cam)},
  // Draw everything once behind the loading screen, so nothing stops for the first time mid-animation.
  warm(){const o={...S},n={...N};Object.assign(S,{all:true,logo:true,ribbons:true,drawTo:1});Object.assign(N,{draw:1});api.frame(.016);S.all=false;Object.assign(S,o);Object.assign(N,n);r.clear()}};
 return api}
