// The liquid drop. One shader, five colours, so any palette works.
const F=`precision highp float;
uniform vec2 uRes,uC,uK;uniform vec3 uQ;uniform float uT,uV,uR,uJ,uF,uH,uW,uS,uL;uniform vec3 uP[5];uniform vec3 uG[2];
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float D(vec2 p){vec2 q=p-uC;float a=atan(q.x,-q.y),w=.055+uJ*.10;float r=uR*(1.+w*sin(3.*a+uT*1.1)+w*.8*sin(2.*a-uT*.8)+w*.35*sin(5.*a+uT*1.7)+uJ*.05*sin(8.*a-uT*5.)+uK.y*exp((cos(a-uK.x)-1.)*5.));return length(q)/max(r,1.);}
// Light that comes down through moving water: a soft net of bright lines
float ca(vec2 p,float t){vec2 w=p+.42*vec2(sin(p.y*1.3+t*.9),cos(p.x*1.2-t*.7));w+=.24*vec2(sin(w.y*2.7-t*1.1),cos(w.x*2.5+t*.8));w+=.10*vec2(sin(w.y*5.3+t*1.4),cos(w.x*4.9-t));
 float a=1.-abs(sin(w.x*1.9+.9*sin(w.y*1.6))),b=1.-abs(sin(w.y*2.1+.8*sin(w.x*1.7+1.))),k=.5+.5*sin(w.x*1.1-w.y*.8+t*.5);return pow(a*b,1.7)*1.5+(a*a*a*a*k+b*b*b*b*(1.-k))*.42;}
vec3 pal(float x){x=fract(x)*5.;vec3 o=mix(uP[0],uP[4],smoothstep(0.,1.,x));o=mix(o,uP[1],smoothstep(1.,2.,x));o=mix(o,uP[2],smoothstep(2.,3.,x));o=mix(o,uP[3],smoothstep(3.,4.,x));return mix(o,uP[0],smoothstep(4.,5.,x));}
void main(){vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)*(390./uRes.x);float e=1.4,d=D(p);vec2 q=(p-uC)/max(uR,1.);float t=uT*.12;
 float n1=.5+.5*sin(p.x*.009+sin(p.y*.006+t*3.)*1.6+t*2.),n2=.5+.5*sin(p.y*.0068-p.x*.004+n1*1.3-t*2.4+2.);
 vec3 bg=mix(uG[0],uG[1],smoothstep(.1,1.,n2));bg+=mix(uP[4],uP[1],.5)*n1*n2*.13;
 bg+=mix(uP[0],uP[1],uV)*exp(-max(d-1.,0.)*2.1)*.29;bg+=uP[2]*exp(-length((p-uC-vec2(0.,uR*1.22))*vec2(1.,3.4))/max(uR,1.)*2.2)*.26;
 float sx=p.x+p.y*.24,sh0=pow(.5+.5*sin(sx*.034+1.4*sin(uT*.17)+uT*.10),3.)*.6+pow(.5+.5*sin(sx*.071-uT*.13+2.),4.)*.4;bg+=mix(uP[3],vec3(1.),.35)*sh0*exp(-p.y*.0050)*.085; // faint shafts of light from the surface
 // Light that has passed through the drop falls on the page around it, mostly below, as a moving net like at the bottom of a pool
 vec2 cq=p-uC-vec2(uR*.10,uR*.34);float cl=length(cq*vec2(.86,.74))/max(uR,1.),cf=exp(-max(cl-.55,0.)*1.75)*smoothstep(-1.5,.9,(p.y-uC.y)/max(uR,1.))*(1.-uF)*smoothstep(20.,70.,uR);
 if(cf>.012){float ct=uT*.42;vec2 cp=(p-uC)*.0155+vec2(uT*.018,-uT*.012);vec3 cc=vec3(ca(cp,ct),ca(cp+vec2(.020,.012),ct),ca(cp+vec2(.040,.024),ct));bg+=cc*mix(mix(uP[1],uP[2],.45),vec3(1.),.16)*cf*(.33+.20*uH);}
 // While it is held, soft rings of light leave the drop one after another
 float rh=max(uH,uS*.85);if(rh>.01){for(int i=0;i<2;i++){float f=fract(uW*.62+float(i)*.5),x=(d-1.-f*1.25)/(.15+f*.26);bg+=mix(uP[1],uP[2],.5)*exp(-x*x)*(1.-f)*(1.-f)*rh*.30*step(1.,d);}}
 if(uS>.01){float ra=atan(q.x,-q.y),ry=pow(.5+.5*sin(ra*7.+uT*.35),5.)*.55+pow(.5+.5*sin(ra*11.-uT*.5+2.),8.)*.45;bg+=mix(uP[2],vec3(1.),.25)*ry*exp(-max(d-1.,0.)*1.25)*.34*uS;}
 vec3 col=bg;
 if(d<1.03){vec2 g=vec2(D(p+vec2(e,0.))-D(p-vec2(e,0.)),D(p+vec2(0.,e))-D(p-vec2(0.,e)));g=normalize(g+1e-6);float dm=min(d,1.),z=sqrt(max(0.,1.-dm*dm));vec3 N=normalize(vec3(g*dm,z+.0001));
  vec2 qk=q-uQ.xy;float kd=length(qk),kw=sin(kd*21.-uQ.z*13.)*exp(-kd*1.7-uQ.z*2.1)*smoothstep(0.,.25,uQ.z*2.6-kd)*.34;kw+=sin(kd*15.-uW*7.8)*exp(-kd*.95)*uH*.26*smoothstep(0.,.12,kd);N=normalize(N+vec3(qk/max(kd,.02)*kw,0.)); // rings from a touch
  float T=uT*.32;vec2 s=N.xy*1.05+q*.22;
  s+=.42*vec2(sin(s.y*2.3+T+uV),cos(s.x*2.0-T*.9));s+=.26*vec2(sin(s.y*3.7-T*1.2+1.3),cos(s.x*3.3+T+.7));s+=.15*vec2(sin(s.y*6.1+T*.8),cos(s.x*5.7-T*1.1));
  float ph=s.x*.55-s.y*.42,fold=.5+.5*sin(ph*4.2+1.4*sin(s.y*2.1+T)),fine=.5+.5*sin(ph*11.+3.*fold+T);
  vec3 c=pal(.02+.62*fold+.10*fine+uV*.14+.20*(1.-z));c*=c*.85+.18;c*=.34+.72*fold*fold+.26*fine*fold;
  float sh=dot(N,normalize(vec3(-.45,-.65,.62)));c*=mix(.50,1.30,smoothstep(-.35,.95,sh));c+=uP[0]*.26*z;
  float cs=ca(N.xy*1.35+q*.55*uF+vec2(0.,uT*.05),uT*.55)*smoothstep(-.75,.75,-N.y*.8+N.z*.35+uF*.4);c+=mix(uP[2],vec3(1.),.42)*cs*(.30+.12*uF);
  c+=mix(uP[2],vec3(1.),.4)*uH*(exp(-kd*kd*7.)*.34+.10*(.5+.5*sin(uW*7.8)));  float dk=uF*(1.-uL),spk=0.,swp=0.;c=mix(c,c*c*.50+c*.42+uP[4]*.06,dk);c/=1.+dk*1.55*max(dot(c,vec3(.22,.68,.10)),0.);if(uS>.01){ // The last moment: bands of light sweep over it, and small stars wake up on its skin
   vec2 M=mix(N.xy,(p-uC)/235.,uF);float sw=dot(M,vec2(.80,.60)),b1=pow(.5+.5*sin(sw*3.1-uT*2.5),26.),b2=pow(.5+.5*sin(dot(M,vec2(-.55,.83))*4.3-uT*1.7+1.),34.);c=c*(1.+.14*uS)+(mix(uP[2],vec3(1.),.62)*b1*mix(.85,.34,uF)+mix(uP[1],vec3(1.),.5)*b2*mix(.34,.16,uF))*uS*(.35+.65*z);
   c+=mix(uP[2],vec3(1.),.35)*ca(M*2.1+vec2(uT*.04,uT*.03),uT*.6)*uS*uF*.27;
   vec2 gp=mix(N.xy*4.0/(1.+z*.75),(p-uC)*.0125,uF)+vec2(uT*.06,0.),gi=floor(gp),gf=fract(gp)-.5;float h1=hash(gi+3.),h2=hash(gi+17.);vec2 so=gf-(vec2(h1,h2)-.5)*.62;float tw=pow(max(sin(uT*(1.5+h1*1.7)+h2*6.283),0.),7.)*step(.30,h2),st=.0052/(dot(so,so)+.0028)*.42+.0052/(abs(so.x)*abs(so.y)*30.+.0052)*exp(-length(so)*8.);spk=min(st,1.6)*tw*uS*smoothstep(.04,.35,z);swp=b1;c+=vec3(1.,.97,.90)*spk;}
  float pk=uL*(.88+.12*uF);if(pk>.01){ // Pearl: it stays light, in only two colours: white, and shades of gold
   vec2 M2=(p-uC)/235.;float lm=clamp(dot(c,vec3(.3,.5,.2)),0.,1.);
   float q=dot(M2,vec2(.36,.50))+fold*.46+uT*.045,g=smoothstep(.34,1.,.5+.5*sin(6.2832*q)),v=pow(.5+.5*sin(6.2832*q+.55),14.);
   vec3 pl=mix(vec3(1.,.996,.984),vec3(.930,.780,.520),g*.78);pl=mix(pl,vec3(.780,.570,.260),v*.50);pl*=mix(mix(.70,1.04,smoothstep(-.35,.95,sh)),1.,uF);pl+=ca(M2*1.9+vec2(uT*.03,-uT*.02),uT*.55)*vec3(.060,.055,.045);pl=mix(pl,vec3(1.,.995,.97),swp*.55);pl=mix(pl,vec3(.80,.53,.10),clamp(spk*.95,0.,.9));c=mix(c,min(pl,vec3(1.)),pk);}
  float fr=pow(1.-z,2.6);vec3 rim=mix(uP[0]*1.05+.14,uP[3]*.95+.10,smoothstep(-.7,.8,N.x*.6+N.y*.8));c=mix(c,mix(rim*1.12,vec3(.86,.66,.34),uL),fr*.72*(1.-.35*uL));
  c+=mix(uP[2],vec3(1.),.25)*pow(max(dot(N,normalize(vec3(.35,.92,.18))),0.),7.)*.55*(1.-uL);
  vec2 b=N.xy-vec2(-.40,-.52);b=mat2(.79,-.61,.61,.79)*b;b.y+=b.x*b.x*.9;c+=smoothstep(.27,.17,abs(b.x))*smoothstep(.075,.035,abs(b.y))*vec3(.95,.97,1.)*.78*(1.-uF*.80);
  c+=smoothstep(.055,.02,length((N.xy-vec2(-.10,-.70))*vec2(1.,1.5)))*.65*(1.-uF*.80);c+=pow(max(dot(N,normalize(vec3(.62,.38,1.))),0.),40.)*vec3(1.,.85,.88)*.20;
  col=mix(col,c,smoothstep(1.+.9/max(uR,1.),1.-1.3/max(uR,1.),d));}
 col+=(hash(gl_FragCoord.xy+fract(uT))-.5)/160.;gl_FragColor=vec4(col,1.);}`;
