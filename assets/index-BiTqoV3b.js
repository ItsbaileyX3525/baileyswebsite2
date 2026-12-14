import"./style-D2j323L9.js";var e=Object.defineProperty,t=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r},n=(e,t,n)=>e+(t-e)*n,r=180,i=360,a=.1,o=document.getElementById(`container-mover-swipe`),s=document.getElementById(`container-mover-slide`);function c(e,t){return e=Math.ceil(e),t=Math.floor(t),Math.floor(Math.random()*(t-e+1))+e}async function l(e,t,n=`left`,r=1){return new Promise((o,c)=>{e||c();let l=NaN,u=e.parentElement;switch(n){case`left`:s.style.left=`${t}px`;break;case`right`:s.style.right=`${t}px`;break;case`top`:s.style.top=`${t}px`;break;case`bottom`:s.style.bottom=`${t}px`}s.appendChild(e),e.classList.add(`flex`),e.classList.remove(`hidden`),e.classList.remove(`opacity-0`);let d=performance.now();function f(t){let c=Math.min(Math.max((t-d)/1e3,0),a);d=t;let p=i*r*c;n===`left`&&(s.style.left=`${Math.min(parseFloat(s.style.left||`0`)+p,0)}px`,parseFloat(s.style.left)>=0)?(cancelAnimationFrame(l),console.log(`on screen`),u.appendChild(e),o()):l=requestAnimationFrame(f)}isNaN(l)||cancelAnimationFrame(l),l=requestAnimationFrame(f)})}async function u(e,t=`left`,n,r=1){return new Promise((s,c)=>{e||c();let l=NaN,u=e.parentElement;o.appendChild(e);let d=performance.now();function f(c){let p=Math.min(Math.max((c-d)/1e3,0),a);d=c;let m=i*r*p;switch(t){case`left`:if(o.style.left=`${parseFloat(o.style.left||`0`)-m}px`,parseFloat(o.style.left||`0`)<n){cancelAnimationFrame(l),e.classList.remove(`flex`),e.classList.add(`hidden`),u.appendChild(e),o.style.left=`0px`,s();return}break;case`right`:if(o.style.left=`${parseFloat(o.style.left||`0`)+m}px`,parseFloat(o.style.left||`0`)>n){cancelAnimationFrame(l),e.classList.remove(`flex`),e.classList.add(`hidden`),u.appendChild(e),s();return}break;case`top`:console.log(`Going up out`);break;case`bottom`:console.log(`Going down out`);return}l=requestAnimationFrame(f)}isNaN(l)||cancelAnimationFrame(l),l=requestAnimationFrame(f)})}async function d(e,t,i=.15){return new Promise(o=>{let s=parseFloat(getComputedStyle(e).opacity)||0;t>0&&getComputedStyle(e).display===`none`&&(e.classList.remove(`hidden`),e.classList.add(`flex`),s=0);let c=NaN,l=performance.now();function u(d){let f=Math.min(Math.max((d-l)/1e3,0),a);l=d;let p=1-(1-i)**(f*r);s=n(s,t,p),Math.abs(t-s)<.005?(s=t,e.style.opacity=s.toString(),s===0&&(e.style.display=`none`),cancelAnimationFrame(c),o()):(e.style.opacity=s.toString(),c=requestAnimationFrame(u))}isNaN(c)||cancelAnimationFrame(c),c=requestAnimationFrame(u)})}var f=null,p=null,m=`loading-screen-style`,h=`
#loading-screen {
  position: fixed; inset: 0; z-index: 100;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 28px;
  background: radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%);
  color: #fff; font-family: "Fredoka", sans-serif;
  opacity: 1; transition: opacity 0.5s ease;
}
#loading-screen.hide { opacity: 0; pointer-events: none; }
#loading-screen .spinner {
  width: 56px; height: 56px;
  background: linear-gradient(to bottom, #fbbf24, #f97316 55%, #ea580c);
  border: 4px solid #171717; box-shadow: 0 6px 0 #171717;
  animation: loading-spin 1.1s cubic-bezier(.6,0,.4,1) infinite;
}
#loading-screen p {
  margin: 0; font-size: 2.2rem; font-weight: 700; letter-spacing: 0.05em;
  -webkit-text-stroke: 2px #171717; paint-order: stroke fill; text-shadow: 0 3px 0 #1a0b00;
}
#loading-screen p::after { content: ""; display: inline-block; width: 1.5em; text-align: left; animation: loading-dots 1.2s steps(4) infinite; }
@keyframes loading-spin { 0% { transform: rotate(0) skewX(-12deg); } 100% { transform: rotate(360deg) skewX(-12deg); } }
@keyframes loading-dots { 0% { content: ""; } 25% { content: "."; } 50% { content: ".."; } 75% { content: "..."; } }
`;function g(e=`Loading world`){if(!document.getElementById(m)){let e=document.createElement(`style`);e.id=m,e.textContent=h,document.head.appendChild(e)}f||(f=document.createElement(`div`),f.id=`loading-screen`,f.innerHTML=`<div class="spinner"></div><p></p>`,p=f.querySelector(`p`),document.body.appendChild(f)),f.classList.remove(`hide`),_(e)}function _(e){p&&(p.textContent=e)}function v(){return new Promise(e=>{let t=f;if(!t)return e();f=null,p=null,t.classList.add(`hide`),setTimeout(()=>{t.remove(),e()},500)})}var y=document.getElementById(`master-volume`);console.log(`settings loaded!`),y.addEventListener(`input`,()=>{document.dispatchEvent(new CustomEvent(`masterVolUpdated`,{detail:{newVol:y.value}})),y.value.toString()});var b=new TextEncoder,x=new TextDecoder,S=`Trystero`,C=`trystero`,w=(e,t)=>`${C}:${e}:v${t}`,T=Symbol.for(`${C}.socketInitialFailure`),E=Symbol.for(`${C}.slot`),D=e=>Error(`${S}: ${e}`),O=e=>{throw D(e)},k=JSON.stringify,A=e=>{try{return JSON.parse(e)}catch{throw D(`failed to parse JSON (${e.length} bytes)`)}},j=e=>b.encode(e),M=(e,t)=>b.encodeInto(e,t),N=e=>{let t=0;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);r<128?t+=1:r<2048?t+=2:r>=55296&&r<=56319&&n+1<e.length&&(e.charCodeAt(n+1)&64512)==56320?(t+=4,n++):t+=3}return t},P=e=>x.decode(e),F={alphabet:`base64url`,omitPadding:!0},I={alphabet:`base64url`},L=Uint8Array.prototype.toBase64,ee=Uint8Array.fromBase64,te=typeof L==`function`?e=>L.call(e,F):e=>{let t=``;for(let n=0;n<e.byteLength;n++)t+=String.fromCharCode(e[n]);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/g,``)},R=typeof ee==`function`?e=>ee(e,I):e=>{let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=atob(t+`=`.repeat((4-t.length%4)%4)),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return r},ne=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`,re=/^[A-Za-z0-9_-]+$/,z=e=>{let t=0n;for(let n of e)t=t<<8n|BigInt(n);return t},ie=(e,t)=>{if(e.byteLength!==t.byteLength)return!1;for(let n=0;n<e.byteLength;n++)if(e[n]!==t[n])return!1;return!0},B=e=>{let t=j(e),n=2166136261;for(let e=0;e<t.byteLength;e++)n=Math.imul(n^t[e],16777619);return n^=n>>>16,n=Math.imul(n,2246822507),n^=n>>>13,n=Math.imul(n,3266489909),(n^n>>>16)>>>0},ae=(e=4096)=>{let t=new Map;return{get size(){return t.size},get:e=>{if(!t.has(e))return;let n=t.get(e);return t.delete(e),t.set(e,n),n},has:e=>t.has(e),set:(n,r)=>{if(t.has(n))t.delete(n);else if(t.size>=e){let e=t.keys().next().value;e!==void 0&&t.delete(e)}t.set(n,r)},delete:e=>t.delete(e),clear:()=>t.clear(),keys:()=>[...t.keys()],entries:()=>[...t.entries()]}},oe=()=>{},se=(e,t)=>console.error(`${S} ${e} error:`,t),ce=(e,t)=>{let n=new Set,r=0,i=(t,n)=>{try{let r=t(...n);r&&typeof r.then==`function`&&Promise.resolve(r).catch(t=>se(e,t))}catch(t){se(e,t)}};return[(a,o,s)=>{if(typeof a!=`function`)throw D(`${e.endsWith(`handler`)?e:`${e} handler`} must be a function`);let c=o?.signal;if(c?.aborted)return oe;let l=!!o?.once,u=c?new AbortController:null,d,f=()=>{switch(d.phase){case`closed`:return;case`replaying`:{let e=d.abortCleanup;d={phase:`closed`},e?.abort();return}case`live`:{let{entry:e,abortCleanup:r}=d;d={phase:`closed`},r?.abort(),n.delete(e)&&n.size===0&&t?.(!1);return}default:O(d)}},p=[(...e)=>{d.phase===`live`&&(l&&f(),i(a,e))},f],m=()=>{switch(d.phase){case`replaying`:{if(d.epoch!==r){f();return}let e=n.size===0;d={phase:`live`,entry:p,abortCleanup:d.abortCleanup},n.add(p),e&&t?.(!0);return}case`live`:case`closed`:return;default:O(d)}};if(d={phase:`replaying`,epoch:r,abortCleanup:u},u&&c&&c.addEventListener(`abort`,f,{once:!0,signal:u.signal}),o?.replay&&s){let e=()=>d;for(let t of s()){let n=e();if(n.phase!==`replaying`||n.epoch!==r){f();break}l&&f(),i(a,t)}}return m(),f},(...e)=>{for(let t of Array.from(n))t[0](...e)},()=>{r++;for(let e of Array.from(n))e[1]()},()=>n.size>0]},le=(e,t)=>{let n=null;return[(r,i)=>{if(typeof r!=`function`)throw D(`${e} handler must be a function`);let a=i?.signal;if(a?.aborted)return oe;if(n)throw D(`${e} handler already registered; unsubscribe first`);let o=!!i?.once,s=a?new AbortController:null,c=!0,l=()=>{c&&(c=!1,s?.abort(),n?.[1]===l&&(n=null,t?.(null)))},u=((...e)=>{if(c)return o&&l(),r(...e)});return n=[u,l],s&&a&&a.addEventListener(`abort`,l,{once:!0,signal:s.signal}),t?.(u),l},()=>n?.[0]??null,()=>n?.[1]()]},ue=(e,t)=>{for(let n of t){let t=e[n];Object.defineProperty(e,n,{get:()=>t,set:()=>{throw TypeError(`${S}: ${n} is a method; call ${n}(handler), which returns an unsubscribe function`)},enumerable:!0,configurable:!0})}return e},de=`__${C}Auth`,fe=(e,t)=>e<t?-1:+(e>t),pe=e=>console.warn(`${S}: ${e}`),me=e=>pe(`no peer with id ${e} found`),he=()=>pe(`roles({selfAsAdmin: true}) with an ephemeral identity orphans the room on close; use identity: 'local' or an imported UserIdentity`),ge=(e,t)=>console.error(`${S} ${e} error:`,t),_e=e=>ge(`action handler`,e),V=`peer disconnected`,ve=D(V),ye=`peer banned`,be=D(ye),H=(e,t)=>({code:`banned`,message:e?`${ye}: ${e}`:ye,...e===void 0?{}:{reason:e},...t?{peerId:t}:{}}),xe=D(`peer left room`),U=D(`room left`),W=`room full`,Se=D(W),Ce=`operation aborted`,we=`insufficient authority`,Te=D(`invalid ECDSA P-256 public key`),Ee=e=>D(`${e} must be a positive safe integer`),De=e=>D(`${e} requires roles() in joinRoom config`),Oe=De(`self-certifying room ID`),ke=e=>D(`action type "${e}" cannot be redefined`),Ae=e=>`invalid action ${e}`,G=e=>`no active peer with id ${e}`,je=e=>D(`${e} is required`),{floor:Me}=Math,Ne=(e,t)=>Array(e).fill(void 0).map(t),Pe=248,Fe=e=>{if(e<=0)return``;let t=new Uint8Array(Math.ceil(e*1.15)+4),n=``;for(;n.length<e;){crypto.getRandomValues(t);for(let r=0;r<t.byteLength&&n.length<e;r++){let e=t[r];e<Pe&&(n+=ne[e%62])}}return n},Ie=Promise.all.bind(Promise),Le=typeof window<`u`,Re=Object.entries,ze=Object.fromEntries,Be=Object.keys,Ve=Object.values,K=()=>{},He=`candidate`,Ue=e=>(e!=null&&clearTimeout(e),null),We=e=>{e?.unref?.()},Ge=(e,t)=>e instanceof Error&&e.message?e.message:typeof e==`string`&&e?e:k(e??t),Ke=(e,t)=>e instanceof Error?e:D(Ge(e,t)),qe=(...e)=>k(e),Je=(e,t)=>{let n=[...e],r=(Math.trunc(t)||1)>>>0,i=()=>{r=r+1831565813>>>0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},a=n.length;for(;a;){let e=Me(i()*a--),t=n[a];n[a]=n[e],n[e]=t}return n},Ye=(e,t=2**53-1)=>B(e)%t,Xe=new WeakSet,Ze=e=>(Xe.add(e),e),Qe=e=>Ze(D(e)),$e=RegExp(`^[0-9A-Za-z]{22}$`),et=RegExp(`^(.+)~([0-9A-Za-z]{22})$`),tt=e=>{let t=et.exec(e);return t?.[1]&&t[2]?[t[1],t[2]]:[e,null]},nt=(e,t)=>`${tt(e)[0]}~${t}`,rt=e=>{if(typeof Blob<`u`&&e instanceof Blob)return[2,e];if(e instanceof ArrayBuffer||ArrayBuffer.isView(e))return[2,e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)];let t=typeof e==`string`;return[+!t,j(t?e:k(e))]},it=(e,t)=>e.some(({urls:e})=>[e].flat().some(e=>t.test(e))),at=e=>!(!e||typeof e!=`object`||Array.isArray(e)),ot=e=>typeof e==`string`&&e.length>0,st=e=>typeof e==`number`&&Number.isSafeInteger(e)&&e>0,ct=e=>typeof e==`string`&&e.length>=64&&e.length<=128,lt=e=>at(e)&&e.v===1&&ot(e.certId)&&ot(e.issuerPubKey)&&ot(e.subUserId)&&ot(e.appId)&&ot(e.roomId)&&Array.isArray(e.roles)&&e.roles.length>0&&e.roles.every(ot)&&st(e.seq)&&st(e.iat)&&ct(e.sig),ut=(e,t,n=3e4)=>{let r=ae(e);return[e=>{let i=Date.now(),a=r.get(e);return(!a||i-a[1]>n)&&(a=[0,i],r.set(e,a)),++a[0]>=t},e=>{r.delete(e)},e=>{let i=r.get(e);return!!(i&&Date.now()-i[1]<=n&&i[0]>=t)}]},dt=2,ft=1500,pt=15e3,mt=32,ht=1e4,gt=e=>e===void 0||typeof e==`string`&&e.length<=512,_t=(e,t)=>{let n=(2166136261^t)>>>0;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619)>>>0;return n},vt=e=>e.phase===`in-flight`||e.phase===`completed`,yt=({fanout:e=dt,pullTimeoutMs:t=ft,periodicIntervalMs:n=pt,maxPages:r=mt,canSync:i=()=>!0,getDirectPeers:a,isPeerSendable:o,sendPull:s})=>{let c=crypto.getRandomValues(new Uint32Array(1))[0],l=new Map,u=`active`,d=0,f=()=>{let e=0;for(let t of l.values())t.phase===`completed`&&e++;return e},p=()=>{let e=0;for(let t of l.values())vt(t)&&e++;return e},m=()=>{for(let e of l.values())if(e.phase===`in-flight`)return!0;return!1},h=e=>{let t=l.get(e);if(t)switch(t.phase){case`in-flight`:Ue(t.timer),l.delete(e);return;case`completed`:case`cooldown`:l.delete(e);return;default:O(t)}},g=(e,t)=>{let n=l.get(e);return n?.phase===`cooldown`?t>=n.until?(l.delete(e),!1):!0:!1},_=(e=!0)=>{let t=Date.now();return a().filter(n=>o(n)&&(!e||!g(n,t))).map(e=>[e,_t(e,c)]).sort((e,t)=>e[1]-t[1]||fe(e[0],t[0])).map(([e])=>e)},v=(t,n)=>{let r=l.get(t);u!==`closed`&&r?.phase===`in-flight`&&r.pullId===n&&(Ue(r.timer),o(t)?l.set(t,{phase:`cooldown`,until:Date.now()+ht}):l.delete(t),f()<e&&x())},y=(e,n)=>{let r=setTimeout(()=>v(e,n),t);return We(r),r},b=(e,t,n=0,a=!1)=>{if(u===`closed`||!i()||n>=r||!o(e))return h(e),!1;let c=l.get(e);c?.phase===`in-flight`&&Ue(c.timer);let d=Symbol(),f=y(e,d);return l.set(e,{phase:`in-flight`,pullId:d,timer:f,pages:n+1,staleDigest:a}),Promise.resolve().then(()=>s(e,t)).catch(()=>v(e,d)),!0},x=()=>{if(u===`closed`||!i())return;let t=p();for(let n of _()){if(t>=e)break;!l.has(n)&&b(n)&&t++}},S=(e,t=!1)=>{if(u===`closed`||!i())return;let n=l.get(e);if(!n)b(e);else switch(n.phase){case`in-flight`:t&&!n.staleDigest&&l.set(e,{...n,staleDigest:!0});return;case`completed`:t&&b(e);return;case`cooldown`:b(e);return;default:O(n)}},C=(e,t)=>{let n=l.get(e);u!==`closed`&&n?.phase===`in-flight`&&(t&&n.pages<r?b(e,t,n.pages,n.staleDigest):(Ue(n.timer),n.staleDigest?(l.delete(e),b(e)):l.set(e,{phase:`completed`})))},w=(e,t=!1)=>{if(u===`closed`)return;let n=l.get(e);n?.phase===`in-flight`?n.staleDigest||l.set(e,{...n,staleDigest:!0}):l.delete(e),t&&S(e,!0),x()},T=t=>{h(t),u!==`closed`&&f()<e&&x()},E=()=>{u===`active`&&a().length!==0&&(u=`repull-queued`,queueMicrotask(()=>{if(u===`repull-queued`&&(u=`active`,i())){for(let[e,t]of l)switch(t.phase){case`completed`:l.delete(e);break;case`in-flight`:t.staleDigest||l.set(e,{...t,staleDigest:!0});break;case`cooldown`:break;default:O(t)}x()}}))},D=n>0?setInterval(()=>{if(u===`closed`||!i()||m())return;let e=_();if(e.length===0&&(e=_(!1)),e.length===0)return;let t=e[d++%e.length];b(t)},n):void 0;return We(D),{pullPeer:S,onSyncPage:C,onPeerJoined:w,onPeerDisconnected:T,scheduleRepull:E,isPullInFlight:e=>l.get(e)?.phase===`in-flight`,destroy:()=>{u=`closed`,D!==void 0&&clearInterval(D);for(let e of l.values())e.phase===`in-flight`&&Ue(e.timer);l.clear()}}},bt={name:`ECDSA`,namedCurve:`P-256`},xt={name:`ECDSA`,hash:`SHA-256`},St=`AES-GCM`,Ct=12,wt=`HMAC`,Tt=6e5,Et=new Uint8Array(32),Dt=j(w(`room-aes`,3)),Ot=j(w(`room-hmac`,3)),kt=ae(4096),At=ae(64),jt=115792089210356248762697446949407573529996955224135760342422259061068512044369n,Mt=jt>>1n,Nt=e=>{if(e.byteLength!==64)return e;let t=z(e.subarray(32,64));if(t<=Mt)return e;let n=e.slice(),r=jt-t;for(let e=63;e>=32;e--)n[e]=Number(r&255n),r>>=8n;return n},Pt=e=>{if(e.byteLength!==64)return!1;let t=z(e.subarray(0,32)),n=z(e.subarray(32,64));return t>0n&&t<jt&&n>0n&&n<=Mt},Ft=async e=>new Uint8Array(await crypto.subtle.digest(`SHA-256`,typeof e==`string`?j(e):e)),It=async(e,t)=>Nt(new Uint8Array(await crypto.subtle.sign(xt,e,t))),Lt=(e,t,n)=>crypto.subtle.verify(xt,e,t,n),Rt=async e=>{let t=kt.get(e);if(t!==void 0)return t;let n=te(await Ft(e));return kt.set(e,n),n},zt=(e,t,n)=>{let r=k([e,t,n]),i=At.get(r);if(i)return i;let a=(async()=>{let[r,i]=await Promise.all([crypto.subtle.importKey(`raw`,j(e),`PBKDF2`,!1,[`deriveBits`]),Ft(k([w(`pbkdf2-master`,3),t,n]))]),a=new Uint8Array(await crypto.subtle.deriveBits({name:`PBKDF2`,salt:i,iterations:Tt,hash:`SHA-256`},r,256));try{let e=await crypto.subtle.importKey(`raw`,a,`HKDF`,!1,[`deriveKey`]),[t,n]=await Promise.all([crypto.subtle.deriveKey({name:`HKDF`,hash:`SHA-256`,salt:Et,info:Dt},e,{name:St,length:256},!1,[`encrypt`,`decrypt`]),crypto.subtle.deriveKey({name:`HKDF`,hash:`SHA-256`,salt:Et,info:Ot},e,{name:wt,hash:`SHA-256`,length:256},!1,[`sign`,`verify`])]);return{aesKey:t,hmacKey:n}}finally{a.fill(0)}})();return a.catch(()=>{At.delete(r)}),At.set(r,a),a},Bt=async(e,t,n)=>{if(!e){let e=await Ft(k([w(`room-aes`,3),t,n]));return crypto.subtle.importKey(`raw`,e,{name:St},!1,[`encrypt`,`decrypt`])}return(await zt(e,t,n)).aesKey},Vt=(e,t)=>t===void 0?{name:St,iv:e}:{name:St,iv:e,additionalData:j(t)},Ht=async(e,t,n)=>{let r=crypto.getRandomValues(new Uint8Array(Ct)),i=new Uint8Array(await crypto.subtle.encrypt(Vt(r,n),await e,j(t))),a=new Uint8Array(Ct+i.byteLength);return a.set(r,0),a.set(i,Ct),te(a)},Ut=async(e,t,n)=>{if(typeof t!=`string`||!re.test(t))throw D(`invalid ciphertext`);let r=R(t);if(r.byteLength<28||te(r)!==t)throw D(`invalid ciphertext`);return P(await crypto.subtle.decrypt(Vt(r.subarray(0,Ct),n),await e,r.subarray(Ct)))},Wt=`${C}:user_identity:v1:`,Gt=`${C}_identity_v1`,Kt=`identities`,qt=e=>D(`IndexedDB ${e} failed`),Jt=j(w(`idb-key-probe`,1)),Yt=e=>({userId:e.userId,signPubJwk:e.signPubJwk,sign:t=>It(e.privateKey,t)}),Xt=()=>new Promise((e,t)=>{let n=indexedDB.open(Gt,1);n.onupgradeneeded=()=>{let e=n.result;e.objectStoreNames.contains(Kt)||e.createObjectStore(Kt)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error??qt(`open`))}),Zt=(e,t)=>new Promise((n,r)=>{let i=e.transaction(Kt,`readonly`).objectStore(Kt).get(t);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error??qt(`get`))}),Qt=(e,t,n)=>new Promise((r,i)=>{let a=e.transaction(Kt,`readwrite`),o,s=e=>{switch(o.phase){case`pending`:case`staged`:o={phase:`staged`,value:e};return;case`done`:return;default:O(o)}},c=e=>{switch(o.phase){case`pending`:case`staged`:o={phase:`done`},i(e instanceof Error?e:a.error??qt(n));return;case`done`:return;default:O(o)}};o={phase:`pending`},a.oncomplete=()=>{switch(o.phase){case`staged`:{let{value:e}=o;o={phase:`done`},r(e);return}case`pending`:o={phase:`done`},i(qt(n));return;case`done`:return;default:O(o)}},a.onabort=()=>c(a.error),a.onerror=e=>c(e?.target?.error??a.error);try{t(a.objectStore(Kt),s)}catch(e){c(e)}}),$t=(e,t,n)=>Qt(e,(e,r)=>{r(n),e.put(n,t)},`put`),en=(e,t,n)=>Qt(e,(e,r)=>{let i=e.get(t);i.onsuccess=()=>{let a=i.result;a===void 0?(r([n,!1]),e.add(n,t)):r([a,!0])}},`add`),tn=async(e,t,n)=>{if(!e||typeof e!=`object`||!e.userId||!e.signPubJwk||!e.privateKey||!await t(e.userId,e.signPubJwk))return!1;try{return await n(await It(e.privateKey,Jt),Jt,e.signPubJwk)}catch{return!1}},nn=async(e,t)=>{let n=`${Wt}${e}`,r=async()=>{let e=await Xt();try{return await t(e)}finally{e.close()}},i=typeof navigator<`u`?navigator.locks:void 0;return typeof i?.request==`function`?i.request(n,r):r()},rn=(e,t,n,r)=>nn(e,async i=>{let a=async a=>await tn(a,n,r)?a:$t(i,e,await t()),o=await Zt(i,e);if(o!==void 0)return Yt(await a(o));let[s,c]=await en(i,e,await t());return Yt(c?await a(s):s)}),an=62n,on=4096,sn=2097152,cn=8192,ln=j(w(`identity-self-test`,1)),un=D(`invalid custom user identity; userId does not match signPubJwk`),dn=D(`invalid custom user identity; use "local", "none", loader, or importUserIdentity()`),fn=D(`invalid custom user identity signature; sign() must return a valid 64-byte IEEE P1363 ECDSA P-256 SHA-256 signature`),pn=(e,t)=>{let n=an**BigInt(t),r=z(e)%n,i=``;for(let e=0;e<t;e++)i=ne[Number(r%an)]+i,r/=an;return i},mn=e=>{let t,n;if(typeof e==`string`){if(e.length!==87||e[43]!==`.`)return null;t=e.slice(0,43),n=e.slice(44)}else{if(!e||typeof e!=`object`||e.d!==void 0||e.kty&&e.kty!==`EC`||e.crv&&e.crv!==`P-256`||typeof e.x!=`string`||typeof e.y!=`string`||!e.x||!e.y)return null;t=e.x,n=e.y}try{let e=R(t),r=R(n);if(e.byteLength!==32||r.byteLength!==32||te(e)!==t||te(r)!==n)return null;let i=new Uint8Array(65);return i[0]=4,i.set(e,1),i.set(r,33),i}catch{return null}},hn=(e=``,t=``,n=`P-256`,r=`EC`)=>({crv:n,kty:r,x:e,y:t}),gn=e=>{if(typeof e==`object`&&e){let t=bn.get(e);if(t)return t.compactPub}return mn(e)?typeof e==`string`?e:`${e.x}.${e.y}`:null},_n=e=>{let t=gn(e);if(!t)throw Te;return t},vn=e=>typeof e==`string`&&mn(e)?hn(e.slice(0,43),e.slice(44)):null,yn=ae(),bn=new WeakMap,xn=new Map,Sn=e=>{if(typeof e==`object`&&e){let t=bn.get(e);if(t)return t}let t=gn(e);return t?yn.get(t):void 0},Cn=(e,t)=>{if(typeof e==`object`&&e){let t=bn.get(e);if(t)return Promise.resolve(t)}let n=mn(e);if(!n)return Promise.resolve(null);let r=typeof e==`string`?e.slice(0,43):e.x,i=typeof e==`string`?e.slice(44):e.y,a=`${r}.${i}`,o=yn.get(a);if(o)return Promise.resolve(o);let s=xn.get(a);if(s)return s;let c=(async()=>{try{let[e,o,s]=await Promise.all([t?Promise.resolve(t):crypto.subtle.importKey(`raw`,n,bt,!1,[`verify`]),Ft(`${w(`pid`,1)}:${a}`),Ft(`${w(`uid`,1)}:${a}`)]),c=Object.freeze(hn(r,i)),l={compactPub:a,cleanJwk:c,verifyKey:e,peerId:pn(o,20),userId:pn(s,22)};return bn.set(c,l),yn.set(a,l),l}catch{return null}finally{xn.delete(a)}})();return xn.set(a,c),c},wn=e=>typeof e==`string`&&$e.test(e),Tn=(()=>{let e=new Map,t=0;return{get:t=>{let n=e.get(t);return n!==void 0&&(e.delete(t),e.set(t,n)),n},set:(n,r)=>{let i=e.get(n);for(i!==void 0&&(t-=i.byteLength,e.delete(n));e.size>=cn||e.size>0&&t+r.byteLength>sn;){let n=e.keys().next().value;if(n===void 0)break;let r=e.get(n);r&&(t-=r.byteLength),e.delete(n)}e.set(n,r),t+=r.byteLength}}})(),En=new Map,Dn=(e,t,n)=>{if(!e||e.byteLength!==64)return!1;let r=Sn(n);if(r&&t.byteLength<=on){let n=Tn.get(`${r.compactPub}:${te(e)}`);if(n)return ie(n,t)}return On(e,t,n,r)},On=async(e,t,n,r)=>{let i=r??await Cn(n);if(!i)return!1;if(t.byteLength>on){if(!Pt(e))return!1;try{return await Lt(i.verifyKey,e,t)}catch{return!1}}let a=`${i.compactPub}:${te(e)}`,o=Tn.get(a);if(o)return ie(o,t);if(!Pt(e))return!1;let s=En.get(a);if(s&&ie(s[0],t))return s[1];let c=t.slice(),l=Lt(i.verifyKey,e,c).then(e=>e?(Tn.set(a,c),En.get(a)?.[1]===l&&En.delete(a),!0):(En.get(a)?.[1]===l&&En.delete(a),!1),()=>(En.get(a)?.[1]===l&&En.delete(a),!1));return En.set(a,[c,l]),l},kn=(e,t,n)=>{let r=Sn(t);return r?r[n]===e:Cn(t).then(t=>!!(t&&t[n]===e))},An=(e,t)=>!!(e&&typeof e==`string`)&&kn(e,t,`peerId`),jn=(e,t)=>wn(e)&&kn(e,t,`userId`),Mn=async e=>{let t=await crypto.subtle.generateKey(bt,e,[`sign`,`verify`]),n=await crypto.subtle.exportKey(`jwk`,e?t.privateKey:t.publicKey),r=await Cn(hn(n.x,n.y),t.publicKey);if(!r)throw Te;return[t,n,r]},Nn=`__default__`,Pn=8,Fn=e=>e||Nn,In=new Map,Ln=ae(),Rn=ae(),zn=e=>{let t=In.get(e);return t||(t={epoch:0,inFlightLoad:null,opTail:Promise.resolve()},In.set(e,t)),t},Bn=(e,t)=>{let n=e.opTail.catch(K).then(t);return e.opTail=n.catch(K),n},Vn=0,Hn=()=>`c${++Vn}`,Un=(e,t=``,n=zn(e).epoch)=>`${t}\0${n}\0${e}`,Wn=()=>Mn(!1).then(([e,,t])=>({peerId:t.peerId,signPrivateKey:e.privateKey,signPublicKey:e.publicKey,signPubJwk:t.cleanJwk,sign:t=>It(e.privateKey,t)})),Gn=(e,t)=>{let n=Un(Fn(e),t),r=Ln.get(n);if(r)return r;let i=Wn();return i.catch(()=>{Ln.get(n)===i&&Ln.delete(n)}),Ln.set(n,i),i},Kn=new WeakMap,qn=new WeakSet,Jn=async()=>{let[e,,t]=await Mn(!1);return{userId:t.userId,signPubJwk:t.cleanJwk,privateKey:e.privateKey}},Yn=()=>Jn().then(e=>{let t=Yt(e);return qn.add(t),t}),Xn=e=>!!(e&&typeof e==`object`&&typeof e.userId==`string`&&wn(e.userId)&&e.signPubJwk&&mn(e.signPubJwk)&&typeof e.sign==`function`),Zn=(e,t,n=e.signPubJwk)=>{let r=qn.has(e),i={userId:e.userId,signPubJwk:n,sign:r?e.sign:async t=>Nt(new Uint8Array(await e.sign(t))),persistence:t},a=Kn.get(e);return a!==void 0&&Kn.set(i,a),r&&qn.add(i),i},Qn=async e=>{if(!Xn(e))throw dn;let t=await Cn(e.signPubJwk);if(!t||t.userId!==e.userId)throw un;if(!qn.has(e)){let n;try{n=new Uint8Array(await e.sign(ln.slice()))}catch(e){throw D(`custom user identity sign() failed startup check: ${e instanceof Error?e.message:String(e)}`)}let r=Nt(n);if(r.byteLength!==64||!await Lt(t.verifyKey,r,ln))throw fn}return Zn(e,e.persistence??`custom`,t.cleanJwk)},$n=()=>{try{return typeof globalThis<`u`&&`indexedDB`in globalThis&&!!globalThis.indexedDB}catch{return!1}},er=e=>e===`none`||(e===void 0||e===`local`)&&!$n(),tr=e=>{let t=e?.identity;if(t!==void 0&&t!==`none`&&t!==`local`&&typeof t!=`function`){if(Xn(t)){let e=Sn(t.signPubJwk);if(e&&e.userId!==t.userId)throw un}else throw dn}},nr=(e,t=``,n=zn(e).epoch)=>{let r=Un(e,t,n),i=Rn.get(r);if(i)return i;let a=Yn().then(e=>Zn(e,`none`));return a.catch(()=>{Rn.get(r)===a&&Rn.delete(r)}),Rn.set(r,a),a},rr=D(`identity epoch superseded by clearUserIdentity`),ir=(e,t,n)=>{let r=Bn(t,async()=>{if(t.epoch!==n)throw rr;let r=await rn(e,Jn,jn,Dn);return qn.add(r),Zn(r,`local`)}).finally(()=>{t.inFlightLoad?.promise===r&&(t.inFlightLoad=null)});return t.inFlightLoad={epoch:n,promise:r},r},ar=async(e,t,n,r)=>{let i=n?.identity;if(typeof i==`function`)return Qn(await i({appId:e,roomId:t}));if(i!==void 0&&i!==`none`&&i!==`local`)return Qn(i);let a=Fn(e),o=zn(a);if((i===`none`||i===`local`?i:$n()?`local`:`none`)===`none`)return nr(a,r,o.epoch);if(!$n())return pe(`IndexedDB unavailable; falling back to identity: 'none'`),nr(a,r,o.epoch);for(let e=0;e<Pn;e++){let e=o.epoch,t=o.inFlightLoad?.epoch===e?o.inFlightLoad.promise:ir(a,o,e);try{let n=await t;if(o.epoch===e)return n}catch{if(o.epoch!==e)continue;return pe(`IndexedDB unavailable; falling back to identity: 'none'`),nr(a,r,e)}}return nr(a,r,o.epoch)},or=[0,0],sr=6e4,cr=1e4,lr=5e3,ur=64,dr=(e,t,n=1)=>k([w(e,n),...t]),fr=e=>Array.isArray(e)&&e.length===2&&st(e[0])&&typeof e[1]==`number`&&Number.isSafeInteger(e[1])&&e[1]>=0,pr=(e,t)=>e[0]-t[0]||e[1]-t[1],mr=async(e,t)=>{let n=j(t);return te(typeof e==`function`?Nt(await e(n)):await It(e,n))},hr=(e,t,n)=>{try{let r=Dn(R(n),j(t),e);return typeof r==`boolean`?r:r.catch(()=>!1)}catch{return!1}},gr=(e,t=1/0)=>{let n=new Set,r=(e,t)=>{if(t>ur)return null;if(e===null||typeof e==`boolean`)return String(e);if(typeof e==`number`)return Number.isFinite(e)?k(e):null;if(typeof e==`string`)return k(e);if(typeof e!=`object`)return null;let i=e;if(n.has(i))return null;let a=Array.isArray(i);if(!a){let e=Object.getPrototypeOf(i);if(e!==Object.prototype&&e!==null)return null}n.add(i);try{if(a){let e=[];for(let n=0;n<i.length;n++){let a=r(i[n],t+1);if(a===null)return null;e.push(a)}return`[${e.join(`,`)}]`}let e=i,n=Be(e).sort(),o=[];for(let i=0;i<n.length;i++){let a=n[i],s=e[a];if(s===void 0)continue;let c=r(s,t+1);if(c===null)return null;o.push(`${k(a)}:${c}`)}return`{${o.join(`,`)}}`}finally{n.delete(i)}},i=r(e,0);if(i===null)return 0;let a=N(i);return a>t?1:[i,a]},_r=e=>{let t=gr(e);if(!Array.isArray(t))throw D(`value must be valid finite JSON`);return t[0]},vr=(e=0)=>{let t=e,n=0;return{peek:()=>t,observe:(e,r=lr)=>{let i=Math.min(e,Date.now()+r);i>t&&(t=i,n=0)},next:(e=0)=>{let r=Date.now(),i=Math.max(r,t+1,e),a=r+lr;return i<=a?t=i:a>t&&(t=a),n=0,i},nextHlc:(e,r=or,i=cr)=>{let a=Date.now(),o=Math.max(a,t,r[0]);if(o>a+i)throw D(`state clock skew exceeded for "${e}"`);let s=o>t&&o>r[0]?0:Math.max(o===t?n:-1,o===r[0]?r[1]:-1)+1,c=a+lr;return o<=c?(t=o,n=s):c>t&&(t=c,n=0),[o,s]}}},yr=(e,t,n=512)=>{let r=ae(n);return{consume:(n,i=1)=>{let a=Date.now(),o=r.get(n);if(!o)return t<i?!1:(r.set(n,[t-i,a]),!0);let s=Math.max(0,a-o[1])/1e3;return s>0&&(o[0]=Math.min(t,o[0]+s*e),o[1]=a),o[0]<i?!1:(o[0]-=i,!0)},delete:e=>{r.delete(e)},clear:()=>{r.clear()}}},{min:br}=Math,xr=3333,Sr=6e4,Cr=D(`relay socket closed`),wr=ae(256),Tr=e=>e.phase===`connecting`||e.phase===`open`,Er=e=>e.phase===`backoff-wait`||e.phase===`parked-offline`,Dr=new Set,Or=new WeakMap,kr=e=>!!e.isClosed,Ar=`auto`,jr=!1,Mr=null,Nr=(e,t,n,r=!1)=>e.relayConfig?.urls||(r?Je(t,Ye(e.appId)):t).slice(0,e.relayConfig?.redundancy??n),Pr=()=>{jr=!0,Dr.forEach(e=>e[0]())},Fr=()=>{jr=!1,wr.clear(),Dr.forEach(e=>e[1]())},Ir=()=>{if(Mr||typeof addEventListener!=`function`)return;let e=new AbortController,{signal:t}=e;addEventListener(`online`,Fr,{signal:t}),addEventListener(`offline`,Pr,{signal:t}),typeof document<`u`&&typeof document.addEventListener==`function`&&document.addEventListener(`visibilitychange`,()=>{!jr&&document.visibilityState===`visible`&&Fr()},{signal:t}),Mr=()=>e.abort()},Lr=e=>{e.onopen=e.onclose=e.onmessage=null,e.close()},Rr=(e,t,n)=>{let r={url:e,isClosed:!1,send:K},i=new Set,a={phase:`parked-offline`,didOpen:!1},o=e=>{i.forEach(t=>t(e)),i.clear()},s=()=>{let{promise:e,resolve:t,reject:n}=Promise.withResolvers();return e.catch(K),Object.defineProperty(e,T,{value:()=>a.phase===`open`||a.phase===`closed`||jr?Promise.resolve(null):a.phase===`backoff-wait`&&a.attemptFailure?Promise.resolve(a.attemptFailure):new Promise(e=>{i.add(e)}),enumerable:!1,configurable:!0}),{promise:e,resolve:t,reject:n}},c=s();r.ready=c.promise;let l=()=>{c=s(),r.ready=c.promise};Ar===`auto`&&Ir();let u=e=>e.phase===`open`||e.didOpen,d=()=>{switch(a.phase){case`closed`:case`connecting`:case`open`:return;case`backoff-wait`:if(clearTimeout(a.timer),jr){a={phase:`parked-offline`,didOpen:a.didOpen};return}break;case`parked-offline`:if(jr)return;break;default:O(a)}let i=a.didOpen,s=new WebSocket(e);r.socket=s,r.url=s.url??e,a={phase:`connecting`,socket:s,didOpen:i},s.onclose=()=>{if(!Tr(a)||a.socket!==s)return;let t=a.phase===`open`,n=u(a);if(r.send=K,t&&l(),jr){a={phase:`parked-offline`,didOpen:n},t||o(null);return}let i=t?null:D(`failed to connect to relay ${r.url}`);i&&o(i);let c=wr.get(e)??xr;wr.set(e,c);let f=setTimeout(d,Math.random()*c);wr.set(e,br(c*2,Sr)),a={phase:`backoff-wait`,didOpen:n,timer:f,attemptFailure:i}},s.onmessage=e=>{try{t(String(e.data))}catch{}},s.onopen=()=>{if(a.phase!==`connecting`||a.socket!==s)return;let t=a.didOpen;a={phase:`open`,socket:s},o(null),c.resolve(r),wr.set(e,xr),t&&n?.()},r.send=e=>{s.readyState===1&&s.send(e)}},f=[()=>{switch(a.phase){case`closed`:case`parked-offline`:return;case`backoff-wait`:clearTimeout(a.timer),a={phase:`parked-offline`,didOpen:a.didOpen},o(null);return;case`connecting`:case`open`:{let e=a.phase===`open`,t=u(a),n=a.socket;r.send=K,a={phase:`parked-offline`,didOpen:t},e&&l(),o(null),Lr(n);return}default:O(a)}},()=>{a.phase!==`closed`&&(wr.set(e,xr),Er(a)&&d())}];return Dr.add(f),Or.set(r,()=>{!jr&&Er(a)&&f[1]()}),r.close=()=>{if(a.phase===`closed`)return;let t=a;switch(r.isClosed=!0,r.send=K,a={phase:`closed`},o(null),c.reject(Cr),Dr.delete(f),Or.delete(r),wr.delete(e),t.phase){case`parked-offline`:break;case`backoff-wait`:clearTimeout(t.timer);break;case`connecting`:case`open`:Lr(t.socket);break;default:O(t)}},jr||d(),r},zr=()=>{let e=new WeakMap;return{forRelay:t=>{let n=e.get(t);return n||(n=Object.create(null),e.set(t,n)),n}}},Br=new WeakMap,Vr=e=>{if(e&&typeof e==`object`){let t=Br.get(e);t&&(Br.delete(e),t())}},Hr=(e,t,n)=>{let r=new Map,i=new WeakMap,a=new WeakMap,o=new WeakSet,s=n??kr,c=e=>{let t=i.get(e);t!==void 0&&r.get(t)===e&&r.delete(t)};return{register:(e,t)=>{let n=r.get(e);return n&&s(n)&&(c(n),a.delete(n),n=void 0),n?Or.get(n)?.():(n=t(),r.set(e,n),i.set(n,e)),n},lease:(e,n)=>{Or.get(e)?.(),a.set(e,(a.get(e)??0)+1);let r=Promise.resolve(n).then(e=>e);r.catch(K);let i=n[T];typeof i==`function`&&Object.defineProperty(r,T,{value:i,enumerable:!1,configurable:!0});let l=!1;return Br.set(r,()=>{if(l)return;l=!0;let n=a.get(e);!n||n<=0||(n>1?a.set(e,n-1):(a.delete(e),c(e),!o.has(e)&&!s(e)&&(o.add(e),t?.(e))))}),r},evict:c,getSockets:()=>ze([...r.entries()].flatMap(([t,n])=>{let r=s(n)?void 0:e(n);return r?[[t,r]]:[]}))}},Ur=16384,Wr=65536,Gr=17408,Kr=1e4,qr=12e4,Jr=0,Yr=1,Xr=2,Zr=3,Qr=4,$r=5,ei=64,ti=36,ni=48,ri=6,ii=14,ai=Ur-ii,oi=Wr-ii,si=256*1024**2,ci=1024**2,li=1024,ui=64,di=128,fi=8,pi=32,mi=`payload exceeds receiver size limit`,hi=Ae(`payload`),gi=0,_i=1,vi=2,yi={pending:{waiting:!0,reserved:!1,active:!1,admitted:!1},deciding:{waiting:!0,reserved:!1,active:!1,admitted:!1},queued:{waiting:!0,reserved:!1,active:!1,admitted:!0},accepted:{waiting:!1,reserved:!0,active:!0,admitted:!0},receiving:{waiting:!1,reserved:!0,active:!0,admitted:!0},buffered:{waiting:!1,reserved:!0,active:!1,admitted:!0},closed:{waiting:!1,reserved:!1,active:!1,admitted:!1}},bi=e=>e.phase===`failed`||e.phase===`done`,xi=(e,t)=>{let n=Object.assign(D(t),{kind:e});return e===`aborted`&&(n.name=`AbortError`),n},Si=e=>{if(e?.aborted)throw xi(`aborted`,Ce)},Ci=e=>new DataView(e.buffer,e.byteOffset,e.byteLength),wi=(e,t,n=ri)=>{let r=new Uint8Array(n);return r[0]=3,r[1]=e,Ci(r).setUint32(2,t),r},Ti=(e,t,n)=>{let r=()=>{let i=qr-(Date.now()-e());if(i>0){let e=setTimeout(r,i);We(e),n(e)}else t()},i=setTimeout(r,qr);return We(i),i},Ei=e=>P(e.subarray(2,34)).replaceAll(`\0`,``),Di=(e,t)=>{let n;try{n=e()}catch{return t(!1)}return typeof n==`boolean`?t(n):Promise.resolve(n).then(e=>t(e===!0),()=>t(!1))},Oi=(e,t,n)=>t===vi?n?e.slice():e:t===_i?A(P(e)):P(e),ki=(e,t,n,r)=>{try{e.onProgress(t,n,r)}catch(e){ge(`progress handler`,e)}},Ai=(e,t,n,r)=>{ki(e,1,n,r);try{e.receiver?.(t,n,r)}catch(e){_e(e)}},ji=({resolveTransport:e,getPeerIds:t,canReceiveFromPeer:n,onPeerError:r,broadcastInline:i,checkAborted:a=Si,onUnknownType:o,maxReceiveBytes:s=si})=>{if(!Number.isSafeInteger(s)||s<=0)throw Ee(`maxReceiveBytes`);let c=new Map,l=new Map,u=new Map,d=new Map,f=new Map,p=new Map,m=new Set,h=new Map,g=new WeakSet,_=null,v=0,y=0,b=0,x=0,S=!1,C=!1,w=()=>xi(`disconnected`,V),T=Ae(`frame`),E=e=>e.state.phase!==`closed`,F=e=>Math.min(s,e?.maxPayloadBytes??s),I=()=>{S&&(C=!0)},L=(t,n,i=!0)=>{let a=e(t,!0);a&&!g.has(a)&&(g.add(a),pe(`${n}; disconnecting peer ${t}`),r(t,i?Qe(n):D(n)))},ee=(e,t,n,r,i=``)=>{if(!t||!t.isOpen)return;let a=j(i).subarray(0,200),o=wi(r,n,ri+a.length);o.set(a,ri);try{if(t.bufferedAmount>ci)throw D(`control send buffer is full`);t.sendFrame(o,n)}catch{L(e,`unable to send action control`,!1)}},te=(t,n,r,i=``)=>{ee(t,e(t,!0),n,r,i)},R=(e,t,n,r)=>{n?.[3](t),l.get(e.type)?.onReject?.(e.peerId,e.metadata,t),r!==void 0&&te(e.peerId,r,Qr,t)},ne=e=>{for(let t of Array.from(m))t.message.peerId===e&&(m.delete(t),m.add(t))},re=e=>{b--;let t=(h.get(e)??1)-1;t>0?h.set(e,t):h.delete(e)},z=(e,t)=>{let n=yi[e.state.phase],r=yi[t.phase],{peerId:i,size:a}=e.message,o=f.get(i);n.reserved!==r.reserved&&(x+=r.reserved?a:-a,r.reserved||I()),n.waiting!==r.waiting&&(r.waiting?m.add(e):m.delete(e)),n.active!==r.active&&o&&(r.active?o.activeBulk=e:o.activeBulk===e&&(o.activeBulk=null,ne(i))),e.state=t,t.phase===`buffered`&&I()},ie=e=>{if(e.state.phase===`closed`)return!1;let{peerId:t}=e.message,n=f.get(t);e.unbindScopeAbort?.(),e.unbindScopeAbort=null,e.timer=Ue(e.timer);let r=e.controller;if(e.controller=null,e.kind===`inline`){e.state={phase:`closed`};let t=n?.inlineQueues.get(e.queueKey);if(t){let r=t.indexOf(e);r>=0&&t.splice(r,1),t.length||n.inlineQueues.delete(e.queueKey)}}else n?.bulkTransfers.delete(e.transferId),z(e,{phase:`closed`});return n&&(n.pendingCount--,y--,n.pendingCount||f.delete(t)),r?.abort(),!0},B=(e,t)=>{ie(e)&&R(e.message,t,e.scope,e.kind===`bulk`?e.transferId:void 0)},ae=e=>{if(e.state.phase!==`pending`)return null;let{peerId:t}=e.message;if(b>=di||(h.get(t)??0)>=fi)return B(e,`too many pending receive decisions`),null;let n=new AbortController;return e.controller=n,b++,h.set(t,(h.get(t)??0)+1),e.kind===`inline`?e.state={phase:`deciding`,data:e.state.data}:z(e,{phase:`deciding`}),n},oe=e=>{if(e.kind===`inline`)switch(e.state.phase){case`pending`:case`deciding`:return e.state={phase:`ready`,data:e.state.data},!0;case`ready`:return!0;case`closed`:return!1;default:return O(e.state)}switch(e.state.phase){case`pending`:case`deciding`:return z(e,{phase:`queued`}),!0;case`queued`:case`accepted`:case`receiving`:case`buffered`:return!0;case`closed`:return!1;default:return O(e.state)}},se=e=>{if(e.state.phase!==`queued`)return;let t=f.get(e.message.peerId);!t||t.activeBulk!==null||x+e.message.size>s||(e.lastSeenAt=Date.now(),z(e,{phase:`accepted`}),te(e.message.peerId,e.transferId,Zr))},ce=e=>{switch(e.state.phase){case`receiving`:return e.state;case`accepted`:{let t=e.message.size;try{let n={phase:`receiving`,data:new Uint8Array(t),seenChunks:new Uint8Array(Math.ceil(Math.ceil(t/e.chunkSize)/8)),offset:0};return z(e,n),n}catch{return B(e,`unable to allocate receive buffer`),_e(),null}}case`pending`:case`deciding`:case`queued`:case`buffered`:case`closed`:return null;default:return O(e.state)}},le=e=>{if(e.state.phase!==`receiving`)return;let{data:t}=e.state;z(e,{phase:`buffered`,data:t})},ue=e=>e.kind===`inline`?e.state.phase===`ready`:yi[e.state.phase].admitted,de=(e,t)=>{if(e.state.phase!==`pending`)return ue(e);if(e.message.size>F(t))return B(e,mi),!1;let n=e.scope?e.scope[2]:t.receiveGate;if(!n)return t.receiver?oe(e):!1;let r=ae(e);if(!r)return!1;let{peerId:i}=e.message,a=!1,o=Di(()=>n({byteLength:e.message.size,peerId:i,signal:r.signal,...e.message.metadata===void 0?{}:{metadata:e.message.metadata}}),t=>(a||(a=!0,re(i)),e.state.phase===`deciding`?t?oe(e):(B(e,`payload rejected by receiver`),!1):!1));return typeof o==`boolean`?o:(o.then(()=>_e()),!1)},fe=(e,t,n,r)=>{let i;try{i=Oi(n,e.message.format,r)}catch{ie(e),L(e.message.peerId,hi);return}ie(e),Ai(t,i,e.message.peerId,e.message.metadata)},me=e=>{let t=l.get(e.message.type);if(t&&(e.state.phase!==`pending`||de(e,t))&&e.state.phase===`ready`){if(t.receiver)fe(e,t,e.state.data,!0);else if(!e.scope){let{data:t}=e.state,{lastSeenAt:n,message:r}=e;ie(e),be(r,t,!0,!0,n)}}},he=e=>{let t=l.get(e.message.type);if(t)switch(e.state.phase){case`pending`:de(e,t)&&t.receiver&&se(e);return;case`queued`:t.receiver&&se(e);return;case`buffered`:t.receiver&&fe(e,t,e.state.data,!1);return;case`deciding`:case`accepted`:case`receiving`:case`closed`:return;default:O(e.state)}},ge=(e,t)=>{let n=f.get(e)?.inlineQueues.get(t);for(;n?.[0];){let e=n[0];if(me(e),E(e))break}},_e=()=>{if(S)C=!0;else{S=!0;try{do{C=!1;for(let e of m)he(e);for(let[e,t]of f){for(let e of t.bulkTransfers.values())e.state.phase===`buffered`&&he(e);for(let n of t.inlineQueues.keys())ge(e,n)}}while(C)}finally{S=!1,C=!1}}},ve=()=>{_||(_=setTimeout(ye,Kr),We(_))},ye=()=>{_=Ue(_);let e=Date.now(),t=!1;for(let[n,r]of p){for(let[n,i]of r){for(;i.length>0&&e-i[0].receivedAt>1e4;)i.shift();i.length===0?r.delete(n):t=!0}r.size===0&&p.delete(n)}t&&ve()},be=(e,t,n=!1,r=!1,i=Date.now())=>{let a=Date.now(),o=p.get(e.peerId);o||(o=new Map,p.set(e.peerId,o));let s=o.get(e.type);for(s||(s=[],o.set(e.type,s));s.length>0&&a-s[0].receivedAt>1e4;)s.shift();s.length>=pi&&s.shift(),s.push({admitted:n,message:e,data:r?t:t.slice(),receivedAt:i}),ve()},H=(e,t)=>({message:e,scope:t,unbindScopeAbort:null,controller:null,lastSeenAt:Date.now(),timer:null}),xe=e=>{E(e)&&!e.timer&&(e.timer=Ti(()=>e.lastSeenAt,()=>{B(e,`action transfer timed out`),_e()},t=>{E(e)?e.timer=t:clearTimeout(t)}))},U=(e,t=!1)=>{let{peerId:n}=e.message,r=f.get(n);if(y>=li||(r?.pendingCount??0)>=ui)return R(e.message,`too many pending transfers`,e.scope,e.kind===`bulk`?e.transferId:void 0),!1;if(r||(r={bulkTransfers:new Map,inlineQueues:new Map,activeBulk:null,pendingCount:0},f.set(n,r)),r.pendingCount++,y++,e.kind===`inline`){let t=r.inlineQueues.get(e.queueKey)??[];t.push(e),r.inlineQueues.set(e.queueKey,t)}else r.bulkTransfers.set(e.transferId,e),z(e,{phase:`pending`});if(t||xe(e),e.scope){let t=e.scope[1],n=()=>{B(e,`receive cancelled`),_e()};if(t.aborted)return n(),!1;let r=new AbortController;t.addEventListener(`abort`,n,{once:!0,signal:r.signal}),e.unbindScopeAbort=()=>r.abort()}return!0},W=(e,t)=>{let n=()=>!!(t.receiver||t.receiveGate);if(!n())return;let r=Date.now();for(let i of Array.from(p.keys())){if(!n())break;for(;n();){let n=p.get(i),a=n?.get(e);if(!a||a.length===0){n&&(n.delete(e),n.size===0&&p.delete(i));break}if(r-a[0].receivedAt>1e4){a.shift();continue}if(a[0].admitted&&!t.receiver)break;let o=a.shift();if(a.length===0&&(n.delete(e),n.size===0&&p.delete(i)),o.message.size>F(t))R(o.message,mi);else if(o.admitted||t.receiver&&!t.receiveGate&&!f.get(i)?.inlineQueues.has(e)){let r;try{r=Oi(o.data,o.message.format,!1)}catch{n&&(n.delete(e),n.size===0&&p.delete(i)),L(i,hi);break}Ai(t,r,i,o.message.metadata)}else{let t={...H(o.message),kind:`inline`,queueKey:e,state:{phase:`pending`,data:o.data}};U(t,!0)&&(ge(i,e),xe(t))}}}},Se=(e,t)=>{let n=l.get(e.type);if(!n)return t!==void 0&&te(e.peerId,t,Qr,`unregistered action`),null;let r=n.receiveScope?.(e.peerId,e.metadata);return r===null||r?.[1].aborted?(t!==void 0&&te(e.peerId,t,Qr,`unexpected response`),null):e.size>F(n)?(R(e,mi,r,t),null):[n,r]},Ce=e=>{for(let t of u.get(e)?.values()??[])t.fail(w());u.delete(e),d.delete(e),p.delete(e);let t=f.get(e);if(t){for(let e of Array.from(t.bulkTransfers.values()))ie(e);for(let e of Array.from(t.inlineQueues.values()))e.slice().forEach(e=>{ie(e)})}_e()},we=(e,t)=>new Promise((n,r)=>{let i=()=>{try{a(t)}catch(e){r(e)}};if(t.aborted){i();return}let o=new AbortController;t.addEventListener(`abort`,i,{once:!0,signal:o.signal}),e.then(n,r).finally(()=>{o.abort()})}),Te=async(e,t,n,r,i,o,s,c,l)=>{n();let u=s??e.waitForDrain(r);if(u!==!0){if(!await u)throw a(r),xi(`disconnected`,`data channel stopped draining`);n()}c?.();try{e.sendFrame(t,i,o)}catch{let e=w();throw l?.(e),e}},De=async(e,t,n,r,i,o,s,c,l)=>{let{promise:d,resolve:f,reject:p}=Promise.withResolvers();d.catch(K);let m=u.get(e)??new Map;if(m.has(r))throw D(`action transfer id in use`);u.set(e,m);let h=(e,t=!1,n)=>{if(bi(g))return;let r=!0;g.phase===`offering`?(r=g.sent,clearTimeout(g.timer),g={phase:`failed`,error:e,fromReceiver:t,didSendOffer:n??r},p(e)):g={phase:`failed`,error:e,fromReceiver:t,didSendOffer:n??r}},g={phase:`offering`,sent:!1,timer:Ti(()=>g.phase===`offering`?g.lastSeen:0,()=>h(xi(`timeout`,`action offer timed out`)),e=>{g.phase===`offering`?g.timer=e:clearTimeout(e)}),lastSeen:Date.now()},_=()=>g,v=()=>{if(g.phase===`failed`)throw g.error;try{if(a(l),!t.isOpen)throw w()}catch(e){throw h(e),e}};m.set(r,{accept:()=>g.phase===`offering`&&g.sent?(clearTimeout(g.timer),g={phase:`streaming`},f(),!0):!1,fail:(e,t=!1)=>{h(e,t)},touch:()=>{g.phase===`offering`&&(g.lastSeen=Date.now())}});let y=l?new AbortController:null;y&&l&&l.addEventListener(`abort`,()=>{try{a(l)}catch(e){h(e)}},{once:!0,signal:y.signal});try{let a=(t.maxBulkFrameBytes??16384)>=Wr,u=a?oi:ai,f=n;a&&(f=n.slice(),f[1]|=ei),await Te(t,f,v,l,r,!0,void 0,()=>{g.phase===`offering`&&(g.sent=!0)},e=>{h(e,!1,!1)}),await d;for(let n=0;n<o;n+=u){v();let a=Math.min(u,o-n),d=wi(Xr,r,ii+a);Ci(d).setFloat64(ri,n),d.set(i instanceof Uint8Array?i.subarray(n,n+a):new Uint8Array(await i.slice(n,n+a).arrayBuffer()),ii),await Te(t,d,v,l,r),m.forEach(e=>e.touch()),c?.((n+a)/o,e,s)}v(),_().phase===`streaming`&&(g={phase:`done`})}catch(n){h(n);let i=_();throw i.phase===`failed`&&i.didSendOffer&&!i.fromReceiver&&t.isOpen&&t.bufferedAmount<=ci&&ee(e,t,r,$r),i.phase===`failed`?i.error:n}finally{let t=_();t.phase===`offering`&&clearTimeout(t.timer),y?.abort(),m.delete(r),!m.size&&u.get(e)===m&&u.delete(e)}},Oe=(e,t,n,r)=>{if(t.length<ri||(n===Zr||n===$r)&&t.length!==ri||n===Qr&&t.length>206){L(e,Ae(`control`));return}let i=r.getUint32(2);if(n===Zr){let t=u.get(e);t?.get(i)?.accept()&&t.forEach(e=>e.touch());return}if(n===Qr){u.get(e)?.get(i)?.fail(xi(`rejected`,P(t.subarray(ri))),!0);return}if(n===$r){let t=f.get(e)?.bulkTransfers.get(i);t&&(ie(t),t.scope?.[3](`response cancelled by sender`)),_e();return}let a=t.length>=ii?r.getFloat64(ri):NaN,o=t.subarray(ii),s=f.get(e)?.bulkTransfers.get(i);if(!s)return;let c=s.message.size,d=s.chunkSize;if(!yi[s.state.phase].active||!Number.isSafeInteger(a)||a<0||a>=c||a%d!==0||!o.length||o.length!==Math.min(d,c-a)){L(e,Ae(`chunk`));return}let p=ce(s);if(!p)return;let h=a/d,g=h>>>3,_=1<<(h&7);if((p.seenChunks[g]&_)!==0){L(e,Ae(`chunk`));return}p.seenChunks[g]|=_,p.data.set(o,a),p.offset+=o.length;let v=Date.now();s.lastSeenAt=v;for(let e of m)e.state.phase===`queued`&&l.get(e.message.type)?.receiver&&(e.lastSeenAt=v);if(p.offset===c){let e=l.get(s.message.type);e?.receiver?fe(s,e,p.data,!1):le(s),_e()}else{let t=l.get(s.message.type);t&&ki(t,p.offset/c,e,s.message.metadata)}};return{makeWireAction:(n,r={})=>{let o=!!r.sendToPending,s=!!r.receiveWhilePending,{maxPayloadBytes:u,receiveScope:f}=r,p=c.get(n);if(p){if(p.sendToPending!==o||p.receiveWhilePending!==s||p.maxPayloadBytes!==u||p.receiveScope!==f)throw ke(n);return p.action}let m=j(n);if(!n||n.includes(`\0`)||m.length>32)throw D(`action type must be 1–32 non-null UTF-8 bytes`);let h={...u===void 0?{}:{maxPayloadBytes:u},...f?{receiveScope:f}:{},receiver:null,receiveGate:null,onReject:null,onProgress:K};l.set(n,h);let g={onMessage:e=>{h.receiver=e,W(n,h),_e()},onReceive:e=>{h.receiveGate=e,e&&W(n,h),_e()},onReject:e=>{h.onReject=e},onProgress:e=>{h.onProgress=e},send:async(n,r,s,c,l)=>{if(a(l),n===void 0)throw D(`action data cannot be undefined`);let[u,f]=rt(n),p=f instanceof Uint8Array?f.byteLength:f.size,h=s===void 0?``:k(s),g=s===void 0?0:N(h);if(g>16336)throw D(`action metadata is too large`);let _=ti+g+p<=Ur,y=_?0:v++>>>0,b=_?ti:ni,x=new Uint8Array(b+g+(_?p:0));x[0]=3,x[1]=(_?Jr:Yr)|u<<4,x.set(m,2);let S=Ci(x);S.setUint16(34,g),_||(S.setUint32(36,y),S.setFloat64(40,p)),g>0&&M(h,x.subarray(b,b+g)),_&&x.set(f instanceof Uint8Array?f:new Uint8Array(await f.arrayBuffer()),b+g);let C=r!=null;if(!C&&_&&!o&&i){let e=i(x,e=>c?.(1,e,s),l);if(typeof e==`boolean`?e:await e)return}let T=C?[r].flat():t(o),E=[...new Set(T)];if(C&&E.length===0)throw xi(`disconnected`,`target peer list must not be empty`);let O=[];for(let t of E){let n=e(t,o);if(!n||!n.isOpen){if(C)throw xi(`disconnected`,G(t))}else O.push([t,n])}let A=[],j=e=>{e.catch(K),A.push(e)};for(let[e,t]of O)if(_){a(l);let n=d.get(e),r=n?void 0:t.waitForDrain(l);if(r===!0){try{t.sendFrame(x)}catch{throw w()}c?.(1,e,s);continue}let i=(async()=>{await n,await Te(t,x,()=>{if(a(l),!t.isOpen)throw w()},l,void 0,void 0,r),c?.(1,e,s)})(),o=i.catch(K).finally(()=>{d.get(e)===o&&d.delete(e)});d.set(e,o),j(n&&l?we(i,l):i)}else j(De(e,t,x,y,f,p,s,c,l));A.length>0&&await Ie(A)}};return c.set(n,{sendToPending:o,receiveWhilePending:s,maxPayloadBytes:u,receiveScope:f,action:g}),g},handleData:(e,t)=>{if(t.byteLength<2||t.byteLength>65536){L(e,T);return}let r=new Uint8Array(t);if(r[0]!==3){L(e,`incompatible action protocol version`);return}let i=r[1]&15,a=r[1]>>>4&3,s=r[1]>>>6,l=Ci(r);if(i>$r||a>vi||s>+(i===Yr)||i>Yr&&a!==gi||i!==Xr&&r.length>16384){L(e,T);return}if(i>=Xr){Oe(e,r,i,l);return}let u=i===Jr?ti:ni;if(r.length<u){L(e,Ae(`header`));return}let d=Ei(r),p=c.get(d);if(!p&&o&&(o(d),p=c.get(d)),!n(e,!!p?.receiveWhilePending))return;let m=l.getUint16(34),h=u+m,g=i===Jr?r.length-h:l.getFloat64(40),_=i===Yr?l.getUint32(36):0;if(!d||h>r.length||!Number.isSafeInteger(g)||g<0||i===Yr&&(g===0||h!==r.length)){L(e,Ae(`proposal`));return}let v;try{m&&(v=A(P(r.subarray(u,h))))}catch{L(e,Ae(`metadata`));return}let y={peerId:e,type:d,format:a,size:g,metadata:v};if(i===Jr){let t=r.subarray(h),n=Se(y);if(!n)return;let[i,o]=n,s=o?`${d}\0${o[0]}`:d,c=!!(o?o[2]:i.receiveGate);if(i.receiver&&!c&&!f.get(e)?.inlineQueues.has(s)){let n;try{n=Oi(t,a,!0)}catch{L(e,hi);return}Ai(i,n,e,v);return}if(!i.receiver&&!c&&!f.get(e)?.inlineQueues.has(s)){be(y,t);return}let l={...H(y,o),kind:`inline`,queueKey:s,state:{phase:`pending`,data:t.slice()}};U(l,!0)&&(ge(e,s),xe(l));return}if(f.get(e)?.bulkTransfers.has(_)){L(e,`duplicate action offer`);return}let b=Se(y,_);if(!b)return;let x={...H(y,b[1]),kind:`bulk`,transferId:_,chunkSize:s===1?oi:ai,state:{phase:`closed`}};U(x)&&_e()},clearPeer:Ce}},Mi=1e4,Ni=(e,t,n=Mi)=>t?.aborted?!1:e.readyState!==`open`||e.bufferedAmount<=(e.bufferedAmountLowThreshold??0)?e.readyState===`open`:new Promise(r=>{let i=!1,a=null,o=new AbortController,s=()=>u(!0),c=()=>u(!1),l=t=>{e[t](`bufferedamountlow`,s),e[t](`close`,c),e[t](`error`,c)},u=e=>{i||(i=!0,l(`removeEventListener`),o.abort(),a=Ue(a),r(e))};a=setTimeout(()=>u(!1),n),We(a),l(`addEventListener`),t?.addEventListener(`abort`,c,{once:!0,signal:o.signal}),e.readyState!==`open`||t?.aborted?u(!1):e.bufferedAmount<=(e.bufferedAmountLowThreshold??0)&&u(!0)}),Pi=(e,t=40,n=150,r)=>{if(e.isDead)return r?.(),K;e.setHandlers({connect:K,data:K,stream:K,close:K,error:K});let i=e.channel;if(!i||i.readyState!==`open`)return e.destroy(),r?.(),K;let a=typeof i.addEventListener==`function`,o,s=()=>{switch(o.phase){case`done`:return;case`grace-hold`:Ue(o.graceTimer),Ue(o.capTimer);break;case`draining`:Ue(o.capTimer);break;default:O(o)}o={phase:`done`},a&&(i.removeEventListener(`bufferedamountlow`,l),i.removeEventListener(`close`,s),i.removeEventListener(`error`,s)),e.destroy(),r?.()},c=()=>i.readyState!==`open`||typeof i.bufferedAmount!=`number`||i.bufferedAmount<=0,l=()=>{o.phase===`draining`&&c()&&s()},u=setTimeout(s,Math.max(t,n));if(We(u),t>0){let e=setTimeout(()=>{o.phase===`grace-hold`&&(o={phase:`draining`,capTimer:o.capTimer},l())},t);We(e),o={phase:`grace-hold`,graceTimer:e,capTimer:u}}else o={phase:`draining`,capTimer:u};if(a){try{i.bufferedAmountLowThreshold=0}catch{}i.addEventListener(`bufferedamountlow`,l),i.addEventListener(`close`,s),i.addEventListener(`error`,s)}return t<=0&&l(),s},Fi=(e,t)=>({get isOpen(){let n=e.channel?.readyState;return(!t||t())&&!e.isDead&&n!==`closing`&&n!==`closed`},get bufferedAmount(){return typeof e.channel?.bufferedAmount==`number`?e.channel.bufferedAmount:0},get maxBulkFrameBytes(){let t=e.connection?.sctp?.maxMessageSize;return typeof t==`number`&&Number.isFinite(t)&&t>=65536?Wr:Ur},sendFrame:t=>{e.sendData(t)},waitForDrain:n=>n?.aborted||t&&!t()||e.isDead?!1:!e.channel||Ni(e.channel,n),close:()=>e.destroy()}),Ii=[`offer`,`answer`,`candidate`],Li=131072,Ri=64,zi=65536,Bi=4096,Vi=256,Hi=6e4,Ui=/^[0-9A-Za-z]{20}$/,Wi=/^[\w.~:!-]{1,64}$/,Gi=(e,t,n)=>`${e}|${t}|${n}`,Ki=(e,t)=>typeof e==`string`&&e.length>0&&e.length<=t&&Wi.test(e),qi=e=>typeof e==`string`&&Ui.test(e),Ji=e=>Ki(e,Ri),Yi=e=>{if(typeof e==`string`){if(e.length>Li)return null;try{let t=A(e);return at(t)?t:null}catch{return null}}return at(e)?e:null},Xi=(e,t)=>typeof e[t]==`string`&&e[t]?e[t]:void 0,Zi=e=>!!(e&&typeof e==`object`&&typeof e.signal==`function`&&typeof e.destroy==`function`&&typeof e.setHandlers==`function`),Qi=e=>{let t=Yi(e);if(!t)return null;let n=typeof e==`string`,r=Ii.some(e=>e in t);return`peerId`in t&&!qi(t.peerId)||(r||t.offerId!==void 0)&&!Ji(t.offerId)||Ii.some(e=>{if(!(e in t))return!1;let n=t[e];return typeof n!=`string`||n===``||n.length>(e===`candidate`?Bi:zi)})||`peer`in t&&(n||t.peer!==void 0&&!Zi(t.peer))?null:[Xi(t,`peerId`)??``,Xi(t,`offer`),Xi(t,`answer`),Xi(t,`candidate`),Xi(t,`offerId`),Zi(t.peer)?t.peer:void 0]},$i=e=>it([...e.turnConfig??[],...e.rtcConfig?.iceServers??[]],/^turns?:/i),ea=e=>e===`closed`||e===`failed`,ta=e=>{let{connection:t,channel:n}=e;return e.isDead||ea(t.connectionState)||ea(t.iceConnectionState)||n?.readyState===`closing`||n?.readyState===`closed`?`stale`:!n||n.readyState!==`open`?`transient`:`live`},na=23333,ra=57333,ia=12,aa=7533,oa=23333,sa=e=>!e||e.phase===`exhausted`,ca=e=>e?.phase===`retrying`||e?.phase===`exhausted`,la=e=>{for(let t=0;t<e.length;t++){let n=e[t];n?.phase===`retrying`&&Ue(n.retryTimer),e[t]=void 0}e.length=0},ua=e=>{for(let t=0;t<e.length;t++){let n=e[t];if(n)switch(n.phase){case`reserved`:e[t]=void 0;break;case`retrying`:Ue(n.retryTimer),e[t]={phase:`exhausted`,sendCandidate:n.sendCandidate};break;case`exhausted`:break;default:O(n)}}},da=(e,t)=>{let n=e.relaySlots[t];n&&(n.phase===`retrying`&&Ue(n.retryTimer),e.relaySlots[t]=void 0)},fa=(e,t)=>{e?.relaySlots[t]?.phase===`reserved`&&(e.relaySlots[t]=void 0)},pa=(e,t,n)=>(e.outbound.phase===`advertising`||e.outbound.phase===`answered`)&&(!t||e.outbound.peer===t)&&(n===void 0||e.outbound.offerId===n),ma=e=>{switch(e.outbound.phase){case`idle`:return e.relaySlots.some(Boolean);case`allocating`:case`advertising`:case`answered`:return!0;default:return O(e.outbound)}},ha=(e,t)=>{let n=0;for(let[r,i]of e)r!==t&&i.connection.phase!==`connected`&&((i.outbound.phase===`allocating`||pa(i)&&!i.outbound.peer.isDead)&&n++,i.inbound.phase===`answering`&&!i.inbound.peer.isDead&&n++);return n},ga=e=>e.connection.phase===`disconnected`&&e.inbound.phase===`idle`&&!ma(e),_a=e=>{for(let[t,n]of e)ga(n)&&e.delete(t)},va=new WeakMap,ya=e=>{e&&!e.isDead&&e.destroy()},ba=e=>{va.delete(e),e.inbound.phase===`answering`&&Ue(e.inbound.expiryTimer),e.inbound={phase:`idle`}},xa=(e,t)=>{e.inbound.phase===`answering`&&e.inbound.peer===t&&(ba(e),e.connectedPeer!==t&&ya(t))},Sa=(e,t)=>{e.inbound.phase===`answering`&&e.inbound.peer!==t&&ya(e.inbound.peer),ba(e),e.connection={phase:`connected`,peer:t,unhealthySince:null}},Ca=(e,t)=>{e?.connection.phase===`connected`&&e.connection.peer===t&&(e.connection={phase:`disconnected`})},wa=e=>{if(e.connection.phase!==`connected`)return;let{peer:t}=e.connection;e.connection={phase:`disconnected`},ya(t)},Ta=e=>{switch(va.delete(e),la(e.relaySlots),e.outbound.phase){case`idle`:case`allocating`:break;case`advertising`:case`answered`:Ue(e.outbound.expiryTimer),e.outbound.peer!==e.connectedPeer&&ya(e.outbound.peer);break;default:O(e.outbound)}e.outbound={phase:`idle`},e.didReportFailure=!1},Ea=()=>({outbound:{phase:`idle`},inbound:{phase:`idle`},connection:{phase:`disconnected`},relaySlots:[],didReportFailure:!1,get offerPeer(){return pa(this)?this.outbound.peer:null},get answeringPeer(){return this.inbound.phase===`answering`?this.inbound.peer:null},get connectedPeer(){return this.connection.phase===`connected`?this.connection.peer:null}}),Da=(e,t)=>{let n=e.get(t);if(n)return n;if(e.size>=Vi){let t,n;for(let[r,i]of e){if(ga(i)){t=r;break}n===void 0&&i.connection.phase===`disconnected`&&(n=r)}let r=t??n;if(r!==void 0){let t=e.get(r);t&&(ya(t.answeringPeer),Ta(t),ba(t)),e.delete(r)}}let r=Ea();return e.set(t,r),r},Oa=e=>{let{appId:t,getRoomId:n,config:r,peerStates:i,getRootTopicPlaintext:a,rootTopicP:o,selfTopicP:s,toPlain:c,toCipher:l,isLeaving:u,onError:d,checkoutOffers:f,claimLeasedOffer:p,reclaimLeasedOffer:m,encryptOffer:h,initPeer:g,connectPeer:_,disconnectPeer:v,announceIntervals:y,announceIntervalMs:b,getSelfIdNow:x,selfIdP:S,onPeerDiscovered:C,shouldConnectPeer:w}=e,T=[],E=ae(512),A=ae(512),j=new Map,M=()=>S,N=e=>Rt(qe(a(),e)),P=e=>ha(i,e)>=64,F=(e,i)=>{if(u()||e.connection.phase===`connected`||e.didReportFailure)return;e.didReportFailure=!0;let a=$i(r);d?.({code:`peer-connect-failed`,peerId:i,turnConfigured:a,message:`could not connect to peer ${i} after exchanging SDP; ${a?`verify TURN server URLs and credentials`:`configure TURN via turnConfig or rtcConfig.iceServers`}`,appId:t,roomId:n()})},I=(e,r,i)=>{let a=`${e}:${r}`,o=Date.now(),s=E.get(a);s!==void 0&&o-s<Hi||(E.set(a,o),d?.({code:`decrypt-failed`,peerId:e,stage:r,message:`failed to decrypt ${r} (incorrect password or corrupted signal)`,appId:t,roomId:n(),cause:i}))},L=(e,t)=>{let n=setTimeout(()=>{let n=i.get(e);n&&n.connection.phase!==`connected`&&n.inbound.phase===`answering`&&n.inbound.peer===t&&(n.inbound.didSendAnswer&&F(n,e),xa(n,t),_a(i))},oa);return We(n),n},ee=(e,t,n=ra)=>{let r=setTimeout(()=>{let n=i.get(e);n&&n.connection.phase!==`connected`&&pa(n,void 0,t)&&(n.outbound.phase===`answered`&&F(n,e),Ta(n),_a(i))},n);return We(r),r},te=(e,t,n,r)=>{let a=()=>{e.offerPeer===n&&e.connection.phase!==`connected`&&(e.outbound.phase===`answered`&&F(e,t),Ta(e)),v(n,t),_a(i)};n.setHandlers({connect:()=>{A.delete(t),_(n,t)},...r?{signal:r}:{},close:a,error:a})},R=(e,t)=>{switch(e.outbound.phase){case`advertising`:return Promise.resolve([e.outbound.peer,e.outbound.offerSdp,e.outbound.offerId]);case`allocating`:return e.outbound.promise;case`answered`:return Promise.resolve(null);case`idle`:break;default:return O(e.outbound)}if(P(t))return Promise.resolve(null);let n=()=>u()||e.outbound.phase!==`allocating`||e.outbound.promise!==r,r=(async()=>{let r=x()??await M(),i;try{i=(await f(1,!1,(e,t)=>h(e,r,t),ia))[0]}catch(e){if(n())return null;throw e}if(!i){if(n())return null;throw D(`failed to allocate offer peer`)}let{peer:a,offer:o}=i,s=i.offerId||Fe(ia);if(n())return a.destroy(),null;let c=[],l=ee(t,s);return e.didReportFailure=!1,e.outbound={phase:`advertising`,peer:a,offerId:s,offerSdp:o,expiryTimer:l,bufferedCandidates:c},te(e,t,a,t=>{if(e.connection.phase!==`connected`&&pa(e,a,s)){e.outbound.bufferedCandidates.push(t);for(let n of e.relaySlots)ca(n)&&n.sendCandidate(t)}}),[a,o,s]})().finally(()=>{e.outbound.phase===`allocating`&&e.outbound.promise===r&&(e.outbound={phase:`idle`})});return e.outbound={phase:`allocating`,promise:r},r},ne=(e,t,n,r)=>{let i=[];pa(e)?(Ue(e.outbound.expiryTimer),e.outbound.peer===n&&e.outbound.offerId===r?(i=e.outbound.bufferedCandidates,ua(e.relaySlots)):(la(e.relaySlots),e.connectedPeer!==e.outbound.peer&&ya(e.outbound.peer))):la(e.relaySlots),e.outbound={phase:`answered`,peer:n,offerId:r,expiryTimer:ee(t,r,na),bufferedCandidates:i}},re=async(e,t,n,r=0)=>{let a=i.get(t);if(!a||a.connection.phase===`connected`||a.inbound.phase!==`idle`||a.outbound.phase===`answered`){fa(a,e);return}if(a.relaySlots[e]?.phase!==`reserved`)return;let o,s,c;try{[o,s,c]=await Ie([N(t),R(a,t),M()])}catch(t){throw fa(a,e),_a(i),t}if(!s){fa(a,e);return}if(u()){Ta(a);return}if((e=>e.connection.phase===`connected`)(a)||a.inbound.phase!==`idle`||a.outbound.phase!==`advertising`||a.relaySlots[e]?.phase!==`reserved`){fa(a,e);return}let[d,f,p]=s,m=e=>{!u()&&a.connection.phase!==`connected`&&pa(a,d,p)&&e.type===`candidate`&&l(e,c,p).then(e=>{!u()&&a.connection.phase!==`connected`&&pa(a,d,p)&&n(o,k({peerId:c,offerId:p,candidate:e.sdp}))}).catch(K)},h=setTimeout(()=>{if(r>=2||u()||a.connection.phase===`connected`||a.inbound.phase!==`idle`||a.outbound.phase!==`advertising`||a.outbound.peer!==d||a.outbound.offerId!==p){let n=i.get(t);n&&n.connection.phase!==`connected`&&(r>=2&&pa(n,d,p)?n.relaySlots[e]={phase:`exhausted`,sendCandidate:m}:da(n,e),_a(i))}else a.relaySlots[e]={phase:`reserved`},re(e,t,n,r+1).catch(e=>{u()||ge(`signal`,e)})},r===0&&y[e]===void 0?2e3:(y[e]??b)*.9);We(h),n(o,k({peerId:c,offerId:p,offer:f})),a.relaySlots[e]={phase:`retrying`,retryTimer:h,sendCandidate:m},a.outbound.bufferedCandidates.forEach(m)},z=async(e,t,n,r,i,a)=>{if(e.inbound.phase!==`answering`||e.inbound.peer.isDead||e.inbound.replay.offer!==r||e.inbound.replay.offerId!==i)return;let{replay:o}=e.inbound,s=o.lastSentAt[t];if(s!==void 0&&Date.now()-s<1e3)return;o.lastSentAt[t]=Date.now();let c=await N(n);if(!u()&&e.connection.phase!==`connected`&&e.inbound.phase===`answering`&&e.inbound.replay===o){let e=e=>{a(c,e)};o.relays[t]=e,o.messages.forEach(e)}},ie=(e,t,n)=>{let r=`${e}|${n}|${t}`,i=j.get(r);if(i)return i;let a=c({type:`offer`,sdp:t},e,n).catch(t=>(I(e,`offer`,t),null)).finally(()=>{j.delete(r)});return j.set(r,a),a},B=async(e,t,n,a,o)=>{if(!a)return;let s=x()??await M();if(w&&!w(t,`inbound`))return;let c=i.get(t);if(c&&(c.inbound.phase===`answering`||c.outbound.phase===`answered`))return z(c,e,t,n,a,o);if(c&&ma(c)&&s<t||P(t))return;let d=await ie(t,n,a);if(!d||u())return;let f=Da(i,t);if(f.connection.phase===`connected`)return;if(f.inbound.phase===`answering`||f.outbound.phase===`answered`)return z(f,e,t,n,a,o);if(ma(f)){if(s<t)return;Ta(f)}if(P(t)){_a(i);return}let p=g(!1,r),m={offer:n,offerId:a,messages:[],lastSentAt:[],relays:[]};m.lastSentAt[e]=Date.now();let h=L(t,p),y=[];f.didReportFailure=!1,f.inbound={phase:`answering`,peer:p,offerId:a,expiryTimer:h,didSendAnswer:!1,replay:m};let b=e=>!u()&&e.inbound.phase===`answering`&&e.inbound.peer===p&&!p.isDead,S=()=>{f.inbound.phase===`answering`&&f.inbound.peer===p&&f.connection.phase!==`connected`&&f.inbound.didSendAnswer&&F(f,t),xa(f,p),v(p,t),_a(i)};if(p.setHandlers({connect:()=>{A.delete(t),_(p,t)},close:S,error:S}),p.isDead){xa(f,p),_a(i);return}let C=await N(t);if(!b(f)||f.inbound.replay!==m)return;m.relays[e]=e=>{o(C,e)};let T=Promise.resolve(),E=e=>{T=T.then(async()=>{let t=await l(e,s,a);if(!b(f))return;let n=e.type===`answer`,r=k({peerId:s,offerId:a,...n?{answer:t.sdp}:{candidate:t.sdp}}),i=Date.now();if(m.messages.push(r),m.relays.forEach((e,t)=>{e&&(m.lastSentAt[t]=i,e(r))}),n&&y){f.inbound.didSendAnswer=!0;let e=y;y=null,e.forEach(E)}}).catch(K)};p.setHandlers({signal:e=>{!b(f)||e.type!==`answer`&&e.type!==`candidate`||(e.type===`candidate`&&y?y.push(e):E(e))}}),await p.signal(d)},oe=async(e,t,n,r)=>{if(!n)return;let a=i.get(e);if(!r&&!a?.offerPeer&&!a?.answeringPeer)return;let o;try{o=await c({type:He,sdp:t},e,n)}catch{return}let s=i.get(e),l=r&&!r.isDead?r:s&&pa(s,void 0,n)?s.outbound.peer:s?.inbound.phase===`answering`&&s.inbound.offerId===n?s.inbound.peer:null;l&&!l.isDead&&l.signal(o)},se=async(e,t,n,r)=>{if(!n)return;if(w&&!w(e,r?`outbound`:`inbound`)){if(r)m(r),ya(r);else{let t=i.get(e);t&&pa(t,void 0,n)&&Ta(t)}return}let a=x()??await M(),o;try{o=await c({type:`answer`,sdp:t},e,n)}catch(t){r&&(m(r),ya(r)),I(e,`answer`,t);return}if(r){if(!p(r)||r.isDead){ya(r);return}let t=Da(i,e);if(t.connection.phase===`connected`||t.outbound.phase===`answered`||t.inbound.phase===`answering`&&!t.inbound.peer.isDead&&a>e){r.destroy();return}t.inbound.phase===`answering`&&xa(t,t.inbound.peer),Ta(t),ne(t,e,r,n),te(t,e,r),r.signal(o);return}let s=i.get(e);if(!s||s.outbound.phase!==`advertising`||s.outbound.offerId!==n||s.outbound.peer.isDead)return;let l=s.outbound.peer;ne(s,e,l,n),l.signal(o)},ce=(e,t,n,r)=>N(e).then(e=>{!u()&&n.connection.phase!==`connected`&&n.inbound.phase===`idle`&&n.outbound.phase!==`answered`&&r(e,k({peerId:t}))});return{handleMessage:e=>async(t,n,r)=>{try{if(u())return;T[e]=r;let a=Qi(n);if(!a)return;let[c,l,d,f,p,m]=a,h=x();if(!c||h&&c===h)return;let[g,_,v]=await Ie([o,s,M()]);if(c===v||u()||t!==g&&t!==_)return;C?.(c,e,r);let y=i.get(c);if(y?.connection.phase===`connected`){let e=ta(y.connection.peer);if(e===`live`){y.connection.unhealthySince=null;return}if(e===`stale`)wa(y);else{let e=Date.now();if(e-(y.connection.unhealthySince??=e)<aa)return;wa(y)}}if(!l&&!d&&!f){if(w&&!w(c,`outbound`)||!i.has(c)&&P(c))return;let t=Da(i,c);if(t.inbound.phase!==`idle`||t.connection.phase===`connected`||t.outbound.phase===`answered`)return;if(v>=c&&!t.offerPeer){let n=va.get(t);n||(n=[],va.set(t,n));let i=n[e];if(i!==void 0&&Date.now()-i<1e3)return;n[e]=Date.now(),await ce(c,v,t,r);return}sa(t.relaySlots[e])&&(t.relaySlots[e]={phase:`reserved`},await re(e,c,r));return}if(l){await B(e,c,l,p,r);return}if(f){await oe(c,f,p,m);return}d&&await se(c,d,p,m)}catch(e){u()||ge(`signal`,e)}},dialPeer:e=>{qi(e)&&M().then(t=>{if(u()||!e||e===t||w&&!w(e,`outbound`)||!i.has(e)&&P(e))return;let n=Da(i,e);if(n.connection.phase===`connected`||n.inbound.phase!==`idle`||n.outbound.phase!==`idle`||!T.some(Boolean))return;let r=Date.now(),a=A.get(e);if(a&&r<a[1])return;let o=(a?.[0]??0)+1;A.set(e,[o,r+Math.min(6e4,2e3*2**(o-1))]),T.forEach((r,i)=>{r&&(t<e?n.outbound.phase!==`answered`&&sa(n.relaySlots[i])&&(n.relaySlots[i]={phase:`reserved`},re(i,e,r).catch(e=>{u()||ge(`signal`,e)})):ce(e,t,n,r).catch(K))})}).catch(e=>{u()||ge(`signal`,e)})}}},ka=18e4,Aa=20,ja=D(`room left while preparing offer`),Ma=e=>{let t=new WeakMap,n=new Set,r=!1,i=e=>{let r=t.get(e);r?.phase===`leased`&&Ue(r.timer),n.delete(e),t.set(e,{phase:`closed`}),e.destroy()},a=e=>{if(r||e.isDead)return!1;let i=t.get(e);if(!i)return!0;switch(i.phase){case`leased`:return Ue(i.timer),n.delete(e),t.set(e,{phase:`claimed`}),!0;case`claimed`:return!0;case`closed`:return!1;default:return O(i)}},o=e=>{t.get(e)?.phase===`leased`&&i(e)},s=(s,c,l,u=Aa)=>{let d=async(s=!1)=>{if(r)throw ja;let f=e(),p=Fe(u);try{let e=await l(f,p);if(r)throw ja;if(c){let r=setTimeout(()=>{t.get(f)?.phase===`leased`&&i(f)},ka);return We(r),t.set(f,{phase:`leased`,timer:r}),n.add(f),{peer:f,offer:e,offerId:p,claim:()=>{a(f)},reclaim:()=>o(f)}}return{peer:f,offer:e,offerId:p}}catch(e){if(f.destroy(),!s&&!r)return d(!0);throw e}};return Ie(Ne(s,()=>d()))};return{checkout:s,getOffers:(e,t)=>s(e,!0,t),claimLeased:a,reclaimLeased:o,destroy:()=>{if(!r){r=!0;for(let e of Array.from(n))i(e)}}}},Na=15e3,Pa=150,Fa=5e3,Ia=`icecandidate`,La=`icegatheringstatechange`,Ra=`iceconnectionstatechange`,za=`offer`,Ba=`answer`,Va=/out of range/i,Ha=128,Ua=8192,Wa=(e,t)=>{let{trickleIce:n,rtcConfig:r,rtcPolyfill:i,turnConfig:a}=t,o=[...r?.iceServers??Ga,...a??[]],s=new(i??RTCPeerConnection)({...r,iceServers:o}),c,l,u,d=new Set,f=n!==!1,p=[],m=null,h=new WeakMap,g=(e,t)=>{let n=h.get(e);n||(n=new Set,h.set(e,n)),n.add(t)},_={phase:`open`},v={phase:`idle`},y=0,b={phase:`unbound-idle`},x,S=[],C,w=[],T=null,E,k=null,A=e?new Promise(e=>{k=e}):void 0,j=e=>{if(k){let t=k;k=null,E=e,t(e)}},M=()=>{_.phase===`disconnected-grace`&&(Ue(_.timer),_={phase:`open`})},N=()=>{_.phase!==`closed`&&(_.phase===`disconnected-grace`&&Ue(_.timer),_={phase:`closed`},y+=1,v={phase:`idle`},j(),b.phase===`unbound-buffering`&&(Ue(b.deadlineTimer),b.queue.length=0),b={phase:`closed`},x=void 0,S.length=0,C=void 0,w.length=0,p.length=0,d.forEach(e=>e()),l?.())},P=()=>(_.phase!==`closed`&&s.connectionState===`closed`&&N(),_.phase===`closed`),F=e=>{if(!P()){if(e.type===za){let t=k!==null;if(j(e),t&&!x&&!s.remoteDescription)return}x?x(e):S.push(e)}},I=e=>{if(!P()){if(x){let t=x;x=n=>{t(n),e(n)}}else{x=e;for(let e of S.splice(0)){if(P()||!x)break;x(e)}}}},L=e=>({type:e.localDescription?.type??za,sdp:e.localDescription?.sdp??``}),ee=()=>s.remoteDescription?.sdp?.match(/a=ice-ufrag:(\S+)/)?.[1]??null,te=e=>{if(!s.remoteDescription)return!1;let t=(s.remoteDescription.sdp?.match(/^m=/gm)??[]).length;if(typeof e.sdpMLineIndex==`number`&&t>0&&e.sdpMLineIndex>=t)return!1;let n=ee();return!(n&&e.usernameFragment&&e.usernameFragment!==n)},R=async e=>{try{return await s.addIceCandidate(e),!0}catch(t){if(t instanceof Error&&Va.test(t.message)&&typeof e.sdpMLineIndex==`number`)return!1;throw t}},ne=e=>{P()||(p.length>=Ha&&p.shift(),p.push(e))},re=async()=>{if(P()||!s.remoteDescription||m&&(await m,P()||!s.remoteDescription)||!p.length)return;let e=(async()=>{let e=[];try{for(;!P()&&s.remoteDescription&&p.length>0;){let t=ee();for(let n of p.splice(0)){if(P())return;t&&n.usernameFragment&&n.usernameFragment!==t||(!te(n)||!await R(n))&&e.push(n)}}}finally{if(!P()&&e.length>0){let t=p.splice(0);for(let n of[...e,...t])ne(n)}m=null}})();m=e,await e},z=async e=>{m||!te(e)?ne(e):await R(e)||ne(e)},ie=e=>{e.binaryType=`arraybuffer`,e.bufferedAmountLowThreshold=65535;let t=()=>{pe(`excessive pre-handler data; disconnecting peer`),e.close(),s.close(),N()};e.onmessage=n=>{if(T!==e||b.phase===`closed`)return;let r=n.data,i=b.phase===`bound`?Wr:Gr;if(!(r instanceof ArrayBuffer)&&!ArrayBuffer.isView(r)||r.byteLength>i)t();else switch(b.phase){case`bound`:b.handler(r);break;case`unbound-idle`:{let e=setTimeout(t,Kr);We(e),b={phase:`unbound-buffering`,queue:[r],deadlineTimer:e};break}case`unbound-buffering`:if(b.queue.length>=64){t();return}b.queue.push(r);break;default:O(b)}},e.onopen=()=>{T===e&&!P()&&c?.()},e.onclose=()=>{T===e&&N()},e.onerror=({error:t})=>{T!==e||P()||t?.errorDetail===`sctp-failure`&&(t.sctpCauseCode===12||/^User-Initiated Abort\b/.test(t.message))||u?.(Ke(t,`data channel error`))}},B=it(o,/^turns?:/i),ae=!B&&it(o,/^stuns?:/i),oe=B?/\btyp relay\b/:ae?/\btyp (?:srflx|relay|prflx)\b/:/\btyp (?:host|srflx|relay|prflx)\b/,se=async e=>(await new Promise(t=>{let n=!1,r=null,i=()=>{n||(n=!0,Ue(c),Ue(r),e.removeEventListener(La,o),e.removeEventListener(Ia,s),d.delete(i),t())},a=(t=``)=>{if(n)return;let a=`${e.localDescription?.sdp??``}\n${t}`;oe.test(a)&&(Ue(r),r=setTimeout(i,Pa),We(r))},o=()=>{e.iceGatheringState===`complete`||P()?i():a()},s=e=>{let{candidate:t}=e;t?a(t.candidate):i()},c=setTimeout(i,Na);We(c),d.add(i),e.addEventListener(La,o),e.addEventListener(Ia,s),o()}),L(e)),ce=()=>f?L(s):se(s),le=async e=>{let t=await ce();if(!(P()||e!==void 0&&y!==e))return F(t),t};e?(T=s.createDataChannel(`data`),ie(T)):s.ondatachannel=({channel:e})=>{T&&T!==e&&(T.onopen=T.onclose=T.onmessage=T.onerror=null,T.close()),T=e,ie(e)};let ue=async()=>{if(P()||v.phase!==`idle`||s.signalingState!==`stable`){P()&&j();return}let e=++y;v={phase:`making-offer`,gen:e};try{return await s.setLocalDescription(),P()||y!==e?void 0:await le(e)}catch(t){if(y!==e)return;j(),u?.(Ke(t,`failed to create local offer`))}finally{v.phase===`making-offer`&&v.gen===e&&(v={phase:`idle`})}};s.onnegotiationneeded=()=>{ue()},s.onicecandidate=({candidate:e})=>{if(!f||!e||P())return;let t=typeof e.toJSON==`function`?e.toJSON():{candidate:e.candidate,sdpMid:e.sdpMid,sdpMLineIndex:e.sdpMLineIndex,usernameFragment:e.usernameFragment};F({type:He,sdp:JSON.stringify(t)})};let de=()=>s.connectionState===`disconnected`||s.iceConnectionState===`disconnected`,fe=()=>{if(_.phase===`closed`)return;let e=s.connectionState,t=s.iceConnectionState;if(e===`failed`||e===`closed`||t===`failed`||t===`closed`)N();else if(e===`connected`||e===`connecting`||t===`connected`||t===`completed`||t===`checking`)M();else if(de()&&_.phase===`open`){let e=setTimeout(()=>{_.phase===`disconnected-grace`&&(_={phase:`open`},de()&&N())},Fa);We(e),_={phase:`disconnected-grace`,timer:e}}};return s.onconnectionstatechange=fe,s.addEventListener(Ra,fe),s.ontrack=e=>{let t=e.streams[0];t&&!P()&&(C?C(t):w.push(t))},e&&queueMicrotask(()=>{!P()&&v.phase===`idle`&&s.signalingState===`stable`&&!s.localDescription&&s.onnegotiationneeded?.(new Event(`negotiationneeded`))}),{connection:s,get channel(){return T},get isDead(){return P()},getOffer:async()=>{if(e)return k===null?E&&!s.remoteDescription?E:s.localDescription?.type===za?ce():E:A},async signal(t){if(!P()){if(t.type===`candidate`){if(t.sdp.length>Ua)return;try{let e=JSON.parse(t.sdp);e&&typeof e==`object`&&await z(e)}catch(e){u?.(Ke(e,`failed to parse remote candidate`))}}else if(T?.readyState!==`open`||t.sdp?.includes(`a=rtpmap`))try{let n={...t};if(t.type===za){let t=v.phase===`making-offer`||s.signalingState!==`stable`&&v.phase!==`applying-remote-answer`;return t&&e?void 0:(y+=1,v.phase===`making-offer`&&(v={phase:`idle`}),t&&s.signalingState!==`stable`?await Ie([s.setLocalDescription({type:`rollback`}),s.setRemoteDescription(n)]):await s.setRemoteDescription(n),await re(),await s.setLocalDescription(),await le())}if(t.type===Ba){v={phase:`applying-remote-answer`};try{await s.setRemoteDescription(n),await re()}finally{v.phase===`applying-remote-answer`&&(v={phase:`idle`})}}}catch(e){P()||u?.(Ke(e,`failed to apply remote signal`))}}},sendData:e=>{if(P()||!T||T.readyState===`closing`||T.readyState===`closed`)throw D(V);T.send(e)},destroy:()=>{M(),j(),T?.close(),s.connectionState!==`closed`&&s.close(),N()},setHandlers:e=>{if(`connect`in e&&(c=e.connect),`close`in e&&(l=e.close),`error`in e&&(u=e.error),`data`in e&&b.phase!==`closed`){let t=e.data;if(t){let e=[];b.phase===`unbound-buffering`&&(Ue(b.deadlineTimer),e=b.queue.splice(0)),b={phase:`bound`,handler:t};for(let t of e){if(b.phase!==`bound`)break;b.handler(t)}}else b.phase===`unbound-buffering`&&Ue(b.deadlineTimer),b={phase:`unbound-idle`}}if(e.signal&&I(e.signal),`stream`in e&&!P()&&(C=e.stream,C))for(let e of w.splice(0)){if(P()||!C)break;C(e)}},addStream:e=>{e.getTracks().forEach(t=>{let n=s.addTrack(t,e);n&&g(e,n)})},removeStream:e=>{let t=h.get(e);if(t){h.delete(e),t.forEach(e=>s.removeTrack(e));return}let n=e.getTracks();s.getSenders().forEach(e=>{e.track&&n.includes(e.track)&&s.removeTrack(e)})},addTrack:(e,t)=>{let n=s.addTrack(e,t);n&&t&&g(t,n)},removeTrack:(e,t)=>{let n=s.getSenders().find(t=>t.track===e);n&&(t&&h.get(t)?.delete(n),s.removeTrack(n))},replaceTrack:(e,t)=>{let n=s.getSenders().find(t=>t.track===e);if(n)return n.replaceTrack(t)}}},Ga=[...Ne(3,(e,t)=>`stun:stun${t||``}.l.google.com:19302`),`stun:stun.cloudflare.com:3478`].map(e=>({urls:e})),Ka=64,qa=`request failed`,Ja=e=>at(e)&&typeof e.r==`string`?e:null,Ya=e=>{let t=Ja(e);return t?[t.r,Object.hasOwn(t,`m`)?t.m:void 0]:null},Xa=e=>{let t=Ja(e);return t?[t.r,typeof t.e==`string`?t.e:void 0]:null},Za=(e,t)=>t===void 0?e:{...e,metadata:t},Qa=(e,t)=>e?{[de]:e,...t===void 0?{}:{m:t}}:t,$a=e=>{if(at(e)&&de in e){let t=e[de];return[lt(t)?t:void 0,Object.hasOwn(e,`m`)?e.m:void 0]}return[void 0,e]},eo=e=>{if(e===void 0)return[];let t=[e].flat().filter(Boolean);if(t.length===0)throw D(`action roles must contain at least one non-empty role name`);return[...new Set(t)].sort()},to=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),no=e=>{let t=e.getTransport,n=t=>e.getPeerUserId?e.getPeerUserId(t):t,r=t=>e.getPeerRoles?[...e.getPeerRoles(t)]:[],i=e=>!!t(e,!1)?.isOpen,a=Object.create(null),o=new Map,s=new Map,c=new Map,{makeWireAction:l,handleData:u,clearPeer:d}=ji({resolveTransport:t,getPeerIds:e.getPeerIds,canReceiveFromPeer:e.canReceiveFromPeer,onPeerError:e.onPeerError,...e.broadcastInline?{broadcastInline:e.broadcastInline}:{},...e.onUnknownType?{onUnknownType:e.onUnknownType}:{},...e.maxReceiveBytes===void 0?{}:{maxReceiveBytes:e.maxReceiveBytes}}),f=(e,t)=>e?(r,i)=>{let a=e(r,Za({peerId:i,userId:n(i)},t));a&&typeof a.then==`function`&&Promise.resolve(a).catch(e=>ge(`progress handler`,e))}:void 0,p=(t,r={})=>{let i=t.startsWith(`@_`)?t:`@_${t}`,a=!!r.sendToPending,s=l(i,r),c=o.get(i);if(c)return c;let[u,d,,p]=ce(`progress handler`),[m,h]=ce(`internal action handler`,e=>{s.onMessage(e?(e,t,r)=>{h(e,Za({peerId:t,userId:n(t)},r))}:null)}),[g,_]=le(`onReceive`,e=>{s.onReceive(e?t=>e(Za({peerId:t.peerId,userId:n(t.peerId),byteLength:t.byteLength,signal:t.signal},t.metadata)):null)});s.onProgress((e,t,r)=>{p()&&d(e,Za({peerId:t,userId:n(t)},r))});let v=ue({send:(t,n={})=>s.send(t,e.resolveSendTarget?e.resolveSendTarget(n.target,a):n.target,n.metadata,f(n.onProgress,n.metadata),n.signal),onMessage:(e,t)=>m(e,t),onReceiveProgress:(e,t)=>u(e,t),onReceive:(e,t)=>g(e??_(),t)},[`onMessage`,`onReceive`,`onReceiveProgress`]);return o.set(i,v),v},m=e=>{let t=e.state;switch(t.phase){case`done`:return!1;case`preparing`:return e.state={phase:`done`},s.delete(e.requestId),t.controller.abort(),!0;case`active`:return e.state={phase:`done`},Ue(t.timer),s.delete(e.requestId),t.controller.abort(),!0;default:return O(t)}},h=e=>e.state.phase===`done`,g=(e,t)=>{if(e.state.phase!==`preparing`)return!1;let n=null;return t!==void 0&&(n=setTimeout(()=>{e.state.phase===`active`&&e.reject(xi(`timeout`,`request timed out`))},t),We(n)),e.state={phase:`active`,controller:e.state.controller,timer:n},!0},_=(e,t)=>{d(e);let n=c.get(e);n&&(c.delete(e),n.forEach(e=>e.abort()));let r=xi(`disconnected`,Ge(t,V));for(let t of Array.from(s.values()))if(t.peerId===e)switch(t.state.phase){case`preparing`:case`active`:t.reject(r);break;case`done`:break;default:O(t.state)}},v=(e,t)=>{let n=Xa(t),r=n?s.get(n[0]):void 0;return n&&r&&r.state.phase===`active`&&r.peerId===e?[n,r]:null},y=l(`@_response`,{receiveScope:(e,t)=>{let i=v(e,t);if(!i)return null;let[a,o]=i;if(o.state.phase!==`active`)return null;let s=a[1]===void 0?o.getReceive():null;return[a[0],o.state.controller.signal,s?e=>s({byteLength:e.byteLength,peerId:e.peerId,userId:n(e.peerId),kind:`response`,signal:e.signal,roles:r(e.peerId)}):null,e=>{o.reject(xi(`rejected`,e))}]}});y.onProgress((e,t,r)=>{let i=v(t,r);i&&i[0][1]===void 0&&i[1].emitReceiveProgress(e,{peerId:t,userId:n(t)})}),y.onMessage((e,t,n)=>{let r=v(t,n);if(!r)return;let[i,a]=r;i[1]===void 0?a.resolve(e):a.reject(xi(`rejected`,i[1]))});let b=(t,o,u)=>{if(!u&&t.startsWith(`@_`))throw D(`action namespace "${t}" is reserved for internal protocol use`);if(o&&(`onMessage`in o||`onRequest`in o||`onReceive`in o||`onReceiveProgress`in o))throw D(`makeAction config does not accept event handlers; subscribe via action.on*(fn)`);let d=o?.kind??`message`,p=eo(o?.roles),_=p.length>0,v=a[t];if(v){if(v.kind!==d||v.internal!==u||!to(v.requiredRoles,p))throw ke(t);return v.action}_&&e.registerActionAuthority?.(t,p);let b=l(t),[x,S,C,w]=ce(`progress handler`),T=e=>$a(d===`request`?Ya(e)?.[1]:e),E=t=>(e.resolveRequestTarget?e.resolveRequestTarget(t,!1):t)??t,O=(e,t)=>Za({peerId:e,userId:n(e),roles:r(e)},t),k=(e,t)=>({...O(e.peerId,t),byteLength:e.byteLength,signal:e.signal,kind:d}),A=()=>{!M()&&!_?b.onReceive(null):b.onReceive(t=>{let[n,r]=T(t.metadata);if(!_){let e=M();return!e||e(k(t,r))}if(!e.authorizePeerAction)return!1;let i=e.authorizePeerAction(t.peerId,p,n),a=e=>{if(!e)return!1;let n=M();return!n||n(k(t,r))};return typeof i==`boolean`?a(i):i.then(a,()=>!1)})},[j,M,N]=le(`onReceive`,()=>A());A(),b.onProgress((e,t,r)=>{if(w()){let[,i]=T(r);S(e,Za({peerId:t,userId:n(t)},i))}});let P=async n=>{if(!_)return n;if(!e.getLocalActionCert)throw D(`${we} for action "${t}": requires [${p.join(`, `)}]`);return Qa(await e.getLocalActionCert(p,t),n)};if(d===`message`){let n=(t,n,r)=>{if(_&&(!e.authorizePeerAction||e.authorizePeerAction(n,p)!==!0))return;let[,a]=$a(r);i(t,O(n,a))},[r,i,o]=ce(`action handler`,e=>b.onMessage(e?n:null)),s=ue({send:async(t,n={})=>{Si(n.signal);let r=_?await P(n.metadata):n.metadata;await b.send(t,e.resolveSendTarget?e.resolveSendTarget(n.target,!1):n.target,r,f(n.onProgress,n.metadata),n.signal)},onMessage:(e,t)=>r(e,t),onReceive:(e,t)=>j(e,t),onReceiveProgress:(e,t)=>x(e,t)},[`onMessage`,`onReceive`,`onReceiveProgress`]);return a[t]={kind:d,requiredRoles:p,action:s,internal:u,clear:()=>{o(),N(),C()}},s}b.onReject((e,t,n)=>{let r=Ya(t);r&&y.send(null,e,{r:r[0],e:n}).catch(K)});let F=(t,n,r)=>{let i=Ya(r);if(!i)return;let a=i[0],o=c.get(n);if((o?.size??0)>=Ka){y.send(null,n,{r:a,e:`too many concurrent requests`}).catch(K);return}let s=new AbortController;o||(o=new Set,c.set(n,o)),o.add(s),(async()=>{if(_&&(!e.authorizePeerAction||await e.authorizePeerAction(n,p)!==!0))throw D(`${we} for request`);let r=L();if(!r)throw D(`no active request handler`);let[,a]=$a(i[1]),o=await r(t,{...O(n,a),signal:s.signal});if(o===void 0)throw D(`request handler returned undefined`);return o})().then(e=>s.signal.aborted?void 0:y.send(e,n,{r:a},void 0,s.signal),e=>s.signal.aborted?void 0:y.send(null,n,{r:a,e:Ge(e,qa).slice(0,512)},void 0,s.signal)).catch(K).finally(()=>{let e=c.get(n);e?.delete(s),e&&!e.size&&c.delete(n),s.abort()})},[I,L,ee]=le(`onRequest`,e=>b.onMessage(e?F:null)),te=async(e,t,n,r)=>{let{metadata:a,onProgress:o,signal:c,timeoutMs:l}=r;if(Si(c),!i(t))throw xi(`disconnected`,G(n));let u=crypto.randomUUID(),d=new AbortController,{promise:p,resolve:v,reject:y}=Promise.withResolvers();p.catch(K);let x={requestId:u,peerId:t,state:{phase:`preparing`,controller:d},getReceive:M,emitReceiveProgress:S,resolve:e=>{m(x)&&v(e)},reject:e=>{m(x)&&y(e)}};if(s.set(u,x),c){let e=()=>{x.reject(xi(`aborted`,Ce))};c.aborted?e():c.addEventListener(`abort`,e,{once:!0,signal:d.signal})}if(h(x))return await p;let C=a;if(_){try{C=await P(a)}catch(e){return x.reject(Ke(e,qa)),await p}if(h(x))return await p;if(!i(t))return x.reject(xi(`disconnected`,G(n))),await p}if(!g(x,l))return await p;try{let n=c?AbortSignal.any([d.signal,c]):d.signal;return b.send(e,t,C===void 0?{r:u}:{r:u,m:C},f(o,a),n).catch(e=>{x.reject(Ke(e,qa))}),await p}finally{x.reject(xi(`aborted`,Ce))}},R=ue({request:(e,t)=>{let{target:n,...r}=t;return te(e,E(n),n,r)},requestMany:async(e,t)=>{let{targets:r,onResult:i,...a}=t;return Si(a.signal),Ie(r.map(async t=>{let r=E(t),o={peerId:r,userId:n(r)||t},s;try{s={...o,status:`fulfilled`,value:await te(e,r,t,a)}}catch(e){let t=Ke(e,qa);if(t.kind===`aborted`||!t.kind)throw t;s=t.kind===`timeout`||t.kind===`disconnected`?{...o,status:t.kind}:{...o,status:`rejected`,error:t}}return i?.(s),s}))},onRequest:(e,t)=>I(e,t),onReceive:(e,t)=>j(e,t),onReceiveProgress:(e,t)=>x(e,t)},[`onRequest`,`onReceive`,`onReceiveProgress`]);return a[t]={kind:d,requiredRoles:p,action:R,internal:u,clear:()=>{ee(),N(),C()}},R};return{makeAction:((e,t)=>b(e,t,!1)),makeInternalAction:p,makeInternalRequestAction:e=>{let t=e.startsWith(`@_`)?e:`@_${e}`;return b(t,{kind:`request`},!0)},handleData:u,clearPeer:_,clearListeners:()=>{Ve(a).forEach(e=>{e.internal||e.clear()})}}},ro=D(`peer identity verification failed`),io=D(`peer disconnected during handshake`),ao=1e4,oo=16,so=`__${C}_id`,co=w(`id-hs`,2),lo=e=>{if(!e||typeof e!=`string`)return[];let t=e.matchAll(/^a=fingerprint:([^\r\n]+)$/gm),n=new Set;for(let e of t){let t=e[1]?.trim().toLowerCase();t&&n.add(t)}return[...n].sort()},uo=async(e,t,n,r,i=[])=>{if(!e||typeof e!=`object`)throw ro;let a=e;if(a[so]!==t||typeof a.n!=`string`||a.n.length<16||!Array.isArray(a.dtls)||!ot(a.uid)||typeof a.pk!=`string`||typeof a.uk!=`string`||t===2&&(typeof a.ps!=`string`||typeof a.us!=`string`))throw ro;let o=a.dtls.filter(e=>typeof e==`string`);if(r.length>0&&r.join(`,`)!==o.join(`,`)||i.length>0&&o.length===0)throw D(`DTLS fingerprint mismatch`);let s=vn(a.pk),c=vn(a.uk);if(!s||!c)throw ro;let[l,u]=await Ie([An(n,s),jn(a.uid,c)]);if(!l||!u)throw ro;return[a.n,o,a.uid,s,c,typeof a.ps==`string`?a.ps:void 0,typeof a.us==`string`?a.us:void 0]},fo=async(e,t,n,r,i)=>{let[a,o]=await Ie([Dn(R(t),e,r),Dn(R(n),e,i)]);if(!a||!o)throw ro},po=e=>{let{endpointIdentityP:t,appId:n,roomId:r,getUserIdentity:i,onVerified:a}=e,o=async(e,n)=>{let[r,i]=await Ie([(await t).sign(e),n.sign(e)]);return{ps:te(r),us:te(new Uint8Array(i))}},s=(e,t,r,i,a,o,s,c,l)=>j(k([co,n,e,t,r,i,a,o,s,c,l]));return{run:async(n,c,l,u,d)=>{let[f,p,m]=await Ie([r,i(),t]),h=m.peerId,g=d??e.getPeerHandle?.(n),_=lo(g?.connection?.localDescription?.sdp),v=lo(g?.connection?.remoteDescription?.sdp);if(g?.connection&&(!_.length||!v.length))throw D(`DTLS fingerprint missing`);let y=(e,t,n)=>c({[so]:e,n:t,dtls:_,uid:p.userId,pk:_n(m.signPubJwk),uk:_n(p.signPubJwk),...n}),b=(e,t)=>uo(e,t,n,v,_),x=e=>v.length>0?v:e,S=(e,t,n)=>({userId:e,peerPubKey:t,userPubKey:n});if(u){let e=crypto.randomUUID();await y(1,e);let{data:t}=await l(),[r,i,u,d,m,v,C]=await b(t,2),w=s(f,h,n,e,r,_,x(i),p.userId,u);await fo(w,v,C,d,m);let T=await o(w,p),E=()=>c({[so]:3,...T}),D=S(u,d,m);try{a?.(n,D,g)}catch(e){throw e===be&&await E(),e}return await E(),D}let{data:C}=await l(),[w,T,E,O,k]=await b(C,1),A=crypto.randomUUID(),j=s(f,n,h,w,A,x(T),_,E,p.userId);await y(2,A,await o(j,p));let{data:M}=await l();if(!M||typeof M!=`object`)throw ro;let N=M;if(N[so]!==3||typeof N.ps!=`string`||typeof N.us!=`string`)throw ro;await fo(j,N.ps,N.us,O,k);let P=S(E,O,k);return a?.(n,P,g),P}}},mo=(e,t)=>{e.messages.length=0;for(let[,n]of e.waiters.splice(0))n(t)},ho=e=>{`timer`in e&&Ue(e.timer)},go=e=>{let{selfIdP:t,onPeerHandshake:n,onHandshakeError:r,deferResponderReady:i,sendHandshakeData:a,sendHandshakeReady:o,onLocalHandshakePassed:s,acquireAdmissionSlot:c,beforeSendHandshakeReady:l,onActivate:u,onFailure:d}=e,f=new Map,p=(e,t)=>{let n=f.get(e);if(!(!n||n.phase===`active`||t&&n.peer!==t))return n},m=(e,t)=>{ho(t),f.set(e,{phase:`active`,peer:t.peer}),u(e,t.peer)},h=(e,t,n)=>{let i=f.get(e);i&&i.peer===t&&(ho(i),r?.(e,n),d(e,t,n))},g=(e,t,n,r)=>{if(!c(e,t))return;let i=p(e,t);if(!i)return;let a=r||i.phase===`awaiting-remote-ready`||`remoteReady`in i&&i.remoteReady;f.set(e,{phase:`preparing-ready`,peer:t,timer:n,remoteReady:a});let s=n=>{let r=f.get(e);if(!r||r.phase!==`preparing-ready`||r.peer!==t)return;let i=r.remoteReady;i?(ho(r),f.set(e,{phase:`active`,peer:t})):f.set(e,{phase:`awaiting-peer-ready`,peer:t,timer:r.timer}),o(n||``,e).catch(n=>h(e,t,D(`handshake ready send failed: ${Ge(n,`send failed`)}`))),i&&u(e,t)},d;try{d=l(e,t)}catch{d=void 0}d?d.then(s,()=>s()):s()},_=(e,t)=>{let n=f.get(e);n&&(ho(n),`queue`in n&&mo(n.queue,t),f.delete(e))};return{addPeer:(e,t)=>{f.has(e)&&_(e,io),f.set(e,{phase:`added`,peer:t,queue:{messages:[],waiters:[]},remoteReady:!1})},clearPeer:_,canReceiveFromPeer:(e,t)=>{let n=f.get(e);return!(!n||n.phase!==`active`&&!t)},start:(e,r)=>{let o=f.get(e);if(!o||o.phase!==`added`||o.peer!==r)return;let c=setTimeout(()=>h(e,r,D(`handshake timed out after ${ao}ms`)),ao);We(c),f.set(e,{phase:`running-steps`,peer:r,timer:c,role:`resolving`,queue:o.queue,remoteReady:o.remoteReady});let l=async(t,n)=>{if(f.get(e)?.peer!==r)throw io;await a(t,e,n)},u=()=>new Promise((t,n)=>{let i=f.get(e);if(!i||i.peer!==r||i.phase!==`running-steps`){n(io);return}let a=i.queue.messages.shift();a?t(a):i.queue.waiters.push([t,n])});t.then(t=>{let i=t<e,a=f.get(e);return a?.phase===`running-steps`&&a.peer===r&&f.set(e,{...a,role:i?`initiator`:`responder`}),n(e,l,u,i,r)}).then(()=>{let t=f.get(e);if(!t||t.phase!==`running-steps`||t.peer!==r||(mo(t.queue,io),!s(e,r)))return;let n=f.get(e);n&&n.phase===`running-steps`&&n.peer===r&&(i&&n.role===`responder`&&!n.remoteReady?f.set(e,{phase:`awaiting-remote-ready`,peer:r,timer:n.timer}):g(e,r,n.timer,n.remoteReady))}).catch(t=>h(e,r,Ke(t,`handshake failed`)))},receiveData:(e,t,n)=>{let r=f.get(t);if(!r||!(`queue`in r))return;let i=n===void 0?{data:e}:{data:e,metadata:n},a=r.queue.waiters.shift();a?a[0](i):r.queue.messages.length>=oo?h(t,r.peer,D(`too many pending handshake messages`)):r.queue.messages.push(i)},receiveReady:e=>{let t=f.get(e);if(t&&t.phase!==`active`)switch(t.phase){case`added`:case`running-steps`:case`preparing-ready`:f.set(e,{...t,remoteReady:!0});return;case`awaiting-remote-ready`:g(e,t.peer,t.timer,!0);return;case`awaiting-peer-ready`:m(e,t);return;default:O(t)}},getPeer:e=>f.get(e)?.peer}},_o=e=>e?.phase===`waiting`||e?.phase===`active`,vo=e=>{if(!at(e)||typeof e.k!=`string`)return null;let t=e.t,n=Object.hasOwn(e,`m`);return{key:e.k,streamId:typeof e.s==`string`?e.s:void 0,expectedTrackCount:typeof t==`number`&&Number.isInteger(t)&&t>=0?t:void 0,hasMetadata:n,metadata:n?e.m:void 0}},yo=e=>e?.getTracks?.()??[],bo=e=>typeof e.id==`string`?e.id:void 0,xo=(e,t)=>e!==void 0&&e>0&&t.length<e,So=(e,t,n,r)=>{typeof e.addEventListener==`function`&&typeof e.removeEventListener==`function`&&(e.addEventListener(t,n),r.push(()=>{e.removeEventListener?.(t,n)}))},Co=()=>{let e=new WeakMap;return t=>{let n=e.get(t);return n||(n=crypto.randomUUID(),e.set(t,n)),n}},wo=()=>{let e=new Map,t=new Map,n=new WeakMap;return{getStreamKey:Co(),rememberRemoteStream:(r,i,a)=>{let o=n.get(i);o!==void 0&&e.get(o)===i&&e.delete(o),n.set(i,r),e.set(r,i),a&&t.set(a,i)},getRemoteStream:(n,r)=>e.get(n)??(r?t.get(r):void 0),hasRemoteMedia:()=>e.size>0,clearRemote:()=>{e.clear(),t.clear()}}},To=(e,t)=>{for(let[n,r]of e.streams)if(r.phase===`waiting`&&(!t||n.id===t))return n},Eo=e=>{let t=0;for(let n of e.streams.values())n.phase===`waiting`&&t++;return t},Do=({iterate:e,isActive:t,preparePeer:n,getPeerUserId:r,onPeerError:i,onPeerMediaPinChange:a})=>{let o=new Map,s=new Map,[c,l,u]=ce(`peer stream handler`),d=Co(),f=new WeakMap,p=new WeakMap,m=new WeakMap,h=0,g=e=>{let t=o.get(e);return t||(t={identityCache:wo(),metaQueue:[],streams:new Map},o.set(e,t)),t},_=e=>{let t=s.get(e);return t||(t={streams:new Map},s.set(e,t)),t},v=e=>{let t=o.get(e);if(!t)return!1;for(let e of t.streams.values())if(e.phase===`active`)return!0;return!1},y=e=>!!s.get(e)?.streams.size,b=e=>{a?.(e,v(e)||y(e))},x=async(e,t)=>{let r=t??(n?await n(e):void 0);if(!r)throw ve;return r},S=e=>{let t=e,n=new Set;for(;!n.has(t);){let e=m.get(t);if(!e)break;n.add(t),t=e}return t},C=e=>{let t=yo(e),n=p.get(e);if(n)for(let e of t)n.has(e)||m.delete(e);return p.set(e,new Set(t)),t.map(S)},w=(e,t)=>{if(`active`in e&&e.active===!1)return!1;let n=e.getTracks?.();return n?t&&n.length===0?!1:n.length===0||!n.every(e=>e?.readyState===`ended`):!0},T=(e,t,n,r)=>{t.streams.get(n)===r&&(r.cleanup(),t.streams.set(n,{phase:`inactive`,key:r.key}),b(e))},E=e=>{for(let[t,n]of Array.from(e.streams.entries()))switch(n.phase){case`waiting`:n.cleanup(),e.streams.delete(t);break;case`active`:n.cleanup(),e.streams.set(t,{phase:`inactive`,key:n.key});break;case`inactive`:break;default:O(n)}},A=(e,t,n)=>{let i=r?r(e):e;return t&&n!==void 0?{peerId:e,userId:i,metadata:n}:{peerId:e,userId:i}},j=(e,t)=>{if(!e.metaQueue.length)return null;let n=bo(t),r=n?e.metaQueue.findIndex(e=>!e.streamId||e.streamId===n):0;if(r<0)return null;let i=e.metaQueue[r];return xo(i.expectedTrackCount,yo(t))?null:(e.metaQueue.splice(r,1),i)},M=(e,n)=>{if(!t(e))return!1;let r=o.get(e);if(!r)return!1;let i=j(r,n);return i?(P(e,r,i.key,n,i.hasMetadata,i.metadata),!0):!1},N=(e,t,n)=>{if(_o(t.streams.get(n))||Eo(t)>=64)return;let r=[];So(n,`addtrack`,()=>{M(e,n)},r),t.streams.set(n,{phase:`waiting`,cleanup:()=>{for(;r.length>0;)r.pop()()}})},P=(e,n,r,i,a,o)=>{if(!t(e))return;n.identityCache.rememberRemoteStream(r,i,bo(i));let s=n.streams.get(i);_o(s)&&s.cleanup();let c=yo(i),u=!!(s?.phase===`active`&&s.hadTracks||c.length>0);if(!w(i,u)){n.streams.set(i,{phase:`inactive`,key:r}),s?.phase===`active`&&b(e);return}let d=a&&o!==void 0?`m:${k(o)}`:``,f=s?.phase===`active`?s.emittedSig:void 0,p=[],m=new Set,h={phase:`active`,key:r,hasMetadata:a,metadata:o,emittedSig:d,hadTracks:u,cleanup:()=>{for(;p.length>0;)p.pop()()}},g=()=>{w(i,u)||T(e,n,i,h)},_=e=>{e&&!m.has(e)&&(m.add(e),u||(u=!0,n.streams.get(i)===h&&(h={...h,hadTracks:!0},n.streams.set(i,h))),So(e,`ended`,g,p))};So(i,`removetrack`,g,p),So(i,`inactive`,g,p),So(i,`addtrack`,()=>{if(n.streams.get(i)===h){for(let e of yo(i))_(e);M(e,i)||g()}},p);for(let e of c)_(e);h={...h,hadTracks:u},n.streams.set(i,h),b(e),f!==d&&l(i,A(e,a,o))};return{addStream:async(t,n,r)=>{let i=d(t),a=Object.hasOwn(n,`metadata`)?(f.set(t,n.metadata),n.metadata):f.get(t),o=C(t);await Ie(e(n.target,async(e,n)=>{let c=++h,l=_(e),u=l.streams.get(t);l.streams.set(t,u?.phase===`synced`?{phase:`synced`,syncGen:c,appliedTracks:u.appliedTracks}:{phase:`syncing-initial`,syncGen:c}),b(e);let d=()=>{let n=s.get(e),r=n?.streams.get(t);r?.syncGen===c&&r.phase===`syncing-initial`&&(n.streams.delete(t),n.streams.size||s.delete(e),b(e))},f;try{f=await x(e,n)}catch(e){throw d(),e}if(s.get(e)?.streams.get(t)?.syncGen!==c)return;try{await r({k:i,s:t.id,...o.length>0?{t:o.length}:{},...a===void 0?{}:{m:a}},{target:e})}catch(e){throw d(),e}let p=s.get(e)?.streams.get(t);if(!p||p.syncGen!==c)return;let m=yo(t),g=m.map(S);switch(p.phase){case`syncing-initial`:s.get(e)?.streams.set(t,{phase:`synced`,syncGen:c,appliedTracks:new Set(g)}),g.length!==m.length||g.some((e,t)=>e!==m[t])?g.forEach(e=>f.addTrack(e,t)):f.addStream(t);return;case`synced`:{let e=new Set(g);for(let n of p.appliedTracks.difference(e))f.removeTrack(n,t),p.appliedTracks.delete(n);for(let n of e.difference(p.appliedTracks))f.addTrack(n,t),p.appliedTracks.add(n);return}default:O(p)}}))},removeStream:(t,n)=>{n||(f.delete(t),p.delete(t)),e(n,(e,n)=>{let r=s.get(e),i=r?.streams.get(t);if(r&&(r.streams.delete(t),r.streams.size||s.delete(e)),b(e),n&&i?.phase!==`syncing-initial`&&(n.removeStream(t),i?.phase===`synced`))for(let e of i.appliedTracks.difference(new Set(yo(t))))n.removeTrack(e,t)})},replaceTrack:async(t,n,r)=>{m.set(t,n),m.delete(n),await Ie(e(r,async(e,r)=>{let i=s.get(e),a=!1;if(i)for(let[e,r]of i.streams.entries())r.phase===`synced`&&r.appliedTracks.has(t)?(r.appliedTracks.delete(t),r.appliedTracks.add(n),a=!0):r.phase===`syncing-initial`&&yo(e).some(e=>e===t||S(e)===n)&&(a=!0);(a||r)&&await(await x(e,r)).replaceTrack(t,n)}))},receiveStreamMeta:(e,n)=>{if(!t(n))return;let r=vo(e);if(!r)return;let a=g(n),o=To(a,r.streamId),s=o??a.identityCache.getRemoteStream(r.key,r.streamId),c=yo(s);if(s&&(o!==void 0||c.length>0)&&!xo(r.expectedTrackCount,c)){let e=a.metaQueue.findIndex(e=>e.key===r.key);e>=0&&a.metaQueue.splice(e,1),P(n,a,r.key,s,r.hasMetadata,r.metadata);return}s&&xo(r.expectedTrackCount,c)&&N(n,a,s);let l=a.metaQueue.findIndex(e=>e.key===r.key);l>=0?a.metaQueue[l]=r:a.metaQueue.length>=64?(pe(`too many pending stream metadata messages`),i(n,D(`too many pending media metadata messages`))):a.metaQueue.push(r)},receiveRemoteStream:(e,n)=>{if(!t(e))return;let r=g(e),i=j(r,n);i?P(e,r,i.key,n,i.hasMetadata,i.metadata):N(e,r,n)},clearPeer:e=>{let t=o.get(e);t&&(E(t),o.delete(e)),s.delete(e),a?.(e,!1)},clearListeners:()=>{u();for(let[e,t]of o)E(t),b(e)},onPeerStream:(e,n)=>c(e,n,()=>{let e=[];for(let[n,r]of o)if(!t(n))E(r),b(n);else for(let[t,i]of Array.from(r.streams.entries()))i.phase===`active`&&(w(t,i.hadTracks)?e.push([t,A(n,i.hasMetadata,i.metadata)]):T(n,r,t,i));return e})}},Oo=16384,ko=65536,Ao=65536,jo=40,Mo=60,No=120,Po=1024,Fo=16,Io=184320,Lo=61440,Ro=400,zo=5e3,Bo=8,Vo=32,Ho=new Set([`v`,`k`,`appId`,`roomId`,`ns`,`hlc`,`peerId`,`userId`,`pub`,`val`,`del`,`cert`,`sig`]),Uo=(e,t)=>dr(`state`,[e.v,e.k,e.appId,e.roomId,e.ns,e.hlc,e.peerId,e.userId,e.pub,e.del===!0?null:t??_r(e.val),+(e.del===!0),e.cert?.sig??``]),Wo=(e,t=1/0)=>{if(!at(e)||Be(e).some(e=>!Ho.has(e))||e.v!==1||e.k!==`s`&&e.k!==`u`||!ot(e.appId)||!ot(e.roomId)||!ot(e.ns)||e.ns.length>256||!fr(e.hlc)||!qi(e.peerId)||!wn(e.userId)||typeof e.pub!=`string`||!vn(e.pub)||!ct(e.sig)||e.cert!==void 0&&!lt(e.cert))return null;if(e.del!==void 0)return e.del===!0&&e.k===`u`&&e.val===void 0?{rec:e,bytes:Vo,canonVal:void 0}:null;if(!(`val`in e)||e.val===void 0)return null;let n=gr(e.val,t);return Array.isArray(n)?{rec:e,bytes:n[1],canonVal:n[0]}:null},Go=async(e,t,n,r)=>{let i=typeof n.hlc==`number`?[n.hlc,0]:n.hlc??[Date.now(),0],a={v:1,appId:n.appId,roomId:n.roomId,ns:n.ns,hlc:i,peerId:n.peerId,userId:n.userId,pub:_n(t),...n.cert?{cert:n.cert}:{}},o=n.del===!0?{...a,k:`u`,del:!0}:{...a,k:n.kind??`s`,val:n.val},s=await mr(e,Uo(o,r));return{...o,sig:s}},Ko=(e,t)=>pr(e.hlc,t.hlc)||fe(e.userId,t.userId)||fe(e.peerId,t.peerId)||fe(e.sig,t.sig),qo=(e,t)=>pr(e,t)>=0?e:t,Jo=(e,t)=>({v:e.v,k:e.k,ns:e.ns,hlc:e.hlc,peerId:e.peerId,userId:e.userId,...t?{pub:e.pub}:{},...e.del===!0?{del:!0}:{val:e.val},...e.cert===void 0?{}:{cert:e.cert},sig:e.sig}),Yo=(e,t,n,r)=>{if(!at(e)||`appId`in e||`roomId`in e)return null;let i=e.userId,a=e.pub===void 0&&ot(i)?r?.[i]:e.pub;return{...e,appId:t,roomId:n,pub:a}},Xo=(e,t,n,r,i,a,o,s)=>{if(!ot(e)||e.length>256)throw D(`${o} requires a non-empty namespace string`);let c=gr(t===void 0?null:t);if(!Array.isArray(c))throw D(`state "${e}" initialValue must be valid JSON`);let l=A(c[0]);if(n!==void 0&&(!st(n)||n>ko))throw D(`state "${e}" maxBytes must be a positive integer <= ${ko}`);if(r!==void 0&&!i)throw De(s);let u=null;if(i){if(r===void 0)u=a?[`admin`]:null;else{let e=[r].flat();if(!e.includes(`*`)){let t=e.filter(Boolean);if(!t.length)throw D(`${s} roles must not be empty; use "*" for open`);u=t}}}return[l,n??Oo,u]},Zo=(e,t)=>{let n=e.entries.get(t);return n&&!n.rec.del?n:void 0},Qo=e=>j(k(e)).byteLength+120,$o=e=>e.sig.slice(0,8),es=e=>D(`state "${e}" exceeds user quota`),ts=({appId:e,getRoomId:t,getSelfId:n,getLocalUserId:r,ensureReady:i,hasRolesPlugin:a,getRolesProvider:o,getScaleProvider:s,isPeerActive:c,isPeerPendingHandshake:l,isDirectPeer:u,getDirectPeerIds:d,isUserOnline:f,getKnownPeerUserId:p,isPeerBanned:m,getPeerRoles:h,makeInternalAction:g,onInvalidRecord:_})=>{let v=new Map,y=yr(Mo,No,512),[b]=ut(512,96),[x]=ut(512,96),S=new Map,C=new Map,w=ae(128),T=new Map,E=new Set,k=new Map,j=vr(),M=!1,N=()=>M,P=e=>c(e)||!!l?.(e),F=e=>T.get(e)??0,I=e=>{if(!e)return;let t=F(e)+1;if(!T.has(e)&&T.size>=4096){for(let e of T.keys())if(!E.has(e)&&!f(e)){T.delete(e);break}}T.set(e,t)},L=(e,t)=>{!N()&&e&&(t?E.has(e)||(E.add(e),I(e)):E.delete(e)&&I(e))},ee=(e,t)=>{e.optimistic=t,e.snapshot=null},te=e=>{e.optimistic!==null&&(e.optimistic=null,e.snapshot=null)},R=(e,t)=>{let{promise:n,resolve:r,reject:i}=Promise.withResolvers();return e.ops.push({...t,promise:n,resolve:r,reject:i}),G(e),n},ne=()=>!!s?.(),re=(e,t)=>{let n=k.get(e);n&&(k.delete(e),n.resolve(t))},z=e=>{if(!l?.(e))return c(e)?null:!1;let t=k.get(e);if(!t){let{promise:n,resolve:r}=Promise.withResolvers();t={promise:n,resolve:r,count:0},k.set(e,t)}return t.count>=8?!1:(t.count++,t.promise)},ie=async(e,t)=>{if(t&&!await t)return null;let n;try{({roomId:n}=await i())}catch{return null}return N()||!c(e)||m(e)?null:n},B=(e,t,n)=>{let i=0,a=n;for(let n of v.values()){if(n.kind!==`u`||n===t)continue;if(n.optimistic&&e===r()){i++,a+=n.optimistic.bytes;continue}let o=e?n.entries.get(e):void 0;o&&(i++,a+=o.bytes)}return i<32&&a<=Ao},oe=(e,t,n,r,i)=>({prev:e,peerId:t,userId:n,roles:[...r],timestamp:i}),se=(e,t,n)=>oe(t,e.peerId,e.userId,n,e.hlc[0]),le=(e,t,n,i,a=e.hlc[0],o=f(e.userId))=>{let s=r();return{...oe(t,e.peerId,e.userId,n,a),self:!!(s&&e.userId===s),online:o,removed:i}},de=(e,t)=>{if(m(e.userId))return!1;if(!t)return!0;let n=o();if(!n)return!1;let r=n.getPeerRoles(e.userId);return e.cert?t.some(t=>e.cert.roles.includes(t)&&r.includes(t)):t.some(e=>r.includes(e))},pe=(e,t,r,i,a)=>{e.entries.delete(t),e.snapshot=null,e.kind===`s`?e.emit(e.initialValue,oe(r.value,n(),r.rec.userId,a,i)):r.rec.del||e.emit(void 0,le(r.rec,r.value,a,!0,i,!1))},me=g?g(`state`,{receiveWhilePending:!0,maxPayloadBytes:262144}):null,he=(e,t)=>{me&&me.send(e,t===void 0?void 0:{target:t}).catch(K)},ge=e=>{he({t:`rec`,r:Jo(e,!0)})},_e=async({rec:n,bytes:r,canonVal:i},a,s)=>{let c=t();if(n.appId!==e||n.roomId!==c||n.cert&&n.cert.subUserId!==n.userId)return`invalid`;let l=await Cn(n.pub);if(!l||l.userId!==n.userId||!await hr(n.pub,Uo(n,i),n.sig))return`invalid`;let u=Date.now(),d=v.get(`${n.k}:${n.ns}`)?.entries.get(n.k===`s`?``:n.userId)?.rec.hlc[0]??0,f=Math.min(u+sr,Math.max(u+cr,n.cert?n.cert.iat+cr:0,d));if(n.hlc[0]>f||n.cert&&n.hlc[0]<n.cert.iat||m(n.userId))return`drop`;let p=o();if(p){let e=await p.verifyStateRecordRoles(n,a,s);return e.valid?(j.observe(n.hlc[0]),{rec:n,roles:e.roles,bytes:r}):`drop`}return a&&a.length>0?`drop`:(j.observe(n.hlc[0]),{rec:n,roles:[],bytes:r})},V=(e,t,n,r)=>{if(r>e.maxBytes)return;let i=Date.now(),a=w.get(t.userId);if(!a)a=new Map,w.set(t.userId,a);else if(!a.has(e.namespace)&&a.size>=32)return;let o=a.get(e.namespace);if(o&&i-o.seenAt<zo&&Ko(t,o.rec)<=0)return;let s=r;for(let[t,n]of a)t!==e.namespace&&(s+=n.bytes);s>Ao||a.set(e.namespace,{slot:e,rec:t,roles:[...n],bytes:r,seenAt:i})},ve=(e,t,n,i,a=!1,o=!1,s=!1)=>{if(N())return null;let c=e.kind===`s`?``:t.userId;if(e.kind===`u`&&!f(c))return o&&V(e,t,n,i),null;let l=e.entries.get(c);if(l&&Ko(t,l.rec)<=0)return null;let u=l&&!l.rec.del?l:void 0,d=u?u.value:e.initialValue,p=e.kind===`s`||r()!==``&&t.userId===r(),m=!a&&p&&e.optimistic!==null&&(e.ops.length>0||e.flushState.phase===`stepping`&&pr(t.hlc,e.flushState.signingHlc??[e.optimistic.timestamp,0])<=0)&&t.hlc[0]<=Date.now()+1e4;if(t.del){if(e.kind!==`u`||!B(c,e,i))return null;let r={rec:t,value:e.initialValue,prev:d,roles:[...n],bytes:i};return e.entries.set(c,r),m?(e.optimistic.prev=e.initialValue,r):(!a&&p&&te(e),e.snapshot=null,!s&&u&&e.emit(void 0,le(t,d,n,!0)),r)}if(i>e.maxBytes||e.kind===`u`&&!B(c,e,i))return null;let h=t.val,g={rec:t,value:h,prev:d,roles:[...n],bytes:i};if(e.kind===`s`){let r=!a&&e.optimistic!==null&&!m?e.optimistic.value:d,i=se(t,d,n);if(!a&&e.validate){let t=!1;try{t=e.validate(h,i)}catch{t=!1}if(!t)return null}return e.entries.set(c,g),m?(e.optimistic.prev=h,g):(a||te(e),e.snapshot=null,s||e.emit(h,r===d?i:se(t,r,n)),g)}let _=!a&&p&&e.optimistic!==null&&!m?e.optimistic.value:d,v=le(t,d,n,!1);if(!a&&e.validate){let t=!1;try{t=e.validate(h,v)}catch{t=!1}if(!t)return null}return e.entries.set(c,g),m?(e.optimistic.prev=h,g):(!a&&p&&te(e),e.snapshot=null,s||e.emit(h,_===d?v:le(t,_,n,!1)),g)},ye=e=>({startedOnline:f(e),startEpoch:F(e)}),be=async(e,t,n=!1,r)=>{if(N())return null;let i=Wo(e,ko);if(!i)return _?.(t),null;if(m(i.rec.userId))return null;let a=v.get(`${i.rec.k}:${i.rec.ns}`);if(!a||!i.rec.del&&i.bytes>a.maxBytes)return null;let o=a.kind===`s`?``:i.rec.userId,{startedOnline:s,startEpoch:c}=a.kind===`u`?r??ye(o):{startedOnline:!0,startEpoch:0};if(a.kind===`s`||s){let e=a.entries.get(o);if(e&&Ko(i.rec,e.rec)<=0||!B(o,a,i.bytes)&&a.kind===`u`)return null}let l=await _e(i,a.requiredRoles,t);if(N())return null;if(l===`invalid`)return _?.(t),null;if(l===`drop`||m(l.rec.userId))return null;if(a.kind===`u`){let e=F(o);if(s){if(e!==c)return null}else{let t=f(o)&&e===c+1;if(e!==c&&!t)return null}}return ve(a,l.rec,l.roles,l.bytes,!1,n&&!s&&F(o)===c)},H=()=>{let e=[];for(let t of v.values())for(let[n,r]of t.entries)(t.kind!==`u`||f(n))&&de(r.rec,t.requiredRoles)&&e.push([t.kind===`s`?`s:${t.namespace}`:`u:${t.namespace}\u0000${n}`,r]);return e.sort((e,t)=>fe(e[0],t[0])),e},xe=e=>{let t={},n=0;for(let[r,i]of H())if(!(e!==void 0&&fe(r,e)<=0)){if(n>=Po)break;t[r]=[i.rec.hlc,$o(i.rec)],n++}return t},U=(e,t,n,r=!1)=>{if(!me||N()||!c(e))return;let i=(t,i,a)=>he({t:`sync`,p:t,r:i,...a&&n?{n}:{},...r?{f:1}:{}},e);if(!t.length){r||i({},[],!0);return}let a=[],o={},s=[],l=0;for(let e of t){let t=Jo(e,!1),n=Qo(t);s.length>0&&l+n>Io&&(a.push([o,s]),o={},s=[],l=0),o[e.userId]=e.pub,s.push(t),l+=n}s.length>0&&a.push([o,s]),a.forEach(([e,t],n)=>{i(e,t,n===a.length-1)})},W=(e,t)=>{if(me&&e.length&&ne())for(let n of d())n!==t&&!m(n)&&U(n,e,void 0,!0)},Se=e=>u(e)&&!m(e),Ce=yt({maxPages:Fo,canSync:()=>!!me&&v.size>0,getDirectPeers:d,isPeerSendable:Se,sendPull:async(e,t)=>{if(!me||N()||!Se(e))return;let n={t:`pull`,d:xe(t),...t===void 0?{}:{c:t}};await me.send(n,{target:e})}});if(me){let t=(e,t)=>{let n=z(e);n!==!1&&ie(e,n).then(e=>e===null?void 0:t(e)).catch(K)};me.onMessage((n,{peerId:r})=>{if(N()||m(r)||!at(n))return;let i=n;if(i.t===`rec`){if(!y.consume(r))return;let n=at(i.r)&&ot(i.r.userId)?i.r.userId:void 0,a=n?ye(n):void 0;t(r,async t=>{let n=Yo(i.r,e,t);if(!n)_?.(r);else{if(u(r)&&n.peerId===r){let e=p(r);if(e&&e!==n.userId){_?.(r);return}}await be(n,r,!0,a)}})}else if(i.t===`pull`){if(b(r)||!at(i.d))return;if(!gt(i.c)){_?.(r);return}let e=Re(i.d);if(e.length>Po){_?.(r);return}let n=new Map;for(let[t,i]of e){if(!Array.isArray(i)||i.length!==2||!fr(i[0])||typeof i[1]!=`string`||i[1].length>16){_?.(r);return}n.set(t,[i[0],i[1]])}let a=i.c;t(r,()=>{let e=H().filter(([e])=>a===void 0||fe(e,a)>0),t=e.slice(0,Po),i=e.length>Po?t[t.length-1][0]:void 0,o=(e,t,n,r)=>{let i=pr(e,n);return i>0||i===0&&t!==r},s=[];for(let[e,r]of t){let t=r.rec,i=n.get(e);(!i||o(t.hlc,$o(t),i[0],i[1]))&&s.push(t)}if(U(r,s,i),a===void 0&&!Ce.isPullInFlight(r))for(let[e,t]of n){let n,i=``;if(e.startsWith(`s:`)){let t=v.get(e);t?.kind===`s`&&(n=t)}else if(e.startsWith(`u:`)){let t=e.indexOf(`\0`);if(t>2){let r=e.slice(t+1),a=v.get(e.slice(0,t));a?.kind===`u`&&f(r)&&(n=a,i=r)}}if(!n)continue;let a=n.entries.get(i),s=a&&de(a.rec,n.requiredRoles)?a.rec:void 0;if(!s||o(t[0],t[1],s.hlc,$o(s))){Ce.pullPeer(r,!0);break}}})}else if(i.t===`sync`){if(i.f&&!ne()||(i.f?x:b)(r)||!at(i.p)||!Array.isArray(i.r))return;if(i.r.length>Po||!gt(i.n)){_?.(r);return}i.f||Ce.onSyncPage(r,i.n);let n=i.p,a=new Map;for(let e of i.r)if(at(e)&&e.k===`u`&&ot(e.userId)){let t=e.userId;a.has(t)||a.set(t,ye(t))}t(r,async t=>{let o=[];for(let s of i.r){if(N()||m(r))return;let i=Yo(s,e,t,n);if(!i){_?.(r);return}let c=await be(i,r,!0,i.k===`u`?a.get(i.userId):void 0);c&&o.push(c.rec)}W(o,r)})}})}let Te=async(e,t,n)=>{let r=o();if(r){let n=await r.getStateWriteCert(e,t);return[n.cert,n.roles]}if(e&&e.length>0)throw D(`${we} to update state "${t}": requires [${e.join(`, `)}]`);return[null,[...h(n)]]},Ee=e=>{for(let t of e)t.resolve()},De=(e,t)=>{for(let n of e)n.reject(t)},Oe=(e,t)=>{if(!e.optimistic||e.ops.length>0)return;let r=e.optimistic;te(e);let i=Date.now(),a=n(),o=t?[...h(t)]:[];if(e.kind===`s`){let n=e.entries.get(``)?.value??e.initialValue;n!==r.value&&e.emit(n,oe(r.value,a,t,o,i))}else{let n=t?Zo(e,t):void 0;n?(r.del||n.value!==r.value)&&e.emit(n.value,{...oe(r.del?e.initialValue:r.value,a,t,o,i),self:!0,online:!0,removed:!1}):r.del||e.emit(void 0,{...oe(r.value,a,t,o,i),self:!0,online:!0,removed:!0})}},ke=(e,t,n,r)=>{N()?Ee(t):(Oe(e,r),De(t,n))},Ae=(e,t,n)=>n===1&&Array.isArray(gr(t))?D(`state "${e.namespace}" exceeds maxBytes (${e.maxBytes})`):D(`state "${e.namespace}" value must contain only finite JSON numbers`),G=t=>{switch(t.flushState.phase){case`pacing`:case`stepping`:return t.flushState.flushPromise;case`idle`:break;default:return O(t.flushState)}let{promise:n,resolve:a}=Promise.withResolvers();return(async()=>{try{for(;!N()&&t.ops.length>0;){if(!(t.ops.some(e=>!!e.urgent)||!Number.isFinite(t.lastBroadcastAt)||N())){let e=Math.min(jo,jo-(performance.now()-t.lastBroadcastAt));e>0&&await new Promise(r=>{let i=!1,a=()=>{i||(i=!0,clearTimeout(o),r())},o=setTimeout(a,e);We(o),t.flushState={phase:`pacing`,flushPromise:n,wake:a}})}if(N()||t.ops.length===0)break;let{promise:a,resolve:o}=Promise.withResolvers(),s={phase:`stepping`,flushPromise:n,stepPromise:a,signingHlc:null,activeOps:[]};t.flushState=s;try{let n,a,o,c,l;try{if({selfId:n,user:a,roomId:o}=await i(),N()){Ee(t.ops.splice(0));break}[c,l]=await Te(t.requiredRoles,t.namespace,a.userId)}catch(e){ke(t,t.ops.splice(0),e,r());continue}if(N()){Ee(t.ops.splice(0));break}c&&j.observe(c.iat);let u=t.ops.splice(0);if(!u.length)continue;s.activeOps.push(...u);let d=a.userId,f=t.kind===`s`?``:d;for(let r=0;r<Bo&&u.length>0;r++){if(N()){Ee(u),u=[];break}let r=t.entries.get(f),i=r&&!r.rec.del?r:void 0,p=i?i.value:t.initialValue,m=null,h=0,g,_=[],v=qo(r?.rec.hlc??or,[c?.iat??0,0]),y=Math.max(Date.now(),j.peek(),v[0]);for(let e of u){let i=r?.rec.sig===e.baseSig;if(e.optimisticGen!==void 0&&(i||!e.updater)){e.del?(p=t.initialValue,m=`del`,h=e.prevalidatedBytes??Vo,g=void 0):(p=e.next,m=`set`,h=e.prevalidatedBytes??0,g=e.prevalidatedJson),_.push(e);continue}if(e.del){if(!B(d,t,Vo)){e.reject(es(t.namespace));continue}p=t.initialValue,m=`del`,h=Vo,g=void 0,_.push(e);continue}let a=e.updater??e.next,o;try{o=typeof a==`function`?a(p):a}catch(t){e.reject(t);continue}let s=gr(o,t.maxBytes);if(typeof s==`number`){e.reject(Ae(t,o,s));continue}let[c,u]=s;if(o=A(c),t.kind===`u`&&!B(d,t,u))e.reject(es(t.namespace));else{if(t.validate){let r=oe(p,n,d,l,y),i=!1;try{i=t.kind===`s`?t.validate(o,r):t.validate(o,{...r,self:!0,online:!0,removed:!1})}catch(t){e.reject(t);continue}if(!i){e.reject(D(`state validation failed for "${t.namespace}"`));continue}}p=o,m=`set`,h=u,g=c,_.push(e)}}if(!_.length||!m){u=[];break}let b=Math.min(sr,Math.max(cr,c?c.iat-Date.now()+1e3:0,r?r.rec.hlc[0]-Date.now()+1e3:0)),x;try{let r=j.nextHlc(t.namespace,v,b);s.signingHlc=r,x=await Go(a.sign,a.signPubJwk,{kind:t.kind,appId:e,roomId:o,ns:t.namespace,hlc:r,peerId:n,userId:d,...m===`del`?{del:!0}:{val:p},cert:c},g)}catch(e){ke(t,_,e,d),u=[];break}finally{s.signingHlc=null}if(N()){te(t),Ee(_),u=[];break}if(!de(x,t.requiredRoles)){Oe(t,d),De(_,D(`${we} to update state "${t.namespace}"`)),u=[];break}let S=t.entries.get(f);if(S&&Ko(x,S.rec)<=0){if(j.observe(S.rec.hlc[0]),_.some(e=>!!e.updater)){u=_;continue}Oe(t,d),Ee(_),u=[];break}let C=_[_.length-1]?.optimisticGen,w=C!==void 0&&t.optimistic?.gen===C,T=C!==void 0&&t.optimistic!==null&&t.optimistic.gen>C;w&&te(t),ve(t,x,l,h,!0,!1,w||T)&&(t.lastBroadcastAt=performance.now(),ge(x)),Ee(_),u=[];break}u.length>0&&ke(t,u,D(`concurrent state contention exceeded for "${t.namespace}"`),d)}finally{s.activeOps.length=0,o()}}}finally{t.flushState={phase:`idle`},a()}})(),n},je=e=>{if(e.optimistic)return e.optimistic.del?e.initialValue:e.optimistic.value;if(e.kind===`s`)return e.entries.get(``)?.value??e.initialValue;let t=r();return t?Zo(e,t)?.value??e.initialValue:e.initialValue},Me=e=>{if(N())return`noop`;let t=r();if(!t)return`defer`;if(m(t))return D(`${we} to update state "${e.namespace}"`);if(e.requiredRoles===null||e.requiredRoles.length===0)return`sync`;let n=o();if(!n)return a()?`defer`:D(`${we} to update state "${e.namespace}": requires [${e.requiredRoles.join(`, `)}]`);if(!n.isAuthorityResolved())return`defer`;let i=n.getPeerRoles(t);return e.requiredRoles.some(e=>i.includes(e))?`sync`:D(`${we} to update state "${e.namespace}": requires [${e.requiredRoles.join(`, `)}]`)},Ne=(e,t,i)=>{let a=Me(e);if(a===`noop`)return Promise.resolve();if(a instanceof Error)return Promise.reject(a);if(a===`defer`)return R(e,{del:t,next:i});let o=r(),s=n(),c=o?[...h(o)]:[],l=je(e),u=Math.max(Date.now(),j.peek());if(t){if(!B(o,e,Vo))return Promise.reject(es(e.namespace));let t=e.optimistic?!e.optimistic.del:!!(o&&Zo(e,o)),n=++e.optGen;return ee(e,{gen:n,del:!0,value:e.initialValue,prev:l,bytes:Vo,timestamp:u}),t&&e.kind===`u`&&e.emit(void 0,{...oe(l,s,o,c,u),self:!0,online:!0,removed:!0}),R(e,{del:!0,next:void 0,optimisticGen:n,prevalidatedBytes:Vo})}let d;try{d=typeof i==`function`?i(l):i}catch(e){return Promise.reject(e)}let f=gr(d,e.maxBytes);if(typeof f==`number`)return Promise.reject(Ae(e,d,f));let[p,m]=f;if(d=A(p),e.kind===`u`&&!B(o,e,m))return Promise.reject(es(e.namespace));let g=oe(l,s,o,c,u);if(e.validate){let t=!1;try{t=e.kind===`s`?e.validate(d,g):e.validate(d,{...g,self:!0,online:!0,removed:!1})}catch(e){return Promise.reject(e)}if(!t)return Promise.reject(D(`state validation failed for "${e.namespace}"`))}let _=++e.optGen;ee(e,{gen:_,del:!1,value:d,prev:l,bytes:m,timestamp:u}),e.kind===`s`?e.emit(d,g):e.emit(d,{...g,self:!0,online:!0,removed:!1});let v=e.kind===`s`?``:o,y=e.entries.get(v)?.rec.sig;return R(e,{del:!1,next:d,...typeof i==`function`?{updater:i}:{},...y===void 0?{}:{baseSig:y},optimisticGen:_,prevalidatedJson:p,prevalidatedBytes:m})},Pe=(e,t,n,r,i)=>({namespace:e,initialValue:t,requiredRoles:n,maxBytes:r,entries:new Map,optimistic:null,optGen:0,snapshot:null,clearListeners:i,api:null,ops:[],flushState:{phase:`idle`},lastBroadcastAt:-1/0}),Fe=(e,t,n)=>(t.api=n,N()||(v.set(e,t),Ce.scheduleRepull()),n),Ie=((e,t,i)=>{let s=`s:${e}`,c=v.get(s);if(c)return c.api;let[l,u,d]=Xo(e,t,i?.maxBytes,i?.roles,a()||!!o(),!0,`makeState`,`state role gating`),[f,p,m]=ce(`state handler`),g=i?.validate,_={...Pe(e,l,d,u,m),kind:`s`,...g?{validate:g}:{},emit:p},y=()=>{if(_.optimistic){let e=r();return oe(_.optimistic.prev,n(),e,e?[...h(e)]:[],_.optimistic.timestamp)}let e=_.entries.get(``);return e?se(e.rec,e.prev,e.roles):null};return Fe(s,_,ue({get:()=>je(_),set:e=>Ne(_,!1,e),getMeta:y,onChange:(e,t)=>f(e,t,()=>{let e=y();return e?[[je(_),e]]:[]})},[`onChange`]))}),Le=((e,t,i)=>{let s=`u:${e}`,c=v.get(s);if(c)return c.api;let[l,u,d]=Xo(e,t,i?.maxBytes,i?.roles,a()||!!o(),!1,`makeUserState`,`user state role gating`),[f,m,g]=ce(`user state handler`),_=i?.validate,y={...Pe(e,l,d,u,g),kind:`u`,..._?{validate:_}:{},emit:m},b=e=>{let t=r();if(e.length===0)return[!0,t||void 0];let i=e[0];if(!i)return[!1,void 0];let a=n();if(a!==``&&i===a||t!==``&&i===t)return[!0,t||void 0];let o=Zo(y,i)?i:p(i)??i;return[t!==``&&o===t,o]},x=()=>{if(!y.optimistic||y.optimistic.del)return null;let e=r();return{...oe(y.optimistic.prev,n(),e,e?[...h(e)]:[],y.optimistic.timestamp),self:!0,online:!0,removed:!1}};return Fe(s,y,ue({get:(...e)=>{let[t,n]=b(e);return t&&y.optimistic?y.optimistic.del?y.initialValue:y.optimistic.value:n===void 0?y.initialValue:Zo(y,n)?.value??y.initialValue},getAll:()=>{if(!y.snapshot){let e={};for(let[t,n]of y.entries)n.rec.del||(e[t]=n.value);let t=r();y.optimistic&&t&&(y.optimistic.del?delete e[t]:e[t]=y.optimistic.value),y.snapshot=Object.freeze(e)}return y.snapshot},has:(...e)=>{let[t,n]=b(e);return t&&y.optimistic?!y.optimistic.del:!!(n!==void 0&&Zo(y,n))},set:e=>Ne(y,!1,e),clear:()=>Ne(y,!0),getMeta:(...e)=>{let[t,n]=b(e);if(t&&y.optimistic)return x();let r=n?Zo(y,n):void 0;return r?le(r.rec,r.prev,r.roles,!1):null},onChange:(e,t)=>f(e,t,()=>{let e=[],t=r(),n=!1;for(let[r,i]of y.entries)if(y.optimistic&&t&&r===t){n=!0;let t=x();t&&e.push([y.optimistic.value,t])}else i.rec.del||e.push([i.value,le(i.rec,i.prev,i.roles,!1)]);if(y.optimistic&&!n){let t=x();t&&e.push([y.optimistic.value,t])}return e})},[`onChange`]))}),ze=e=>{if(N()||!P(e)||m(e))return;let t=r(),n=!1;for(let e of v.values())if(e.kind===`u`&&(e.flushState.phase!==`idle`||e.ops.length>0||t&&Zo(e,t))){n=!0;break}if(n)return(async()=>{try{let t=[];for(let e of v.values()){if(e.kind!==`u`)continue;let n=e.ops.length>0;if(n)for(let n of e.ops)n.urgent=!0,t.push(n.promise.then(K,K));switch(e.flushState.phase){case`pacing`:n&&e.flushState.wake();break;case`idle`:n&&G(e);break;case`stepping`:n||t.push(e.flushState.stepPromise);break;default:O(e.flushState)}}if(t.length>0){let e;await Promise.race([Promise.allSettled(t),new Promise(t=>{e=setTimeout(t,Ro),We(e)})]),e!==void 0&&clearTimeout(e)}let n=r();if(!n||N()||!P(e)||m(e))return;let i={},a=[],o=new Set,s=0;for(let e of v.values()){if(e.kind!==`u`)continue;let t=Zo(e,n);if(!t)continue;let r=Jo(t.rec,!1),c=Qo(r);s+c>Lo||(i[t.rec.userId]=t.rec.pub,a.push(r),o.add(t.rec.sig),s+=c)}return o.size>0&&C.set(e,o),a.length>0?{ok:!0,p:i,r:a}:void 0}catch{return}})()},Be=e=>N()||!P(e)||m(e),Ve=async(t,n,r)=>{try{let r=!at(n.p)||!Array.isArray(n.r)||n.r.length>32;if(Be(t)||r){!N()&&r&&_?.(t);return}let a;try{({roomId:a}=await i())}catch{return}if(Be(t))return;let o=n.p,s=p(t),c=[],l=0,u=Date.now();for(let r of n.r){if(Be(t))return;let n=Yo(r,e,a,o),i=n&&n.k===`u`?Wo(n,ko):null;if(!i||s&&i.rec.userId!==s){_?.(t);return}let d=v.get(`u:${i.rec.ns}`);if(!d||d.kind!==`u`||i.bytes>d.maxBytes)continue;let f=await _e(i,d.requiredRoles,t);if(Be(t))return;if(f===`invalid`){_?.(t);return}if(f!==`drop`){if(l+=f.bytes,l>Ao)return;c.push({slot:d,rec:f.rec,roles:f.roles,bytes:f.bytes,seenAt:u})}}!Be(t)&&c.length>0&&S.set(t,c)}finally{r?.()}},He=(e,t)=>{let n=r();if(!n||!me||N())return;let i=[];for(let e of v.values()){let r=e.entries.get(e.kind===`s`?``:n);r&&r.rec.userId===n&&!t?.has(r.rec.sig)&&de(r.rec,e.requiredRoles)&&i.push(r.rec)}if(i.length!==0){if(ne())U(e,i,void 0,!0);else for(let t of i)he({t:`rec`,r:Jo(t,!0)},e)}},Ue=(e,t,n)=>{if(N())return;let r=C.get(e);C.delete(e);let i=S.get(e);if(i){S.delete(e);let n=[];for(let r of i)if(r.rec.userId===t){let e=ve(r.slot,r.rec,r.roles,r.bytes);e&&n.push(e.rec)}else _?.(e);W(n,e)}let a=w.get(t);if(a){w.delete(t);let n=Date.now(),r=[];for(let e of a.values())if(n-e.seenAt<zo&&v.get(`u:${e.slot.namespace}`)===e.slot&&de(e.rec,e.slot.requiredRoles)){let t=ve(e.slot,e.rec,e.roles,e.bytes);t&&r.push(t.rec)}W(r,e)}re(e,!0),n&&me&&v.size>0&&(He(e,r),Ce.onPeerJoined(e,ne()))},Ge=e=>{S.delete(e),C.delete(e),y.delete(e),re(e,!1),Ce.onPeerDisconnected(e)};return{makeState:Ie,makeUserState:Le,verifyAndApplyStateRecord:async(e,t)=>!!await be(e,t),prepareHandshakeReady:ze,stageHandshakeUserState:Ve,setUserPresence:L,onPeerJoined:Ue,onPeerDisconnected:e=>{Ge(e)},onUserLeft:e=>{if(N()||f(e))return;w.delete(e);let t=Date.now();for(let n of v.values())if(n.kind===`u`){let r=n.entries.get(e);r&&pe(n,e,r,t,[...r.roles])}},purgeBannedUser:e=>{if(N())return;L(e,!1),w.delete(e);let t=r(),n=Date.now(),i=!1;for(let r of v.values()){t&&e===t&&te(r);let a=r.kind===`s`?``:e,o=r.entries.get(a);o&&(r.kind===`u`||o.rec.userId===e)&&(pe(r,a,o,n,[]),r.kind===`s`&&(i=!0))}i&&Ce.scheduleRepull()},clearPeer:Ge,destroy:()=>{M||(M=!0,Ce.destroy(),S.clear(),C.clear(),w.clear(),E.clear(),T.clear(),y.clear(),k.forEach(e=>e.resolve(!1)),k.clear(),v.forEach(e=>{te(e);let t=e.ops.splice(0),n=[];switch(e.flushState.phase){case`pacing`:e.flushState.wake(),e.flushState={phase:`idle`};break;case`stepping`:n=e.flushState.activeOps.splice(0);break;case`idle`:break;default:O(e.flushState)}Ee(n),Ee(t),e.clearListeners()}))}}},ns=50,rs=`beforeunload`,is=new Set,as=Object.freeze([]),os=()=>is.forEach(e=>e()),ss=e=>(is.add(e),is.size===1&&addEventListener(rs,os),()=>{is.delete(e),is.size||removeEventListener(rs,os)}),cs=e=>!!(e&&typeof e==`object`&&typeof e.then==`function`),ls=(e,t,n)=>{if(e!==void 0&&!Array.isArray(e))throw D(`use must be an array of room plugins`);let r=null,i=null;for(let t of e??[]){let e=t&&typeof t==`object`?t[E]:void 0;if(!e)throw D(`invalid plugin in use[]; expected roles() or scale()`);if(e.kind===`roles`){if(r)throw D(`duplicate plugin "roles" in use[]`);r=e}else{if(i)throw D(`duplicate plugin "scale" in use[]`);i=e}}if(!r&&et.test(t))throw Oe;return r?.selfAsAdmin&&er(n)&&he(),[r,i]},us=e=>e.phase===`leaving`||e.phase===`left`,ds=e=>e.phase===`direct-pending`||e.phase===`virtual-upgrading`,fs=e=>e.phase===`virtual-only`||e.phase===`virtual-upgrading`,ps=(e,t,n,r={})=>{let{endpointIdentity:i,clientId:a,appId:o=``,roomId:s=``,password:c=``,maxUsers:l,identity:u,maxReceiveBytes:d,onBeforeLeave:f}=r;if(l!==void 0&&!st(l))throw Ee(`maxUsers`);u!==void 0&&tr({identity:u});let[p,m]=ls(r.use,s,u),h=!!p,g=i&&!cs(i)?i:void 0,_=a??(g?g.peerId:Hn()),v=g?g.peerId:``,y=``,b={phase:`active`},x=!1,S=s,C=null,w=null,T=null,E=()=>v,k=()=>y,A=()=>us(b),j=()=>b.phase===`active`,M=()=>{T=null},N=new Set,P=[],F=e=>{let[t,n,r]=ce(e);return P.push(r),[t,n]},[I,L]=F(`onPeerActivated`),[ee,te]=F(`onPeerDeactivated`),[R,ne]=F(`onRoomIdChanged`),[re,z]=F(`onLeave`),[ie,B]=F(`onPeerJoin`),[oe,se]=F(`onPeerLeave`),[le,de]=F(`onUserJoin`),[pe,he]=F(`onUserLeave`),[_e,Ce]=F(`onError`),we=e=>{A()||Ce({...e,appId:o,roomId:S})},Te=e=>{x||b.phase!==`active`||(x=!0,b={phase:`setup-failed`},queueMicrotask(()=>{we(e),Ft()}))},Oe=(i?Promise.resolve(i):Gn(o,_)).then(e=>(v=e.peerId,e),e=>{throw Te({code:`identity-failed`,message:Ge(e,`endpoint identity resolution failed`),cause:e}),e});Oe.catch(K);let ke=v?Promise.resolve(v):Oe.then(e=>e.peerId);ke.catch(K);let Ae=e=>{e&&e!==S&&(S=e,ne(e))},G=new Map,je=ar(o,s,u===void 0?void 0:{identity:u},_).then(e=>(y=e.userId,A()||ft?.setUserPresence(y,!0),M(),e),e=>{throw Te({code:`identity-failed`,message:Ge(e,`identity resolution failed`),cause:e}),e});je.catch(K);let Me=p?.selfAsAdmin&&!et.test(s)?je.then(e=>{let t=nt(s,e.userId);return A()||Ae(t),t}):void 0;Me?.catch(K);let Ne=e=>!!(e&&e.session.phase!==`direct-pending`),Pe=(e,t)=>t?!!e:Ne(e),Fe=e=>e.session.phase===`direct-active`||ds(e.session)&&e.session.verified,Be=e=>{let t=E();return t&&e===t?k():G.get(e)?.userId??w?.getPeerUserId(e)??e},Ve=e=>{let t=E();return t&&e===t?k()||void 0:G.get(e)?.userId??w?.getPeerUserId(e)},He=(e,t)=>{let n=0;for(let[r,i]of G)r!==t&&Ne(i)&&Be(r)===e&&n++;return n},Ue=(e,t,n)=>{let r=t.emittedUserId;if(!r||r===n){t.emittedUserId=n,!r&&!A()&&ft?.setUserPresence(n,!0);return}let i=k(),a=He(r,e)===0,o=He(n,e)===0;t.emittedUserId=n,A()||(a&&(!i||r!==i)&&(he({userId:r,peerId:e}),ft?.setUserPresence(r,!1),ft?.onUserLeft(r)),o&&(!i||n!==i)&&(ft?.setUserPresence(n,!0),ft?.onPeerJoined(e,n,qe(e)),de({userId:n,peerId:e,roles:dt(e)})))},We=(e,t)=>{if(!t)return;let n=G.get(e);n&&!Fe(n)&&n.userId!==t&&(n.userId=t,M(),Ne(n)&&Ue(e,n,t))},qe=e=>G.get(e)?.session.phase===`direct-active`,Je=e=>Ne(G.get(e)),Ye=e=>G.has(e),Xe=(e,t=!1)=>{let n=G.get(e)?.session;if(n&&n.phase!==`virtual-only`)return n.phase===`direct-active`||t?n.peer:void 0},Ze=(e=!1)=>{let t=[];for(let[n,r]of G)Pe(r,e)&&t.push(n);return t},$e=(e=!0)=>{let t=[];for(let n of G.keys()){let r=Xe(n,!e);r&&t.push([n,r])}return t},tt=(e=!0)=>$e(e).map(e=>e[0]),rt=(e,t)=>{switch(delete t.deferredReady,t.session.phase){case`virtual-upgrading`:t.session={phase:`virtual-only`,virtual:t.session.virtual},M();return;case`direct-pending`:case`direct-active`:G.delete(e),M();return;case`virtual-only`:return;default:O(t.session)}},it=(e,t)=>{let n=[];for(let[r,i]of G)Pe(i,t)&&Be(r)===e&&n.push(r);return n},at=e=>{let t=it(e,!1);return t.length?t:it(e,!0)},ot=(e,t=!1)=>{if(!e)return;let n=[],r=new Set,i=e=>{r.has(e)||(r.add(e),n.push(e))};for(let n of Array.isArray(e)?e:[e])if(Pe(G.get(n),t))i(n);else{let e=it(n,t);e.length?e.forEach(i):i(n)}return n},ct=(e,t=!1)=>Pe(G.get(e),t)?e:it(e,t).sort((e,t)=>{let n=qe(e);return n===qe(t)?fe(e,t):n?-1:1})[0],lt=e=>!!(e&&C?.isPeerBanned(e)),dt=(e=E())=>C?.getPeerRoles(e)??as,ft=null,pt=(e,t,n)=>{if(A())return;let r=k();n&&(!r||t!==r)&&ft?.setUserPresence(t,!0),ft?.onPeerJoined(e,t,qe(e));let i=dt(e);B({peerId:e,userId:t,roles:i}),n&&(!r||t!==r)&&de({userId:t,peerId:e,roles:i})},mt=(e,t,n,r)=>{if(!t)return;let i=k();ft?.onPeerDisconnected(e),te(e),A()||(se({peerId:e,userId:r}),n&&(!i||r!==i)&&(he({userId:r,peerId:e}),ft?.setUserPresence(r,!1),ft?.onUserLeft(r)))},ht=K,gt=(e,t)=>{let n=ot(e);return(n?Array.isArray(n)?n:[n]:Ze(!1)).flatMap(e=>Je(e)?[Promise.resolve(t(e,Xe(e,!1)))]:(me(e),[]))},_t=e=>{let t=!1,n=()=>{r()},r=Pi(e,40,150,()=>{t=!0,N.delete(n)});t||N.add(n)},vt=(e,t,n)=>{let r=Xe(e,!0);r&&(!t||r===t||n===be)&&zt.send(``,{target:e}).catch(K),Pt(e,t,n)},yt=(e,t)=>{t!==be&&we({code:`peer-error`,peerId:e,message:Ge(t,`peer error`),cause:t})},bt=(e,t)=>{Ye(e)&&yt(e,t),vt(e,void 0,t)},xt=Do({iterate:gt,isActive:Je,onPeerError:bt,preparePeer:e=>{let t=Xe(e,!1);return t?Promise.resolve(t):w?w.prepareMediaPeer(e):Promise.reject(ve)},getPeerUserId:Be,onPeerMediaPinChange:(e,t)=>{w?.setPeerMediaPinned(e,t)}}),{makeAction:St,makeInternalAction:Ct,makeInternalRequestAction:wt,handleData:Tt,clearPeer:Et,clearListeners:Dt}=no({getPeerIds:Ze,canReceiveFromPeer:(e,t)=>!lt(e)&&(Je(e)||$t.canReceiveFromPeer(e,t)),onPeerError:bt,getTransport:(e,t)=>{let n=G.get(e)?.session;if(n)switch(n.phase){case`direct-active`:return n.transport;case`direct-pending`:return t?n.transport:void 0;case`virtual-upgrading`:return t?n.transport:n.virtual;case`virtual-only`:return n.virtual;default:return O(n)}},broadcastInline:(e,t,n)=>w?w.broadcastInline(e,t,n):!1,registerActionAuthority:(e,t)=>{if(!C)throw De(`action role gating`);w?.registerActionAuthority(e,t)},getLocalActionCert:(e,t)=>C?C.getLocalActionCert(e,t):Promise.resolve(null),authorizePeerAction:(e,t,n)=>C?C.authorizePeerAction(e,t,n):!1,getPeerRoles:e=>dt(e),getPeerUserId:Be,resolveSendTarget:ot,resolveRequestTarget:ct,onUnknownType:e=>{e===`@_state`&&!A()&&jt()},...d===void 0?{}:{maxReceiveBytes:d}}),Ot=async()=>(await rn,[await je,await C?.getAuthorityInfo()]),[kt,At]=ut(512,8),jt=()=>{if(!ft){let e=ts({appId:o,getRoomId:()=>S,getSelfId:E,getLocalUserId:k,ensureReady:async()=>{let[e,t]=await Ot();return{selfId:E(),user:e,roomId:t?.roomId??S}},hasRolesPlugin:()=>h,getRolesProvider:()=>C,getScaleProvider:()=>w,isPeerActive:Je,isPeerPendingHandshake:e=>!(!$t.getPeer(e)||qe(e)),isDirectPeer:qe,getDirectPeerIds:()=>tt(!0),isUserOnline:e=>{let t=k();return!!(t&&e===t||He(e)>0)},getKnownPeerUserId:Ve,isPeerBanned:e=>!!(e&&lt(e)),getPeerRoles:e=>dt(e),makeInternalAction:Ct,onInvalidRecord:e=>{let t=E();e&&e!==t&&kt(e)&&(At(e),bt(e,Qe(`excessive invalid state records`)))}});if(A())e.destroy();else{y&&e.setUserPresence(y,!0);for(let[t,n]of G)Ne(n)&&e.setUserPresence(Be(t),!0)}ft=e}return ft},Mt=e=>{let t=G.get(e);if(!t)return[!1,!1,Be(e),void 0];let n=Ne(t),r=t.emittedUserId??t.userId??w?.getPeerUserId(e)??e,i=t.session.phase===`virtual-only`?void 0:t.session.peer,a=fs(t.session)?t.session.virtual:null;G.delete(e),a?.close?.();let o=n&&He(r,e)===0;return n&&M(),[n,o,r,i]},Nt=(e,t)=>{ft?.clearPeer(e),Et(e,t),xt.clearPeer(e)},Pt=(e,n,r)=>{let i=r===void 0?ve:Ke(r,V),a=i===be,o=Xe(e,!0);if(n){if(o!==n){if(a){if(w?.markPeerBanned(e),!Ye(e))return}else return}}else if(!Ye(e)){a&&w?.markPeerBanned(e);return}let s=G.get(e);if(!a&&o&&s?.session.phase===`virtual-upgrading`){Yt(e,i),ft?.clearPeer(e),rt(e,s),o.destroy(),w?.removeDirectPeer(e,o,i),t(e,!1);return}a&&w?.markPeerBanned(e),Yt(e,i),Nt(e,i);let[c,l,u,d]=Mt(e);mt(e,c,l,u),d?((a||r===Se)&&!A()?_t(d):d.destroy(),w?.removeDirectPeer(e,d,i),t(e,!a&&r!==Se)):c&&w?.removeDirectPeer(e,void 0,i)},Ft=()=>{if(us(b))return b.promise;let{promise:e,resolve:t,reject:r}=Promise.withResolvers();return b={phase:`leaving`,promise:e},(async()=>{f?.(),Ht.clear();for(let e of Ze(!0))$t.clearPeer(e,U);z();let t=w?tt(!1).filter(e=>{let t=G.get(e)?.session;return t&&t.phase!==`virtual-only`&&t.transport.isOpen}):void 0,r=G.size>0&&(!t||t.length>0),i=new AbortController;r&&zt.send(``,{...t?{target:t}:{},signal:i.signal}).catch(K),w&&await w.announceLeave(),r&&await new Promise(e=>{setTimeout(e,ns)}),i.abort();try{w?.destroy();for(let e of N)e();N.clear();let e=Ze(!0);for(let t of e){let e=G.get(t);if(!e)continue;let n=e.session.phase===`virtual-only`?null:e.session.peer,r=fs(e.session)?e.session.virtual:null;G.delete(t),n?.destroy(),r?.close?.()}G.clear(),M();for(let t of e)Nt(t,U)}finally{b={phase:`left`,promise:e};for(let e of[...P,xt.clearListeners,Dt,()=>ft?.destroy()])e();try{ht()}finally{n()}}})().then(t,r),e},It=wt(`ping`);It.onRequest(()=>``);let Lt=Ct(`signal`),Rt=Ct(`stream`,{maxPayloadBytes:65536}),zt=Ct(`leave`,{sendToPending:!0,receiveWhilePending:!0}),Bt=Ct(`hsdata`,{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:65536}),Vt=Ct(`hsready`,{sendToPending:!0,receiveWhilePending:!0,maxPayloadBytes:131072}),Ht=new Map,Ut=ae(256),Wt=(e=!1,t)=>{let n=new Set([k()]);for(let[e,t]of G)Ne(t)&&n.add(Be(e));if(e)for(let[e,r]of Ht)e!==t&&n.add(r);return n},Gt=(e,t=!1)=>{if(l===void 0||Je(e))return!1;let n=Wt(t,e),r=G.get(e)?.userId??w?.getPeerUserId(e)??Ut.get(e)??e;return!n.has(r)&&n.size>=l},Kt=e=>{let t=G.get(e)?.userId??w?.getPeerUserId(e)??Ut.get(e);return!lt(E())&&!lt(e)&&!(t!==void 0&&Gt(e,!0))},qt=(e,t,n)=>{if(Xe(e,!0)!==t)return;let r=n===ye,i=r?be:Se;if(r)w?.markPeerBanned(e);else{let t=G.get(e)?.userId??w?.getPeerUserId(e);t&&Ut.set(e,t)}let a=r?C?.getBanReason(Be(e))??C?.getBanReason(e):void 0;$t.clearPeer(e,i),ft?.clearPeer(e),Ht.delete(e),Vt.send({ok:!1,err:n,...a===void 0?{}:{reason:a}},{target:e}).catch(K).finally(()=>{Xe(e,!0)===t&&Pt(e,t,i)})},Jt=(e,t)=>lt(e)?(qt(e,t,ye),!1):l===void 0||Je(e)?!0:Gt(e,!0)?(qt(e,t,W),!1):(Ht.set(e,Be(e)),!0),Yt=(e,t)=>{$t.clearPeer(e,t),Ht.delete(e)},Xt=(e,t)=>{if(e&&typeof e==`object`&&e.ok===!0){if($t.getPeer(t)&&!qe(t)&&!lt(t)&&!Gt(t)){jt().stageHandshakeUserState(t,e,()=>{!A()&&$t.getPeer(t)&&an(``,t)});return}an(``,t)}else an(e,t)},Zt=(e,t,n)=>{if(n&&Xe(e,!0)!==n)return;let r=G.get(e);if(!r||!ds(r.session))return;if(r.userId=t.userId,M(),lt(e)||lt(t.userId))throw w?.markPeerBanned(e),be;let i=r.deferredReady;delete r.deferredReady,r.session={...r.session,verified:!0},w?.setPeerSignPublicKey(e,t.peerPubKey),i!==void 0&&queueMicrotask(()=>{let t=G.get(e);t&&Fe(t)&&(!n||Xe(e,!0)===n)&&Xt(i,e)})},Qt={get selfId(){return E()},appId:o,initialRoomId:s,password:c,...l===void 0?{}:{maxUsers:l},getRoomId:()=>S,setEffectiveRoomId:Ae,getLocalEndpointIdentity:()=>Oe,getLocalUserIdentity:()=>je,getPeerUserId:Be,getKnownPeerUserId:Ve,getUserPeerIds:at,setPeerUserId:We,getActivePeerIds:()=>Ze(!1),getDirectActivePeerIds:()=>tt(!0),getAllPeerIds:()=>Ze(!0),isPeerActive:Je,getPeerHandle:Xe,kickPeer:(e,t)=>vt(e,void 0,t),emitError:we,makeInternalAction:Ct,deliverRawData:(e,t)=>{lt(e)||Tt(e,t)},getRolesProvider:()=>C,getScaleProvider:()=>w,activateVirtualPeer:(e,t)=>{if(!j()||lt(e)||Gt(e,!0))return t.close?.(),!1;if(qe(e))return t.close?.(),!0;let n=G.get(e),r=Ne(n),i=n?.userId??w?.getPeerUserId(e)??e,a=!r&&He(i,e)===0;if(!n)G.set(e,{session:{phase:`virtual-only`,virtual:t},userId:i,emittedUserId:i});else switch(n.userId=i,n.session.phase){case`virtual-only`:n.session.virtual!==t&&n.session.virtual.close?.(),n.session={phase:`virtual-only`,virtual:t};break;case`virtual-upgrading`:n.session.virtual!==t&&n.session.virtual.close?.(),n.session={...n.session,virtual:t};break;case`direct-pending`:n.session={phase:`virtual-upgrading`,virtual:t,peer:n.session.peer,transport:n.session.transport,verified:n.session.verified},n.emittedUserId=i;break;case`direct-active`:break;default:O(n.session)}return M(),r||pt(e,i,a),!0},deactivateVirtualPeer:(e,t)=>{if(qe(e))return;let n=G.get(e);if(!n||!fs(n.session))return;let r=Ke(t,V),i=n.emittedUserId??n.userId??w?.getPeerUserId(e)??e,a=n.session.virtual;n.session.phase===`virtual-upgrading`?(n.session={phase:`direct-pending`,peer:n.session.peer,transport:n.session.transport,verified:n.session.verified},delete n.emittedUserId):G.delete(e),a.close?.();let o=He(i,e)===0;M(),Ye(e)||Nt(e,r),mt(e,!0,o,i)},purgeBannedUserState:e=>{ft?.purgeBannedUser(e)},onRolesChanged:M,onPeerActivated:(e,t)=>I(e,t,()=>$e(!0)),onPeerDeactivated:ee,onRoomIdChanged:R,onLeave:re},$t=go({selfIdP:ke,onPeerHandshake:po({endpointIdentityP:Oe,appId:o,roomId:Me??s,getUserIdentity:()=>je,onVerified:Zt}).run,onHandshakeError:(e,t)=>{t===be||lt(e)||we({code:`handshake-failed`,peerId:e,message:Ge(t,`handshake failed`),cause:t})},deferResponderReady:l!==void 0,sendHandshakeData:(e,t,n)=>Bt.send(e,{target:t,...n===void 0?{}:{metadata:n}}),sendHandshakeReady:(e,t)=>Vt.send(e,{target:t}),onLocalHandshakePassed:(e,t)=>lt(e)?(qt(e,t,ye),!1):!Gt(e)||(qt(e,t,W),!1),acquireAdmissionSlot:(e,t)=>Xe(e,!0)!==t||A()?!1:Jt(e,t),beforeSendHandshakeReady:(e,t)=>Xe(e,!0)===t&&!lt(e)&&ft?ft.prepareHandshakeReady(e):void 0,onActivate:(e,t)=>{if(lt(e)){Ht.delete(e),vt(e,t,be);return}if(Gt(e)){qt(e,t,W);return}let n=G.get(e);if(Ht.delete(e),!n||!ds(n.session)||n.session.peer!==t)return;let r=n.session.phase===`virtual-upgrading`,i=n.session.phase===`virtual-upgrading`?n.session.virtual:null,a=n.userId??e;n.userId=a,delete n.deferredReady;let o=!r&&He(a,e)===0;n.session={phase:`direct-active`,peer:t,transport:n.session.transport},i?.close?.(),M(),w?.addDirectPeer(e,t),L(e,t),t.setHandlers({signal:n=>{Xe(e,!1)===t&&Lt.send(n,{target:e}).catch(K)}}),r?(Ue(e,n,a),ft?.onPeerJoined(e,a,!0)):(n.emittedUserId=a,pt(e,a,o))},onFailure:(e,t,n)=>{Ht.delete(e),n===be?qt(e,t,ye):vt(e,t,n)}}),en,tn,nn=null;if(p)try{let e=p.setup(Qt,Me);C=e.provider,en=e.api}catch(e){nn={error:e},Te({code:`plugin-failed`,plugin:`roles`,message:Ge(e,`roles setup failed`),cause:e})}if(m&&!nn)try{let e=m.setup(Qt);w=e.provider,tn=e.api}catch(e){nn={error:e},Te({code:`plugin-failed`,plugin:`scale`,message:Ge(e,`scale setup failed`),cause:e})}let rn=nn?Promise.reject(nn.error):Ie([Oe,je,...Me?[Me]:[]]).then(K);rn.catch(K),w&&!nn&&jt();let an=(e,t)=>{if(!A()){if(e&&typeof e==`object`&&e.ok===!1){if(!$t.getPeer(t)||qe(t))return;if(e.err===`room full`){$t.clearPeer(t,Se),we({code:`room-full`,peerId:t,message:W}),Pt(t,Xe(t,!0),Se);return}if(e.err===`peer banned`){let n=typeof e.reason==`string`&&e.reason.length<=512?e.reason:void 0;$t.clearPeer(t,be),we(H(n,t)),vt(t,Xe(t,!0),be);return}}$t.receiveReady(t)}};Lt.onMessage((e,{peerId:t})=>{Xe(t,!1)?.signal(e)}),Rt.onMessage((e,{peerId:t})=>{xt.receiveStreamMeta(e,t)}),zt.onMessage((e,{peerId:t})=>Pt(t,void 0,xe)),Bt.onMessage((e,{peerId:t,metadata:n})=>{A()||$t.receiveData(e,t,n)}),Vt.onMessage((e,{peerId:t})=>{if(A())return;let n=G.get(t);!n||!Fe(n)?n&&ds(n.session)&&!n.session.verified&&$t.getPeer(t)&&(n.deferredReady=e):Xt(e,t)}),e((e,t)=>{if(!j()||!Kt(t)){e.destroy();return}let n=G.get(t);if(n)switch(n.session.phase){case`virtual-only`:ft?.clearPeer(t);break;case`direct-pending`:case`virtual-upgrading`:{let r=n.session.peer;if(r===e)return;let i=D(`peer replaced`);r.destroy(),Yt(t,i),ft?.clearPeer(t);let a=G.get(t);a&&Xe(t,!0)===r&&rt(t,a);break}case`direct-active`:{let r=n.session.peer;if(r===e)return;let i=D(`peer replaced`);r.destroy(),Yt(t,i);let[a,o,s]=Mt(t);Nt(t,i),mt(t,a,o,s),w?.removeDirectPeer(t,r,i);break}default:O(n.session)}let r=Fi(e,()=>{let e=G.get(t)?.session;return!!(e&&e.phase!==`virtual-only`&&e.transport===r)}),i=G.get(t);i?.session.phase===`virtual-only`?(delete i.deferredReady,i.session={phase:`virtual-upgrading`,virtual:i.session.virtual,peer:e,transport:r,verified:!1}):G.set(t,{session:{phase:`direct-pending`,peer:e,transport:r,verified:!1}}),$t.addPeer(t,e),e.setHandlers({data:n=>{Xe(t,!0)===e&&!lt(t)&&(w?.handleFrame(t,n)||Tt(t,n))},stream:e=>{lt(t)||xt.receiveRemoteStream(t,e)},close:()=>Pt(t,e,ve),error:n=>{ge(`peer`,n),Xe(t,!0)===e&&yt(t,n),Pt(t,e,n)}}),$t.start(t,e)}),Le&&(ht=ss(()=>{Ft().catch(K)}));let on={ready:rn,makeAction:St,makeState:((e,t,n)=>jt().makeState(e,t,n)),makeUserState:((e,t,n)=>jt().makeUserState(e,t,n)),leave:Ft,ping:async e=>{let t=Date.now();return await It.request(``,{target:e}),Date.now()-t},getSelf:async()=>{let[e,t]=await Ot();return{peerId:E(),userId:e.userId,identityPersistence:e.persistence??`none`,roomId:t?.roomId??S,baseRoomId:t?.baseRoomId??s,isAdmin:t?.isAdmin??!1,roles:t?.roles??[]}},getPeers:()=>ze(Ze(!1).map(e=>{let t=Xe(e,!1),n=!!t;return[e,{userId:Be(e),connection:t?t.connection:null,direct:n,hops:n?1:w?.getRoute(e)?.hops??2,roles:[...dt(e)]}]})),getUsers:()=>{if(T)return T;let e=k(),t={};for(let n of Ze(!1)){let r=Be(n);e&&r===e||(t[r]??={peerIds:[],roles:dt(r)}).peerIds.push(n)}let n={};for(let[e,r]of Re(t))n[e]=Object.freeze({peerIds:Object.freeze(r.peerIds),roles:Object.isFrozen(r.roles)?r.roles:Object.freeze([...r.roles])});return T=Object.freeze(n),T},addStream:(e,t={})=>xt.addStream(e,t,Rt.send),removeStream:(e,t={})=>{xt.removeStream(e,t.target)},replaceTrack:(e,t,n={})=>xt.replaceTrack(e,t,n.target),...en,...tn,onPeerJoin:(e,t)=>ie(e,t,()=>Ze(!1).map(e=>[{peerId:e,userId:Be(e),roles:[...dt(e)]}])),onPeerLeave:oe,onUserJoin:(e,t)=>le(e,t,()=>{let e=k(),t=[],n=new Set;for(let r of Ze(!1)){let i=Be(r);(!e||i!==e)&&!n.has(i)&&(n.add(i),t.push([{userId:i,peerId:r,roles:[...dt(r)]}]))}return t}),onUserLeave:pe,onPeerStream:xt.onPeerStream,onError:_e};return ue(on,[`onPeerJoin`,`onPeerLeave`,`onUserJoin`,`onUserLeave`,`onPeerStream`,`onError`,...en?[`onRoleChange`]:[]]),[on,{localEndpointP:Oe,effectiveRoomIdP:Me,hasSetupFailed:()=>x,getScaleProvider:()=>w,setOnScaleTargetsChanged:e=>{w?.setOnTargetsChanged(e)},canConnectPeer:Kt,emitError:e=>{A()||Ce(e)}}]},ms=5333,hs=[233,533,1333],gs=(e,t)=>{let n={...e};for(let[e,r]of Re(t))r!==void 0&&(n[e]=r);return n},_s=(e,t)=>{let n=e.get(t);return n||(n=new Map,e.set(t,n)),n},vs=({defaultConfig:e,init:t,subscribe:n,announce:r})=>{let i=Hn(),a=new Map;return((o,s,...c)=>{if(!o)throw D(`config map required`);if(c.length>0&&c[0]!==void 0)throw D(`joinRoom takes 2 arguments; register error listeners via room.onError(fn)`);let l=e?gs(e,o):o,{appId:u}=l;if(!u)throw je(`appId`);if(!s)throw je(`roomId`);if(l.maxReceiveBytes!==void 0&&!st(l.maxReceiveBytes))throw Ee(`maxReceiveBytes`);if(l.maxUsers!==void 0&&!st(l.maxUsers))throw Ee(`maxUsers`);tr(l);let d=a.get(u)?.get(s);if(d?.phase===`occupied`)throw D(`already joined room "${s}" for appId "${u}"`);d?.phase===`leaving`&&d.finalizeCleanup();let f={phase:`active`},p=`unconfirmed`,m=s,h,g=K,_=K,v=K,y=()=>f.phase!==`active`,b=new Map,x=[],C=e=>qe(S,u,e),w=e=>{let t=a.get(u);if(!t)return;let n=t.get(s);if(n&&e(n)&&t.delete(s),m!==s){let n=t.get(m);n&&e(n)&&t.delete(m)}t.size===0&&a.delete(u)},E=()=>{if(f.phase!==`left`){f={phase:`left`,relaysStopped:!1},g=K,w(e=>e.phase===`occupied`&&e.room===j||e.phase===`leaving`&&e.finalizeCleanup===E);for(let e of b.values())e.connectedPeer&&!e.connectedPeer.isDead&&e.connectedPeer.destroy(),e.answeringPeer&&!e.answeringPeer.isDead&&e.answeringPeer.destroy(),Ta(e),ba(e),e.connection={phase:`disconnected`};b.clear(),v()}},k=e=>{for(let t of e)t.announce.phase===`active`&&(t.announce.timer=Ue(t.announce.timer))},A=[],[j,M]=ps(e=>{g=e},(e,t=!0)=>{if(f.phase===`left`)return;let n=b.get(e);n?.connectedPeer&&Ca(n,n.connectedPeer),_a(b),t&&_()},E,{clientId:i,appId:u,roomId:s,...l.password===void 0?{}:{password:l.password},...l.maxUsers===void 0?{}:{maxUsers:l.maxUsers},...l.use===void 0?{}:{use:l.use},...l.identity===void 0?{}:{identity:l.identity},...l.maxReceiveBytes===void 0?{}:{maxReceiveBytes:l.maxReceiveBytes},onBeforeLeave:()=>{f.phase===`active`&&(f={phase:`leaving-flush`}),k(A);let e=_s(a,u),t={phase:`leaving`,finalizeCleanup:E},n=e.get(s);if((!n||n.phase!==`occupied`||n.room===j)&&e.set(s,t),m!==s){let n=e.get(m);(!n||n.phase!==`occupied`||n.room===j)&&e.set(m,t)}}});try{let e=M.localEndpointP.then(e=>e.peerId);e.catch(K);let i=e=>{f.phase!==`left`&&M.emitError(e)},o={config:l,appId:u,roomId:s,peerId:``},c=M.effectiveRoomIdP?.then(e=>{if(m=e,o.roomId=e,e!==s&&f.phase===`active`){let t=_s(a,u),n=t.get(e);n?.phase===`leaving`&&n.finalizeCleanup(),t.has(e)||t.set(e,{phase:`occupied`,room:j})}return e});c?.catch(K);let d=e=>{let t=c?c.then(e):e(s);return t.catch(K),t},S=d(e=>Rt(C(e))),w=Ie([c??Promise.resolve(s),e]).then(([e,t])=>(h=t,o.peerId=t,Rt(qe(C(e),t))));w.catch(K);let E=d(e=>Bt(l.password??``,u,e)),N=e=>async(t,n,r)=>({type:t.type,sdp:await e(E,t.sdp,Gi(t.type,n,r))}),P=N(Ut),F=N(Ht),I=!1,L=!1,{checkout:ee,getOffers:te,claimLeased:R,reclaimLeased:ne,destroy:re}=Ma(()=>Wa(!0,l)),z=async(e,t,n)=>{let r=await e.getOffer();if(!r||r.type!==`offer`)throw D(`failed to get offer for peer`);return(await F(r,t,n)).sdp},ie=(e,t)=>{if(y()){e.destroy();return}let n=Da(b,t);if(n.connectedPeer&&n.connectedPeer!==e){if(ta(n.connectedPeer)!==`stale`){e.destroy();return}wa(n)}Sa(n,e),g(e,t),Ta(n),e.isDead&&n.connectedPeer===e&&(Ca(n,e),_a(b))},B=!!l.passive,ae=K,oe=K;_=()=>{ae(),!(B||!I||L)&&(L=!0,queueMicrotask(()=>{L=!1,f.phase===`active`&&oe()}))};let{handleMessage:se,dialPeer:ce}=Oa({appId:u,getRoomId:()=>m,config:l,peerStates:b,getRootTopicPlaintext:()=>C(m),rootTopicP:S,selfTopicP:w,toPlain:P,toCipher:F,isLeaving:y,onError:i,checkoutOffers:ee,claimLeasedOffer:R,reclaimLeasedOffer:ne,encryptOffer:z,initPeer:Wa,connectPeer:ie,disconnectPeer:(e,t)=>{if(f.phase===`left`)return;let n=b.get(t);n?.connectedPeer===e&&(wa(n),_a(b),_())},announceIntervals:x,announceIntervalMs:ms,getSelfIdNow:()=>h,selfIdP:e,onPeerDiscovered:e=>{M.canConnectPeer(e)&&M.getScaleProvider()?.notePeerDiscovered(e)&&ae()},shouldConnectPeer:(e,t)=>M.canConnectPeer(e)&&(M.getScaleProvider()?.shouldConnectPeer(e,t)??!0)});ae=()=>{let e=M.getScaleProvider();if(!(y()||B||!e))for(let t of e.getTargetNeighbors())ce(t)};let le=t(l);A=(Array.isArray(le)?le:[le]).map(e=>{let t=Promise.resolve(e);return t.catch(K),{rawItem:e,relayP:t,leaseReleased:!1,subscription:{phase:`booting`},announce:{phase:`waiting`},gen:0,intervalMs:ms,attempts:0,errors:0,initial:`pending`}});let ue=e=>{e.leaseReleased||(e.leaseReleased=!0,Vr(e.rawItem))};v=()=>{if(!(f.phase===`left`&&f.relaysStopped)){f={phase:`left`,relaysStopped:!0},k(A);for(let e of A){let t=e.subscription;e.subscription={phase:`closed`},e.gen+=1,e.announce={phase:`closed`},t.phase===`subscribed`&&t.unsub(),t.phase!==`subscribing`&&ue(e)}re()}};let de=A.length,fe=e=>{p===`error-reported`||M.hasSetupFailed()||y()||(p=`error-reported`,queueMicrotask(()=>{!y()&&!M.hasSetupFailed()&&i({code:`relay-failed`,message:Ge(e,`all signaling relays failed`),appId:u,roomId:m,...e===void 0?{}:{cause:e}})}))},me=e=>{p===`unconfirmed`&&de>0&&A.every(e=>e.subscription.phase===`boot-failed`)&&fe(e)},he=(e,t)=>{switch(e.subscription.phase){case`booting`:case`subscribing`:e.subscription={phase:`boot-failed`},me(t);return;case`subscribed`:case`closed`:case`boot-failed`:return;default:O(e.subscription)}};A.forEach(e=>{let t=e.relayP[T];typeof t==`function`&&t().then(t=>{t&&he(e,t)})});let ge=A.map(async(t,r)=>{let i,a;try{[i,a]=await Ie([S,w])}catch{return t.subscription={phase:`closed`},ue(t),K}if(y())return t.subscription={phase:`closed`},ue(t),K;let s;try{s=await t.relayP}catch(e){return he(t,e),ue(t),K}if(y())return t.subscription={phase:`closed`},ue(t),K;t.subscription={phase:`subscribing`};try{let c=await n(s,i,a,se(r),t=>e.then(e=>te(t,(t,n)=>z(t,e,n))),o);return y()||(e=>e.subscription.phase===`closed`)(t)?(c(),t.subscription={phase:`closed`},ue(t),K):(t.subscription={phase:`subscribed`,unsub:c},p===`unconfirmed`&&(p=`healthy`),c)}catch(e){return t.subscription={phase:`boot-failed`},ue(t),me(e),K}});return B||Ie([S,w]).then(([e,t])=>{if(y())return;let n=(e,t)=>!y()&&e.announce.phase===`active`&&e.gen===t,i=async(a,s,c,u)=>{if(!n(s,u))return;let d,f=s.initial===`pending`;try{d=await r(a,e,t,o),s.errors=0,f&&(s.initial=`succeeded`)}catch(e){if(y()||s.announce.phase===`closed`)return;if(s.errors===0&&l.relayConfig?.warnOnRelayFailure!==!1&&pe(`announce failed - ${Ge(e,``)}`),s.errors+=1,f){s.initial=`failed`;let t=A.some(e=>e.initial===`succeeded`),n=de>0&&A.every(e=>e.subscription.phase===`boot-failed`||e.announce.phase!==`waiting`&&e.initial!==`pending`);!t&&n&&fe(e)}}if(!n(s,u))return;if(typeof d==`number`)x[c]=d,s.intervalMs=d;else if(typeof d==`object`&&d){if(`stopAnnouncing`in d){s.announce={phase:`closed`};return}s.intervalMs=d.nextAnnounceMs,I||=d.reannounceOnDisconnect===!0}let p=s.attempts++,m=hs[p]??(p===3&&typeof d==`object`?ms:void 0),h=typeof m==`number`?Math.min(s.intervalMs,m):s.intervalMs,g=setTimeout(()=>{s.announce.phase===`active`&&s.announce.timer===g&&(s.announce.timer=null),i(a,s,c,u)},h);We(g),s.announce.phase===`active`?s.announce.timer=g:clearTimeout(g)};oe=()=>{k(A),A.forEach((e,t)=>{if(e.subscription.phase!==`subscribed`||e.announce.phase===`closed`)return;let r=++e.gen;e.attempts=0,e.announce={phase:`active`,timer:null},e.relayP.then(a=>{a&&n(e,r)&&i(a,e,t,r)},K)})},ge.forEach((e,t)=>{let r=A[t];r&&e.then(e=>{if(y()||e===K||r.announce.phase!==`waiting`)return;let{gen:a}=r;r.announce={phase:`active`,timer:null},r.relayP.then(e=>{e&&n(r,a)&&i(e,r,t,a)},K)},K)})},K),M.setOnScaleTargetsChanged(e=>{if(!y()&&!B)for(let t of e)ce(t)}),_s(a,u).set(s,{phase:`occupied`,room:j}),j}catch(e){throw f={phase:`left`,relaysStopped:!1},v(),j.leave().catch(K),e}})},ys=6e4,bs=(e,t,n,r)=>({kind:t,appId:e.appId,roomId:e.roomId,rootTopic:n,selfTopic:r,peerId:e.peerId}),xs=({defaultConfig:e,steadyAnnounceIntervalMs:t=ys,reannounceOnDisconnect:n=!0,init:r,subscribeTopic:i,publishTopic:a})=>vs({...e===void 0?{}:{defaultConfig:e},init:r,subscribe:async(e,t,n,r,o,s)=>{let c=!1,l=(r,i)=>{if(!c)try{Promise.resolve(a(e,r,i,bs(s,`signal`,t,n))).catch(K)}catch{}},u=(e,t)=>{if(!c)return r(e,t,l)},d=await i(e,n,u,bs(s,`self`,t,n)),f;try{f=await i(e,t,u,bs(s,`root`,t,n))}catch(e){throw c=!0,d(),e}return()=>{c||(c=!0,d(),f())}},announce:async(e,r,i,o)=>{let s=await a(e,r,{peerId:o.peerId},bs(o,`announce`,r,i));return typeof s==`number`?s:typeof s==`object`&&s?`stopAnnouncing`in s?s:{nextAnnounceMs:s.nextAnnounceMs??t,reannounceOnDisconnect:s.reannounceOnDisconnect??n}:{nextAnnounceMs:t,reannounceOnDisconnect:n}}}),Ss=Object.freeze,Cs=115792089237316195423570985008687907853269984665640564039457584007908834671663n,ws=115792089237316195423570985008687907852837564279074904382605163141518161494337n,Ts=55066263022277343669578718895168534326250603453777594175500187360389116729240n,Es=32670510020758816978083085130507043184471273380659243275938904335757337482424n,Ds=Ss({p:Cs,n:ws,h:1n,a:0n,b:7n,Gx:Ts,Gy:Es}),Os=32,ks=e=>e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&e.BYTES_PER_ELEMENT===1,As=(e,t,n=``)=>{if(ks(e)&&(t===void 0||e.length===t))return e;let r=ks(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=(n?`"${n}" `:``)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)},js=e=>Uint8Array.from(e),Ms=(e,t,n)=>js(As(e,n,t)),Ns=(e,t)=>e.toString(16).padStart(t,`0`),Ps=e=>{let t=``;for(let n of As(e))t+=Ns(n,2);return t},Fs=e=>{let t=`hex invalid`;if(typeof e!=`string`)throw TypeError(t);if(e.length%2||!/^[\da-f]*$/i.test(e))throw RangeError(t);let n=new Uint8Array(e.length/2);for(let t=0,r=0;t<n.length;t++,r+=2){let i=e.charCodeAt(r),a=e.charCodeAt(r+1);n[t]=((i&15)+(i>>6)*9)*16+(a&15)+(a>>6)*9}return n},Is=()=>{let e=globalThis?.crypto?.subtle;if(e)return e;throw Error(`crypto.subtle must be defined, consider polyfill`)},Ls=(...e)=>{let t=0;for(let n of e)t+=As(n).length;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n},Rs=(e=Os)=>{let t=globalThis?.crypto;if(typeof t?.getRandomValues!=`function`)throw Error(`crypto.getRandomValues must be defined, consider polyfill`);return t.getRandomValues(new Uint8Array(e))},zs=BigInt,Bs=(e,t,n,r=`bad number: out of range`)=>{if(typeof e!=`bigint`)throw TypeError(r);if(t<=e&&e<n)return e;throw RangeError(r)},q=(e,t=Cs)=>(e%=t)>=0n?e:t+e,Vs=e=>q(e,ws),Hs=(e,t)=>{if(e===0n)throw Error(`invert: expected non-zero number`);if(t<=1n)throw Error(`invert: expected modulus > 1, got `+t);let n=q(e,t),r=t,i=0n,a=1n;for(;n!==0n;){let e=r/n,t=r-n*e,o=i-a*e;r=n,n=t,i=a,a=o}if(r!==1n)throw Error(`invert: does not exist`);return q(i,t)},Us=e=>{let t=uc[e];if(typeof t!=`function`)throw Error(`hashes.`+e+` not set`);return t},Ws=(e,t,n)=>As(Us(e)(t,n),Os,`digest`),Gs=async(e,t,n)=>As(await Us(e)(t,n),Os,`digest`),Ks=e=>{if(e instanceof tc)return e;throw TypeError(`Point expected`)},qs=`bad point: not on curve`,Js=e=>q(q(e*e)*e+7n),Ys=e=>Bs(e,0n,Cs),Xs=e=>Bs(e,1n,Cs),Zs=e=>Bs(e,1n,ws),Qs=e=>!(e&1n),$s=e=>Uint8Array.of(Qs(e)?2:3),ec=e=>{let t=Js(Xs(e)),n=1n;for(let e=t,r=115792089237316195423570985008687907853269984665640564039457584007908834671664n/4n;r>0n;r>>=1n)r&1n&&(n=n*e%Cs),e=e*e%Cs;if(q(n*n)!==t)throw Error(`sqrt invalid`);return new tc(e,Qs(n)?n:q(-n),1n)},tc=class e{static BASE;static ZERO;X;Y;Z;constructor(e,t,n){this.X=Ys(e),this.Y=Xs(t),this.Z=Ys(n),Ss(this)}static CURVE(){return Ds}static fromAffine(t){let{x:n,y:r}=t;return n===0n&&r===0n?rc:new e(n,r,1n)}static fromBytes(t){As(t);let n=t.length,r=t[0],i=oc(t,1,33);try{if(n===33&&(r===2||r===3)){let e=ec(i);return r===3?e.negate():e}if(n===65&&r===4)return new e(i,oc(t,33,65),1n).assertValidity()}catch{throw Error(qs)}throw Error(qs)}static fromHex(t){return e.fromBytes(Fs(t))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(e){let{X:t,Y:n,Z:r}=this,{X:i,Y:a,Z:o}=Ks(e);return q(t*o)===q(i*r)&&q(n*o)===q(a*r)}is0(){return this.Z===0n}negate(){return new e(this.X,q(-this.Y),this.Z)}double(){return this.add(this)}add(t){let{X:n,Y:r,Z:i}=this,{X:a,Y:o,Z:s}=Ks(t),c=0n,l=0n,u=0n,d=0n,f=q(7n*3n),p=q(n*a),m=q(r*o),h=q(i*s),g=q(n+r),_=q(a+o);g=q(g*_),_=q(p+m),g=q(g-_),_=q(n+i);let v=q(a+s);return _=q(_*v),v=q(p+h),_=q(_-v),v=q(r+i),l=q(o+s),v=q(v*l),l=q(m+h),v=q(v-l),d=q(c*_),l=q(f*h),d=q(l+d),l=q(m-d),d=q(m+d),u=q(l*d),m=q(p+p),m=q(m+p),h=q(c*h),_=q(f*_),m=q(m+h),h=q(p-h),h=q(c*h),_=q(_+h),p=q(m*_),u=q(u+p),p=q(v*_),l=q(g*l),l=q(l-p),p=q(g*m),d=q(v*d),d=q(d+p),new e(l,u,d)}subtract(e){return this.add(Ks(e).negate())}multiply(e,t=!0){if(!t&&e===0n)return rc;if(Zs(e),e===1n)return this;if(this.equals(nc))return Ic(e).p;let n=rc,r=nc,i=this;for(let a=0;t?a<256:e>0n;a++)e&1n?n=n.add(i):t&&(r=r.add(i)),i=i.double(),e>>=1n;return n}multiplyUnsafe(e){return this.multiply(e,!1)}toAffine(){let{X:e,Y:t,Z:n}=this;if(n===0n)return{x:0n,y:0n};if(n===1n)return{x:e,y:t};let r=Hs(n,Cs);if(q(n*r)!==1n)throw Error(`inverse invalid`);return{x:q(e*r),y:q(t*r)}}assertValidity(){let{x:e,y:t}=this.toAffine();if(Xs(e),Xs(t),q(t*t)!==Js(e))throw Error(qs);return this}toBytes(e=!0){let{x:t,y:n}=this.assertValidity().toAffine(),r=sc(t);return e?Ls($s(n),r):Ls(Uint8Array.of(4),r,sc(n))}toHex(e){return Ps(this.toBytes(e))}},nc=new tc(Ts,Es,1n),rc=new tc(0n,1n,0n);tc.BASE=nc,tc.ZERO=rc;var ic=(e,t,n)=>nc.multiply(t,!1).add(e.multiply(n,!1)).assertValidity(),ac=e=>zs(`0x`+(Ps(e)||`0`)),oc=(e,t,n)=>ac(e.subarray(t,n)),sc=e=>Fs(Ns(Bs(e,0n,2n**256n),64)),cc=e=>Bs(ac(As(e,Os,`secret key`)),1n,ws,`invalid secret key: outside of range`),lc=`SHA-256`,uc={hmacSha256Async:async(e,t)=>{let n=Is(),r=await n.importKey(`raw`,e,{name:`HMAC`,hash:lc},!1,[`sign`]);return new Uint8Array(await n.sign(`HMAC`,r,t))},hmacSha256:void 0,sha256Async:async e=>new Uint8Array(await Is().digest(lc,e)),sha256:void 0},dc=e=>{if(e=e===void 0?Rs(48):e,As(e),e.length<48||e.length>1024)throw RangeError(`expected 48-1024b`);return sc(q(ac(e),ws-1n)+1n)},fc=e=>t=>{let n=dc(t);return{secretKey:n,publicKey:e(n)}},pc=e=>Uint8Array.from(`BIP0340/`+e,e=>e.charCodeAt(0)),mc=(e,...t)=>{let n=Ws(`sha256`,pc(e));return Ws(`sha256`,Ls(n,n,...t))},hc=(e,...t)=>Gs(`sha256Async`,pc(e)).then(e=>Gs(`sha256Async`,Ls(e,e,...t))),gc=e=>{let t=cc(e),{x:n,y:r}=nc.multiply(t).assertValidity().toAffine();return{d:Qs(r)?t:Vs(-t),px:sc(n)}},_c=e=>Vs(ac(e)),vc=(...e)=>_c(mc(`challenge`,...e)),yc=async(...e)=>_c(await hc(`challenge`,...e)),bc=e=>gc(e).px,xc=fc(bc),Sc=(e,t,n)=>{let r=Ms(e,`message`),{px:i,d:a}=gc(t);return{m:r,px:i,d:a,a:As(n,Os)}},Cc=e=>{let t=_c(e);if(t===0n)throw Error(`sign failed: k is zero`);let{px:n,d:r}=gc(sc(t));return{rx:n,k:r}},wc=(e,t,n,r)=>Ls(t,sc(Vs(e+n*r))),Tc=`invalid signature produced`,Ec=(e,t,n=Rs(Os))=>{let{m:r,px:i,d:a,a:o}=Sc(e,t,n),{rx:s,k:c}=Cc(mc(`nonce`,sc(a^ac(mc(`aux`,o))),i,r)),l=wc(c,s,vc(s,i,r),a);if(!Ac(l,r,i))throw Error(Tc);return l},Dc=async(e,t,n=Rs(Os))=>{let{m:r,px:i,d:a,a:o}=Sc(e,t,n),{rx:s,k:c}=Cc(await hc(`nonce`,sc(a^ac(await hc(`aux`,o))),i,r)),l=wc(c,s,await yc(s,i,r),a);if(!await jc(l,r,i))throw Error(Tc);return l},Oc=(e,t)=>e instanceof Promise?e.then(t):t(e),kc=(e,t,n,r)=>{let i=As(e,64,`signature`),a=As(t,void 0,`message`),o=As(n,Os,`publicKey`),s,c,l,u;try{s=ec(ac(o)),c=Xs(oc(i,0,Os)),l=Zs(oc(i,Os,64)),u=Ls(sc(c),o,a)}catch{return!1}return Oc(r(u),e=>{try{let{x:t,y:n}=ic(s,l,Vs(-e)).toAffine();return!(!Qs(n)||t!==c)}catch{return!1}})},Ac=(e,t,n)=>kc(e,t,n,vc),jc=async(e,t,n)=>kc(e,t,n,yc),Mc=Ss({keygen:xc,getPublicKey:bc,sign:Ec,verify:Ac,signAsync:Dc,verifyAsync:jc}),Nc=()=>{let e=[],t=nc,n=t;for(let r=0;r<33;r++){n=t,e.push(n);for(let r=1;r<128;r++)n=n.add(t),e.push(n);t=n.double()}return e},Pc=void 0,Fc=(e,t)=>{let n=t.negate();return e?n:t},Ic=e=>{let t=Pc||=Nc(),n=rc,r=nc;for(let i=0;i<33;i++){let a=Number(e&255n);e>>=8n,a>128&&(a-=256,e+=1n);let o=i*128,s=o+Math.abs(a)-1,c=i%2!=0,l=a<0;a===0?r=r.add(Fc(c,t[o])):n=n.add(Fc(l,t[s]))}if(e!==0n)throw Error(`invalid wnaf`);return{p:n,f:r}},Lc=`EVENT`,Rc=60,zc=Uint8Array.prototype.toHex,Bc=typeof zc==`function`?e=>zc.call(e):e=>Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``),Vc=()=>Math.floor(Date.now()/1e3),Hc=()=>Math.max(0,Vc()-Rc),Uc=()=>{let{secretKey:e,publicKey:t}=Mc.keygen();return{secretKey:e,pubkey:Bc(t)}},Wc=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0)%1e4+2e4},Gc=async(e,t,n)=>{let r={kind:Wc(e),tags:[[`x`,e]],created_at:Vc(),content:t,pubkey:n.pubkey},i=new Uint8Array(await crypto.subtle.digest(`SHA-256`,j(k([0,r.pubkey,r.created_at,r.kind,r.tags,r.content]))));return k([Lc,{...r,id:Bc(i),sig:Bc(await Mc.signAsync(i,n.secretKey))}])},Kc=e=>{throw D(`unreachable: ${String(e)}`)},qc=e=>(e!==null&&clearTimeout(e),null),Jc=Hr(e=>e.socket,e=>{ml(e),e.close?.()}),Yc=5,Xc=250,Zc=6e4,Qc=9e5,$c=5333,el=new Map,tl=new WeakMap,nl=zr(),rl=new WeakMap,il=(e,t)=>`${e}\0${t}`,al=e=>{let t=el.get(e);return t?t.signer??=Uc():Uc()},ol=e=>{let t=tl.get(e);if(!t)return{phase:`healthy`};if(t.phase===`cooldown`&&Date.now()>=t.untilMs){let n={phase:`probation`,lastDelayMs:t.delayMs};return tl.set(e,n),n}return t},sl=e=>{let t=ol(e);switch(t.phase){case`retired`:return Qc;case`healthy`:{let t=Zc;return tl.set(e,{phase:`cooldown`,delayMs:t,untilMs:Date.now()+t}),t}case`cooldown`:case`probation`:{let n=t.phase===`cooldown`?t.delayMs:t.lastDelayMs,r=Math.min(Math.max(Zc,n*2),Qc);return tl.set(e,{phase:`cooldown`,delayMs:r,untilMs:Date.now()+r}),r}default:return Kc(t)}},cl=e=>{ol(e).phase===`probation`&&tl.set(e,{phase:`healthy`})},ll=e=>{let t=ol(e);return t.phase===`cooldown`?Math.max(0,t.untilMs-Date.now()):0},ul=e=>({nextAnnounceMs:e}),dl={stopAnnouncing:!0},fl=e=>ol(e).phase!==`retired`&&(tl.set(e,{phase:`retired`}),Jc.evict(e),ml(e),e.close?.(),!0),pl=e=>{e.flushWaiters.forEach(e=>e()),e.flushWaiters.clear()},ml=e=>{let t=rl.get(e);t&&(t.flushTimer=qc(t.flushTimer),t.retryTimer=qc(t.retryTimer),t.sync={phase:`unsynced`},pl(t),rl.delete(e))},hl=(e,t,n)=>{let r=rl.get(e);r||(r={subIds:[],topics:new Map,flushTimer:null,flushWaiters:new Set,sync:{phase:`unsynced`},retryTimer:null,retryMs:$c},rl.set(e,r));let i=r.topics.get(t),a=!i;i||(i=new Set,r.topics.set(t,i)),i.add(n),(a||r.sync.phase===`unsynced`)&&_l(e,r)},gl=(e,t,n)=>{let r=rl.get(e);if(!r)return!1;let i=r.topics.get(t);return!i||!i.delete(n)?!1:i.size>0||(r.topics.delete(t),delete nl.forRelay(e)[t],r.topics.size===0?(r.subIds.forEach(t=>e.send(k([`CLOSE`,t]))),ml(e),!0):(_l(e,r),!0))},_l=(e,t)=>{t.flushTimer===null&&(t.flushTimer=setTimeout(()=>{t.flushTimer=null;try{yl(e)}finally{pl(t)}},0))},vl=e=>{let t=rl.get(e);return!t||t.flushTimer===null?Promise.resolve():new Promise(e=>{t.flushWaiters.add(e)})},yl=e=>{let t=rl.get(e);if(!t||t.topics.size===0)return;t.flushTimer=qc(t.flushTimer),t.retryTimer=qc(t.retryTimer);let n=[...t.topics.keys()],r=[],i=Hc();for(let e=0;e<n.length;e+=Xc)r.push(n.slice(e,e+Xc));for(;t.subIds.length>r.length;){let n=t.subIds.pop();n&&e.send(k([`CLOSE`,n]))}let a=new Set,o=Date.now();r.forEach((n,r)=>{let o=t.subIds[r]??=Fe(64);a.add(o),e.send(k([`REQ`,o,{kinds:[...new Set(n.map(Wc))],since:i,"#x":n}]))}),t.sync={phase:`awaiting-eose`,pendingSubIds:a,requestedAt:o},pl(t)},bl=e=>{let t=rl.get(e);if(t&&t.topics.size>0&&!e.isClosed){if(ll(e)>0){wl(e,!0);return}yl(e),xl(e)}},xl=e=>{Object.entries(nl.forRelay(e)).forEach(([t,{payload:n,getSigner:r}])=>{Cl(e,t,n,!0,r)})},Sl=(e,t)=>{let n=ol(e);if(n.phase===`retired`||e.isClosed)return t?dl:void 0;let r=n.phase===`cooldown`?Math.max(0,n.untilMs-Date.now()):0;return r>0||e.socket?.readyState!==1?t?ul(Math.max(Zc,r)):void 0:null},Cl=async(e,t,n,r,i)=>{let a=Sl(e,r);if(a!==null)return a;let o=await Gc(t,r?k({...A(n),nonce:Fe(8)}):n,i()),s=Sl(e,r);return s===null?r&&!rl.get(e)?.topics.has(t)?ul(Zc):(e.send(o),r?ul(Zc):void 0):s},wl=(e,t)=>{let n=rl.get(e);if(!n||n.topics.size===0||e.isClosed||n.retryTimer!==null&&!t)return;let r=t?ll(e):n.retryMs;n.retryMs=Math.min(n.retryMs*2,Zc),n.sync.phase===`synced`&&(n.sync={phase:`unsynced`}),n.retryTimer=qc(n.retryTimer),n.retryTimer=setTimeout(()=>{n.retryTimer=null,bl(e)},Math.max(r,$c)),We(n.retryTimer)},Tl=xs({init:e=>Nr(e,El,Yc,!0).map(t=>{let n=Jc.register(t,()=>{let n=Rr(t,t=>{let r=A(t);if(!Array.isArray(r))return;let[i,a,o,s]=r;if(i!==`EVENT`){if(i===`CLOSED`&&!rl.get(n)?.subIds.includes(a))return;let t=`${S}: relay failure from ${n.url} - `,r=i===`CLOSED`&&typeof o==`string`?o:s,c=i===`OK`&&o===!1,l=(c||i===`CLOSED`)&&r?.startsWith(`rate-limited:`),u=c&&r?.startsWith(`duplicate:`),d=r&&/^(blocked|restricted|auth-required|pow):/.test(r);if(i===`OK`&&o===!0&&cl(n),(c||i===`CLOSED`)&&d&&!fl(n))return;if(l)sl(n);else if(i===`EOSE`){let e=rl.get(n);if(e&&e.sync.phase===`awaiting-eose`&&e.sync.pendingSubIds.delete(a)&&e.sync.pendingSubIds.size===0){let{requestedAt:t}=e.sync;e.retryTimer=qc(e.retryTimer),e.retryMs=$c,e.sync={phase:`synced`},Date.now()-t>=1e3&&xl(n)}}i===`CLOSED`&&!d&&wl(n,!!l),!u&&e.relayConfig?.warnOnRelayFailure!==!1&&(i===`NOTICE`?console.warn(t+a):(c||i===`CLOSED`)&&console.warn(t+r))}else if(o&&typeof o==`object`&&`content`in o){let e=rl.get(n);if(e?.subIds.includes(a)&&o.tags){let t=o.tags.find(e=>Array.isArray(e)&&e[0]===`x`);if(t?.[1]){let n=t[1];e.topics.get(n)?.forEach(e=>{e(n,o.content)})}}}},()=>bl(n));return n});return Jc.lease(n,n.ready)}),subscribeTopic:(e,t,n,r)=>{let i=il(r.rootTopic,r.selfTopic),a=el.get(i);a?a.refs+=1:el.set(i,{refs:1,signer:null});let o=!1,s=(e,t)=>void n(e,t);hl(e,t,s);let c=()=>{if(o)return;o=!0;let n=el.get(i);n&&(n.refs<=1?el.delete(i):--n.refs),gl(e,t,s)};return r.kind===`root`?vl(e).then(()=>c):c},publishTopic:(e,t,n,{kind:r,rootTopic:i,selfTopic:a})=>{let o=typeof n==`string`?n:k(n),s=il(i,a),c=()=>al(s);return r===`announce`&&rl.get(e)?.topics.has(t)&&(nl.forRelay(e)[t]={payload:o,getSigner:c}),Cl(e,t,o,r===`announce`,c)}}),El=`wss://bucket.coracle.social,wss://fanfares.nostr1.com,wss://no.str.cr,wss://nostr-01.yakihonne.com,wss://nostr-pub.wellorder.net,wss://nostr.azzamo.net,wss://nostr.chaima.info,wss://nostr.data.haus,wss://nostr.hifish.org,wss://nostr.liberty.fans,wss://nostr.overmind.lol,wss://nostr.sathoarder.com,wss://nostrelay.circum.space,wss://relay.angor.io,wss://relay.ditto.pub,wss://relay.dwadziesciajeden.pl,wss://relay.fundstr.me,wss://relay.guggero.org,wss://relay.masize.com,wss://relay.minibolt.info,wss://relay.mostro.network,wss://relay.nostr.com,wss://relay.nostr.net,wss://relay.nostrhub.fr,wss://relay.notoshi.win,wss://relay.primal.net,wss://relay.snort.social,wss://relay.wavlake.com,wss://soloco.nl,wss://yabu.me`.split(`,`),Dl=1e3,Ol=1001,kl=1002,Al=1003,jl=1004,Ml=1005,Nl=1006,Pl=1007,Fl=1008,Il=1009,Ll=1010,Rl=1011,zl=1012,Bl=1013,Vl=1014,Hl=1015,Ul=1016,Wl=1017,Gl=1018,Kl=1020,ql=35902,Jl=35899,Yl=1021,Xl=1022,Zl=1023,Ql=1026,$l=1027,eu=1028,tu=1029,nu=1030,ru=1031,iu=1033,au=33776,ou=33777,su=33778,cu=33779,lu=35840,uu=35841,du=35842,fu=35843,pu=36196,mu=37492,hu=37496,gu=37488,_u=37489,vu=37490,yu=37491,bu=37808,xu=37809,Su=37810,Cu=37811,wu=37812,Tu=37813,Eu=37814,Du=37815,Ou=37816,ku=37817,Au=37818,ju=37819,Mu=37820,Nu=37821,Pu=36492,Fu=36494,Iu=36495,Lu=36283,Ru=36284,zu=36285,Bu=36286,Vu=2300,Hu=2301,Uu=2302,Wu=2303,Gu=2400,Ku=2401,qu=2402,Ju=3200,Yu=`srgb`,Xu=`srgb-linear`,Zu=`linear`,Qu=`srgb`,$u=7680,ed=35044,td=2e3;function nd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function rd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function id(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ad(){let e=id(`canvas`);return e.style.display=`block`,e}var od={};function sd(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function cd(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function J(...e){e=cd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Y(...e){e=cd(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ld(...e){let t=e.join(` `);t in od||(od[t]=!0,J(...e))}function ud(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var dd={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fd=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pd=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),md=1234567,hd=Math.PI/180,gd=180/Math.PI;function _d(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(pd[e&255]+pd[e>>8&255]+pd[e>>16&255]+pd[e>>24&255]+`-`+pd[t&255]+pd[t>>8&255]+`-`+pd[t>>16&15|64]+pd[t>>24&255]+`-`+pd[n&63|128]+pd[n>>8&255]+`-`+pd[n>>16&255]+pd[n>>24&255]+pd[r&255]+pd[r>>8&255]+pd[r>>16&255]+pd[r>>24&255]).toLowerCase()}function vd(e,t,n){return Math.max(t,Math.min(n,e))}function yd(e,t){return(e%t+t)%t}function bd(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function xd(e,t,n){return e===t?0:(n-e)/(t-e)}function Sd(e,t,n){return(1-n)*e+n*t}function Cd(e,t,n,r){return Sd(e,t,1-Math.exp(-n*r))}function wd(e,t=1){return t-Math.abs(yd(e,t*2)-t)}function Td(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Ed(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Dd(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Od(e,t){return e+Math.random()*(t-e)}function kd(e){return e*(.5-Math.random())}function Ad(e){e!==void 0&&(md=e);let t=md+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jd(e){return e*hd}function Md(e){return e*gd}function Nd(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Pd(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Fd(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Id(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:J(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ld(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(e,t){if(t.constructor===Float32Array)return e;let n=Ld(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function zd(e,t){if(t.constructor===Float32Array)return e;let n=Ld(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Bd={DEG2RAD:hd,RAD2DEG:gd,generateUUID:_d,clamp:vd,euclideanModulo:yd,mapLinear:bd,inverseLerp:xd,lerp:Sd,damp:Cd,pingpong:wd,smoothstep:Td,smootherstep:Ed,randInt:Dd,randFloat:Od,randFloatSpread:kd,seededRandom:Ad,degToRad:jd,radToDeg:Md,isPowerOfTwo:Nd,ceilPowerOfTwo:Pd,floorPowerOfTwo:Fd,setQuaternionFromProperEuler:Id,normalize:zd,denormalize:Rd},Vd=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vd(this.x,e.x,t.x),this.y=vd(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vd(this.x,e,t),this.y=vd(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vd(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hd=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:J(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vd(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vd(this.x,e.x,t.x),this.y=vd(this.y,e.y,t.y),this.z=vd(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vd(this.x,e,t),this.y=vd(this.y,e,t),this.z=vd(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ud.copy(this).projectOnVector(e),this.sub(Ud)}reflect(e){return this.sub(Ud.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vd(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ud=new X,Wd=new Hd,Z=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ld(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Gd.makeScale(e,t)),this}rotate(e){return ld(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Gd.makeRotation(-e)),this}translate(e,t){return ld(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gd=new Z,Kd=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){let e={enabled:!0,workingColorSpace:Xu,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Xd(e.r),e.g=Xd(e.g),e.b=Xd(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Zd(e.r),e.g=Zd(e.g),e.b=Zd(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Zu:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Xu]:{primaries:t,whitePoint:r,transfer:Zu,toXYZ:Kd,fromXYZ:qd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Yu},outputColorSpaceConfig:{drawingBufferColorSpace:Yu}},[Yu]:{primaries:t,whitePoint:r,transfer:Qu,toXYZ:Kd,fromXYZ:qd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Yu}}}),e}var Yd=Jd();function Xd(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Zd(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Qd,$d=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qd===void 0&&(Qd=id(`canvas`)),Qd.width=e.width,Qd.height=e.height;let t=Qd.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Qd}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=id(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Xd(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Xd(t[e]/255)*255):t[e]=Xd(t[e]);return{data:t,width:e.width,height:e.height}}return J(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ef=0,tf=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=_d(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(nf(r[t].image)):e.push(nf(r[t]))}else e=nf(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function nf(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?$d.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(J(`Texture: Unable to serialize Texture.`),{})}var rf=0,af=new X,of=class e extends fd{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ol,i=Ol,a=Nl,o=Fl,s=Zl,c=Il,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=_d(),this.name=``,this.source=new tf(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Vd(0,0),this.repeat=new Vd(1,1),this.center=new Vd(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){J(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dl:e.x-=Math.floor(e.x);break;case Ol:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Dl:e.y-=Math.floor(e.y);break;case Ol:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};of.DEFAULT_IMAGE=null,of.DEFAULT_MAPPING=300,of.DEFAULT_ANISOTROPY=1;var sf=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vd(this.x,e.x,t.x),this.y=vd(this.y,e.y,t.y),this.z=vd(this.z,e.z,t.z),this.w=vd(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vd(this.x,e,t),this.y=vd(this.y,e,t),this.z=vd(this.z,e,t),this.w=vd(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cf=class extends fd{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nl,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sf(0,0,e,t),this.scissorTest=!1,this.viewport=new sf(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new of({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nl,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new tf(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lf=class extends cf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uf=class extends of{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Al,this.minFilter=Al,this.wrapR=Ol,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},df=class extends of{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Al,this.minFilter=Al,this.wrapR=Ol,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ff=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pf.setFromMatrixColumn(e,0).length(),i=1/pf.setFromMatrixColumn(e,1).length(),a=1/pf.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,gf)}lookAt(e,t,n){let r=this.elements;return yf.subVectors(e,t),yf.lengthSq()===0&&(yf.z=1),yf.normalize(),_f.crossVectors(n,yf),_f.lengthSq()===0&&(Math.abs(n.z)===1?yf.x+=1e-4:yf.z+=1e-4,yf.normalize(),_f.crossVectors(n,yf)),_f.normalize(),vf.crossVectors(yf,_f),r[0]=_f.x,r[4]=vf.x,r[8]=yf.x,r[1]=_f.y,r[5]=vf.y,r[9]=yf.y,r[2]=_f.z,r[6]=vf.z,r[10]=yf.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pf.set(r[0],r[1],r[2]).length(),o=pf.set(r[4],r[5],r[6]).length(),s=pf.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mf.copy(this);let c=1/a,l=1/o,u=1/s;return mf.elements[0]*=c,mf.elements[1]*=c,mf.elements[2]*=c,mf.elements[4]*=l,mf.elements[5]*=l,mf.elements[6]*=l,mf.elements[8]*=u,mf.elements[9]*=u,mf.elements[10]*=u,t.setFromRotationMatrix(mf),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=td,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=td,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pf=new X,mf=new ff,hf=new X(0,0,0),gf=new X(1,1,1),_f=new X,vf=new X,yf=new X,bf=new ff,xf=new Hd,Sf=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(vd(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-vd(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(vd(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-vd(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(vd(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-vd(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:J(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xf.setFromEuler(this),this.setFromQuaternion(xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sf.DEFAULT_ORDER=`XYZ`;var Cf=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wf=0,Tf=new X,Ef=new Hd,Df=new ff,Of=new X,kf=new X,Af=new X,jf=new Hd,Mf=new X(1,0,0),Nf=new X(0,1,0),Pf=new X(0,0,1),Ff={type:`added`},If={type:`removed`},Lf={type:`childadded`,child:null},Rf={type:`childremoved`,child:null},zf=class e extends fd{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=_d(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new Sf,r=new Hd,i=new X(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ff},normalMatrix:{value:new Z}}),this.matrix=new ff,this.matrixWorld=new ff,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ef.setFromAxisAngle(e,t),this.quaternion.multiply(Ef),this}rotateOnWorldAxis(e,t){return Ef.setFromAxisAngle(e,t),this.quaternion.premultiply(Ef),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(Nf,e)}rotateZ(e){return this.rotateOnAxis(Pf,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(Nf,e)}translateZ(e){return this.translateOnAxis(Pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Df.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Of.copy(e):Of.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),kf.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Df.lookAt(kf,Of,this.up):Df.lookAt(Of,kf,this.up),this.quaternion.setFromRotationMatrix(Df),r&&(Df.extractRotation(r.matrixWorld),Ef.setFromRotationMatrix(Df),this.quaternion.premultiply(Ef.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Y(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ff),Lf.child=e,this.dispatchEvent(Lf),Lf.child=null):Y(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(If),Rf.child=e,this.dispatchEvent(Rf),Rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Df.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Df.multiply(e.parent.matrixWorld)),e.applyMatrix4(Df),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ff),Lf.child=e,this.dispatchEvent(Lf),Lf.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kf,e,Af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kf,jf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};zf.DEFAULT_UP=new X(0,1,0),zf.DEFAULT_MATRIX_AUTO_UPDATE=!0,zf.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bf=class extends zf{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Vf={type:`move`},Hf=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vf)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bf;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wf={h:0,s:0,l:0},Gf={h:0,s:0,l:0};function Kf(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yu){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yd.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Yd.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yd.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Yd.workingColorSpace){if(e=yd(e,1),t=vd(t,0,1),n=vd(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Kf(i,r,e+1/3),this.g=Kf(i,r,e),this.b=Kf(i,r,e-1/3)}return Yd.colorSpaceToWorking(this,r),this}setStyle(e,t=Yu){function n(t){t!==void 0&&parseFloat(t)<1&&J(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:J(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);J(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yu){let n=Uf[e.toLowerCase()];return n===void 0?J(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xd(e.r),this.g=Xd(e.g),this.b=Xd(e.b),this}copyLinearToSRGB(e){return this.r=Zd(e.r),this.g=Zd(e.g),this.b=Zd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yu){return Yd.workingToColorSpace(qf.copy(this),e),Math.round(vd(qf.r*255,0,255))*65536+Math.round(vd(qf.g*255,0,255))*256+Math.round(vd(qf.b*255,0,255))}getHexString(e=Yu){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yd.workingColorSpace){Yd.workingToColorSpace(qf.copy(this),t);let n=qf.r,r=qf.g,i=qf.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Yd.workingColorSpace){return Yd.workingToColorSpace(qf.copy(this),t),e.r=qf.r,e.g=qf.g,e.b=qf.b,e}getStyle(e=Yu){Yd.workingToColorSpace(qf.copy(this),e);let t=qf.r,n=qf.g,r=qf.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Wf),this.setHSL(Wf.h+e,Wf.s+t,Wf.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wf),e.getHSL(Gf);let n=Sd(Wf.h,Gf.h,t),r=Sd(Wf.s,Gf.s,t),i=Sd(Wf.l,Gf.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qf=new Q;Q.NAMES=Uf;var Jf=class extends zf{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sf,this.environmentIntensity=1,this.environmentRotation=new Sf,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yf=new X,Xf=new X,Zf=new X,Qf=new X,$f=new X,ep=new X,tp=new X,np=new X,rp=new X,ip=new X,ap=new sf,op=new sf,sp=new sf,cp=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yf.subVectors(e,t),r.cross(Yf);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Yf.subVectors(r,t),Xf.subVectors(n,t),Zf.subVectors(e,t);let a=Yf.dot(Yf),o=Yf.dot(Xf),s=Yf.dot(Zf),c=Xf.dot(Xf),l=Xf.dot(Zf),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qf)!==null&&Qf.x>=0&&Qf.y>=0&&Qf.x+Qf.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Qf)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Qf.x),s.addScaledVector(a,Qf.y),s.addScaledVector(o,Qf.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ap.setScalar(0),op.setScalar(0),sp.setScalar(0),ap.fromBufferAttribute(e,t),op.fromBufferAttribute(e,n),sp.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ap,i.x),a.addScaledVector(op,i.y),a.addScaledVector(sp,i.z),a}static isFrontFacing(e,t,n,r){return Yf.subVectors(n,t),Xf.subVectors(e,t),Yf.cross(Xf).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yf.subVectors(this.c,this.b),Xf.subVectors(this.a,this.b),Yf.cross(Xf).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;$f.subVectors(r,n),ep.subVectors(i,n),np.subVectors(e,n);let s=$f.dot(np),c=ep.dot(np);if(s<=0&&c<=0)return t.copy(n);rp.subVectors(e,r);let l=$f.dot(rp),u=ep.dot(rp);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector($f,a);ip.subVectors(e,i);let f=$f.dot(ip),p=ep.dot(ip);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ep,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return tp.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(tp,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector($f,a).addScaledVector(ep,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lp=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dp.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dp.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dp.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,dp):dp.fromBufferAttribute(r,t),dp.applyMatrix4(e.matrixWorld),this.expandByPoint(dp);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),fp.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),fp.copy(e.boundingBox)),fp.applyMatrix4(e.matrixWorld),this.union(fp)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dp),dp.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yp),bp.subVectors(this.max,yp),pp.subVectors(e.a,yp),mp.subVectors(e.b,yp),hp.subVectors(e.c,yp),gp.subVectors(mp,pp),_p.subVectors(hp,mp),vp.subVectors(pp,hp);let t=[0,-gp.z,gp.y,0,-_p.z,_p.y,0,-vp.z,vp.y,gp.z,0,-gp.x,_p.z,0,-_p.x,vp.z,0,-vp.x,-gp.y,gp.x,0,-_p.y,_p.x,0,-vp.y,vp.x,0];return!Cp(t,pp,mp,hp,bp)||(t=[1,0,0,0,1,0,0,0,1],!Cp(t,pp,mp,hp,bp))?!1:(xp.crossVectors(gp,_p),t=[xp.x,xp.y,xp.z],Cp(t,pp,mp,hp,bp))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dp).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dp).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(up[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),up[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),up[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),up[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),up[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),up[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),up[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),up[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(up)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},up=[new X,new X,new X,new X,new X,new X,new X,new X],dp=new X,fp=new lp,pp=new X,mp=new X,hp=new X,gp=new X,_p=new X,vp=new X,yp=new X,bp=new X,xp=new X,Sp=new X;function Cp(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Sp.fromArray(e,a);let o=i.x*Math.abs(Sp.x)+i.y*Math.abs(Sp.y)+i.z*Math.abs(Sp.z),s=t.dot(Sp),c=n.dot(Sp),l=r.dot(Sp);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var wp=new X,Tp=new Vd,Ep=0,Dp=class extends fd{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ed,this.updateRanges=[],this.gpuType=Hl,this.version=0,this._normalizationScale=e===void 0?void 0:Ld(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tp.fromBufferAttribute(this,t),Tp.applyMatrix3(e),this.setXY(t,Tp.x,Tp.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wp.fromBufferAttribute(this,t),wp.applyMatrix3(e),this.setXYZ(t,wp.x,wp.y,wp.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wp.fromBufferAttribute(this,t),wp.applyMatrix4(e),this.setXYZ(t,wp.x,wp.y,wp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wp.fromBufferAttribute(this,t),wp.applyNormalMatrix(e),this.setXYZ(t,wp.x,wp.y,wp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wp.fromBufferAttribute(this,t),wp.transformDirection(e),this.setXYZ(t,wp.x,wp.y,wp.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Rd(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?zd(e,this.array):Math.round(e*t)}},Op=class extends Dp{constructor(e,t,n){super(new Uint16Array(e),t,n)}},kp=class extends Dp{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ap=class extends Dp{constructor(e,t,n){super(new Float32Array(e),t,n)}},jp=new lp,Mp=new X,Np=new X,Pp=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?jp.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mp.subVectors(e,this.center);let t=Mp.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Mp,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Np.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mp.copy(e.center).add(Np)),this.expandByPoint(Mp.copy(e.center).sub(Np))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fp=0,Ip=new ff,Lp=new zf,Rp=new X,zp=new lp,Bp=new lp,Vp=new X,Hp=class e extends fd{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=_d(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(nd(e)?kp:Op)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ip.makeRotationFromQuaternion(e),this.applyMatrix4(Ip),this}rotateX(e){return Ip.makeRotationX(e),this.applyMatrix4(Ip),this}rotateY(e){return Ip.makeRotationY(e),this.applyMatrix4(Ip),this}rotateZ(e){return Ip.makeRotationZ(e),this.applyMatrix4(Ip),this}translate(e,t,n){return Ip.makeTranslation(e,t,n),this.applyMatrix4(Ip),this}scale(e,t,n){return Ip.makeScale(e,t,n),this.applyMatrix4(Ip),this}lookAt(e){return Lp.lookAt(e),Lp.updateMatrix(),this.applyMatrix4(Lp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rp).negate(),this.translate(Rp.x,Rp.y,Rp.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ap(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&J(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lp);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Y(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];zp.setFromBufferAttribute(n),this.morphTargetsRelative?(Vp.addVectors(this.boundingBox.min,zp.min),this.boundingBox.expandByPoint(Vp),Vp.addVectors(this.boundingBox.max,zp.max),this.boundingBox.expandByPoint(Vp)):(this.boundingBox.expandByPoint(zp.min),this.boundingBox.expandByPoint(zp.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Y(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pp);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Y(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(zp.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Bp.setFromBufferAttribute(n),this.morphTargetsRelative?(Vp.addVectors(zp.min,Bp.min),zp.expandByPoint(Vp),Vp.addVectors(zp.max,Bp.max),zp.expandByPoint(Vp)):(zp.expandByPoint(Bp.min),zp.expandByPoint(Bp.max))}zp.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Vp.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Vp));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Vp.fromBufferAttribute(a,t),o&&(Rp.fromBufferAttribute(e,t),Vp.add(Rp)),r=Math.max(r,n.distanceToSquared(Vp))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Y(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Y(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Dp(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new Vd,p=new Vd,m=new Vd,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Dp(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vp.fromBufferAttribute(e,t),Vp.normalize(),e.setXYZ(t,Vp.x,Vp.y,Vp.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Dp(a,r,i)}if(this.index===null)return J(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Up=new X,Wp=new X,Gp=new Z,Kp=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Up.subVectors(n,t).cross(Wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Up),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gp.getNormalMatrix(e),r=this.coplanarPoint(Up).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qp=0,Jp=class extends fd{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=_d(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$u,this.stencilZFail=$u,this.stencilZPass=$u,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){J(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Kp().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Vd().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vd().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Yp=new X,Xp=new X,Zp=new X,Qp=new X,$p=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yp)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yp.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yp.copy(this.origin).addScaledVector(this.direction,t),Yp.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Xp.copy(e).add(t).multiplyScalar(.5),Zp.copy(t).sub(e).normalize(),Qp.copy(this.origin).sub(Xp);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Zp),o=Qp.dot(this.direction),s=-Qp.dot(Zp),c=Qp.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Xp).addScaledVector(Zp,d),f}intersectSphere(e,t){if(e.radius<0)return null;Yp.subVectors(e.center,this.origin);let n=Yp.dot(this.direction),r=Yp.dot(Yp)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yp)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,te=O-P*A,R=k-F*A,ne=j-P*N,re=M-F*N,z=ne*R-re*te,ie=L*re-ee*ne,B=te*ee-R*L;if(r){if(z<0||ie<0||B<0)return null}else if((z<0||ie<0||B<0)&&(z>0||ie>0||B>0))return null;let ae=z+ie+B;if(ae===0)return null;let oe=I*(z*D+ie*A+B*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},em=class extends Jp{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sf,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tm=new ff,nm=new $p,rm=new Pp,im=new X,am=new X,om=new X,sm=new X,cm=new X,lm=new X,um=new X,dm=new X,fm=class extends zf{constructor(e=new Hp,t=new em){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){lm.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(cm.fromBufferAttribute(s,e),a?lm.addScaledVector(cm,r):lm.addScaledVector(cm.sub(t),r))}t.add(lm)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rm.copy(n.boundingSphere),rm.applyMatrix4(i),nm.copy(e.ray).recast(e.near),!(rm.containsPoint(nm.origin)===!1&&(nm.intersectSphere(rm,im)===null||nm.origin.distanceToSquared(im)>(e.far-e.near)**2))&&(tm.copy(i).invert(),nm.copy(e.ray).applyMatrix4(tm),(n.boundingBox===null||nm.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,nm)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=mm(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=mm(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=mm(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=mm(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function pm(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;dm.copy(s),dm.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(dm);return l<n.near||l>n.far?null:{distance:l,point:dm.clone(),object:e}}function mm(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,am),e.getVertexPosition(c,om),e.getVertexPosition(l,sm);let u=pm(e,t,n,r,am,om,sm,um);if(u){let e=new X;cp.getBarycoord(um,am,om,sm,e),i&&(u.uv=cp.getInterpolatedAttribute(i,s,c,l,e,new Vd)),a&&(u.uv1=cp.getInterpolatedAttribute(a,s,c,l,e,new Vd)),o&&(u.normal=cp.getInterpolatedAttribute(o,s,c,l,e,new X),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new X,materialIndex:0};cp.getNormal(am,om,sm,t.normal),u.face=t,u.barycoord=e}return u}var hm=class extends of{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Al,l=Al,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gm=new Pp,_m=new Vd(.5,.5),vm=new X,ym=class{constructor(e=new Kp,t=new Kp,n=new Kp,r=new Kp,i=new Kp,a=new Kp){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=td,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gm.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gm.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gm)}intersectsSprite(e){return gm.center.set(0,0,0),gm.radius=.7071067811865476+_m.distanceTo(e.center),gm.applyMatrix4(e.matrixWorld),this.intersectsSphere(gm)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vm.x=r.normal.x>0?e.max.x:e.min.x,vm.y=r.normal.y>0?e.max.y:e.min.y,vm.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vm)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bm=new ff,xm=class e{constructor(){this.coordinateSystem=td,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ym),n[e].setFromProjectionMatrix(bm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ym),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Sm=class extends Jp{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cm=new X,wm=new X,Tm=new ff,Em=new $p,Dm=new Pp,Om=new X,km=new X,Am=class extends zf{constructor(e=new Hp,t=new Sm){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Cm.fromBufferAttribute(t,e-1),wm.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Cm.distanceTo(wm);e.setAttribute(`lineDistance`,new Ap(n,1))}else J(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dm.copy(n.boundingSphere),Dm.applyMatrix4(r),Dm.radius+=i,e.ray.intersectsSphere(Dm)===!1)return;Tm.copy(r).invert(),Em.copy(e.ray).applyMatrix4(Tm);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=jm(this,e,Em,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=jm(this,e,Em,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=jm(this,e,Em,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=jm(this,e,Em,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function jm(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Cm.fromBufferAttribute(s,i),wm.fromBufferAttribute(s,a),n.distanceSqToSegment(Cm,wm,Om,km)>r)return;Om.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Om);if(!(c<t.near||c>t.far))return{distance:c,point:km.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Mm=new X,Nm=new X,Pm=class extends Am{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Mm.fromBufferAttribute(t,e),Nm.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Mm.distanceTo(Nm);e.setAttribute(`lineDistance`,new Ap(n,1))}else J(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Fm=class extends Jp{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Im=new ff,Lm=new $p,Rm=new Pp,zm=new X,Bm=class extends zf{constructor(e=new Hp,t=new Fm){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rm.copy(n.boundingSphere),Rm.applyMatrix4(r),Rm.radius+=i,e.ray.intersectsSphere(Rm)===!1)return;Im.copy(r).invert(),Lm.copy(e.ray).applyMatrix4(Im);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);zm.fromBufferAttribute(l,n),Vm(zm,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)zm.fromBufferAttribute(l,a),Vm(zm,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Vm(e,t,n,r,i,a,o){let s=Lm.distanceSqToPoint(e);if(s<n){let n=new X;Lm.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hm=class extends of{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Um=class extends of{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wm=class extends of{constructor(e,t,n=Vl,r,i,a,o=Al,s=Al,c,l=Ql,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gm=class extends Wm{constructor(e,t=Vl,n=301,r,i,a=Al,o=Al,s,c=Ql){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Km=class extends of{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qm=class e extends Hp{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ap(c,3)),this.setAttribute(`normal`,new Ap(l,3)),this.setAttribute(`uv`,new Ap(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Jm=new X,Ym=new X,Xm=new X,Zm=new cp,Qm=class extends Hp{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(hd*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Zm;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Zm.getNormal(Xm),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Zm[c[e]],o=Zm[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Xm.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Xm.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Jm.fromBufferAttribute(a,t),Ym.fromBufferAttribute(a,n),d.push(Jm.x,Jm.y,Jm.z),d.push(Ym.x,Ym.y,Ym.z)}this.setAttribute(`position`,new Ap(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},$m=class e extends Hp{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ap(p,3)),this.setAttribute(`normal`,new Ap(m,3)),this.setAttribute(`uv`,new Ap(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function eh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nh(i))i.isRenderTargetTexture?(J(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function th(e){let t={};for(let n=0;n<e.length;n++){let r=eh(e[n]);for(let e in r)t[e]=r[e]}return t}function nh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ih(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yd.workingColorSpace}var ah={clone:eh,merge:th},oh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ch=class extends Jp{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oh,this.fragmentShader=sh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eh(e.uniforms),this.uniformsGroups=rh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Vd().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sf().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ff().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lh=class extends ch{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},uh=class extends Jp{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Vd(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sf,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dh=class extends Jp{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new Q(16777215),this.specular=new Q(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Vd(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sf,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fh=class extends Jp{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Vd(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sf,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ph=class extends Jp{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mh=class extends Jp{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _h=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vh=class extends _h{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gu,endingEnd:Gu}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ku:i=e,o=2*t-n;break;case qu:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ku:a=e,s=2*n-t;break;case qu:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yh=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bh=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xh=class extends _h{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wh(n,t,g,y,r);i[p]=Sh(x,o,_,b,m)}return i}};function Sh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ch(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ch(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Th=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hh(t,this.TimeBufferType),this.values=hh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hh(e.times,Array),values:hh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gh(e.settings)&&(n.settings={inTangents:hh(e.settings.inTangents,Array),outTangents:hh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vu:t=this.InterpolantFactoryMethodDiscrete;break;case Hu:t=this.InterpolantFactoryMethodLinear;break;case Uu:t=this.InterpolantFactoryMethodSmooth;break;case Wu:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return J(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vu;case this.InterpolantFactoryMethodLinear:return Hu;case this.InterpolantFactoryMethodSmooth:return Uu;case this.InterpolantFactoryMethodBezier:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gh(this.settings)&&(Eh(this.settings.inTangents,e),Eh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gh(this.settings)&&(Dh(this.settings.inTangents,e),Dh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Y(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Y(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Y(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Y(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&rd(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Y(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Uu,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,gh(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Eh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Dh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Th.prototype.ValueTypeName=``,Th.prototype.TimeBufferType=Float32Array,Th.prototype.ValueBufferType=Float32Array,Th.prototype.DefaultInterpolation=Hu;var Oh=class extends Th{constructor(e,t,n){super(e,t,n)}};Oh.prototype.ValueTypeName=`bool`,Oh.prototype.ValueBufferType=Array,Oh.prototype.DefaultInterpolation=Vu,Oh.prototype.InterpolantFactoryMethodLinear=void 0,Oh.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}};kh.prototype.ValueTypeName=`color`;var Ah=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}};Ah.prototype.ValueTypeName=`number`;var jh=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Hd.slerpFlat(i,0,a,c-o,a,c,s);return i}},Mh=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}};Mh.prototype.ValueTypeName=`quaternion`,Mh.prototype.InterpolantFactoryMethodSmooth=void 0;var Nh=class extends Th{constructor(e,t,n){super(e,t,n)}};Nh.prototype.ValueTypeName=`string`,Nh.prototype.ValueBufferType=Array,Nh.prototype.DefaultInterpolation=Vu,Nh.prototype.InterpolantFactoryMethodLinear=void 0,Nh.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}};Ph.prototype.ValueTypeName=`vector`;var Fh={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ih(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ih(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ih(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Lh=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Rh=class{constructor(e){this.manager=e===void 0?Lh:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rh.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var zh={},Bh=class extends Error{constructor(e,t){super(e),this.response=t}},Vh=class extends Rh{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Fh.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(zh[e]!==void 0){zh[e].push({onLoad:t,onProgress:n,onError:r});return}zh[e]=[],zh[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&J(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=zh[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Bh(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Fh.add(`file:${e}`,t);let n=zh[e];delete zh[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=zh[e];if(n===void 0)throw this.manager.itemError(e),t;delete zh[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Hh=new WeakMap,Uh=class extends Rh{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Fh.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Hh.get(a);e===void 0&&(e=[],Hh.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=id(`img`);function s(){l(),t&&t(this);let n=Hh.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Hh.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Fh.remove(`image:${e}`);let n=Hh.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Hh.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fh.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Wh=class extends Rh{constructor(e){super(e)}load(e,t,n,r){let i=new of,a=new Uh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Gh=class extends zf{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kh=class extends Gh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(zf.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qh=new ff,Jh=new X,Yh=new X,Xh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vd(512,512),this.mapType=Il,this.map=null,this.mapPass=null,this.matrix=new ff,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ym,this._frameExtents=new Vd(1,1),this._viewportCount=1,this._viewports=[new sf(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jh),Yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(qh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zh=new X,Qh=new Hd,$h=new X,eg=class extends zf{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ff,this.projectionMatrix=new ff,this.projectionMatrixInverse=new ff,this.coordinateSystem=td,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zh,Qh,$h),$h.x===1&&$h.y===1&&$h.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zh,Qh,$h.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zh,Qh,$h),$h.x===1&&$h.y===1&&$h.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zh,Qh,$h.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tg=new X,ng=new Vd,rg=new Vd,ig=class extends eg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gd*2*Math.atan(Math.tan(hd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){tg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(tg.x,tg.y).multiplyScalar(-e/tg.z),tg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tg.x,tg.y).multiplyScalar(-e/tg.z)}getViewSize(e,t){return this.getViewBounds(e,ng,rg),t.subVectors(rg,ng)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hd*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ag=class extends Xh{constructor(){super(new ig(90,1,.5,500)),this.isPointLightShadow=!0}},og=class extends Gh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ag}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sg=class extends eg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cg=class extends Xh{constructor(){super(new sg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lg=class extends Gh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(zf.DEFAULT_UP),this.updateMatrix(),this.target=new zf,this.shadow=new cg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ug=-90,dg=1,fg=class extends zf{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ig(ug,dg,e,t);r.layers=this.layers,this.add(r);let i=new ig(ug,dg,e,t);i.layers=this.layers,this.add(i);let a=new ig(ug,dg,e,t);a.layers=this.layers,this.add(a);let o=new ig(ug,dg,e,t);o.layers=this.layers,this.add(o);let s=new ig(ug,dg,e,t);s.layers=this.layers,this.add(s);let c=new ig(ug,dg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pg=class extends ig{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mg=`\\[\\]\\.:\\/`,hg=RegExp(`[\\[\\]\\.:\\/]`,`g`),gg=`[^\\[\\]\\.:\\/]`,_g=`[^`+mg.replace(`\\.`,``)+`]`,vg=`((?:WC+[\\/:])*)`.replace(`WC`,gg),yg=`(WCOD+)?`.replace(`WCOD`,_g),bg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gg),xg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gg),Sg=RegExp(`^`+vg+yg+bg+xg+`$`),Cg=[`material`,`materials`,`bones`,`map`],wg=class{constructor(e,t,n){let r=n||Tg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hg,``)}static parseTrackName(e){let t=Sg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){J(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Y(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Y(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Y(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Y(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Y(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Y(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Y(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;Y(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Y(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Y(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tg.Composite=wg,Tg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Tg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Tg.prototype.GetterByBindingType=[Tg.prototype._getValue_direct,Tg.prototype._getValue_array,Tg.prototype._getValue_arrayElement,Tg.prototype._getValue_toArray],Tg.prototype.SetterByBindingTypeAndVersioning=[[Tg.prototype._setValue_direct,Tg.prototype._setValue_direct_setNeedsUpdate,Tg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tg.prototype._setValue_array,Tg.prototype._setValue_array_setNeedsUpdate,Tg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tg.prototype._setValue_arrayElement,Tg.prototype._setValue_arrayElement_setNeedsUpdate,Tg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tg.prototype._setValue_fromArray,Tg.prototype._setValue_fromArray_setNeedsUpdate,Tg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eg=new ff,Dg=class{constructor(e,t,n=0,r=1/0){this.ray=new $p(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Cf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Y(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Eg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eg),this}intersectObject(e,t=!0,n=[]){return kg(e,this,n,t),n.sort(Og),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)kg(e[r],this,n,t);return n.sort(Og),n}};function Og(e,t){return e.distance-t.distance}function kg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)kg(r[e],t,n,!0)}}var Ag=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,J(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function jg(e,t,n,r){let i=Mg(r);switch(n){case Yl:return e*t;case eu:return e*t/i.components*i.byteLength;case tu:return e*t/i.components*i.byteLength;case nu:return e*t*2/i.components*i.byteLength;case ru:return e*t*2/i.components*i.byteLength;case Xl:return e*t*3/i.components*i.byteLength;case Zl:return e*t*4/i.components*i.byteLength;case iu:return e*t*4/i.components*i.byteLength;case au:case ou:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case su:case cu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case uu:case fu:return Math.max(e,16)*Math.max(t,8)/4;case lu:case du:return Math.max(e,8)*Math.max(t,8)/2;case pu:case mu:case gu:case _u:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hu:case vu:case yu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Su:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Tu:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Du:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ou:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ku:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Au:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ju:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Mu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Nu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Pu:case Fu:case Iu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Lu:case Ru:return Math.ceil(e/4)*Math.ceil(t/4)*8;case zu:case Bu:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Mg(e){switch(e){case Il:case Ll:return{byteLength:1,components:1};case zl:case Rl:case Ul:return{byteLength:2,components:1};case Wl:case Gl:return{byteLength:2,components:4};case Vl:case Bl:case Hl:return{byteLength:4,components:1};case ql:case Jl:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?J(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ng(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Pg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Fg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new Vd(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new Vd(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},Ig={basic:{uniforms:th([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Fg.meshbasic_vert,fragmentShader:Fg.meshbasic_frag},lambert:{uniforms:th([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:Fg.meshlambert_vert,fragmentShader:Fg.meshlambert_frag},phong:{uniforms:th([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fg.meshphong_vert,fragmentShader:Fg.meshphong_frag},standard:{uniforms:th([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fg.meshphysical_vert,fragmentShader:Fg.meshphysical_frag},toon:{uniforms:th([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Q(0)}}]),vertexShader:Fg.meshtoon_vert,fragmentShader:Fg.meshtoon_frag},matcap:{uniforms:th([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Fg.meshmatcap_vert,fragmentShader:Fg.meshmatcap_frag},points:{uniforms:th([$.points,$.fog]),vertexShader:Fg.points_vert,fragmentShader:Fg.points_frag},dashed:{uniforms:th([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fg.linedashed_vert,fragmentShader:Fg.linedashed_frag},depth:{uniforms:th([$.common,$.displacementmap]),vertexShader:Fg.depth_vert,fragmentShader:Fg.depth_frag},normal:{uniforms:th([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Fg.meshnormal_vert,fragmentShader:Fg.meshnormal_frag},sprite:{uniforms:th([$.sprite,$.fog]),vertexShader:Fg.sprite_vert,fragmentShader:Fg.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fg.background_vert,fragmentShader:Fg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:Fg.backgroundCube_vert,fragmentShader:Fg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fg.cube_vert,fragmentShader:Fg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fg.equirect_vert,fragmentShader:Fg.equirect_frag},distance:{uniforms:th([$.common,$.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fg.distance_vert,fragmentShader:Fg.distance_frag},shadow:{uniforms:th([$.lights,$.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Fg.shadow_vert,fragmentShader:Fg.shadow_frag}};Ig.physical={uniforms:th([Ig.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new Vd(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new Vd},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new Vd},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:Fg.meshphysical_vert,fragmentShader:Fg.meshphysical_frag};var Lg={r:0,b:0,g:0},Rg=new ff,zg=new Z;zg.set(-1,0,0,0,1,0,0,0,1);function Bg(e,t,n,r,i,a){let o=new Q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new fm(new qm(1,1,1),new ch({name:`BackgroundCubeMaterial`,uniforms:eh(Ig.backgroundCube.uniforms),vertexShader:Ig.backgroundCube.vertexShader,fragmentShader:Ig.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zg),l.material.toneMapped=Yd.getTransfer(i.colorSpace)!==Qu,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new fm(new $m(2,2),new ch({name:`BackgroundMaterial`,uniforms:eh(Ig.background.uniforms),vertexShader:Ig.background.vertexShader,fragmentShader:Ig.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Yd.getTransfer(i.colorSpace)!==Qu,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Lg,ih(e)),n.buffers.color.setClear(Lg.r,Lg.g,Lg.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Vg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Hg(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Ug(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(J(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&J(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&J(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Wg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Kp,s=new Z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Gg=class extends lf{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new qm(5,5,5),i=new ch({name:`CubemapFromEquirect`,uniforms:eh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new fm(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Nl),new fg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Kg=256,qg=3,Jg=20,Yg=256,Xg=16,Zg=3,Qg=new X,$g=new Q,e_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fg(1,10,null),this._boxMesh=new fm(new qm(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Qg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor($g));let h=new fg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kg,Fd(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Kg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=t_(e,!1,!1),n=Math.log2(e)-qg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=t_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=s_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r_(),this._integrationMaterial=i_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Xg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Zg)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Yg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function t_(e,t,n){return new Gg(e,{minFilter:Fl,generateMipmaps:t,type:Ul,colorSpace:Xu,depthBuffer:n})}function n_(e,t,n){return new ch({name:e,uniforms:t,vertexShader:Fg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function r_(){return n_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function i_(){return n_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function a_(){return n_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function o_(){return n_(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function s_(){return n_(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function c_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Gg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new e_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new e_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function l_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ld(`WebGLRenderer: `+e+` extension not supported.`),t}}}function u_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?kp:Op)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function d_(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function f_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Y(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function p_(e,t,n){let r=new WeakMap,i=new sf;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new uf(h,p,m,u);g.type=Hl,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Vd(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function m_(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var h_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function g_(e,t,n,r,i,a){let o=new lf(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Hp;u.setAttribute(`position`,new Ap([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ap([0,2,0,0,2,0],2));let d=new lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new fm(u,d),p=new sg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new lf(t,n,{type:Ul,depthBuffer:!1,stencilBuffer:!1}),c=new lf(t,n,{type:Ul,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Wm(t,n),a===!0&&(l.format=$l,l.type=Kl)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Yd.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=h_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var __=new of,v_=new Wm(1,1),y_=new Gm(1),b_=new uf,x_=new df,S_=new Hm,C_=[],w_=[],T_=new Float32Array(16),E_=new Float32Array(9),D_=new Float32Array(4);function O_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=C_[i];if(a===void 0&&(a=new Float32Array(i),C_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function k_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function A_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function j_(e,t){let n=w_[t];n===void 0&&(n=new Int32Array(t),w_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function M_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function N_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(k_(n,t))return;e.uniform2fv(this.addr,t),A_(n,t)}}function P_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(k_(n,t))return;e.uniform3fv(this.addr,t),A_(n,t)}}function F_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(k_(n,t))return;e.uniform4fv(this.addr,t),A_(n,t)}}function I_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(k_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),A_(n,t)}else{if(k_(n,r))return;D_.set(r),e.uniformMatrix2fv(this.addr,!1,D_),A_(n,r)}}function L_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(k_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),A_(n,t)}else{if(k_(n,r))return;E_.set(r),e.uniformMatrix3fv(this.addr,!1,E_),A_(n,r)}}function R_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(k_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),A_(n,t)}else{if(k_(n,r))return;T_.set(r),e.uniformMatrix4fv(this.addr,!1,T_),A_(n,r)}}function z_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function B_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(k_(n,t))return;e.uniform2iv(this.addr,t),A_(n,t)}}function V_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(k_(n,t))return;e.uniform3iv(this.addr,t),A_(n,t)}}function H_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(k_(n,t))return;e.uniform4iv(this.addr,t),A_(n,t)}}function U_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function W_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(k_(n,t))return;e.uniform2uiv(this.addr,t),A_(n,t)}}function G_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(k_(n,t))return;e.uniform3uiv(this.addr,t),A_(n,t)}}function K_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(k_(n,t))return;e.uniform4uiv(this.addr,t),A_(n,t)}}function q_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function J_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?q_(v_):__,n.setTexture2D(t||a,i)}function Y_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||x_,i)}function X_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?q_(y_):S_,n.setTextureCube(t||a,i)}function Z_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||b_,i)}function Q_(e){switch(e){case 5126:return M_;case 35664:return N_;case 35665:return P_;case 35666:return F_;case 35674:return I_;case 35675:return L_;case 35676:return R_;case 5124:case 35670:return z_;case 35667:case 35671:return B_;case 35668:case 35672:return V_;case 35669:case 35673:return H_;case 5125:return U_;case 36294:return W_;case 36295:return G_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return Z_}}function $_(e,t){e.uniform1fv(this.addr,t)}function ev(e,t){let n=O_(t,this.size,2);e.uniform2fv(this.addr,n)}function tv(e,t){let n=O_(t,this.size,3);e.uniform3fv(this.addr,n)}function nv(e,t){let n=O_(t,this.size,4);e.uniform4fv(this.addr,n)}function rv(e,t){let n=O_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function iv(e,t){let n=O_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function av(e,t){let n=O_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ov(e,t){e.uniform1iv(this.addr,t)}function sv(e,t){e.uniform2iv(this.addr,t)}function cv(e,t){e.uniform3iv(this.addr,t)}function lv(e,t){e.uniform4iv(this.addr,t)}function uv(e,t){e.uniform1uiv(this.addr,t)}function dv(e,t){e.uniform2uiv(this.addr,t)}function fv(e,t){e.uniform3uiv(this.addr,t)}function pv(e,t){e.uniform4uiv(this.addr,t)}function mv(e,t,n){let r=this.cache,i=t.length,a=j_(n,i);k_(r,a)||(e.uniform1iv(this.addr,a),A_(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?q_(v_):__;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hv(e,t,n){let r=this.cache,i=t.length,a=j_(n,i);k_(r,a)||(e.uniform1iv(this.addr,a),A_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||x_,a[e])}function gv(e,t,n){let r=this.cache,i=t.length,a=j_(n,i);k_(r,a)||(e.uniform1iv(this.addr,a),A_(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?q_(y_):S_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _v(e,t,n){let r=this.cache,i=t.length,a=j_(n,i);k_(r,a)||(e.uniform1iv(this.addr,a),A_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||b_,a[e])}function vv(e){switch(e){case 5126:return $_;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return rv;case 35675:return iv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return sv;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return uv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}var yv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q_(t.type)}},bv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vv(t.type)}},xv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Sv=/(\w+)(\])?(\[|\.)?/g;function Cv(e,t){e.seq.push(t),e.map[t.id]=t}function wv(e,t,n){let r=e.name,i=r.length;for(Sv.lastIndex=0;;){let a=Sv.exec(r),o=Sv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Cv(n,l===void 0?new yv(s,e,t):new bv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xv(s),Cv(n,e)),n=e}}}var Tv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);wv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ev(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Dv=37297,Ov=0;function kv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Av=new Z;function jv(e){Yd._getMatrix(Av,Yd.workingColorSpace,e);let t=`mat3( ${Av.elements.map(e=>e.toFixed(4))} )`;switch(Yd.getTransfer(e)){case Zu:return[t,`LinearTransferOETF`];case Qu:return[t,`sRGBTransferOETF`];default:return J(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Mv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+kv(e.getShaderSource(t),r)}return i}function Nv(e,t){let n=jv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Pv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Fv(e,t){let n=Pv[t];return n===void 0?(J(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Iv=new X;function Lv(){return Yd.getLuminanceCoefficients(Iv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Iv.x.toFixed(4)}, ${Iv.y.toFixed(4)}, ${Iv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Rv(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Vv).join(`
`)}function zv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Bv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Vv(e){return e!==``}function Hv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gv(e){return e.replace(Wv,Kv)}function Kv(e,t){let n=Fg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Gv(n)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jv(e){return e.replace(qv,Yv)}function Yv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Xv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Zv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Qv(e){return Zv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var $v={302:`ENVMAP_MODE_REFRACTION`};function ey(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:$v[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ty={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ny(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ty[e.combine]||`ENVMAP_BLENDING_NONE`}function ry(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Qv(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ey(n),d=ny(n),f=Rv(n),p=zv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vv).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vv).join(`
`),g.length>0&&(g+=`
`)):(h=[Xv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Vv).join(`
`),g=[Xv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Fg.tonemapping_pars_fragment,n.toneMapping===0?``:Fv(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Fg.colorspace_pars_fragment,Nv(`linearToOutputTexel`,n.outputColorSpace),Lv(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Vv).join(`
`)),o=Gv(o),o=Hv(o,n),o=Uv(o,n),s=Gv(s),s=Hv(s,n),s=Uv(s,n),o=Jv(o),s=Jv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ev(i,i.VERTEX_SHADER,v),x=Ev(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Mv(i,b,`vertex`),n=Mv(i,x,`fragment`);Y(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):J(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Tv(i,m),w=Bv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Dv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ov++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var iy=0,ay=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oy(e),t.set(e,n)),n}},oy=class{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}};function sy(e){return e===1030||e===37490||e===36285}function cy(e,t,n,r,i,a){let o=new Cf,s=new ay,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&J(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ig[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,R=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,z=!!i.emissiveMap,ie=!!i.metalnessMap,B=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,_e=se&&!!i.diffuseRoughnessMap,V=ue&&!!i.iridescenceMap,ve=ue&&!!i.iridescenceThicknessMap,ye=de&&!!i.sheenColorMap,be=de&&!!i.sheenRoughnessMap,H=!!i.specularMap,xe=!!i.specularColorMap,U=!!i.specularIntensityMap,W=fe&&!!i.transmissionMap,Se=fe&&!!i.thicknessMap,Ce=!!i.gradientMap,we=!!i.alphaMap,Te=i.alphaTest>0,Ee=!!i.alphaHash,De=!!i.extensions,Oe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let ke=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ae={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yd.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?ke.length-1:null,envMapSize:L?ke[0].width:null,aoMap:ee,lightMap:te,bumpMap:R,normalMap:ne,displacementMap:re,emissiveMap:z,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&sy(i.normalMap.format),metalnessMap:ie,roughnessMap:B,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:_e,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:V,iridescenceThicknessMap:ve,sheen:de,sheenColorMap:ye,sheenRoughnessMap:be,specularMap:H,specularColorMap:xe,specularIntensityMap:U,transmission:fe,transmissionMap:W,thicknessMap:Se,gradientMap:Ce,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:we,alphaTest:Te,alphaHash:Ee,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:R&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:B&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:V&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:H&&p(i.specularMap.channel),specularColorMapUv:xe&&p(i.specularColorMap.channel),specularIntensityMapUv:U&&p(i.specularIntensityMap.channel),transmissionMapUv:W&&p(i.transmissionMap.channel),thicknessMapUv:Se&&p(i.thicknessMap.channel),alphaMapUv:we&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||ae),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||we),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Yd.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&Yd.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:De&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(De&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ig[t];n=ah.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ry(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ly(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function uy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fy(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||uy),r.length>1&&r.sort(t||dy),i.length>1&&i.sort(t||dy)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function py(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new fy,e.set(t,[i])):n>=r.length?(i=new fy,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function my(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new Q};break;case`SpotLight`:n={position:new X,direction:new X,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new Q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new Q,groundColor:new Q};break;case`RectAreaLight`:n={color:new Q,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}function hy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vd};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vd};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vd,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gy=0;function _y(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vy(e){let t=new my,n=hy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new X);let i=new X,a=new ff,o=new ff;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_y);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gy++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function yy(e){let t=new vy(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function by(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yy(e),t.set(n,[a])):r>=i.length?(a=new yy(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cy=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],wy=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Ty=new ff,Ey=new X,Dy=new X;function Oy(e,t,n){let r=new ym,i=new Vd,a=new Vd,o=new sf,s=new ph,c=new mh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ch({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vd},radius:{value:4}},vertexShader:xy,fragmentShader:Sy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Hp;m.setAttribute(`position`,new Dp(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new fm(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(J(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){J(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){J(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new lf(i.x,i.y,{format:nu,type:Ul,minFilter:Nl,magFilter:Nl,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Wm(i.x,i.y,Hl),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Ql,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Al,d.map.depthTexture.magFilter=Al}else l.isPointLight?(d.map=new Gg(i.x),d.map.depthTexture=new Gm(i.x,Vl)):(d.map=new lf(i.x,i.y),d.map.depthTexture=new Wm(i.x,i.y,Vl)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Ql,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Nl,d.map.depthTexture.magFilter=Nl):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Al,d.map.depthTexture.magFilter=Al);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ey.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ey),Dy.copy(e.position),Dy.add(Cy[t]),e.up.copy(wy[t]),e.lookAt(Dy),e.updateMatrixWorld(),n.makeTranslation(-Ey.x,-Ey.y,-Ey.z),Ty.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ty,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new lf(i.x,i.y,{format:nu,type:Ul}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ky(e,t){function n(){let t=!1,n=new sf,r=null,i=new sf(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dd[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),R=new sf().fromArray(ee),ne=new sf().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let z={};z[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),z[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),z[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ie(e.DEPTH_TEST),o.setFunc(3),fe(!1),pe(1),ie(e.CULL_FACE),ue(0);function ie(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function B(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ae(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function oe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(B(e.BLEND),g=!1);else if(g===!1&&(ie(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Y(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Y(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Y(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Y(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ce[n],ce[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function de(t,n){t.side===2?B(e.CULL_FACE):ie(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function pe(t){t===0?B(e.CULL_FACE):(ie(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function me(t){t!==k&&(N&&e.lineWidth(t),k=t)}function he(t,n,r){t?(ie(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):B(e.POLYGON_OFFSET_FILL)}function ge(t){t?ie(e.SCISSOR_TEST):B(e.SCISSOR_TEST)}function _e(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function V(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||z[t]),i.type=t,i.texture=n)}function ve(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ye(){try{e.compressedTexImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function be(){try{e.compressedTexImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function H(){try{e.texSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function xe(){try{e.texSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function U(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function W(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function Se(){try{e.texStorage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function Te(){try{e.texImage3D(...arguments)}catch(e){Y(`WebGLState:`,e)}}function Ee(t){return d[t]===void 0?e.getParameter(t):d[t]}function De(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Oe(t){R.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),R.copy(t))}function ke(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function Ae(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function G(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function je(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,R.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ie,disable:B,bindFramebuffer:ae,drawBuffers:oe,useProgram:se,setBlending:ue,setMaterial:de,setFlipSided:fe,setCullFace:pe,setLineWidth:me,setPolygonOffset:he,setScissorTest:ge,activeTexture:_e,bindTexture:V,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:be,texImage2D:we,texImage3D:Te,pixelStorei:De,getParameter:Ee,updateUBOMapping:Ae,uniformBlockBinding:G,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:H,texSubImage3D:xe,compressedTexSubImage2D:U,compressedTexSubImage3D:W,scissor:Oe,viewport:ke,reset:je}}function Ay(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vd,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):id(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),J(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&J(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];J(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||J(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Zu:Yd.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,J(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),P(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function P(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function I(){F=0}function L(){return F}function ee(e){F=e}function te(){let e=F;return e>=i.maxTextures&&J(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e}function R(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ne(t,i){let a=r.get(t);if(t.isVideoTexture&&U(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)J(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)J(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function z(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let B={[Dl]:e.REPEAT,[Ol]:e.CLAMP_TO_EDGE,[kl]:e.MIRRORED_REPEAT},ae={[Al]:e.NEAREST,[jl]:e.NEAREST_MIPMAP_NEAREST,[Ml]:e.NEAREST_MIPMAP_LINEAR,[Nl]:e.LINEAR,[Pl]:e.LINEAR_MIPMAP_NEAREST,[Fl]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&J(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,B[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,B[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,B[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=R(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ce(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Yd.getPrimaries(Yd.workingColorSpace),r=o.colorSpace===``?null:Yd.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=W(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);se(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===$l,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ue(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=jg(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=jg(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Se(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=ce(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Yd.getPrimaries(Yd.workingColorSpace),r=o.colorSpace===``?null:Yd.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=W(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);se(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===$l,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,H(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,H(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,H(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);xe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,H(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,H(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;(!c.__webglTexture||l.width!==i.width||l.height!==i.height)&&(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):ne(i.depthTexture,0);let u=c.__webglTexture,d=H(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)xe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)}function V(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&xe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=H(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),me(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),se(c,a),pe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)}function ve(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let ye=[];function be(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function H(e){return Math.min(i.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function U(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function W(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Yd.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&J(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Y(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=I,this.getTextureUnits=L,this.setTextureUnits=ee,this.setTexture2D=ne,this.setTexture2DArray=re,this.setTexture3D=z,this.setTextureCube=ie,this.rebindTextures=_e,this.setupRenderTarget=V,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe,this.dispose=j}function jy(e,t){function n(n,r=``){let i,a=Yd.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Py=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Km(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ch({vertexShader:My,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fm(new $m(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fy=class extends fd{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Py,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Vd,C=null,w=null,T=new ig;T.viewport=new sf;let E=new ig;E.viewport=new sf;let D=[T,E],O=new pg,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Hf,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Hf,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Hf,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?$l:Ql,a=_.stencil?Kl:Vl);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new lf(d.textureWidth,d.textureHeight,{format:Zl,type:Il,depthTexture:new Wm(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new lf(f.framebufferWidth,f.framebufferHeight,{format:Zl,type:Il,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=gd*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null;function L(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ig,o.layers.enable(n),o.viewport=new sf,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Km,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ee=new Ng;ee.setAnimationLoop(L),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Iy=new ff,Ly=new Z;Ly.set(-1,0,0,0,1,0,0,0,1);function Ry(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ih(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ly),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function zy(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?J(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):J(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var By=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vy=null;function Hy(){return Vy===null&&(Vy=new hm(By,16,16,nu,Ul),Vy.name=`DFG_LUT`,Vy.minFilter=Nl,Vy.magFilter=Nl,Vy.wrapS=Ol,Vy.wrapT=Ol,Vy.generateMipmaps=!1,Vy.needsUpdate=!0),Vy}var Uy=class{constructor(e={}){let{canvas:t=ad(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Il}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([iu,ru,tu]),g=new Set([Il,Vl,zl,Kl,Wl,Gl]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Yu;let j=0,M=0,N=null,P=-1,F=null,I=new sf,L=new sf,ee=null,te=new Q(0),R=0,ne=t.width,re=t.height,z=1,ie=null,B=null,ae=new sf(0,0,ne,re),oe=new sf(0,0,ne,re),se=!1,ce=new ym,le=new xm,ue=!1,de=!1,fe=new ff,pe=new X,me=new sf,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return N===null?z:1}let V=n;function ve(e,n){return t.getContext(e,n)}let ye,be,H,xe,U,W,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,G,je,Me,Ne,Pe,Fe,Ie,Le;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Be,!1),t.addEventListener(`webglcontextrestored`,Ve,!1),t.addEventListener(`webglcontextcreationerror`,K,!1),V===null){let t=`webgl2`;if(V=ve(t,e),V===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Re()}catch(e){throw t.removeEventListener(`webglcontextlost`,Be,!1),t.removeEventListener(`webglcontextrestored`,Ve,!1),t.removeEventListener(`webglcontextcreationerror`,K,!1),Y(`WebGLRenderer: `+e.message),e}function Re(){ye=new l_(V),ye.init(),Fe=new jy(V,ye),be=new Ug(V,ye,e,Fe),H=new ky(V,ye),be.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=V.createFramebuffer(),k=V.createFramebuffer(),A=V.createFramebuffer(),xe=new f_(V),U=new ly,W=new Ay(V,ye,H,U,be,Fe,xe),Se=new c_(T),Ce=new Pg(V),Ie=new Vg(V,Ce),we=new u_(V,Ce,xe,Ie),Te=new m_(V,we,Ce,Ie,xe),Me=new p_(V,be,W),Ae=new Wg(U),Ee=new cy(T,Se,ye,be,Ie,Ae),De=new Ry(T,U),Oe=new py,ke=new by(ye),je=new Bg(T,Se,H,Te,p,s),G=new Oy(T,Te,be),Le=new zy(V,xe,be,H),Ne=new Hg(V,ye,xe),Pe=new d_(V,ye,xe),xe.programs=Ee.programs,T.capabilities=be,T.extensions=ye,T.properties=U,T.renderLists=Oe,T.shadowMap=G,T.state=H,T.info=xe}m!==1009&&(w=new g_(m,t.width,t.height,o,r,i));let ze=new Fy(T,V);this.xr=ze,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(e){e!==void 0&&(z=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){ze.isPresenting?J(`WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*z),t.height=Math.floor(n*z),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*z,re*z).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,z=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)Y(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){J(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),H.viewport(I.copy(ae).multiplyScalar(_e()).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),H.scissor(L.copy(oe).multiplyScalar(_e()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){H.setScissorTest(se=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){B=e},this.getClearColor=function(e){return e.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=je.getClearColor(),r=je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Be,!1),t.removeEventListener(`webglcontextrestored`,Ve,!1),t.removeEventListener(`webglcontextcreationerror`,K,!1),je.dispose(),Oe.dispose(),ke.dispose(),W.dispose(),U.dispose(),Se.dispose(),Te.dispose(),we.dispose(),Ie.dispose(),Le.dispose(),Ee.dispose(),ze.dispose(),ze.removeEventListener(`sessionstart`,Je),ze.removeEventListener(`sessionend`,Ye),Xe.stop()};function Be(e){e.preventDefault(),sd(`WebGLRenderer: Context Lost.`),E=!0}function Ve(){sd(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=G.enabled,n=G.autoUpdate,r=G.needsUpdate,i=G.type;Re(),xe.autoReset=e,G.enabled=t,G.autoUpdate=n,G.needsUpdate=r,G.type=i}function K(e){Y(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function He(e){let t=e.target;t.removeEventListener(`dispose`,He),Ue(t)}function Ue(e){We(e),U.remove(e)}function We(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial&&Ee.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=st(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=we.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ie.setup(i,r,s,n,c);let h,g=Ne;if(c!==null&&(h=Ce.get(c),g=Pe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*_e()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ce.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ge(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&Ae.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rt(e,t,r),e.side=0,e.needsUpdate=!0,rt(e,t,r),e.side=2):rt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ke.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,ue=Ae.init(this.clippingPlanes,de),ue===!0&&Ae.setGlobalState(this.clippingPlanes,t),D!==null&&G.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ge(o,n,t,e),r.add(o)}else Ge(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ke=null;function qe(e){Ke&&Ke(e)}function Je(){Xe.stop()}function Ye(){Xe.start()}let Xe=new Ng;Xe.setAnimationLoop(qe),typeof self<`u`&&Xe.setContext(self),this.setAnimationLoop=function(e){Ke=e,ze.setAnimationLoop(e),e===null?Xe.stop():Xe.start()},ze.addEventListener(`sessionstart`,Je),ze.addEventListener(`sessionend`,Ye),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Y(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ze.enabled===!0&&ze.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(t),t=ze.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ke.get(e,C.length),x.init(t),x.state.textureUnits=W.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?le.setFromArrayCamera(t):ce.setFromProjectionMatrix(fe,td,t.reversedDepth),de=this.localClippingEnabled,ue=Ae.init(this.clippingPlanes,de),b=Oe.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ze.enabled===!0&&ze.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ze(e,t,-1/0,T.sortObjects)}Ze(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ie,B),ge=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,ge&&je.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Ae.beginShadows();let i=x.state.shadowsArray;if(G.render(i,e,t),ue===!0&&Ae.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];$e(n,r,e,a)}ge&&je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Qe(b,e,n,n.viewport)}}else r.length>0&&$e(n,r,e,t),ge&&je.render(e),Qe(b,e,t)}N!==null&&M===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ie.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],W.setTextureUnits(x.state.textureUnits),ue===!0&&Ae.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Ze(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let i=Te.update(e),a=e.material;a.visible&&b.push(e,i,a,n,me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Te.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,me.z,s,t)}}else a.visible&&b.push(e,i,a,n,me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ze(i[e],t,n,r)}function Qe(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&Ae.setGlobalState(T.clippingPlanes,n),r&&H.viewport(I.copy(r)),i.length>0&&et(i,t,n),a.length>0&&et(a,t,n),o.length>0&&et(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function $e(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new lf(1,1,{generateMipmaps:!0,type:e?Ul:Il,minFilter:Fl,samples:Math.max(4,be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yd.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),R=T.getClearAlpha(),R<1&&T.setClearColor(16777215,.5),T.clear(),ge&&je.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&Ae.setGlobalState(T.clippingPlanes,r),et(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,R),d!==void 0&&(r.viewport=d),T.toneMapping=u}function et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&tt(o,t,n,s,l,c)}}function tt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function nt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function rt(e,t,n){t.isScene!==!0&&(t=he);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Se.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,He),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ot(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ae.uniform),ot(e,s),r.needsLights=lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=nt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function it(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=rt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function at(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Tv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ot(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function st(e,t,n,r,i){t.isScene!==!0&&(t=he),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Yd.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Se.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==F)){let t=e===F&&r.id===P;Ae.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ae.numPlanes||v.numIntersection!==Ae.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===nt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?it(r,t,i,s,h):rt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,pe.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,W),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,W),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,W),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,W)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,W),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,W),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,W));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Me.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Hy()),O){if(A.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ct(j,k),a&&r.fog===!0&&De.refreshFogUniforms(j,a),De.refreshMaterialUniforms(j,r,z,re,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Tv.upload(V,at(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Tv.upload(V,at(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Le.update(n,w),Le.bind(n,w)}}return w}function ct(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest,H.viewport(I),H.scissor(L),H.setScissorTest(ee),P=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest}else I.copy(ae).multiplyScalar(z).floor(),L.copy(oe).multiplyScalar(z).floor(),ee=se;if(n!==0&&(r=O),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(I),H.scissor(L),H.setScissorTest(ee),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}P=-1};function ut(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=be.textureFormatReadable(e.format),t.__typeReadable=be.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=ut(o);if(u.__formatReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Y(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,Fe.convert(c),Fe.convert(l),a)}finally{let e=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=ut(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,Fe.convert(l),Fe.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=N===null?null:U.get(N).__webglFramebuffer;H.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await ud(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Fe.convert(t.format),_=Fe.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,k),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,H.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return td}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Yd._getDrawingBufferColorSpace(e),t.unpackColorSpace=Yd._getUnpackColorSpace()}},Wy=/^[og]\s*(.+)?/,Gy=/^mtllib /,Ky=/^usemtl /,qy=/^usemap /,Jy=/\s+/,Yy=new X,Xy=new X,Zy=new X,Qy=new X,$y=new X,eb=new Q;function tb(){let e={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let n=this.object&&typeof this.object.currentMaterial==`function`?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize==`function`&&this.object._finalize(!0),this.object={name:e||``,fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(e,t){let n=this._finalize(!1);n&&(n.inherited||n.groupCount<=0)&&this.materials.splice(n.index,1);let r={index:this.materials.length,name:e||``,mtllib:Array.isArray(t)&&t.length>0?t[t.length-1]:``,smooth:n===void 0?this.smooth:n.smooth,groupStart:n===void 0?0:n.groupEnd,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(e){let t={index:typeof e==`number`?e:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return t.clone=this.clone.bind(t),t}};return this.materials.push(r),r},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(e){let t=this.currentMaterial();if(t&&t.groupEnd===-1&&(t.groupEnd=this.geometry.vertices.length/3,t.groupCount=t.groupEnd-t.groupStart,t.inherited=!1),e&&this.materials.length>1)for(let e=this.materials.length-1;e>=0;e--)this.materials[e].groupCount<=0&&this.materials.splice(e,1);return e&&this.materials.length===0&&this.materials.push({name:``,smooth:this.smooth}),t}},n&&n.name&&typeof n.clone==`function`){let e=n.clone(0);e.inherited=!0,this.object.materials.push(e)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize==`function`&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseNormalIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseUVIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/2)*2},addVertex:function(e,t,n){let r=this.vertices,i=this.object.geometry.vertices;i.push(r[e+0],r[e+1],r[e+2]),i.push(r[t+0],r[t+1],r[t+2]),i.push(r[n+0],r[n+1],r[n+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,n){let r=this.normals,i=this.object.geometry.normals;i.push(r[e+0],r[e+1],r[e+2]),i.push(r[t+0],r[t+1],r[t+2]),i.push(r[n+0],r[n+1],r[n+2])},addFaceNormal:function(e,t,n){let r=this.vertices,i=this.object.geometry.normals;Yy.fromArray(r,e),Xy.fromArray(r,t),Zy.fromArray(r,n),$y.subVectors(Zy,Xy),Qy.subVectors(Yy,Xy),$y.cross(Qy),$y.normalize(),i.push($y.x,$y.y,$y.z),i.push($y.x,$y.y,$y.z),i.push($y.x,$y.y,$y.z)},addColor:function(e,t,n){let r=this.colors,i=this.object.geometry.colors;r[e]!==void 0&&i.push(r[e+0],r[e+1],r[e+2]),r[t]!==void 0&&i.push(r[t+0],r[t+1],r[t+2]),r[n]!==void 0&&i.push(r[n+0],r[n+1],r[n+2])},addUV:function(e,t,n){let r=this.uvs,i=this.object.geometry.uvs;i.push(r[e+0],r[e+1]),i.push(r[t+0],r[t+1]),i.push(r[n+0],r[n+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,n,r,i,a,o,s,c){let l=this.vertices.length,u=this.parseVertexIndex(e,l),d=this.parseVertexIndex(t,l),f=this.parseVertexIndex(n,l);if(this.addVertex(u,d,f),this.addColor(u,d,f),o!==void 0&&o!==``){let e=this.normals.length;u=this.parseNormalIndex(o,e),d=this.parseNormalIndex(s,e),f=this.parseNormalIndex(c,e),this.addNormal(u,d,f)}else this.addFaceNormal(u,d,f);if(r!==void 0&&r!==``){let e=this.uvs.length;u=this.parseUVIndex(r,e),d=this.parseUVIndex(i,e),f=this.parseUVIndex(a,e),this.addUV(u,d,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type=`Points`;let t=this.vertices.length;for(let n=0,r=e.length;n<r;n++){let r=this.parseVertexIndex(e[n],t);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(e,t){this.object.geometry.type=`Line`;let n=this.vertices.length,r=this.uvs.length;for(let t=0,r=e.length-1;t<r;t++)this.addVertexLine(this.parseVertexIndex(e[t],n)),this.addVertexLine(this.parseVertexIndex(e[t+1],n));for(let e=0,n=t.length-1;e<n;e++)this.addUVLine(this.parseUVIndex(t[e],r)),this.addUVLine(this.parseUVIndex(t[e+1],r))}};return e.startObject(``,!1),e}var nb=class extends Rh{constructor(e){super(e),this.materials=null}load(e,t,n,r){let i=this,a=new Vh(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(n){try{t(i.parse(n))}catch(t){r?r(t):console.error(t),i.manager.itemError(e)}},n,r)}setMaterials(e){return this.materials=e,this}parse(e){let t=new tb;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,``));let n=e.split(`
`),r=[];for(let e=0,i=n.length;e<i;e++){let i=n[e].trimStart();if(i.length===0)continue;let a=i.charAt(0);if(a!==`#`){if(a===`v`){let e=i.split(Jy);switch(e[0]){case`v`:t.vertices.push(parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3])),e.length>=7?(eb.setRGB(parseFloat(e[4]),parseFloat(e[5]),parseFloat(e[6]),Yu),t.colors.push(eb.r,eb.g,eb.b)):t.colors.push(void 0,void 0,void 0);break;case`vn`:t.normals.push(parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3]));break;case`vt`:t.uvs.push(parseFloat(e[1]),parseFloat(e[2]))}}else if(a===`f`){let e=i.slice(1).trim().split(Jy),n=[];for(let t=0,r=e.length;t<r;t++){let r=e[t];if(r.length>0){let e=r.split(`/`);n.push(e)}}let r=n[0];for(let e=1,i=n.length-1;e<i;e++){let i=n[e],a=n[e+1];t.addFace(r[0],i[0],a[0],r[1],i[1],a[1],r[2],i[2],a[2])}}else if(a===`l`){let e=i.substring(1).trim().split(Jy),n=[],r=[];if(i.indexOf(`/`)===-1)n=e;else for(let t=0,i=e.length;t<i;t++){let i=e[t].split(`/`);i[0]!==``&&n.push(i[0]),i[1]!==``&&r.push(i[1])}t.addLineGeometry(n,r)}else if(a===`p`){let e=i.slice(1).trim().split(Jy);t.addPointGeometry(e)}else if((r=Wy.exec(i))!==null){let e=(` `+r[0].slice(1).trim()).slice(1);t.startObject(e)}else if(Ky.test(i))t.object.startMaterial(i.substring(7).trim(),t.materialLibraries);else if(Gy.test(i))t.materialLibraries.push(i.substring(7).trim());else if(qy.test(i))console.warn(`THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.`);else if(a===`s`){if(r=i.split(` `),r.length>1){let e=r[1].trim().toLowerCase();t.object.smooth=e!==`0`&&e!==`off`}else t.object.smooth=!0;let e=t.object.currentMaterial();e&&(e.smooth=t.object.smooth)}else{if(i===`\0`)continue;console.warn(`THREE.OBJLoader: Unexpected line: "`+i+`"`)}}}t.finalize();let i=new Bf;if(i.materialLibraries=[].concat(t.materialLibraries),t.objects.length!==1||t.objects[0].geometry.vertices.length!==0)for(let e=0,n=t.objects.length;e<n;e++){let n=t.objects[e],r=n.geometry,a=n.materials,o=r.type===`Line`,s=r.type===`Points`,c=!1;if(r.vertices.length===0)continue;let l=new Hp;l.setAttribute(`position`,new Ap(r.vertices,3)),r.normals.length>0&&l.setAttribute(`normal`,new Ap(r.normals,3)),r.colors.length>0&&(c=!0,l.setAttribute(`color`,new Ap(r.colors,3))),r.hasUVIndices===!0&&l.setAttribute(`uv`,new Ap(r.uvs,2));let u=[];for(let e=0,n=a.length;e<n;e++){let n=a[e],r=n.name+`_`+n.smooth+`_`+c,i=t.materials[r];if(this.materials!==null){if(i=this.materials.create(n.name),o&&i&&!(i instanceof Sm)){let e=new Sm;Jp.prototype.copy.call(e,i),e.color.copy(i.color),i=e}else if(s&&i&&!(i instanceof Fm)){let e=new Fm({size:10,sizeAttenuation:!1});Jp.prototype.copy.call(e,i),e.color.copy(i.color),e.map=i.map,i=e}}i===void 0&&(i=o?new Sm:s?new Fm({size:1,sizeAttenuation:!1}):new dh,i.name=n.name,i.flatShading=!n.smooth,i.vertexColors=c,t.materials[r]=i),u.push(i)}let d;if(u.length>1){for(let e=0,t=a.length;e<t;e++){let t=a[e];l.addGroup(t.groupStart,t.groupCount,e)}d=o?new Pm(l,u):s?new Bm(l,u):new fm(l,u)}else d=o?new Pm(l,u[0]):s?new Bm(l,u[0]):new fm(l,u[0]);d.name=n.name,i.add(d)}else if(t.vertices.length>0){let e=new Fm({size:1,sizeAttenuation:!1}),n=new Hp;n.setAttribute(`position`,new Ap(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(n.setAttribute(`color`,new Ap(t.colors,3)),e.vertexColors=!0);let r=new Bm(n,e);i.add(r)}return i}},rb=t({addPlayer:()=>Wb,getGameVersion:()=>Pb,onZone:()=>lb,removePlayer:()=>Gb,startWorld:()=>Zb,updatePos:()=>Kb,updateRot:()=>qb}),ib=`1.7`,ab,ob={},sb=new X(0,0,0),cb;function lb(e,t,n){let r=n=>{n.detail.id===e&&t?.(n.detail)},i=t=>{t.detail.id===e&&n?.(t.detail)};return window.addEventListener(`zone:enter`,r),window.addEventListener(`zone:leave`,i),()=>{window.removeEventListener(`zone:enter`,r),window.removeEventListener(`zone:leave`,i)}}var ub=80,db=28,fb=16,pb=.9,mb=5,hb=1.1,gb=14,_b=5,vb=12,yb=.1,bb=.12,xb=4.2,Sb=4,Cb=30,wb=18,Tb=[-20,0,20],Eb=8,Db=10,Ob=8,kb=9,Ab=[`TermGUI`,`Gaben site`,`TBBTdle`,`▲ 4`,`▲ 5`,`▲ 6`],jb=`./models/icrazybailey299/`,Mb=`icrazybailey299.obj`,Nb={Player1Mtl:`icrazybailey2991Tex.png`,Handle1Mtl:`icrazybailey2994Tex.png`,Handle2Mtl:`icrazybailey2992Tex.png`,Handle3Mtl:`icrazybailey2993Tex.png`};function Pb(){return ib}function Fb(e,t){let n=document.createElement(`canvas`);return n.width=n.height=e,t(n.getContext(`2d`),e),n}function Ib(e,t=1,n=1){let r=new Um(e);return r.wrapS=r.wrapT=Dl,r.colorSpace=Yu,r.anisotropy=8,r.repeat.set(t,n),r}var Lb=Fb(256,(e,t)=>{let n=t/2;for(let t=0;t<2;t++)for(let r=0;r<2;r++)e.fillStyle=(t+r)%2?`#2b2622`:`#efe6d6`,e.fillRect(t*n,r*n,n,n);e.globalAlpha=.18,e.strokeStyle=`#8a7d6b`,e.lineWidth=2;for(let n=0;n<14;n++){e.beginPath();let n=Math.random()*t,r=Math.random()*t;e.moveTo(n,r);for(let t=0;t<5;t++)e.lineTo(n+=(Math.random()-.5)*60,r+=(Math.random()-.5)*60);e.stroke()}e.globalAlpha=1,e.strokeStyle=`#b8963e`,e.lineWidth=3,e.strokeRect(0,0,t,t),e.beginPath(),e.moveTo(n,0),e.lineTo(n,t),e.moveTo(0,n),e.lineTo(t,n),e.stroke()}),Rb=Fb(256,(e,t)=>{let n=t*.78;e.fillStyle=`#6e1f2a`,e.fillRect(0,0,t,n),e.fillStyle=`rgba(212,175,55,0.25)`;for(let r=0;r<t;r+=32)e.fillRect(r+14,0,4,n);e.fillStyle=`#4a2c1a`,e.fillRect(0,n,t,t-n),e.strokeStyle=`#2f1b10`,e.lineWidth=4,e.strokeRect(12,n+10,t/2-24,t-n-20),e.strokeRect(t/2+12,n+10,t/2-24,t-n-20),e.fillStyle=`#d4af37`,e.fillRect(0,n-4,t,6)}),zb=Fb(128,(e,t)=>{e.fillStyle=`#6e1f2a`,e.fillRect(0,0,t,t),e.fillStyle=`rgba(212,175,55,0.25)`;for(let n=0;n<t;n+=16)e.fillRect(n+7,0,2,t)}),Bb=Fb(256,(e,t)=>{e.fillStyle=`#8c1c25`,e.fillRect(0,0,t,t),e.strokeStyle=`#d4af37`,e.lineWidth=10,e.strokeRect(14,14,t-28,t-28),e.lineWidth=3,e.strokeRect(32,32,t-64,t-64),e.fillStyle=`rgba(212,175,55,0.5)`,e.beginPath(),e.moveTo(t/2,60),e.lineTo(t-60,t/2),e.lineTo(t/2,t-60),e.lineTo(60,t/2),e.fill()}),Vb=Fb(128,(e,t)=>{e.fillStyle=`#b9bcc2`,e.fillRect(0,0,t,t);for(let n=0;n<t;n++)e.fillStyle=`rgba(255,255,255,${Math.random()*.12})`,e.fillRect(0,n,t,1)});function Hb(e,t=512,n=128){let r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`);i.fillStyle=`#1a1208`,i.fillRect(0,0,t,n),i.strokeStyle=`#d4af37`,i.lineWidth=8,i.strokeRect(4,4,t-8,n-8),i.fillStyle=`#f3cf55`;let a=Math.floor(n*.55);for(i.font=`bold ${a}px Georgia, serif`;a>10&&i.measureText(e).width>t*.85;)i.font=`bold ${--a}px Georgia, serif`;return i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,t/2,n/2+4),r}function Ub(){let e=new Um(Fb(128,e=>{e.fillStyle=`#f5cd30`,e.fillRect(0,0,128,128),e.fillStyle=`#111`,e.beginPath(),e.ellipse(44,52,7,12,0,0,Math.PI*2),e.ellipse(84,52,7,12,0,0,Math.PI*2),e.fill(),e.strokeStyle=`#111`,e.lineWidth=6,e.lineCap=`round`,e.beginPath(),e.arc(64,70,28,.2*Math.PI,.8*Math.PI),e.stroke()}));return e.colorSpace=Yu,e}function Wb(e){if(e in ob)return;let t={char:Yb(),target:new X,targetRot:0,facing:0,prev:new X,hasPos:!1,speed:0,vy:0,walkTime:0,limbBlend:0};t.char.root.visible=!1,ab.add(t.char.root),ob[e]=t,Xb().then(n=>{ob[e]===t&&(n.root.position.copy(t.char.root.position),n.root.rotation.y=t.facing,n.root.visible=t.char.root.visible,ab.remove(t.char.root),t.char=n,ab.add(t.char.root))}).catch(e=>console.warn(`Avatar failed to load, keeping blocky character:`,e))}function Gb(e){let t=ob[e];t&&(ab.remove(t.char.root),delete ob[e])}function Kb(e,t){let n=ob[e];n&&(n.target.set(t.x,t.y,t.z),n.hasPos||(n.hasPos=!0,n.char.root.position.copy(n.target),n.prev.copy(n.target),n.char.root.visible=!0))}function qb(e,t){let n=ob[e];n&&(n.targetRot=t)}function Jb(e,t){if(!(e<=0))for(let n of Object.values(ob)){if(!n.hasPos)continue;let r=n.char.root;r.position.lerp(n.target,t(20,e));let i=r.position.x-n.prev.x,a=r.position.z-n.prev.z,o=r.position.y-n.prev.y;n.prev.copy(r.position),n.speed+=(Math.hypot(i,a)/e-n.speed)*t(10,e),n.vy+=(o/e-n.vy)*t(10,e),n.speed<.05&&(n.speed=0);let s=Math.atan2(Math.sin(n.targetRot-n.facing),Math.cos(n.targetRot-n.facing));n.facing+=s*t(vb,e),r.rotation.y=n.facing;let c=Math.abs(n.vy)<2,l=Math.min(n.speed,fb);n.walkTime+=e*l*.6,n.limbBlend+=((c?l/fb:0)-n.limbBlend)*t(10,e);let u=Math.sin(n.walkTime)*.9*n.limbBlend,d=c?0:-Math.PI*.9,f=t(14,e),p=n.char;p.leftArm.rotation.x+=((c?u:d)-p.leftArm.rotation.x)*f,p.rightArm.rotation.x+=((c?-u:d)-p.rightArm.rotation.x)*f,p.leftLeg.rotation.x=-u,p.rightLeg.rotation.x=u}}function Yb(){let e=new Bf,t=e=>new fh({color:e}),n=t(`#f5cd30`),r=t(`#0d69ac`),i=t(`#a4bd47`),a=(e,t,n,r)=>{let i=new fm(new qm(e,t,n),r);return i.castShadow=!0,i},o=(t,n,r)=>{let i=new Bf;i.position.set(t,n,0);let o=a(1,2,1,r);return o.position.y=-1,i.add(o),e.add(i),i},s=o(-.5,2,i),c=o(.5,2,i),l=o(-1.5,4,n),u=o(1.5,4,n),d=a(2,2,1,r);d.position.y=3,e.add(d);let f=a(1.2,1.2,1.2,[n,n,n,n,new fh({map:Ub()}),n]);return f.position.y=4.6,e.add(f),{root:e,leftLeg:s,rightLeg:c,leftArm:l,rightArm:u}}async function Xb(){let e=await new nb().loadAsync(jb+Mb),t=new Wh,n=new Map,r=e=>{let r=n.get(e);if(!r){let i=Nb[e],a=i?t.load(jb+i):null;a&&(a.colorSpace=Yu),r=new fh({map:a,alphaTest:.5,side:e.startsWith(`Handle`)?2:0}),n.set(e,r)}return r},i=new Map;e.traverse(e=>{let t=e;if(!t.isMesh)return;t.geometry.translate(0,-100,0),t.geometry.rotateY(Math.PI);let n=t.material;t.material=Array.isArray(n)?n.map(e=>r(e.name)):r(n.name),t.castShadow=!0,i.set(t.name,t)});let a=new Bf,o=(e,t)=>{let n=new Bf,r=i.get(t);if(r){r.geometry.computeBoundingBox();let e=r.geometry.boundingBox;n.position.set((e.min.x+e.max.x)/2,e.max.y-.15,(e.min.z+e.max.z)/2)}for(let t of e){let e=i.get(t);e&&(e.geometry.translate(-n.position.x,-n.position.y,-n.position.z),n.add(e),i.delete(t))}return a.add(n),n},s=o([`Player1`,`Player2`,`Player3`,`Handle2`],`Player3`),c=o([`Player4`,`Player5`,`Player6`],`Player6`),l=o([`Player12`,`Player13`,`Player14`],`Player14`),u=o([`Player9`,`Player10`,`Player11`],`Player11`);for(let e of i.values())a.add(e);return{root:a,leftArm:s,rightArm:c,leftLeg:l,rightLeg:u}}function Zb(e,t=document.body){let n=new Uy({antialias:!0});n.domElement.style.cssText=`position:fixed;top:0;left:0;display:block;z-index:50;`,n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.setSize(window.innerWidth,window.innerHeight),n.shadowMap.enabled=!0,n.shadowMap.type=2,t.appendChild(n.domElement),ab=new Jf,ab.background=new Q(`#120d0a`);let r=new ig(70,window.innerWidth/window.innerHeight,.1,500);ab.add(new Kh(`#fff2dc`,`#5a3a28`,1.6));let i=new lg(`#ffe7c2`,1.4);i.castShadow=!0,i.shadow.mapSize.set(2048,2048);let a=i.shadow.camera;a.left=a.bottom=-30,a.right=a.top=30,a.near=.5,a.far=40,ab.add(i,i.target);let o=[],s=[],c=(e,t,n,r,i,a,c,l={})=>{let{shadow:u=!0,collide:d=!0}=l,f=new fm(new qm(r,i,a),c);return f.position.set(e,t+i/2,n),f.castShadow=u,f.receiveShadow=!0,ab.add(f),d&&(s.push(f),o.push({min:new X(e-r/2,t,n-a/2),max:new X(e+r/2,t+i,n+a/2)})),f},l=e=>new fh({color:e}),u=new uh({color:`#d4af37`,metalness:.7,roughness:.35}),d=l(`#3b2414`),f=l(`#efe4cf`),p=(e,t)=>new fh({map:Ib(Vb,e,t)}),m=e=>new fh({map:Ib(Rb,e/6,1)}),h=(e,t)=>new fh({map:Ib(zb,e/4,t/4)}),g=e=>new em({color:e});c(0,-1,0,60,1,82,new fh({map:Ib(Lb,30/4,82/8)}),{shadow:!1}),c(0,wb,0,60,1,82,f,{shadow:!1}),c(0,0,-40.5,42,wb,1,m(40),{shadow:!1});for(let e of[-1,1])c(e*13.5,0,40.5,15,wb,1,m(15),{shadow:!1});c(0,10,40.5,12,8,1,h(12,8),{shadow:!1}),c(0,0,40.5,12,10,.3,new fh({color:`#9fd3e8`,transparent:!0,opacity:.35}),{shadow:!1}),c(0,0,40.5,.4,10,.5,u),c(0,10,40.2,12.6,.4,.6,u);let _=[],v=[];for(let e of[-1,1]){let t=e*20.5,n=[-41,...Tb.flatMap(e=>[e-Eb/2,e+Eb/2]),41];for(let e=0;e<n.length;e+=2){let r=n[e],i=n[e+1];c(t,0,(r+i)/2,1,wb,i-r,m(i-r),{shadow:!1})}Tb.forEach((n,r)=>{let i=(Tb.length-1-r)*2+(e<0?1:2),a=`elevator-${i}`,s=Eb/2,l=e*25;c(t,Db,n,1,8,Eb,h(Eb,8),{shadow:!1});let f=e*19.9;c(f,0,n-s-.3,.4,10.6,.6,u,{collide:!1,shadow:!1}),c(f,0,n+s+.3,.4,10.6,.6,u,{collide:!1,shadow:!1}),c(f,Db,n,.4,.6,9.2,u,{collide:!1,shadow:!1});let m=p(2,2);c(e*29.5,0,n,1,11,10,m,{shadow:!1}),c(l,0,n-s-.5,Ob,11,1,m,{shadow:!1}),c(l,0,n+s+.5,Ob,11,1,m,{shadow:!1}),c(l,Db,n,Ob,1,10,m,{shadow:!1}),c(e*20.5,0,n,1.01,.05,Eb,u,{collide:!1,shadow:!1}),c(l,0,n,Ob,.04,Eb,d,{collide:!1,shadow:!1}),c(l,9.9,n,6,.1,6,g(`#fff6e0`),{collide:!1,shadow:!1}),c(e*28.85,3.2,n,.3,.3,7,u,{collide:!1});let y=new em({map:Ib(Hb(Ab[i-1]??`${i}`,256,128))}),b=new fm(new $m(3,1.5),y);b.position.set(e*19.65,11.6,n),b.rotation.y=e<0?Math.PI/2:-Math.PI/2,ab.add(b),c(f,4,n+s+1.4,.3,1.6,.8,u,{collide:!1}),c(e*19.7,4.9,n+s+1.4,.15,.35,.35,g(`#ffb347`),{collide:!1,shadow:!1}),c(e*19.7,4.3,n+s+1.4,.15,.35,.35,g(`#ffb347`),{collide:!1,shadow:!1});let x=Eb/2,S=p(1,2),C=[-1,1].map(e=>{let r=n+e*x/2;return[c(t,0,r,.3,Db,x,S,{shadow:!1}),o[o.length-1]]});_.push({side:e,cz:n,panels:C,open:0}),v.push({id:a,inside:!1,min:new X(Math.min(e*21,e*29),0,n-s),max:new X(Math.max(e*21,e*29),Db,n+s)})})}c(0,0,-32,16,3.5,3,d),c(0,3.5,-32,16.6,.4,3.6,f),c(0,.6,-30.45,15,.3,.1,u,{collide:!1}),c(0,2.6,-30.45,15,.3,.1,u,{collide:!1}),c(-5,3.9,-32,.8,.8,.8,u);let y=new fm(new $m(16,4),new em({map:Ib(Hb(`GRAND HOTEL`))}));y.position.set(0,11,-39.95),ab.add(y),c(0,0,4,10,.03,62,new fh({map:Ib(Bb,1,62/10)}),{collide:!1,shadow:!1});for(let e of[-12,12])for(let t of[-28,-10,10,28])c(e,0,t,2.6,1,2.6,u),c(e,1,t,2,16,2,f,{shadow:!1}),c(e,17,t,2.6,1,2.6,u,{shadow:!1});let b=l(`#1f3d5a`);for(let e of[-1,1]){let t=e*11;c(t,0,36,8,1.5,4,b),c(t,1.5,38.6,8,2,.8,b),c(t-3.6,1.5,36,.8,1,4,b),c(t+3.6,1.5,36,.8,1,4,b),c(t,0,31.5,4,1.4,3,d),c(t,1.4,31.5,4.2,.15,3.2,u,{collide:!1})}let x=l(`#7a4b2a`),S=l(`#2f7d3a`);for(let e of[-17,17])for(let t of[-37,37])c(e,0,t,2,2,2,x),c(e,2,t,2.6,2.6,2.6,S,{collide:!1}),c(e,4.6,t,1.6,1.6,1.6,S,{collide:!1});for(let e of[-20,0,20]){c(0,14.5,e,.2,3.5,.2,u,{collide:!1,shadow:!1}),c(0,13.6,e,4,.9,4,u,{collide:!1,shadow:!1}),c(0,13,e,3,.6,3,g(`#fff1c4`),{collide:!1,shadow:!1});let t=new og(`#ffd9a0`,60,30,1.5);t.position.set(0,12.5,e),ab.add(t)}for(let e of v){let t=new X().subVectors(e.max,e.min),n=new fm(new qm(t.x,t.y,t.z),new em({color:`#00e5ff`,transparent:!0,opacity:.08,depthWrite:!1}));n.position.addVectors(e.min,e.max).multiplyScalar(.5),n.add(new Pm(new Qm(n.geometry),new Sm({color:`#00e5ff`,transparent:!0,opacity:.4}))),ab.add(n)}let C=(e,t)=>{window.dispatchEvent(new CustomEvent(e,{detail:{id:t,position:{x:D.x,y:D.y,z:D.z}}}))},w=Yb();ab.add(w.root);let T=!1;Xb().then(e=>{T||(ab.remove(w.root),w=e,ab.add(w.root))}).catch(e=>console.warn(`Avatar failed to load, keeping blocky character:`,e)).finally(()=>{T||window.dispatchEvent(new Event(`world:ready`))});let E=new X(0,0,22),D=E.clone(),O=new X,k=!1,A=Math.PI,j=0,M=0,N=0,P=0,F=0,I=.35,L=14,ee=L,te=!1,R=new Set,ne=e=>{R.add(e.code),e.code===`Space`&&(e.preventDefault(),e.repeat||(P=bb))},re=e=>R.delete(e.code),z=()=>{te=!1,document.pointerLockElement===n.domElement&&document.exitPointerLock()},ie=()=>{R.clear(),z()},B=e=>{e.button===2&&(te=!0,n.domElement.requestPointerLock({unadjustedMovement:!0})?.catch(()=>n.domElement.requestPointerLock()))},ae=e=>{e.button===2&&z()},oe=()=>{document.pointerLockElement!==n.domElement&&(te=!1)},se=e=>{te&&(F-=e.movementX*.005,I=Bd.clamp(I+e.movementY*.005,-.2,1.3))},ce=e=>{L=Bd.clamp(L*(e.deltaY>0?1.15:1/1.15),Sb,Cb)},le=e=>e.preventDefault(),ue=()=>{r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),n.setSize(window.innerWidth,window.innerHeight)};window.addEventListener(`keydown`,ne),window.addEventListener(`keyup`,re),window.addEventListener(`mouseup`,ae),window.addEventListener(`mousemove`,se),window.addEventListener(`resize`,ue),window.addEventListener(`blur`,ie),document.addEventListener(`pointerlockchange`,oe),n.domElement.addEventListener(`mousedown`,B),n.domElement.addEventListener(`wheel`,ce,{passive:!0}),n.domElement.addEventListener(`contextmenu`,le);let de=(e,t)=>e.x+pb>t.min.x&&e.x-pb<t.max.x&&e.y+mb>t.min.y&&e.y<t.max.y&&e.z+pb>t.min.z&&e.z-pb<t.max.z,fe=e=>{for(let t of o)if(de(e,t))return t;return null},pe=(e,t)=>{if(t===0)return!1;D[e]+=t;let n=fe(D);if(!n)return!1;let r=n.max.y-D.y;if(k&&r>0&&r<=hb){let e=D.y;if(D.y=n.max.y+.001,!fe(D))return!1;D.y=e}return D[e]=t>0?n.min[e]-pb-.001:n.max[e]+pb+.001,!0},me=(e,t)=>1-Math.exp(-e*t),he=new Ag,ge=new X,_e=new X,V=new X,ve=new X(D.x,D.y+xb,D.z),ye=new X,be=new Dg,H=0,xe=()=>{H=requestAnimationFrame(xe);let t=Math.min(he.getDelta(),.05);R.has(`KeyQ`)&&(F+=2.5*t),R.has(`KeyE`)&&(F-=2.5*t);for(let e of _){let n=Math.hypot(D.x-e.side*20.5,D.z-e.cz)<kb;e.open+=(+!!n-e.open)*me(5,t);let r=Eb/2;e.panels.forEach(([t,n],i)=>{let a=i===0?-1:1,o=e.cz+a*(r/2+e.open*3.9);t.position.z=o,n.min.z=o-r/2,n.max.z=o+r/2})}ge.set(-Math.sin(F),0,-Math.cos(F)),_e.set(Math.cos(F),0,-Math.sin(F)),V.set(0,0,0),(R.has(`KeyW`)||R.has(`ArrowUp`))&&V.add(ge),(R.has(`KeyS`)||R.has(`ArrowDown`))&&V.sub(ge),(R.has(`KeyD`)||R.has(`ArrowRight`))&&V.add(_e),(R.has(`KeyA`)||R.has(`ArrowLeft`))&&V.sub(_e);let a=V.lengthSq()>0;a&&V.normalize().multiplyScalar(fb);let o=me(k?gb:_b,t);O.x+=(V.x-O.x)*o,O.z+=(V.z-O.z)*o,!a&&Math.abs(O.x)<.01&&Math.abs(O.z)<.01&&(O.x=O.z=0),N=k?yb:N-t,P-=t,R.has(`Space`)&&k&&(P=Math.max(P,.01)),P>0&&N>0&&(O.y=db,P=0,N=0,k=!1),pe(`x`,O.x*t)&&(O.x=0),pe(`z`,O.z*t)&&(O.z=0),O.y-=ub*t,D.y+=O.y*t,k=!1;let c=fe(D);c&&(O.y<0?(D.y=c.max.y,k=!0):D.y=c.min.y-mb-.001,O.y=0),D.y<-60&&(D.copy(E),O.set(0,0,0));for(let e of v){let t=de(D,e);t!==e.inside&&(e.inside=t,C(t?`zone:enter`:`zone:leave`,e.id))}let l=Math.hypot(O.x,O.z);if(a){let e=Math.atan2(V.x,V.z),n=Math.atan2(Math.sin(e-A),Math.cos(e-A));A+=n*me(vb,t)}j+=t*l*.6,M+=((k?l/fb:0)-M)*me(10,t);let u=Math.sin(j)*.9*M,d=k?0:-Math.PI*.9,f=me(14,t);w.leftArm.rotation.x+=((k?u:d)-w.leftArm.rotation.x)*f,w.rightArm.rotation.x+=((k?-u:d)-w.rightArm.rotation.x)*f,w.leftLeg.rotation.x=-u,w.rightLeg.rotation.x=u,w.root.position.copy(D),w.root.rotation.y=A;let p=me(25,t),m=me(10,t);ve.x+=(D.x-ve.x)*p,ve.z+=(D.z-ve.z)*p,ve.y+=(D.y+xb-ve.y)*m,ee+=(L-ee)*me(12,t),ye.set(Math.sin(F)*Math.cos(I),Math.sin(I),Math.cos(F)*Math.cos(I));let h=ee;be.set(ve,ye),be.far=ee;let g=be.intersectObjects(s,!1);g.length&&(h=Math.max(g[0].distance-.5,1)),r.position.copy(ve).addScaledVector(ye,h),r.position.y=Bd.clamp(r.position.y,.5,17.5),r.lookAt(ve),w.root.visible=h>2,Jb(t,me),i.position.set(D.x+6,17.5,D.z+4),i.target.position.copy(D),(sb.x!=D.x||sb.y!=D.y||sb.z!=D.z)&&window.dispatchEvent(new CustomEvent(`player:moved`,{detail:{username:e,pos:D}})),cb!=A&&window.dispatchEvent(new CustomEvent(`player:rotated`,{detail:{username:e,facing:A}})),sb.copy(D),cb=A,n.render(ab,r)};return xe(),()=>{T=!0,cancelAnimationFrame(H);for(let e of v)e.inside&&C(`zone:leave`,e.id);window.removeEventListener(`keydown`,ne),window.removeEventListener(`keyup`,re),window.removeEventListener(`mouseup`,ae),window.removeEventListener(`mousemove`,se),window.removeEventListener(`resize`,ue),window.removeEventListener(`blur`,ie),document.removeEventListener(`pointerlockchange`,oe),z(),n.domElement.remove(),n.dispose()}}var Qb=`modulepreload`,$b=function(e){return`/`+e},ex={},tx=function(e){return e.pathname.endsWith(`.css`)},nx=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},rx=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=$b(t,n);let r=s(t),i=tx(r);return nx(ex,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Qb,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ix,ax,ox=``,sx,cx,lx=[{urls:`turn:global.relay.metered.ca:80`,username:`0ef806f6c12e8ae7c6946845`,credential:`KwG3ewdZNAcPyh2C`},{urls:`turn:global.relay.metered.ca:80?transport=tcp`,username:`0ef806f6c12e8ae7c6946845`,credential:`KwG3ewdZNAcPyh2C`},{urls:`turn:global.relay.metered.ca:443`,username:`0ef806f6c12e8ae7c6946845`,credential:`KwG3ewdZNAcPyh2C`},{urls:`turns:global.relay.metered.ca:443?transport=tcp`,username:`0ef806f6c12e8ae7c6946845`,credential:`KwG3ewdZNAcPyh2C`}],ux=document.getElementById(`load-container`),dx=document.getElementById(`load-text`),fx=document.getElementById(`main-content`),px=document.getElementById(`settings-content`),mx=document.getElementById(`outdated-text`),hx=document.getElementById(`valve-intro`),gx=!1,_x=!1,vx=new Audio(`./audio/doors.mp3`),yx=new Audio(`./audio/hallo.mp3`),bx=new Audio(`./audio/yay-roblox.mp3`),xx=new Audio(`./audio/cry-roblox.mp3`),Sx=[`Does anyone even read these?`,`Did you know that you can play with an emulated
source console here?`,`Beware the penar snipper device`,`Welcome to my website :3`,`I don't know why I made this site like this`,`"Just don't breathe. Let the liquid into your lungs."`];function Cx(e=`#roblox-btn`){let t=document.querySelectorAll(e);if(t)for(let e of t){console.log(e);let t=e.innerHTML.trim(),n=e.classList.value,r=document.createElement(`button`),i=e.getAttribute(`type`);r.type=i===`submit`||i===`reset`?i:`button`;for(let{name:t,value:n}of Array.from(e.attributes))t!==`class`&&r.setAttribute(t,n);r.className=`group relative block w-fit max-w-[calc(100vw-6rem)] cursor-pointer select-none transition-transform duration-150 ease-out hover:scale-105 active:translate-y-1.5 focus:outline-none `+n,r.innerHTML=`
        <div class="relative w-fit max-w-full skew-x-[-28deg] rounded-none bg-gradient-to-b from-amber-400 via-orange-500 to-orange-600 px-16 py-4 border-[4px] border-neutral-900 shadow-[0_8px_0_#171717,0_12px_20px_rgba(0,0,0,0.45)] group-hover:from-amber-300 group-hover:via-orange-400 group-hover:to-orange-500 group-active:shadow-[0_2px_0_#171717] transition-all duration-150 overflow-hidden">
        <div class="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/45 to-transparent"></div>
        <div class="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-orange-800/40"></div>
        <span class="relative block text-center text-4xl md:text-5xl font-bold tracking-wider text-white uppercase roblox-text-stroke"></span>
        </div>
    `;let a=r.querySelector(`span`);a&&(a.innerHTML=t),e.replaceWith(r)}}async function wx(e=!1){gx||(e?(gx=!0,await u(px,`left`,-700,2),await l(fx,-700,`left`,1),gx=!1):(gx=!0,await u(fx,`left`,-700,2),await l(px,-700,`left`,1),gx=!1))}function Tx(){fx.classList.add(`flex`),Cx(),document.getElementsByClassName(`start-game`)[0].addEventListener(`click`,()=>{bx.play(),Dx()}),document.getElementsByClassName(`options`)[0].addEventListener(`click`,()=>{wx()}),document.getElementsByClassName(`leave`)[0].addEventListener(`click`,()=>{xx.play(),setTimeout(()=>{window.location.href=`https://roblox.com`},1e3)}),document.getElementsByClassName(`leave-options`)[0].addEventListener(`click`,()=>{wx(!0)})}document.addEventListener(`DOMContentLoaded`,async()=>{yx.play(),dx.innerText=Sx[c(0,Sx.length-1)],bx.volume=.6,vx.volume=.6,xx.volume=.6,vx.play(),ix=Pb()||`1.0`;let e=``;await fetch(`/game_version`).then(e=>e.text()).then(t=>e=t),ix!=e&&(mx.classList.remove(`hidden`),mx.classList.add(`absolute`)),setTimeout(async()=>{await d(ux,0),_x=!0,yx.pause(),d(fx,1,.02),Tx()},1250)}),document.addEventListener(`click`,()=>{vx.paused&&(_x||yx.play(),vx.play())}),vx.addEventListener(`ended`,()=>{vx.play()});var Ex=!1;async function Dx(){ax=Tl({appId:`weblox-world`,turnConfig:lx},`Baileyswebsite`),sx=ax.makeAction(`charPos`),cx=ax.makeAction(`charRot`),Ox();let{userId:e,peerId:t}=await ax.getSelf();if(console.log(`user ${e} on tab ${t}`),await ax.ready,ox=e,Ex||gx)return;Ex=!0,await d(fx,0),g(`Loading world`),window.addEventListener(`world:ready`,()=>v(),{once:!0});let{startWorld:n,onZone:r}=await rx(async()=>{let{startWorld:e,onZone:t}=await Promise.resolve().then(()=>rb);return{startWorld:e,onZone:t}},void 0);n(e);for(let e=1;e<=6;e++)r(`elevator-${e}`,()=>{switch(e){case 1:g(`Loading termGUI`),setTimeout(()=>{window.location.href=`/termgui`},1e3);break;case 2:g(`Loading Gaben site`),setTimeout(()=>{hx.classList.remove(`hidden`),hx.classList.add(`absolute`),vx.pause(),hx.play()},1e3),hx.addEventListener(`ended`,()=>{window.location.href=`https://gaben.baileyscool.space`});break;case 3:g(`Loading TBBTdle`),setTimeout(()=>{window.location.href=`https://tbbtdle.baileyscool.space`},1e3);break;case 4:console.log(`entering unknown 4`)}},()=>{v()})}document.addEventListener(`masterVolUpdated`,e=>{let t=e.detail;vx.volume=t.newVol/100,bx.volume=t.newVol/100,xx.volume=t.newVol/100});function Ox(){ax&&(console.log(`Created listeners`),ax.onUserJoin(({userId:e})=>{Wb(e)}),ax.onUserLeave(({userId:e})=>{Gb(e)}),ax.onError(e=>console.error(e.code,e.message)),sx.onMessage((e,{userId:t})=>{t!==ox&&Kb(e.username,e.pos)}),cx.onMessage((e,{userId:t})=>{t!==ox&&qb(e.username,e.rot)}))}window.addEventListener(`player:moved`,async e=>{let t=e.detail;await sx.send({username:t.username,pos:t.pos})}),window.addEventListener(`player:rotated`,async e=>{let t=e.detail;await cx.send({username:t.username,rot:t.facing})}),window.addEventListener(`pageshow`,e=>{let[t]=performance.getEntriesByType(`navigation`),n=t instanceof PerformanceNavigationTiming?t:void 0;(e.persisted||n?.type===`back_forward`)&&window.location.reload()});