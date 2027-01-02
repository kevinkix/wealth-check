import {W,Q,A,VIDEO,WHATSAPP} from './content.js?v=2701021411';
import {save,leaving,SAVING} from './save.js?v=2701021411';
import {makeOrb,PAL,palette} from './orb.js?v=2701021411';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],app=$('#app');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2,lerp=(a,b,k)=>a+(b-a)*k,wait=ms=>new Promise(r=>setTimeout(r,ms));
const ease='cubic-bezier(.16,1,.3,1)',spring='cubic-bezier(.2,1.5,.4,1)',play='<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1.2v11.6c0 .7.8 1.1 1.4.7l8.9-5.8c.5-.3.5-1.1 0-1.4L2.4.5C1.8.1 1 .5 1 1.2z"/></svg>';
const clock=s=>{const h=s/3600|0,m=(s%3600)/60|0,x=String(s%60).padStart(2,'0');return h?`${h}:${String(m).padStart(2,'0')}:${x}`:`${m}:${x}`},link=s=>`${VIDEO}&t=${s}s`;
const SAMPLE=[[3,3,3],[2,2,1],[4,3,4],[3,2,3],[2,2,3],[4,3,3]]; // for the review menu
// On the public address, the review button and the timer show only with ?test at the end of the link
const TEST=!/github\.io$/.test(location.hostname)||/[?&]test/.test(location.search);
// While this is true, the pages say honestly that nothing is saved. Make it false when emails and joining are connected.
const TRIAL=!SAVING;
// Shows the time taken, for everyone, while we are testing. Make it false before the festival.
const TIMER=true;
const st={s:'intro',i:0,q:0,r:0,a:Array(Q.length).fill(null),from:'title',taught:false,o:{look:'glass',title:'b',colour:'rotate',chart:'spider',score:'points',open:'threads'}};
let orb=null,ink=null,INKS=null,stage=null,demo=null,drag=null,lv=null,dims={w:390,h:760,u:1};

/* ---------- Loading: everything is ready before the opening starts ---------- */
const COL=['#F6AF21','#EF5553','#FFB1E4','#2a7bff','#31C087','#6a5cff'],C=TAU*84,seg=C/6;
$('#lg').innerHTML=COL.map((c,i)=>`<circle class="bk" cx="100" cy="100" r="84" stroke-dasharray="${seg-17} ${C}" transform="rotate(${i*60-85} 100 100)"/><circle class="lb" cx="100" cy="100" r="84" stroke="${c}" stroke-dasharray="0 ${C}" opacity="0" transform="rotate(${i*60-85} 100 100)"/>`).join('');
let shown=0,goal=0,loadOn=true;(function bar(){if(!loadOn)return;shown+=(goal-shown)*(goal===1?.2:.12);$('#lp').textContent=Math.round(shown*100);$$('.lb').forEach((e,i)=>{const p=Math.min(1,Math.max(0,shown*6-i));e.setAttribute('stroke-dasharray',`${p*(seg-17)} ${C}`);e.setAttribute('opacity',p>.01?1:0)});if(loadOn)requestAnimationFrame(bar)})();
// If a phone still holds an older copy of the page, load the new one while the loading ring is showing. It tries only once.
async function fresh(){const mine=new URL(import.meta.url).searchParams.get('v');if(!mine)return;try{const t=await(await fetch('./index.html?c='+Date.now(),{cache:'no-store'})).text(),now=t.match(/app\.js\?v=(\d+)/)?.[1];if(now&&now!==mine&&sessionStorage.getItem('wc-v')!==now){sessionStorage.setItem('wc-v',now);const u=new URL(location.href);u.searchParams.set('v',now);location.replace(u);await new Promise(()=>{})}}catch{}}
// Pictures come in the order in which people see them. The opening waits only for its own three, and the rest arrive while it plays.
const got={},pic=p=>got[p]??=(async()=>{const i=new Image;i.src='img/'+p;await i.decode();await Promise.all($$(`[data-src="${p}"]`).map(e=>{e.src=i.src;return e.decode?.().catch(()=>{})}))})().catch(()=>{delete got[p];throw 0});
const here={},want1=p=>pic(p).catch(()=>wait(1500).then(()=>pic(p))).catch(()=>{}).then(()=>{here[p]=true});
let titleReady=null;
function rest(){const w=WORLD.flatMap(([k])=>[`w-${k}.webp`,`r-${k}.webp`]),first=['player2.webp','rim2.webp',...w.splice(0,2)];titleReady=Promise.all(first.map(want1));titleReady.then(async()=>{const go=async()=>{while(w.length)await want1(w.shift())};await Promise.all([go(),go(),go()])})}
async function load(){const pics=['gyfpune.svg','srmd.svg','him.webp'],jobs=[];
 const all=pics.length+5;let n=0;const tick=()=>goal=++n/all,cap=(p,ms)=>Promise.race([p,wait(ms)]).catch(()=>{}).then(tick);
 jobs.push(cap(fresh(),2500));for(const p of pics)jobs.push(cap(pic(p),25000));
 $$('.scene img').forEach(i=>i.decode?.().catch(()=>{}));
 jobs.push(cap(document.fonts.load('500 20px Outfit'),4000));
 jobs.push(cap((async()=>{orb=makeOrb($('#gl'));size();orb?.frame(.016)})(),8000));
 jobs.push(cap((async()=>{const m=await import('./stage.js?v=2701021411');stage=await m.makeStage($('#stage'),'img/gol.svg');size();stage.S.kind=st.o.open;stage.warm()})().catch(e=>{console.error(e);app.classList.add('no3d')}),20000));
 await Promise.all(jobs);rest();if(!stage)app.classList.add('no3d');tick();while(shown<.985)await wait(40)}

/* ---------- Layout: the page tells the 3D where to be ---------- */
function size(){const r=app.getBoundingClientRect();dims={w:r.width,h:r.height,s:390/r.width,u:probe.getBoundingClientRect().width/100};orb?.size(r.width,r.height);ink?.size(r.width,r.height);stage?.size(r.width,r.height);aimStage()}
const probe=app.appendChild(Object.assign(document.createElement('i'),{style:'position:absolute;visibility:hidden;width:calc(var(--u)*100);height:0'}));
function rect(el){const a=app.getBoundingClientRect(),b=el.getBoundingClientRect(),s=dims.s;return{x:(b.left-a.left+b.width/2)*s,y:(b.top-a.top+b.height/2)*s,w:b.width*s,h:b.height*s}}
function aimStage(){if(!stage)return;const S=stage.S,H=dims.h*dims.s,k=dims.u*dims.s;
 if(st.s==='intro'){S.cx=195;const f=$('.him'),y0=f.offsetTop*dims.s,top=$('.based').offsetTop*dims.s;S.kind=st.o.open;S.cy=st.i===1?y0+f.offsetWidth*dims.s*.22:H*.47;S.a=st.i===1?S.cy-top+{silk:34,threads:50,glass:26}[S.kind]*k:{silk:134,threads:148,glass:134}[S.kind]*k;S.w=st.i===1?1.25:1;}
 if(st.s==='title'){const b=rect($('#lb1'));S.lx=b.x;S.ly=b.y;S.lw=b.w}}
// The two styles: glass drop and ink in water. Each one reacts to the answer in the same way.
const live=()=>st.o.look==='ink'&&ink?ink:orb,kick=a=>live()?.kick(a);
const DEF={glass:'sunrise',ink:'sunrise'};
const TURN=['sunrise','ocean','rose','aurora','gold','violet','pearl'];
function aimOrb(){const L=live(),el=$('section.on .slot');if(!L)return;const T=L.T,k=st.o.look;if(!el){if(!fl){T.y=-420;T.r=60}return}
 const b=rect(el),m=el.dataset.m,h=Math.max(Math.min(b.w,b.h)/2,46);T.x=b.x;T.y=b.y;const col=st.o.colour==='rotate'?(m==='q'?TURN[st.q%TURN.length]:'sunrise'):st.o.colour,v=demo??(m==='q'?lv??drag??st.a[st.q]:m==='arena'?3:2.6),e=v==null?.42:v/4,z=m==='arena'?Math.min(h*.40,54*dims.u*dims.s):h*(.44+.54*e)*.94;T.v=e;
 if(k==='glass'){T.pv=v==null?.5:e;T.r=z;T.pal=col;const u=dims.u*dims.s; // close to the words, so that when it swells it comes a little in front of them
  T.s=m==='q'&&st.fin?.8:0;T.l=m==='q'&&st.fin?1:0;if(m==='q'){T.r=h*(.46+.56*e);T.r=Math.min(T.r,(b.h+8*u)/2.2);T.y=Math.max(b.y-9*u*e,b.y-b.h/2+T.r*1.10-7*u)}if(m==='hello'){T.r=Math.min(h*.93,b.w*.30);T.y=b.y+b.h/2-T.r*.985+5*u}
  if(m==='q'&&st.fin)T.pal='ivory'}
 else{const c=col==='sunrise'?null:palette(col,v==null?.5:e);T.r=z*(m==='hello'?.74:.86);T.ink=c?[c[2],c[1],c[3],c[0],c[4],c[1]].map(x=>x.map(y=>Math.min(.97,y))):INKS}}
