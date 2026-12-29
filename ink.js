// Style 2: six coloured inks in water on white paper. The flow comes from a small noise picture made once, so it can run at full phone sharpness.
const F=`precision highp float;
uniform vec2 uRes,uB[6];uniform float uT,uD[6],uJ;uniform vec3 uI[6];uniform sampler2D uN;
vec4 n(vec2 p){return texture2D(uN,p/8.);}
void main(){vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)*(390./uRes.x);float t=uT*.055;vec3 paper=vec3(.972,.975,.985);vec2 k=p*.0068;
 vec2 a=n(k+vec2(0.,t)).rg,a2=n(k*1.03+vec2(5.2,1.3-t)).rg;a=vec2(a.x,a2.y);
 vec2 b=vec2(n(k*1.7+3.2*a+vec2(1.7,9.2)+t).b,n(k*1.7+3.2*a+vec2(8.3,2.8)-t).a);
 vec2 w=p+((a-.5)*150.+(b-.5)*(95.+60.*uJ))*.95;float fil=n(k*3.2+4.*b).r;fil=mix(fil,n(k*7.1+5.*b+2.).g,.22);
 vec3 T=vec3(0.);float tot=0.;
 for(int i=0;i<6;i++){vec2 q=w-uB[i];float r=max(uD[i],1.),l=length(q)/r,dn=smoothstep(1.12,.10,l+(fil-.5)*.62);
  dn=dn*(.42+.95*smoothstep(.28,.72,fil+(.5-l)*.35));dn+=smoothstep(.10,.0,abs(l+(fil-.5)*.62-.93))*.20*smoothstep(1.3,.8,l);
  T+=-log(max(uI[i],vec3(.018)))*dn*.92;tot+=dn;}
 T/=1.+.42*max(tot-1.,0.);vec3 c=paper*exp(-T);c=mix(vec3(dot(c,vec3(.33))),c,1.10);
 c+=vec3(.5)*smoothstep(.62,.80,b.x)*smoothstep(.25,1.4,tot)*.22;
 gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;
function noise(){const S=512,o=new Uint8Array(S*S*4),f=x=>x*x*x*(x*(x*6-15)+10);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 for(let ch=0;ch<4;ch++){const v=new Float32Array(S*S);let amp=.5;for(let oc=0;oc<6;oc++){const P=8<<oc,g=new Float32Array(P*P).map(rnd),c=S/P;
   for(let y=0;y<S;y++){const Y=y/c,y0=Y|0,fy=f(Y-y0),r0=y0*P,r1=((y0+1)%P)*P;for(let x=0;x<S;x++){const X=x/c,x0=X|0,fx=f(X-x0),x1=(x0+1)%P,u=g[r0+x0]+(g[r0+x1]-g[r0+x0])*fx,d=g[r1+x0]+(g[r1+x1]-g[r1+x0])*fx;v[y*S+x]+=amp*(u+(d-u)*fy)}}amp*=.5}
  for(let i=0;i<S*S;i++)o[i*4+ch]=v[i]*258}return[S,o]}
export function makeInk(cv){const g=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!g)return null;
 const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,F]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(h));g.attachShader(p,h)}
 g.bindAttribLocation(p,0,'a');g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const[S,d]=noise();g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,S,S,0,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
 const u={};for(const n of['uRes','uT','uB','uD','uI','uJ'])u[n]=g.getUniformLocation(p,n);let q=2.25,w=1,h=1,t=3;
 const T={x:195,y:300,r:20,ink:INKS},N={x:195,y:300,r:20,j:0},I=[];
 const fit=()=>{const k=Math.min(q,Math.max(1,devicePixelRatio||1));cv.width=Math.round(w*k);cv.height=Math.round(h*k)};
 return{T,N,kick(a){N.j=Math.min(1,N.j+a)},size(a,b){w=a;h=b;fit()},lower(){if(q>1.3){q*=.85;fit()}},
  frame(dt){t+=dt*(1+N.j*2.5);N.r+=(T.r-N.r)*(1-Math.exp(-dt*3.6));N.x+=(T.x-N.x)*(1-Math.exp(-dt*9));N.y+=(T.y-N.y)*(1-Math.exp(-dt*9));N.j*=Math.exp(-dt*2);
   const B=[],D=[],R=N.r;for(let i=0;i<6;i++){const a=i*Math.PI/3+t*.10;B.push(N.x+R*(.50+.12*Math.sin(t*.6+i*2))*Math.sin(a)*1.15,N.y-R*(.46+.10*Math.cos(t*.5+i))*Math.cos(a));D.push(R*(.58+.12*Math.sin(i*2.1+1)));const c=T.ink[i];I[i]=I[i]?I[i].map((x,j)=>x+(c[j]-x)*(1-Math.exp(-dt*4))):c}
   g.viewport(0,0,cv.width,cv.height);g.uniform2f(u.uRes,cv.width,cv.height);g.uniform1f(u.uT,t);g.uniform1f(u.uJ,N.j);g.uniform2fv(u.uB,B);g.uniform1fv(u.uD,D);g.uniform3fv(u.uI,I.flat());g.drawArrays(g.TRIANGLES,0,3)}}}
export const INKS=[[.98,.70,.06],[.02,.60,.46],[.96,.36,.62],[.08,.26,.86],[.95,.22,.13],[.40,.16,.72]];