// five drop colours, then the two background colours
export const PAL={
 sunrise:[[.13,.20,.86],[.98,.32,.44],[1,.66,.16],[1,.47,.50],[.36,.12,.72],[.030,.034,.115],[.075,.085,.30]],
 ocean:[[.02,.20,.78],[.04,.64,.90],[.66,1,.92],[.22,.82,.90],[.05,.16,.55],[.010,.034,.085],[.020,.110,.230]],
 aurora:[[.14,.12,.70],[.05,.78,.55],[.78,1,.52],[.22,.84,.80],[.44,.16,.80],[.016,.030,.075],[.030,.115,.170]],
 rose:[[.62,.10,.42],[1,.42,.62],[1,.86,.74],[1,.62,.74],[.44,.08,.46],[.070,.014,.060],[.185,.040,.140]],
 gold:[[.56,.16,.04],[.98,.48,.08],[1,.90,.46],[1,.66,.20],[.42,.07,.10],[.060,.020,.018],[.165,.062,.036]],
 violet:[[.18,.10,.86],[.64,.26,1],[1,.66,.96],[.58,.54,1],[.28,.06,.60],[.030,.016,.095],[.090,.045,.260]],
 ivory:[[1,.80,.42],[1,.97,.90],[1,1,.98],[.96,.74,.34],[.86,.60,.22],[.040,.050,.130],[.085,.105,.290]],
 pearl:[[.42,.54,1],[1,.76,.88],[1,.96,.84],[.78,.94,1],[.68,.60,1],[.050,.060,.130],[.130,.150,.300]]};