async function look(k){st.o.look=k;app.dataset.look=k;if(k==='ink'&&!ink){const m=await import('./ink.js?v=2701021411');INKS=m.INKS;ink=m.makeInk($('#gl2'));size()}
 if(k!=='glass')await Promise.race([document.fonts.load('500 30px "Bodoni Moda"'),wait(3000)]).catch(()=>{})}
// The words stand behind the drop, like the clock on an iPhone wallpaper: they are cut along its live outline
const hole=(el,L,pad)=>{const a=app.getBoundingClientRect(),b=el.getBoundingClientRect(),k=1/dims.s,ox=(L.N.x+(L.N.lx||0))*k+a.left-b.left,oy=(L.N.y+(L.N.ly||0))*k+a.top-b.top;let p='';for(let i=0;i<=72;i++){const g=i/72*TAU,r=L.edge(g)*k+pad;p+=`,${(ox+Math.sin(g)*r).toFixed(1)}px ${(oy-Math.cos(g)*r).toFixed(1)}px`}return`polygon(evenodd,-400px -400px,3000px -400px,3000px 3000px,-400px 3000px,-400px -400px${p},-400px -400px)`};
let cutEl=null;const cut=(el,L)=>{if(cutEl&&cutEl!==el)cutEl.style.clipPath='';cutEl=el;if(el)el.style.clipPath=hole(el,L,0)};
let dimEl=null;const dim=(el,o)=>{if(dimEl&&dimEl!==el)dimEl.style.opacity='';dimEl=el;if(el)el.style.opacity=o};
function behind(){const L=live();if(st.o.look!=='glass'||!L){cut(null);dim(fl?$('section.on .pad'):null,fl?Math.max(0,1-L.N.f*2.2):1);return}dim(null);if(fl){cut($('section.on .pad'),L);return}
 const el=st.s==='q'?$('#qt'):st.s==='details'?$('[data-s=details] h1'):null;if(!el){cut(null);return}const r=rect(el),R=L.N.r*1.16;cut(L.N.y-R<r.y+r.h/2+4&&L.N.y+R>r.y-r.h/2-4?el:null,L)}

