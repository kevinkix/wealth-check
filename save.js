// Saves each person's test as one row in the database (Supabase, table wealth_check_responses).
// The same small record goes out at the start, at the end and when they tap the WhatsApp button, and it always updates the same row.
// The site can only send a row. It cannot read anything back.
import {SAVE} from './content.js?v=2612291434';
const live=location.hostname==='kevinkix.github.io'&&/^https:\/\//.test(SAVE);
export const SAVING=live||!!window.__saveTo;
const URL_=window.__saveTo||SAVE,SRC=/[?&]test/.test(location.search)?'Test':'People';
const id=()=>Date.now().toString(36)+'-'+[...crypto.getRandomValues(new Uint8Array(6))].map(b=>b.toString(36).padStart(2,'0')).join('');
let rec=null,sending=false,again=false,tries=0,timer=0,sentN=0;
const post=body=>fetch(URL_,{method:'POST',body,keepalive:true}).then(r=>r.json()).then(j=>{if(!j.ok)throw 0});
function send(){if(!rec)return;if(sending){again=true;return}sending=true;clearTimeout(timer);const n=rec.n,mine=rec;
 post(JSON.stringify(rec)).then(()=>{sending=false;tries=0;if(mine===rec)sentN=n;if(again){again=false;send()}}).catch(()=>{sending=false;again=false;if(++tries<9)timer=setTimeout(send,Math.min(20000,900*2**tries)*(.7+Math.random()*.6))})}
addEventListener('online',()=>{if(rec&&sentN<rec.n){tries=0;send()}});
// what: {status, person, answers, secs, qsecs, scores, from, wa}
export function save(what){if(!SAVING)return;
 if(!rec||(rec.status==='Finished'&&what.status&&what.status!=='Finished')||(rec.phone&&what.phone&&rec.phone!==what.phone&&rec.email!==what.email))rec={id:id(),n:0,src:SRC,wa:false,status:'Details only'};
 // Which button opened the join page: Title, End, or both. The WhatsApp tap remembers the way they came
 const {from,...rest}=what;Object.assign(rec,rest);if(from){rec.at=from;rec.join=!rec.join||rec.join===from?from:'Title and End'}if(what.wa)rec.waFrom??=rec.at;rec.n++;send()}
// If they close the page in between, keep how far they got
export function leaving(what){if(!SAVING||!rec||rec.status!=='Started')return;const k=JSON.stringify(what);if(k===leaving.k)return;leaving.k=k;Object.assign(rec,what);rec.n++;try{if(navigator.sendBeacon(URL_,JSON.stringify(rec)))sentN=rec.n}catch{}}