const mix=(a,b,k)=>a.map((c,i)=>c.map((x,j)=>x+(b[i][j]-x)*k));
export const palette=(n,v)=>n==='shift'?(v<.5?mix(PAL.ocean,PAL.violet,v*2):mix(PAL.violet,PAL.gold,v*2-1)):PAL[n];

export function makeOrb(cv){const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return null;
 const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,F]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(h));g.attachShader(p,h)}
 g.bindAttribLocation(p,0,'a');g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const u={};for(const n of['uRes','uT','uV','uR','uC','uJ','uK','uQ','uF','uH','uW','uS','uL','uP','uG'])u[n]=g.getUniformLocation(p,n);let q=2,w=1,h=1,t=3,P=null;
 const T={x:195,y:300,r:20,v:.5,pal:'sunrise',pv:.5,s:0,l:0},N={x:195,y:300,r:20,v:.5,j:0,pv:.5,f:0,ka:0,ko:0,kt:9,qx:0,qy:0,h:0,w:0,s:0,l:0,b:1,lx:0,ly:0};let held=false;
 const fit=()=>{const k=Math.min(q,Math.max(1,devicePixelRatio||1));cv.width=Math.max(2,Math.round(w*k));cv.height=Math.max(2,Math.round(h*k))};
 // The outline of the drop, the same sum as D() above, so relics can pass behind it
 const edge=a=>{const w=.055+N.j*.10;return N.r*N.b*(1+w*Math.sin(3*a+t*1.1)+w*.8*Math.sin(2*a-t*.8)+w*.35*Math.sin(5*a+t*1.7)+N.j*.05*Math.sin(8*a-t*5)+N.ko*Math.exp((Math.cos(a-N.ka)-1)*5))};
 // A touch: the skin dips where the finger lands, springs back, and rings run across the drop
 const poke=(x,y)=>{const dx=x-N.x,dy=y-N.y;if(Math.hypot(dx,dy)>N.r*1.12)return false;N.ka=Math.atan2(dx,-dy);N.kt=0;N.qx=dx/N.r;N.qy=dy/N.r;N.j=Math.min(1,N.j+.35);return true};
 // Hold it, and it beats under the finger until it is let go
 const hold=(on,x,y)=>{if(on){N.qx=(x-N.x)/N.r;N.qy=(y-N.y)/N.r;const l=Math.hypot(N.qx,N.qy);if(l>.92){N.qx*=.92/l;N.qy*=.92/l}N.ka=Math.atan2(N.qx,-N.qy)}else if(held){N.kt=0;N.j=Math.min(1,N.j+.45)}held=on};
 return{T,N,edge,poke,hold,kick(a){N.j=Math.min(1,N.j+a)},size(a,b){w=a;h=b;fit()},lower(){if(q>1.2){q*=.85;fit()}},
  frame(dt){t+=dt;const k=1-Math.exp(-dt*5.2),kk=1-Math.exp(-dt*9);N.r+=(T.r-N.r)*k;N.v+=(T.v-N.v)*k;N.pv+=(T.pv-N.pv)*k;N.x+=(T.x-N.x)*kk;N.y+=(T.y-N.y)*kk;N.j*=Math.exp(-dt*2.6);N.kt+=dt;N.h+=((held?1:0)-N.h)*(1-Math.exp(-dt*(held?4.5:6)));N.s+=(T.s-N.s)*(1-Math.exp(-dt*2.6));N.l+=(T.l-N.l)*(1-Math.exp(-dt*7));if(N.h>.002||N.s>.01)N.w+=dt*(N.h>.05?1:.72);N.b=1+N.s*.022*Math.sin(t*2.1)+N.h*(.045*Math.sin(N.w*7.8)+.018*Math.sin(N.w*3.9+1));N.ko=(N.kt<3?-.17*Math.exp(-N.kt*3.1)*Math.cos(N.kt*10.5)*Math.min(1,N.kt*14):0)*(1-N.h)+N.h*(-.085+.045*Math.sin(N.w*7.8+.9));N.lx+=((held?N.qx*N.r*.10:0)-N.lx)*(1-Math.exp(-dt*7));N.ly+=((held?N.qy*N.r*.10:0)-N.ly)*(1-Math.exp(-dt*7));
   const c=palette(T.pal,N.pv);P=P?mix(P,c,1-Math.exp(-dt*4)):c;
   g.viewport(0,0,cv.width,cv.height);g.uniform2f(u.uRes,cv.width,cv.height);g.uniform1f(u.uT,t);g.uniform1f(u.uV,N.v);g.uniform1f(u.uR,N.r*N.b);g.uniform1f(u.uJ,N.j);g.uniform1f(u.uF,N.f);g.uniform1f(u.uH,N.h);g.uniform1f(u.uW,N.w);g.uniform1f(u.uS,N.s);g.uniform1f(u.uL,N.l);g.uniform2f(u.uK,N.ka,N.ko);g.uniform3f(u.uQ,N.qx,N.qy,N.kt);g.uniform2f(u.uC,N.x+N.lx,N.y+N.ly);g.uniform3fv(u.uP,P.slice(0,5).flat());g.uniform3fv(u.uG,P.slice(5).flat());g.drawArrays(g.TRIANGLES,0,3)}}}