/* ---------- Water moment: a short breath between questions ---------- */
let fl=null;const WAVE={5:'Good start, 12 more to go',11:'Almost there, 6 more to go',[Q.length-1]:'Calculating your real net worth'},EXP=720,BACK=880;let HOLD=1500;
// Words appear softly on the water, letter by letter, and then stay still
function floatWords(txt,dots,from){const w=$('#flw');w.textContent='';w.setAttribute('aria-label',txt);txt.split(' ').forEach((t,i)=>{if(i)w.append(' ');const o=document.createElement('span');o.setAttribute('aria-hidden','true');[...t].forEach(ch=>{const e=document.createElement('span');e.textContent=ch;o.append(e)});w.append(o)});
 if(dots)w.insertAdjacentHTML('beforeend',`<div class="sd" aria-hidden="true">${W.map((x,i)=>`<i style="--c:${x.c};animation-delay:${i*.13}s"></i>`).join('')}</div>`);const L=[...w.querySelectorAll('span span,.sd i')];
 L.forEach((e,i)=>{e.animate([{opacity:0,transform:'translateY(.35em)',filter:'blur(8px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:620,delay:from+i*20,easing:ease,fill:'both'});});return L}
const sinkWords=()=>fl.L.forEach((e,i)=>e.animate([{opacity:1,transform:'none',filter:'blur(0)'},{opacity:0,transform:'translateY(-.45em) scale(.88)',filter:'blur(8px)'}],{duration:240,delay:i*6,easing:'ease-in',fill:'both'}));
function flood(txt,mid,last){if(calm||!live()){mid();return}clearTimeout(auto);letGo();const L=live();fl={t:performance.now(),r:L.N.r,x:L.N.x,y:L.N.y,mid,step:0,last};app.dataset.fl=1;if(last&&st.o.look==='glass')app.dataset.lt=1;kick(1);fl.L=floatWords(txt,!!last,EXP*.62)}
function wave(now){const L=live(),H=dims.h*dims.s,far=1.36*Math.hypot(Math.max(fl.x,390-fl.x),Math.max(fl.y,H-fl.y)),t=now-fl.t,N=L.N,T=L.T;
 if(fl.step===0){const p=Math.min(1,t/EXP),e=p<.16?0:Math.pow((p-.16)/.84,1.55),dip=1-.09*Math.sin(Math.min(1,p/.16)*Math.PI);N.r=fl.r*dip*Math.pow(far/fl.r,e);N.f=Math.pow(p,2);N.x=fl.x;N.y=fl.y;N.j=Math.max(N.j,.5*p);if(p===1){fl.step=1;fl.t=now;if(!fl.last)fl.mid()}}
 else if(fl.step===1){N.r=far;N.f=1;N.j=.45;
  if(fl.last){if(!fl.out&&(t>HOLD+350||fl.skip)){fl.out=now;fl.skip=false;sinkWords()}
   if(fl.out&&!fl.ready&&now-fl.out>400){fl.ready=now;fl.skip=false;const n=$('#nm').value.trim().split(' ')[0];fl.L=floatWords(n&&n.length<11?`${n}, your wealth map is complete`:'Your wealth map is complete',false,0)}
   if(fl.ready&&!fl.gone&&(now-fl.ready>2100||fl.skip)){fl.gone=now;sinkWords()}if(fl.gone&&now-fl.gone>300){fl.step=3;fl.t=now;fl.mid()}}
  else{if((t>HOLD-330||fl.skip)&&!fl.out){fl.out=now;sinkWords()}if(fl.out&&now-fl.out>330){fl.step=2;fl.t=now}}}
 // The pearl gathers in the middle of the chart, rests there for a moment, and the web grows out of it
 else if(fl.step===3){const c=rect($('#chart')),k=dims.u*dims.s,A=1150,B=820,R1=58*k,p=Math.min(1,t/A),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,q=Math.min(1,Math.max(0,(t-A)/B)),w=q*q*(3-2*q);
  N.r=q>0?R1*(1+.10*Math.sin(Math.min(1,q*2.4)*Math.PI))*(1-w)+3*w:far*Math.pow(R1/far,e);N.x=T.x=lerp(fl.x,c.x,e);N.y=T.y=lerp(fl.y,c.y,e);N.f=1-e;N.j=Math.max(N.j,.42*(1-q));if(p>.9&&fl.after){fl.after();fl.after=null}
  if(q===1){fl=null;N.f=0;N.s=T.s=N.l=T.l=0;N.r=T.r=60;N.y=T.y=-420;delete app.dataset.fl;delete app.dataset.lt;$('#flw').textContent='';cut(null)}}
 else{const p=Math.min(1,t/BACK),e=p*p*(3-2*p)*.55+(1-Math.pow(1-p,2.4))*.45,end=st.s==='result',c=end?rect($('#chart')):null,tx=end?c.x:T.x,ty=end?c.y:T.y,tr=end?4:Math.max(T.r,20);N.r=far*Math.pow(tr/far,e);N.f=1-p;N.x=lerp(fl.x,tx,e);N.y=lerp(fl.y,ty,e);if(p>.80&&fl.after){fl.after();fl.after=null}
  if(p===1){fl=null;N.f=0;N.j=Math.max(N.j,.4);delete app.dataset.fl;$('#flw').textContent='';if(end){N.y=T.y=-420}cut(null)}}
 if(fl){T.r=N.r;if(st.s==='result'||fl.step!==2){T.x=N.x;T.y=N.y}}}
app.addEventListener('pointerdown',()=>{if(fl&&fl.step===1)fl.skip=true},true);

let shownStage=false;let last=0,slow=0;
function frame(now){requestAnimationFrame(frame);if(document.hidden)return; // 30 frames a second is normal in low battery mode, so only a truly slow phone gets less detail
 const dt=Math.min(.05,(now-last)/1000)||.016;last=now;slow=dt>.045?slow+1:Math.max(0,slow-1);const low=slow>45;if(low)slow=0;const d=calm?0.0001:dt;
 if(st.s==='intro'||st.s==='title'){if(low)stage?.lower();stage?.frame(calm?.03:dt);if(stage&&!shownStage){shownStage=true;$('#stage').style.visibility='visible'}if(st.s==='intro')depth(now)}else{aimOrb();if(fl)wave(now);if(low)live()?.lower();live()?.frame(d||.016);behind();spinArena(now)}}
addEventListener('pointermove',e=>{if(!stage||!(st.s==='intro'||st.s==='title'))return;stage.S.tx=(e.clientX/innerWidth-.5)*2;stage.S.ty=(e.clientY/innerHeight-.5)*2});addEventListener('pointerup',()=>{if(stage)stage.S.tx=stage.S.ty=0});

// Touch the drop and it answers. Keep holding, and it beats under the finger.
let hid=null;const at=e=>{const a=app.getBoundingClientRect();return[(e.clientX-a.left)*dims.s,(e.clientY-a.top)*dims.s]};
app.addEventListener('pointerdown',e=>{if(fl||st.s==='intro'||st.s==='title'||e.target.closest('button,input,a,label,#more,#sheet'))return;const L=live(),[x,y]=at(e);if(!L)return;if(L.poke){if(L.poke(x,y)){hid=e.pointerId;clearTimeout(holdT);holdT=setTimeout(()=>{if(hid!=null&&!fl)L.hold(true,x,y)},170)}}else if(Math.hypot(x-L.N.x,y-L.N.y)<L.N.r){L.kick(.9);hid=e.pointerId;clearInterval(holdI);holdI=setInterval(()=>L.kick(.5),420)}});
let holdT=0,holdI=0;const letGo=()=>{if(hid==null)return;hid=null;clearTimeout(holdT);clearInterval(holdI);orb?.hold(false)};
addEventListener('pointermove',e=>{if(e.pointerId===hid&&orb?.N.h>.05&&live()===orb)orb.hold(true,...at(e))});addEventListener('pointerup',letGo);addEventListener('pointercancel',letGo);addEventListener('blur',letGo);app.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- Motion helpers ---------- */
// A number that counts up in quarters, like the scores themselves
function count(el,v,delay,dur){if(calm||st.o.score==='grades')return;const t0=performance.now()+delay;el.textContent='0';(function f(n){if(!el.isConnected)return;const p=Math.min(1,Math.max(0,(n-t0)/dur));el.textContent=Math.round(v*(1-Math.pow(1-p,3))*4)/4;if(p<1)requestAnimationFrame(f);else el.textContent=v})(t0-delay)}
function rise(els,gap=70,from=0){els.forEach((e,i)=>e.animate(calm?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'translateY(26px)',filter:'blur(10px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:900,delay:from+i*gap,easing:ease,fill:'backwards'}))}
function words(el,txt){el.textContent='';el.setAttribute('aria-label',txt);rise(txt.split(' ').map(w=>{const s=document.createElement('span');s.textContent=w+' ';s.setAttribute('aria-hidden','true');el.append(s);return s}),calm?0:26)}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(!b||calm)return;const r=b.getBoundingClientRect(),d=document.createElement('span');d.className='rpl';d.style.left=e.clientX-r.left+'px';d.style.top=e.clientY-r.top+'px';b.append(d);d.animate([{transform:'scale(0)'},{transform:'scale(75)',opacity:0}],{duration:750,easing:'ease-out'}).onfinish=()=>d.remove()});

/* ---------- Opening ---------- */
const scenes=$$('.scene');let busy=false;
const G0='drop-shadow(0 0 1.5px rgba(255,220,170,.6)) drop-shadow(0 0 26px rgba(255,190,90,.6))';
const IN={flame:[{opacity:0,transform:'scale(.7)',filter:'blur(14px) '+G0},{opacity:1,transform:'none',filter:'blur(0) '+G0}],him:[{opacity:0,transform:'translateY(9%) scale(1.10)'},{opacity:1,transform:'none'}],gd:[{opacity:0,transform:'translateY(62%)'},{opacity:1,transform:'none'}]};
const OUT={him:[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(3%) scale(1.16)'}],gd:[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-30%) scale(1.05)'}]},LATE={him:0,based:90,sat:170,by:250,gd:300};
const parts=j=>[...scenes[j].querySelectorAll('img,p,.golbig')],cls=c=>c.classList[0];
function scene(i){scenes.forEach((s,j)=>parts(j).forEach((c,n)=>{c.getAnimations().forEach(a=>a.cancel());const P=c.tagName==='P',k=cls(c);
  if(j===i)c.animate(calm?[{opacity:0},{opacity:1}]:IN[k]||[{opacity:0,transform:P?'translateY(24px)':'scale(.86)',filter:'blur(12px)'},{opacity:1,transform:'none',filter:'blur(0)'}],{duration:i===1?(P?760:1000):1200,delay:i===1?(LATE[k]??0)+(calm?0:330):(i?320:620)+n*190,easing:ease,fill:'both'});
  else if(j===i-1)leave(c)}));
 aimStage()}
const leave=c=>c.animate(calm?[{opacity:1},{opacity:0}]:OUT[cls(c)]||[{opacity:1,transform:'none',filter:'blur(0)'},{opacity:0,transform:'scale(1.2)',filter:'blur(12px)'}],{duration:430,easing:'ease-in',fill:'both'});
// The layers drift apart slowly, and follow a finger, so the picture has real depth
const bk=$('.bk'),fr=$('.fr');
function depth(now){if(st.i!==1||calm)return;const N=stage?.N,x=Math.sin(now*.00052)*.75+(N?.tx||0)*1.6,y=Math.cos(now*.00041)*.6+(N?.ty||0)*1.2,u=dims.u;bk.style.transform=`translate(${-x*7*u}px,${-y*5*u}px)`;fr.style.transform=`translate(${x*5*u}px,${y*2.2*u}px) scale(1.02)`}
// Press and hold to start: the button sinks in, and the circle of light forms around it. Let go early, and it runs back.
// After that the two scenes and the title page follow each other by themselves.
const LD=$('#load'),G0B=$('#go0'),STAY=[3000,4500],HOLDT=.95;let run=0,hp=0,down=false,hint0=0;
function readyToStart(){const id=++run;st.i=-1;down=false;hp=0;LD.style.background='none';scenes.forEach((_,j)=>parts(j).forEach(c=>c.getAnimations().forEach(a=>a.cancel())));G0B.hidden=false;G0B.querySelector('b').textContent='Hold to start';LD.classList.remove('off','press','dn');LD.classList.add('ready');LD.setAttribute('role','presentation');
 let t=performance.now();const r0=G0B.querySelector('b').offsetWidth/2*dims.s+20;
 (function f(n){if(id!==run||st.s!=='intro')return;const dt=Math.min(.05,(n-t)/1000);t=n;hp=down?Math.min(1,hp+dt/HOLDT):Math.max(0,hp-dt*2.4);
  LD.style.setProperty('--h',hp);LD.classList.toggle('dn',down);
  if(stage){const S=stage.S,N=stage.N;S.ribbons=hp>0;S.drawTo=.10*Math.min(1,hp*8)+hp*.62;S.dr=3;S.a=N.a=r0+hp*8;S.speed=1+hp*5}
  if(hp===1&&down)return begin0();requestAnimationFrame(f)})(t)}
async function begin0(){const id=++run,on=()=>id===run&&st.s==='intro';down=false;LD.classList.remove('dn');LD.classList.add('press');
 if(stage){const S=stage.S,N=stage.N;S.ribbons=true;S.drawTo=1;S.dr=3;S.speed=1;N.speed=11;N.open=0}
 st.i=0;scene(0);setTimeout(()=>{LD.classList.add('off');G0B.hidden=true},950);
 await wait(STAY[0]);if(!on())return;step(1);await wait(STAY[1]);if(titleReady)await Promise.race([titleReady,wait(12000)]);if(!on())return;
 parts(1).forEach(leave);if(stage){stage.S.open=3.2;stage.N.speed=10}await wait(470);if(on())go('title')}
function step(i){st.i=i;scene(i);if(stage){stage.N.speed=9;stage.N.open=.16}}
G0B.addEventListener('pointerdown',e=>{if(e.button)return;down=true;hint0=performance.now();try{G0B.setPointerCapture(e.pointerId)}catch{}});
for(const k of['pointerup','pointercancel','lostpointercapture'])G0B.addEventListener(k,()=>{if(down&&performance.now()-hint0<700){const b=G0B.querySelector('b');b.textContent='Keep holding';clearTimeout(G0B.t);G0B.t=setTimeout(()=>b.textContent='Hold to start',1500)}down=false});
// No magnifier, no menu on a long press. A keyboard or a screen reader starts it with one press.
G0B.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});G0B.addEventListener('contextmenu',e=>e.preventDefault());
G0B.addEventListener('click',e=>{if(e.detail===0&&!LD.classList.contains('press')&&st.s==='intro')begin0()});

/* ---------- Title: one world, one relic, always together ---------- */
const WORLD=[['health','#b06bff'],['family','#ffd08a'],['adventure','#7cc4ff'],['career','#ff6a2b'],['impact','#35d6ff'],['internal','#4dffb0']],box=$('#worlds'),fly=$('#fly'),pl=$('#player');
WORLD.forEach(([k])=>{const d=document.createElement('div');d.className='w';d.innerHTML=`<img data-src="w-${k}.webp" alt="">`;box.append(d);fly.insertAdjacentHTML('beforeend',`<img class="rel" data-src="r-${k}.webp" alt="">`)});
const DIR=[[-.46,-.36],[.48,-.34],[-.52,-.16],[.52,-.18],[-.40,-.42],[.42,-.42]];
// The relic starts far away as its world opens, and has passed the viewer before the next world opens. True perspective: size and distance follow 1/z.
function zoom(i,dur){const e=fly.children[i],[dx,dy]=DIR[i],n=26,K=[];for(let j=0;j<=n;j++){const p=j/n,z=lerp(6.5,.60,Math.pow(p,.70)),s=.92/z;
  K.push({transform:`translate(${dx*dims.w*.80/z}px,${dy*dims.h*.42/z}px) scale(${s}) rotate(${lerp(dx>0?-16:16,0,p)}deg)`,opacity:Math.min(1,p*8)*Math.min(1,(1-p)*7),offset:p})}
 [...fly.children].forEach(c=>c.getAnimations().forEach(a=>a.cancel()));e.animate(K,{duration:dur,easing:'linear'})}
let wi=-1,wz=0,tm=0,laps=0;
function world(){const nk=WORLD[(wi+1)%6][0];if(!here[`w-${nk}.webp`]||!here[`r-${nk}.webp`]){tm=setTimeout(world,90);return}
 wi=(wi+1)%6;if(wi===0)laps++;const fast=laps<=1,len=calm?4200:fast?850:1600,d=box.children[wi],sec=$('[data-s=title]');d.style.zIndex=++wz;sec.style.setProperty('--wc',WORLD[wi][1]);
 d.getAnimations({subtree:true}).forEach(a=>a.cancel());
 if(calm)d.animate([{opacity:0,clipPath:'none'},{opacity:1,clipPath:'none'}],{duration:900,fill:'both'});
 else{const o=fast?430:640;d.animate([{clipPath:'circle(0% at 50% 36%)'},{clipPath:'circle(110% at 50% 36%)'}],{duration:o,easing:'cubic-bezier(.55,0,.25,1)',fill:'both'});
  d.firstChild.animate([{transform:'scale(1.32)',filter:'brightness(1.7)'},{transform:'scale(1.04)',filter:'brightness(1)',offset:.26,easing:'linear'},{transform:'scale(1.12)',filter:'brightness(1)'}],{duration:len*2.6,easing:ease,fill:'both'});
  $('#ring').animate([{transform:'scale(0)',opacity:.95},{transform:'scale(4.1)',opacity:0}],{duration:o*1.05,easing:'cubic-bezier(.55,0,.25,1)'});zoom(wi,len-40)}
 tm=setTimeout(world,len)}
function title(on,big){const late=big?600:0;clearTimeout(tm);if(!on)return;const sec=$('[data-s=title]');sec.dataset.t=st.o.title;app.dataset.tl=st.o.title;wi=-1;laps=0;[...box.children].forEach(d=>d.getAnimations({subtree:true}).forEach(a=>a.cancel()));if(late)tm=setTimeout(world,late);else world();
 pl.getAnimations().forEach(a=>a.cancel());
 if(!calm){pl.animate([{transform:'translateY(34%) scale(1.5)',filter:'brightness(0)'},{transform:'none',filter:'brightness(1)'}],{duration:1500,delay:late,easing:ease,fill:'backwards'});
  pl.animate([{transform:'translateY(0) scale(1)'},{transform:'translateY(-.9%) scale(1.012)'}],{duration:2600,delay:1500+late,iterations:Infinity,direction:'alternate',easing:'ease-in-out',composite:'add'})}
 rise($$('.acts .tc2'),150,big?2700:1300);const ac=$('.acts');ac.style.pointerEvents=big?'none':'';clearTimeout(ac.t);if(big)ac.t=setTimeout(()=>ac.style.pointerEvents='',2850)}

/* ---------- Community: six relics around the drop ---------- */
// Two copies of each relic: one in a layer behind the drop, one in front. The back layer is cut along the live outline of the drop.
$$('.arena').forEach(e=>{const r=W.map(w=>`<img data-src="r-${w.k}.webp" alt="">`).join('');e.innerHTML=`<div>${r}</div><div>${r}</div>`});
// When someone joins, the relics race round the drop and then settle
let arB=0,arP=0,arT=0;
function spinArena(now){const ad=Math.min(.05,(now-arT)/1000);arT=now;arB*=Math.exp(-ad*.95);arP+=ad*(.26+arB*6.5);const e=$('section.on .arena');if(!e)return;const b=e.getBoundingClientRect(),A=app.getBoundingClientRect(),u=dims.u,R=Math.min(b.width*.43,158*u),ry=Math.min(b.height*.29,82*u),[B,F]=e.children,L=live();
 W.forEach((_,i)=>{const a=(calm?0:arP)+i*TAU/6,z=Math.cos(a),s=.80+.24*z,front=z>0,t=`translate(${Math.sin(a)*R}px,${z*ry+Math.sin(now*.0011+i*2)*3*u}px) scale(${s})`;[B,F].forEach((l,k)=>{const c=l.children[i],on=front===!!k;c.style.visibility=on?'':'hidden';if(on){c.style.transform=t;c.style.filter=`brightness(${(.86+.34*z).toFixed(3)})`}})});
 if(!L)return;const k=1/dims.s,ox=(L.N.x+(L.N.lx||0))*k+A.left-b.left,oy=(L.N.y+(L.N.ly||0))*k+A.top-b.top,soft=st.o.look!=='glass';
 if(soft){const r=L.N.r*k*.95,m=`radial-gradient(circle at ${ox}px ${oy}px,transparent ${r*.86}px,#000 ${r*1.06}px)`;B.style.clipPath='none';B.style.webkitMaskImage=B.style.maskImage=m}
 else{let p='';for(let i=0;i<=72;i++){const a=i/72*TAU,r=L.edge(a)*k;p+=`,${(ox+Math.sin(a)*r).toFixed(1)}px ${(oy-Math.cos(a)*r).toFixed(1)}px`}B.style.webkitMaskImage=B.style.maskImage='none';B.style.clipPath=`polygon(evenodd,-300px -300px,3000px -300px,3000px 3000px,-300px 3000px,-300px -300px${p},-300px -300px)`}}

/* ---------- Moving between pages ---------- */
function go(s){const old=st.s;if(s==='join')st.from=old==='result'?'result':'title';st.s=s;app.dataset.at=s;clearTimeout(auto);stopTeach();$('#more').hidden=true;$('#sheet').hidden=true;if(s!=='q'&&!(fl&&s==='result'))unfin();else st.fin=st.fin&&s==='q';if(fl&&s!=='result'){fl=null;delete app.dataset.fl;$('#flw').textContent='';if(orb){orb.N.f=orb.N.s=orb.T.s=orb.N.l=orb.T.l=0}}cut(null);dim(null);
 $$('section').forEach(e=>e.classList.toggle('on',e.dataset.s===s));app.toggleAttribute('data-rv',TEST&&s!=='intro');
 const three=s==='intro'||s==='title';$('#stage').style.opacity=three?1:0;$('#gl').style.opacity=!three&&st.o.look==='glass'?1:0;$('#gl2').style.opacity=!three&&st.o.look==='ink'?1:0;if(stage&&!three)stage.S.logo=false;
 if(stage){const S=stage.S,N=stage.N;S.ribbons=false;if(s==='intro'){Object.assign(S,{open:0,drawTo:0,speed:1,logo:false});Object.assign(N,{open:0,draw:0,speed:5})}if(s==='title'){S.logo=true;stage.reveal(old==='intro'&&!calm)}}
 title(s==='title',old==='intro'&&!calm&&!!stage);if(s==='intro')readyToStart();else{LD.classList.remove('ready');LD.classList.add('off');$('#go0').hidden=true}aimStage();
 if(!three&&live()&&(old==='intro'||old==='title'))live().N.r=8;
 if(s==='q'){if(!st.t0||old==='details')st.t0=Date.now();showQ()}
 // Test timer: from the first question to the result
 $('#tm').hidden=true;if(s==='result'){st.r=0;showR();if(old==='q'&&st.t0){st.tt=Math.round((Date.now()-st.t0)/1000);st.t0=0}if(st.tt&&TIMER){$('#tm').textContent=`Time ${st.tt/60|0}:${String(st.tt%60).padStart(2,'0')}`;$('#tm').hidden=false}}
 if(!three)rise([...$(`[data-s=${s}]`).querySelectorAll('.r')],90,120);
 if(s==='join'){$('#jl').innerHTML='<b>Pune Youth Group</b> is a community of <span style="white-space:nowrap">like-minded</span> people with a higher purpose. Every fortnight, we meet to gain wisdom, serve others, play sports and grow together.'}
 if(s==='six')six();
 if(s==='done'&&old!=='six'){arB=1;orb?.kick(1)}
}
// Details are taken once, at the start, for the questions and for the group
let want='q';const digits=()=>$('#ph').value.replace(/\D/g,'').length,mailOk=()=>/^\S+@\S+\.\S+$/.test($('#em').value.trim()),known=()=>$('#nm').value.trim()&&digits()>=10&&mailOk();
// What is saved for each person. Answers are 1 to 5, from Strongly disagree to Strongly agree
let fake=false,qs=Array(Q.length).fill(0),qAt=0,qOn=-1;
const person=()=>({name:$('#nm').value.trim().slice(0,80),email:$('#em').value.trim().slice(0,120),phone:$('#ph').value.replace(/[^\d+]/g,'').slice(0,16),age:$('#ag').value.replace(/\D/g,'').slice(0,3),mail:$('#ok').checked});
const lap=q=>{const n=Date.now();if(qOn>=0&&qAt)qs[qOn]+=Math.min(600,(n-qAt)/1000);qOn=q;qAt=n};
const soFar=()=>({answers:st.a.map(x=>x==null?null:x+1),secs:st.t0?Math.round((Date.now()-st.t0)/1000):st.tt||0,qsecs:qs.map(x=>Math.round(x*10)/10)});
const keep=(status,more)=>{if(!fake&&known())save({...(status?{status}:{}),...person(),...more})};
document.addEventListener('visibilitychange',()=>{if(st.s!=='q'||st.fin||fake)return;if(document.hidden){lap(-1);leaving(soFar())}else lap(st.q)});
const begin=()=>{fake=false;st.q=0;st.a.fill(null);st.t0=0;qs.fill(0);qOn=-1;go('q');keep('Started',{...soFar(),scores:null})};
// Never ask twice: a person who gave their details, or who already has a result, goes straight on
let via='Title';
function enter(to,by='Title'){if(to==='join')via=by;if(to==='join'&&(known()||st.a.every(x=>x!=null))){keep(null,{from:via});return go('join')}if(to==='details'&&known())return begin();if(to==='join'||to==='details'){want=to==='join'?'join':'q';const g=want==='join';$('#dl').textContent=TRIAL?'This is a test version. Your details are not saved or sent yet.':g?'Saved for the GYF Pune team, so that we can stay in touch.':'Your details and answers are saved for the GYF Pune team.';$('#ckr').hidden=g;$('#db').textContent=g?'Continue':'Begin';$('#e1').textContent='';return go('details')}go(to)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)enter(b.dataset.go)});
$('#jb').onclick=()=>{const f=st.from;go(f);if(f==='result'){st.r=1;page()}};
$('#fd').onsubmit=e=>{e.preventDefault();const bad=!$('#nm').value.trim()?['nm','Please write your name.']:!mailOk()?['em','Please check your email.']:digits()<10?['ph','Please check your phone number.']:null;$('#e1').textContent=bad?bad[1]:'';if(bad){$('#'+bad[0]).focus();return}
 document.activeElement?.blur();if(want==='join'){fake=false;keep('Details only',{from:via});go('join')}else begin()};
$('#wa').onclick=()=>{keep(null,{wa:true});const n=$('#nm').value.trim().split(' ')[0];$('#dh').textContent=n?`Welcome to the Alliance, ${n}`:'Welcome to the Alliance';$('#de').textContent=WHATSAPP?'See you in the group.':'The WhatsApp link will be added here soon.';setTimeout(()=>go('done'),WHATSAPP?500:120)};

/* ---------- Questions ---------- */
var auto=0;const sl=$('#sl'),rg=$('#rg'),nx=$('#nx'),AUTO=2400,LOCK=420;let teachId=0,held=false,turning=false;
// The bar has one part for every six questions. It moves the moment Next is pressed, and a full part is followed by the water.
const segs=$$('#prog u');let full=0;
function bar4(go=0){const n=st.fin?Q.length:Math.min(st.q+go,Q.length-1),per=Q.length/segs.length,now=Math.floor(n/per);segs.forEach((e,i)=>e.style.transform=`scaleX(${Math.min(1,Math.max(0,(n-i*per)/per))})`);$('#num').textContent=Math.round(n/Q.length*100)+'%';if(go&&!calm)segs[Math.min(segs.length-1,Math.floor((n-.5)/per))].animate([{filter:'brightness(1.9)'},{filter:'none'}],{duration:620,easing:'ease-out'});
 if(now>full&&!calm&&n%per===0)segs[now-1].parentNode.animate([{transform:'none',filter:'none'},{transform:'scaleY(2.1)',filter:'brightness(1.5)',offset:.4},{transform:'none',filter:'none'}],{duration:700,delay:380,easing:'ease-out'});full=now}
function paint(){bar4();const v=drag??st.a[st.q];sl.classList.toggle('un',v==null&&demo==null);{const x=(demo??lv??v??2)/4;if(lv==null)sl.style.setProperty('--x',x);sl.style.setProperty('--cx',x)};$('#ans').textContent=demo!=null?A[Math.round(demo)]:v==null?'Slide to answer':A[v];nx.disabled=v==null;const e=demo??lv??v;$('.ends').style.setProperty('--x',(e??2)/4);$('.ends').children[0].classList.toggle('aside',e!=null&&e<.85);$('.ends').children[1].classList.toggle('aside',e!=null&&e>3.15);$('.ends').children[0].classList.toggle('hot',e!=null&&e<.5);$('.ends').children[1].classList.toggle('hot',e!=null&&e>3.5)}
// Shows once, before the first answer: the handle glides to both ends by itself.
function spot(m){const e=$('#spot');e.className=m||'';if(m!=='on')return;const p=$('[data-s=q]').getBoundingClientRect(),t=$('#ans').getBoundingClientRect(),b=$('.ends').getBoundingClientRect(),g=9*dims.u;e.style.top=t.top-p.top-g+'px';e.style.height=b.bottom-t.top+g*2.2+'px'}
function teach(){if(st.taught||calm)return;const id=++teachId,t0=performance.now()+1700,K=[[0,2],[950,0],[1650,0],[3050,4],[3750,4],[4600,2]];sl.classList.add('teach');setTimeout(()=>{if(id===teachId)spot('on')},950);
 (function step(n){if(id!==teachId)return;const t=n-t0;if(t>=4600){st.taught=true;stopTeach();spot('soft');paint();return}if(t>=0){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const[a,x]=K[i],[b,y]=K[i+1],p=Math.min(1,(t-a)/(b-a)),e=p*p*(3-2*p);demo=x+(y-x)*e;paint()}requestAnimationFrame(step)})(performance.now())}
function stopTeach(){teachId++;demo=null;sl.classList.remove('teach');spot('')}
function tint(){const p=palette(st.o.colour==='rotate'?TURN[st.q%TURN.length]:st.o.colour,(st.a[st.q]??2)/4),c=x=>`rgb(${x.map(y=>Math.round(Math.min(1,y)*255)).join(' ')})`;[1,2,3].forEach(i=>app.style.setProperty('--p'+i,c(p[i])))}
function unfin(){st.fin=false;delete app.dataset.lt}
function showQ(still){unfin();tint();lap(st.q);words($('#qt'),Q[st.q][1]);if(still)$$('#qt span').forEach(e=>e.getAnimations().forEach(a=>a.cancel()));$('#qb').textContent=st.q?'Previous':'Back';rg.value=st.a[st.q]??2;drag=lv=null;fillStop();nx.querySelector('b').textContent=st.q===Q.length-1?'Finish':'Next';
 // A short pause so that a second tap cannot answer the next question by mistake
 sl.classList.add('lock');setTimeout(()=>sl.classList.remove('lock'),LOCK);kick(.55);paint();if(!st.q&&st.a[0]==null)teach()}
const fillStop=()=>nx.firstChild.getAnimations().forEach(a=>a.cancel());
async function turn(d){clearTimeout(auto);fillStop();if(turning)return;turning=true;sl.classList.add('lock');if(!calm)await $('#qt').animate([{opacity:1,transform:'none',filter:'blur(0)'},{opacity:0,transform:`translateY(${-18*d}px)`,filter:'blur(8px)'}],{duration:190,easing:'ease-in'}).finished;turning=false;if(st.s!=='q')return;st.q+=d;showQ()}
// The last answer is in: the bar completes, and the drop takes the whole screen
function finale(){clearTimeout(auto);fillStop();st.fin=true;lap(-1);if(st.t0){st.tt=Math.round((Date.now()-st.t0)/1000);st.t0=0}bar4();keep('Finished',{...soFar(),scores:scores()});setTimeout(()=>{if(st.s==='q'&&st.fin&&!fl)flood(WAVE[Q.length-1],()=>go('result'),true)},calm?0:420)}
function next(){if(st.a[st.q]==null||turning||fl||st.fin)return;if(st.q===Q.length-1)return finale();clearTimeout(auto);bar4(1);const w=WAVE[st.q];if(w){lap(-1);flood(w,()=>{if(st.s!=='q')return;if(st.q<Q.length-1){st.q++;showQ(true)}else go('result')})}else if(st.q<Q.length-1)turn(1);else go('result')}
function answer(v){st.taught=true;spot('');st.a[st.q]=v;drag=null;paint();kick(.8);clearTimeout(auto);fillStop();{nx.firstChild.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:AUTO,easing:'linear'});auto=setTimeout(next,AUTO+20)}}
// While a finger is down, a white circle rides on the line exactly under it, and the slider follows just below. The words change only as the circle passes each point.
const under=ev=>{const r=rg.getBoundingClientRect();return Math.min(4,Math.max(0,((ev.clientX-r.left)/r.width-.05)/.9*4))};let ownMove=false;
function slideTo(p){const v=Math.round(p);lv=p;if(v!==drag){if(drag!=null)kick(.35);drag=v}paint()}
rg.addEventListener('pointerdown',ev=>{if(sl.classList.contains('teach')){stopTeach();st.taught=true}held=true;ownMove=false;clearTimeout(auto);fillStop();
 let x=+(sl.style.getPropertyValue('--x')||.5),t=performance.now();sl.classList.add('dn');kick(.5);slideTo(under(ev));sl.style.setProperty('--x',x);
 const follow=n=>{if(!held)return;x+=(lv/4-x)*(calm?1:1-Math.exp(-(n-t)/42));t=n;sl.style.setProperty('--x',x);requestAnimationFrame(follow)};requestAnimationFrame(follow)});
// On iPhone a long press opens the text magnifier. It must never open while someone answers, or while they hold the drop.
$('[data-s=q]').addEventListener('touchstart',e=>{if(!e.target.closest('button'))e.preventDefault()},{passive:false});
rg.addEventListener('pointermove',ev=>{if(held){ownMove=true;slideTo(under(ev))}});
rg.addEventListener('input',()=>{const v=+rg.value;if(demo!=null)stopTeach();if(held){if(!ownMove)slideTo(v)}else{st.a[st.q]=v;paint()}});
// On release the circle settles into the nearest point with one soft ring
function land(){if(calm)return;const[b,r]=$$('.bl');b.animate([{transform:'scale(1)'},{transform:'scale(1.16)',offset:.3,easing:'ease-in-out'},{transform:'scale(.42)'}],{duration:300,easing:'ease-out'});r.animate([{transform:'scale(.6)',opacity:.85},{transform:'scale(2.3)',opacity:0}],{duration:460,delay:60,easing:'cubic-bezier(.15,.7,.3,1)',fill:'backwards'})}
addEventListener('pointerup',()=>{if(!held)return;let v=drag??+rg.value;/* a plain tap on the resting slider, or on the words above it, is a Neutral answer */if(!ownMove&&st.a[st.q]==null&&lv!=null&&Math.abs(lv-2)<.64)v=2;held=false;lv=null;sl.classList.remove('dn');if(st.s==='q'){rg.value=v;answer(v);land()}});
addEventListener('pointercancel',()=>{if(!held)return;held=false;drag=lv=null;sl.classList.remove('dn');paint()});
nx.onclick=next;$('#qb').onclick=()=>{if(fl||st.fin)return;st.q?turn(-1):go('details')};

/* ---------- Scores: every wealth's answers, shown out of 10 to the nearest quarter ---------- */
const scores=()=>W.map((_,w)=>{const n=Q.filter(q=>q[0]===w).length;return Math.floor(Q.reduce((s,q,i)=>s+(q[0]===w?st.a[i]??0:0),0)/(4*n)*40+.5)/4}),grade=x=>x>=9?'A+':x>=8?'A':x>=5?'B':'C';
const num=x=>st.o.score==='grades'?grade(x):`${x}`;
const lows=s=>s.map((x,i)=>[x,i]).sort((a,b)=>a[0]-b[0]).slice(0,2).map(x=>x[1]);
const pt=(i,r)=>[r*Math.sin(i*TAU/6),-r*Math.cos(i*TAU/6)],poly=f=>'M'+[...Array(6)].map((_,i)=>pt(i,f(i)).map(n=>n.toFixed(1)).join(' ')).join('L')+'Z',R0=108;
function spider(s){let h=[1/3,2/3,1].map(k=>`<path class="g ${k===1?'o':''}" d="${poly(()=>R0*k)}"/>`).join('')+[...Array(6)].map((_,i)=>`<path class="g" d="M0 0L${pt(i,R0).join(' ')}"/>`).join('');
 if(st.o.chart==='petals')h+=W.map((w,i)=>{const r=Math.max(8,s[i]/10*R0),a=i*TAU/6-.47,b=a+.94,p=t=>`${(r*Math.sin(t)).toFixed(1)} ${(-r*Math.cos(t)).toFixed(1)}`;return`<path class="pt" d="M0 0L${p(a)}A${r} ${r} 0 0 1 ${p(b)}Z" fill="${w.c}" stroke="${w.c}" stroke-width="7" stroke-linejoin="round"/>`}).join('');
 else h+=`<defs>${W.map((w,i)=>{const j=(i+1)%6,a=pt(i,s[i]/10*R0),b=pt(j,s[j]/10*R0);return`<linearGradient id="g${i}" gradientUnits="userSpaceOnUse" x1="${a[0]}" y1="${a[1]}" x2="${b[0]+.01}" y2="${b[1]+.01}"><stop stop-color="${w.c}"/><stop offset="1" stop-color="${W[j].c}"/></linearGradient>`}).join('')}</defs><g class="shape">${W.map((w,i)=>{const j=(i+1)%6,a=pt(i,s[i]/10*R0).join(' '),b=pt(j,s[j]/10*R0).join(' ');return`<path class="sf" d="M0 0L${a}L${b}Z" fill="url(#g${i})" opacity=".62"/><path class="se" d="M${a}L${b}" stroke="url(#g${i})" stroke-width="3.5" stroke-linecap="round"/>`}).join('')}</g>`+W.map((w,i)=>{const[a,b]=pt(i,s[i]/10*R0);return`<circle class="dot" cx="${a}" cy="${b}" r="7.5" fill="#F4F2E9" stroke="${w.c}" stroke-width="4"/>`}).join('');
 return h}
// The spider grows from its dots: each one shoots out from the centre along its own line and pulls the web with it.
let spid=0;const boing=x=>x<=0?0:1-Math.exp(-6*x)*Math.cos(7.4*x);
function pose(v){const P=v.map((x,i)=>pt(i,x/10*R0).map(n=>+n.toFixed(2))),q=c=>$$('#hex '+c);q('linearGradient').forEach((g,i)=>{const a=P[i],b=P[(i+1)%6];g.setAttribute('x1',a[0]);g.setAttribute('y1',a[1]);g.setAttribute('x2',b[0]+.01);g.setAttribute('y2',b[1]+.01)});
 q('.sf').forEach((e,i)=>e.setAttribute('d',`M0 0L${P[i].join(' ')}L${P[(i+1)%6].join(' ')}Z`));q('.se').forEach((e,i)=>e.setAttribute('d',`M${P[i].join(' ')}L${P[(i+1)%6].join(' ')}`));q('.dot').forEach((e,i)=>{e.setAttribute('cx',P[i][0]);e.setAttribute('cy',P[i][1])})}
function grow(s){const id=++spid,GAP=210,T0=performance.now()+420,ax=$$('#axes .ax'),nb=$$('#axes .ax b'),dots=$$('#hex .dot'),pts=st.o.score==='points',hit=s.map(()=>false);
 $$('#hex .g').forEach((e,i)=>e.animate([{opacity:0,transform:'scale(.2) rotate(-24deg)'},{opacity:1,transform:'none'}],{duration:900,delay:i*28,easing:ease,fill:'backwards'}));
 $('#hex .shape').animate([{opacity:0},{opacity:1}],{duration:420,delay:420,fill:'backwards'});dots.forEach((e,i)=>e.animate([{opacity:0},{opacity:1}],{duration:160,delay:420+i*GAP,fill:'backwards'}));if(pts)nb.forEach(b=>b.textContent='0');
 // A relic and its name wake up when the dot reaches them
 ax.forEach((e,i)=>e.animate([{opacity:0,scale:.55},{opacity:1,scale:1.07,offset:.55},{opacity:1,scale:1}],{duration:760,delay:420+i*GAP+110,easing:'cubic-bezier(.3,.7,.3,1)',fill:'backwards'}));
 (function f(n){if(id!==spid||!$('#hex .shape'))return;const v=s.map((x,i)=>Math.min(10.4,x*boing((n-T0-i*GAP)/1000)));pose(v);
  s.forEach((x,i)=>{const p=(n-T0-i*GAP)/1000;if(pts&&p>0)nb[i].textContent=p>.62?x:Math.round(x*(1-Math.pow(1-p/.62,3))*4)/4;
   if(!hit[i]&&p>.25){hit[i]=true;const[a,b]=pt(i,x/10*R0),r=document.createElementNS('http://www.w3.org/2000/svg','circle');for(const[k,w]of Object.entries({cx:a,cy:b,r:8,fill:'none',stroke:W[i].c,'stroke-width':2.5}))r.setAttribute(k,w);$('#hex').append(r);r.animate([{r:'8px',opacity:.9},{r:'27px',opacity:0}],{duration:720,easing:'ease-out',fill:'both'}).onfinish=()=>r.remove()}});
  if(n<T0+5*GAP+1500)requestAnimationFrame(f);else pose(s)})(performance.now());
 rise([$('#say')],0,420+5*GAP+520)}
function drawR(){const s=scores(),n=$('#nm').value.trim().split(' ')[0],l=lows(s),top=s.indexOf(Math.max(...s));$('#rh').textContent=n&&n.length<9?`${n}, this is your wealth`:n?`${n}’s wealth`:'This is your wealth';
 $('#hex').innerHTML=spider(s);$('#axes').innerHTML=W.map((w,i)=>{const g=i*TAU/6,x=146*Math.sin(g),y=-(i%3?148:168)*Math.cos(g);return`<button class="ax" data-more="${i}" style="--c:${w.c};transform:translate(calc(var(--u)*${x}),calc(var(--u)*${y} - 50%))"><img class="rl" src="img/r-${w.k}.webp" alt=""><span>${w.n}</span><b>${num(s[i])}</b></button>`}).join('');
 $('#say').innerHTML=new Set(s).size===1?'All six are <b>in balance</b>.':`You are richest in <b>${W[top].n}</b>. There is most room to grow in <b>${W[l[0]].n}</b>.`;
 const G=st.o.score==='grades';$('#rows').innerHTML=W.map((w,i)=>`<button class="row z${s[i]>=8?2:s[i]>=5?1:0}" data-more="${i}" style="--p:${s[i]}"><img class="rl" src="img/r-${w.k}.webp" alt=""><span>${w.n}<svg viewBox="0 0 8 12" aria-hidden="true"><path d="m1.5 1.5 5 4.5-5 4.5"/></svg></span><b>${num(s[i])}</b><span class="tr"><i></i></span></button>`).join('')+`<div class="lv">${[['Needs care',G?'C':'0 to 5'],['Growing',G?'B':'5 to 8'],['Strong',G?'A, A+':'8 to 10']].map((x,i)=>`<span class="z${i}">${x[0]}<em>${x[1]}</em></span>`).join('')}</div>`}
function page(){$$('.rp').forEach((e,i)=>{e.classList.toggle('on',i===st.r);e.classList.toggle('pre',i<st.r)});$$('#pg i').forEach((e,i)=>e.classList.toggle('on',i===st.r));$('.rp.on').scrollTop=0;$('#rn b').textContent=['See my scores','Join the GYF Community'][st.r];$('#rk').hidden=!st.r;$('#rb').textContent='Previous';$('#rb').style.visibility=st.r?'':'hidden';$('#tm').hidden=!!st.r||!st.tt||!TIMER;
 if(calm)return;const p=$('.rp.on');
 spid++;if(st.r===0){const s=scores(),go0=()=>{if(st.s!=='result'||st.r)return;$('#chart').style.opacity=$('#say').style.opacity='';if(st.o.chart==='spider')grow(s);else{$$('#hex .pt').forEach((e,i)=>e.animate([{transform:'scale(0)',opacity:0},{transform:'none',opacity:1}],{duration:1000,delay:300+i*110,easing:spring,fill:'backwards'}));$$('#axes .ax').forEach((e,i)=>e.animate([{opacity:0,scale:.5},{opacity:1,scale:1}],{duration:900,delay:200+i*110,easing:spring,fill:'backwards'}));rise([$('#say')],0,1500)}};
  // After the last question the web waits for the water, and comes out of its last drop
  if(fl){$('#chart').style.opacity=$('#say').style.opacity=0;fl.after=go0}else go0()}
 if(st.r===1){rise([...$$('.row'),$('.lv')],70,120);$$('.row>b').forEach((e,i)=>count(e,scores()[i],320+i*80,1300));$$('.tr i').forEach((e,i)=>e.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:1400,delay:320+i*80,easing:ease,fill:'backwards'}))}}
function showR(){drawR();page()}
// Swipe between the result pages. The page after the scores is the invitation.
let sw=null;$('.rps').addEventListener('touchstart',e=>{sw=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});$('.rps').addEventListener('touchend',e=>{if(!sw)return;const x=e.changedTouches[0].clientX-sw[0],y=e.changedTouches[0].clientY-sw[1];sw=null;if(Math.abs(x)<64||Math.abs(x)<Math.abs(y)*1.6)return;if(x<0)$('#rn').click();else if(st.r)$('#rb').click()},{passive:true});
$('#rn').onclick=()=>{if(st.r<1){st.r++;page()}else enter('join','End')};$('#rb').onclick=()=>{if(st.r){st.r--;page()}};

/* ---------- Inside a wealth: a brief, three tip cards to swipe, and the video ---------- */
const deck=$('#deck');let cards=[],ord=[],dg=null,from=[195,400];
function lay(){ord.forEach((c,p)=>{const e=cards[c];if(e.out)return;e.style.zIndex=3-p;e.style.transform=p?`translateY(${p*11*dims.u}px) scale(${1-p*.05}) rotate(${p===1?1.8:-2}deg)`:'none';e.setAttribute('aria-hidden',p>0)});$('#tn').textContent=`${(ord[0]??0)+1} of 3`}
// The top card leaves in the direction of the swipe and comes back under the deck
function toss(dir){const e=cards[ord[0]];if(e.out)return;e.out=true;ord.push(ord.shift());e.style.transition='transform .26s cubic-bezier(.3,.6,.6,1)';e.style.zIndex=9;e.style.transform=`translate(${dir*108}%,${6*dims.u}px) rotate(${dir*9}deg)`;lay();
 setTimeout(()=>{e.out=false;e.style.transition='';lay()},calm?0:250)}
const settle=()=>{clearTimeout(nud);deck.classList.remove('deal');cards.forEach(c=>c.getAnimations().forEach(a=>{if(!(a instanceof CSSTransition))a.cancel()}))};let nud=0;
deck.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
deck.addEventListener('pointerdown',e=>{settle();const c=cards[ord[0]];if(!c||c.out)return;deck.setPointerCapture(e.pointerId);dg={c,x:e.clientX,px:e.clientX,t:performance.now(),v:0,d:0};c.style.transition='none'});
deck.addEventListener('pointermove',e=>{if(!dg)return;const n=performance.now();dg.v=.6*dg.v+.4*(e.clientX-dg.px)/Math.max(1,n-dg.t);dg.px=e.clientX;dg.t=n;dg.d=e.clientX-dg.x;dg.c.style.transform=`translateX(${dg.d}px) rotate(${dg.d*.035}deg)`});
const drop=e=>{if(!dg)return;const{c,d,v}=dg;dg=null;c.style.transition='';const land=d+v*160;if(e.type==='pointerup'&&Math.abs(d)<6)toss(-1);else if(e.type==='pointerup'&&Math.abs(land)>80*dims.u)toss(Math.sign(land));else lay()};
deck.addEventListener('pointerup',drop);deck.addEventListener('pointercancel',drop);
deck.addEventListener('keydown',e=>{settle();if(['ArrowRight','ArrowLeft','Enter',' '].includes(e.key)){e.preventDefault();toss(e.key==='ArrowRight'?1:-1)}});
function more(i){const w=W[i],m=$('#more');$('#mbg').src=`img/w-${w.k}.webp`;$('#mr').src=`img/r-${w.k}.webp`;$('#mt').textContent=w.n;$('#mm').textContent=w.m;$('#mw').href=link(w.t);$('#mk').innerHTML=`${w.n}<br>Wealth`;
 deck.innerHTML=w.tips.slice(0,3).map((t,n)=>`<div class="tc"><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join('');cards=[...deck.children];ord=[0,1,2];dg=null;m.hidden=false;lay();app.removeAttribute('data-rv');
 clearTimeout(nud);deck.classList.add('deal');if(calm)deck.classList.remove('deal');else{const A=(e,k,o)=>e.animate(k,{easing:ease,fill:'backwards',...o});m.style.transformOrigin=`${from[0]}px ${from[1]}px`;m.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],{duration:420,easing:ease});
  A($('#mbg'),[{transform:'scale(1.28)'},{transform:'scale(1.02)'}],{duration:1900});A($('#mr'),[{opacity:0,transform:'translateY(18%) scale(.55) rotate(-16deg)'},{opacity:1,transform:'none'}],{duration:1150,delay:120});A($('#mt'),[{opacity:0,transform:'translateY(-40%)'},{opacity:1,transform:'none'}],{duration:950,delay:330});A($('#mm'),[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:850,delay:470});
  // The three cards are dealt one after another, the last one on top
  const end=cards.map(c=>c.style.transform);cards.forEach((c,n)=>A(c,[{opacity:0,transform:`translateY(${dims.h*.42}px) rotate(${[5,-7,8][n]}deg)`},{opacity:1,transform:`translateY(${dims.h*.2}px) rotate(${[3,-4,5][n]}deg)`,offset:.3},{opacity:1,transform:end[n]==='none'?'translateY(0px) rotate(0deg)':end[n]}],{duration:820,delay:640+(2-n)*110}));
  A($('#mw'),[{opacity:0,transform:'translateY(46px) scale(.96)'},{opacity:1,transform:'none'}],{duration:850,delay:400});A($('#tl'),[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:700,delay:620});
  // One small nudge shows that the cards can be swiped. It never runs when someone has already touched them.
  nud=setTimeout(()=>{deck.classList.remove('deal');if(!m.hidden&&!dg)cards[ord[0]].animate([{transform:'translateX(0px) rotate(0deg)'},{transform:`translateX(${-24*dims.u}px) rotate(-2.2deg)`,offset:.45},{transform:'translateX(0px) rotate(0deg)'}],{duration:820,easing:'ease-in-out'})},2100)}
 $('#mx').focus({preventScroll:true})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-more]');if(!b)return;const a=app.getBoundingClientRect(),r=b.getBoundingClientRect();from=[r.left-a.left+r.width/2,r.top-a.top+r.height/2];more(+b.dataset.more)});
// The whole web can be tapped: the nearest wealth opens, even when the tap is on its colour or its dot
$('#chart').addEventListener('click',e=>{if(e.target.closest('[data-more]'))return;const r=$('#chart').getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;if(Math.hypot(x,y)>172*dims.u)return;const a=app.getBoundingClientRect();from=[e.clientX-a.left,e.clientY-a.top];more((Math.round(Math.atan2(x,-y)/(TAU/6))+6)%6)});
$('#mx').onclick=async()=>{const m=$('#more');clearTimeout(nud);if(!calm)await m.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.95)'}],{duration:220,easing:'ease-in'}).finished;m.hidden=true;app.toggleAttribute('data-rv',TEST)};
// Six cards: everyone sees all six, with their own score when they have one
function six(){const known=st.a.every(x=>x!=null),s=scores();$('[data-s=six] h1').textContent=known?'Your six wealths':'The six wealths';$('#sl6').textContent='Tap any one to know more.';$('#sq').hidden=known;
 $('#six').innerHTML=W.map((w,i)=>`<button class="tile z${s[i]>=8?2:s[i]>=5?1:0}" data-more="${i}"><img class="bg" src="img/w-${w.k}.webp" alt=""><img class="rr" src="img/r-${w.k}.webp" alt=""><p>${w.n}<b>${known?num(s[i]):''}</b></p></button>`).join('');
 if(calm)return;$$('.tile').forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],{duration:700,delay:90+i*65,easing:ease,fill:'backwards'}))}
let sixFrom='done';const toSix=()=>{sixFrom=st.s;go('six')};$('#dk').onclick=$('#rk').onclick=toSix;$('#sb').onclick=()=>{go(sixFrom);if(sixFrom==='result'){st.r=1;page()}};

/* ---------- Review menu ---------- */
const css=c=>'#'+c.map(x=>Math.round(Math.min(1,x)*255).toString(16).padStart(2,'0')).join(''),chip=k=>k==='rotate'?'conic-gradient(#f6527a,#ffa829,#1fc487,#04a3e6,#a342ff,#f6527a)':k==='shift'?'linear-gradient(90deg,#04a3e6,#a342ff,#fa7a14)':`linear-gradient(135deg,${css(PAL[k][0])},${css(PAL[k][1])} 45%,${css(PAL[k][2])} 75%,${css(PAL[k][3])})`;
const OPT=[['open','Opening',[['threads','Threads of light'],['silk','Silk circle'],['glass','Liquid ring']]],['look','Style',[['glass','1 Liquid glass'],['ink','2 Ink in water']]],['colour','Colours',[['rotate','New colour every question'],['sunrise','Original'],['shift','Changes with the answer'],['ocean','Ocean'],['aurora','Aurora'],['rose','Rose'],['gold','Gold'],['violet','Violet'],['pearl','Pearl']]],['chart','Chart',[['spider','Spider'],['petals','Petals']]],['score','Scores',[['points','7.5/10'],['grades','A+, A, B, C']]]];
const JUMP=[['intro','Opening'],['title','Title'],['details','Details'],['q','Questions'],['last','Last question'],['result','Sample result'],['join','Community'],['six','Six cards']];
function menu(){$('#opts').innerHTML=`<h3>Go to</h3><div class="g">${JUMP.map(([v,l])=>`<button data-j="${v}">${l}</button>`).join('')}</div>`+OPT.map(([k,t,o])=>`<h3>${t}</h3><div class="g">${o.map(([v,l])=>`<button data-o="${k}" data-v="${v}" class="${st.o[k]===v?'on':''}">${k==='colour'?`<i style="background:${chip(v)}"></i>`:''}${l}</button>`).join('')}</div>`).join('')}
function sample(){fake=true;const c=[0,0,0,0,0,0];st.a=Q.map(q=>q[0]<0?3:SAMPLE[q[0]][c[q[0]]++])}
$('#rv').onclick=()=>{menu();$('#sheet').hidden=!$('#sheet').hidden};
$('#opts').onclick=async e=>{const b=e.target.closest('button');if(!b)return;const{o,v,j}=b.dataset;
 if(o){st.o[o]=v;if(o==='look'){$('#sheet').hidden=true;await look(v);const s=['intro','title'].includes(st.s)?'details':st.s,r=st.r;go(s);if(s==='result'){st.r=r;page()}}else if(o==='open')go('intro');else if(o==='colour'){if(!$('section.on .slot')){st.q=0;go('q')}}else{if(st.a.every(x=>x==null))sample();const r=o==='chart'?0:st.s==='result'?st.r:1;if(st.s!=='result')go('result');st.r=r;showR()}$('#sheet').hidden=true}
 if(j){if(j==='result'||j==='six'){sample();st.tt=0}if(j==='last'){sample();st.q=Q.length-1;st.a[st.q]=null;st.taught=true;go('q');$('#sheet').hidden=true;return}if(j==='q'){st.taught=false;$('#sheet').hidden=true;return begin()}go(j)}};
document.addEventListener('pointerdown',e=>{if(!$('#sheet').hidden&&!e.target.closest('#sheet,#rv'))$('#sheet').hidden=true});

/* ---------- Start ---------- */
if(WHATSAPP)$('#wa').href=WHATSAPP;$('#dl').textContent=TRIAL?'This is a test version. Your details are not saved or sent yet.':'Your details and answers are saved for the GYF Pune team.';
new ResizeObserver(size).observe(app);
const hot=window.claude?.hot,F=['nm','em','ph','ag'];hot?.snapshot?.(()=>({v:7,s:st.s,q:st.q,a:st.a,o:st.o,t:st.taught,f:Object.fromEntries(F.map(i=>[i,$('#'+i).value])),c:$('#ok').checked}));
async function start(d){d=d||{};if(d.o&&d.v===7)Object.assign(st.o,d.o);if(d.f)for(const i in d.f)if($('#'+i))$('#'+i).value=d.f[i];if(d.c!=null)$('#ok').checked=d.c;if(d.a?.length===Q.length){st.a=d.a;st.q=d.q|0;st.taught=!!d.t}app.dataset.at='intro';app.dataset.look='glass';
 await load();if(st.o.look!=='glass')await look(st.o.look);const h=location.hash.slice(1),to=d.s||(['title','details','q','result','join','done','six'].includes(h)?h:'intro');if(to!=='intro')$('#load').classList.add('off');loadOn=false;await wait(calm||to==='intro'?0:350);if(to==='title')await Promise.race([titleReady,wait(12000)]);go(to);last=performance.now();requestAnimationFrame(frame);window.__ready=1}
hot?.ready?hot.ready(start):start(hot?.data);
window.__wc={look,go,st,more,page,showR,sample,get stage(){return stage},get orb(){return orb},menu:k=>{st.o.open=k},hold:x=>{HOLD=x}};
