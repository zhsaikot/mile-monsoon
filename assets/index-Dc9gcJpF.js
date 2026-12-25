var oe=Object.defineProperty;var se=(e,t,n)=>t in e?oe(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var C=(e,t,n)=>se(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();const re="modulepreload",ie=function(e,t){return new URL(e,t).href},J={},ce=function(t,n,o){let a=Promise.resolve();if(n&&n.length>0){let r=function(l){return Promise.all(l.map(d=>Promise.resolve(d).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const i=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));a=r(n.map(l=>{if(l=ie(l,o),l in J)return;J[l]=!0;const d=l.endsWith(".css"),m=d?'[rel="stylesheet"]':"";if(!!o)for(let f=i.length-1;f>=0;f--){const v=i[f];if(v.href===l&&(!d||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${m}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":re,d||(p.as="script"),p.crossOrigin="",p.href=l,h&&p.setAttribute("nonce",h),document.head.appendChild(p),d)return new Promise((f,v)=>{p.addEventListener("load",f),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(r){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=r,window.dispatchEvent(i),!i.defaultPrevented)throw r}return a.then(r=>{for(const i of r||[])i.status==="rejected"&&s(i.reason);return t().catch(s)})},L=[370,245,164,116];class X{constructor(){C(this,"gear",0);C(this,"rpm",840);C(this,"shift",0)}update(t,n,o,a,s,r){const i=Math.abs(t),c=o||t*n<0,h=s&&!c&&n!==0,l=t<0||t===0&&n<0;if(this.shift=Math.max(0,this.shift-r),a||l||i<1)this.gear=0,this.shift=0;else if(!this.shift){const f=this.gear;for(;this.gear<L.length-1&&i*L[this.gear]>2680;)this.gear++;for(;this.gear>0&&i*L[this.gear]<1260;)this.gear--;this.gear>f&&(this.shift=.135)}const d=i*(a?425:l?341:L[this.gear]),m=Math.min(3380,Math.max(h?1280:840,d+(h?105:0)));this.rpm+=(m-this.rpm)*-Math.expm1(-r/(c?.052:m>this.rpm?.092:.075));const x=Math.min(1,Math.max(0,(this.rpm-900)/570)),p=h?this.shift>0?.34:1:c?.055:.19;return{rpm:this.rpm,load:p,blend:x,stopping:c,speed:i}}}const V=["./0.mp3","./1.mp3","./2.mp3","./3.mp3","./4.mp3","./5.mp3","./6.mp3","./7.mp3","./8.mp3"];function le(e,t){const n=e.sampleRate,o=Math.round(n*(t===0?.283229:t===8?.8585:.05)),a=Math.round(n*.1),s=e.length-Math.round(n*.05);for(let r=0;r<e.numberOfChannels;r++){const i=e.getChannelData(r);for(let c=0;c<a;c++){const h=.5-.5*Math.cos(Math.PI*c/(a-1));i[s-a+c]=i[s-a+c]*(1-h)+i[o+c]*h}}return{start:(o+a)/n,end:s/n}}let M;const z=[],D=[];let q=!1,$=V.map(()=>0),Y=V.map(()=>1);function Z(e){if(q=e,!e){M==null||M.suspend();return}if(window.AudioContext){if(!M){const t=M=new AudioContext,n=t.createDynamicsCompressor();n.threshold.value=-8,n.knee.value=6,n.ratio.value=12,n.connect(t.destination),V.forEach(async(o,a)=>{try{const s=await t.decodeAudioData(await(await fetch(o)).arrayBuffer());if(z[a]=s,a===6)return;const r=t.createBufferSource(),i=t.createGain(),c=le(s,a);r.loopStart=c.start,r.loopEnd=c.end,r.buffer=s,r.loop=!0,i.gain.value=0,r.connect(i).connect(n),r.start(0,c.start),D[a]={source:r,volume:i},K(a)}catch{console.warn("Sound unavailable",a)}})}M.resume().catch(()=>{})}}function K(e){const t=D[e];!t||!M||(t.volume.gain.setTargetAtTime($[e],M.currentTime,e===8||e===0?.022:.054),t.source.playbackRate.setTargetAtTime(Y[e],M.currentTime,.022))}function Ge(e){if(!M||!q||!z[6])return;const t=M.createBufferSource(),n=M.createGain();t.buffer=z[6],n.gain.value=e/55,t.connect(n).connect(M.destination),t.start()}let F=new X;function ue(e,t,n,o,a=0,s=!1,r=!1,i=0,c=!1){o||(F=new X);const{speed:h,load:l,rpm:d,blend:m,stopping:x}=F.update((o==null?void 0:o.v)??0,(o==null?void 0:o.pedal)??0,(o==null?void 0:o.brake)??!1,(o==null?void 0:o.low)??!1,!!(o!=null&&o.fuel),a),p=o!=null&&o.fuel?e/45:0,f=Math.min(1,h/14)**.76*(x?1.52:1),v=o?.24:1;$=[p*(1-m)*(.74+.23*l),v*t/(s?29:11),s?t/85:0,r?0:f*n/178,r?f*n/132:0,i?n/7:0,0,c?v*t/10:0,p*m*(.19+.54*l)*(.8+.2*d/2700)],Y=[Math.min(1.8,d/840),1,1,.7+h*.022,.78+h*.028,i>3?1.63:1,1,1,d/1740],q&&D.forEach((j,ae)=>K(ae))}/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q=([e,t,n])=>{const o=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(a=>{t[a]!=null&&o.setAttribute(a,String(t[a]))}),n!=null&&n.length&&n.forEach(a=>{const s=Q(a);o.appendChild(s)}),o},de=(e,t={})=>{const o={...he,...t};return Q(["svg",o,e])};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Me=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const we=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ee=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ae=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ce=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Te=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oe=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pe=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],_=(e,t,n)=>Math.min(n,Math.max(t,e)),Je=["Surma Ghat","Malnicherra Tea","Jaintapur Ridge","Jaintapur Bazar","Jaflong","Bichanakandi Camp"],Fe=[0,390,660,1120,1470,1770],ee=e=>e>510&&e<1020,S=e=>14*Math.sin(e/76)**2-22*Math.sin(e/125)**2,b=e=>S(e)+(ee(e)?107*Math.sin(Math.PI*(e-510)/510)**2:0),R=e=>17-17*Math.cos(e/234)+4*Math.sin(e/73)**2,_e=(e,t)=>R(t)+(e<b(t)&&[0,1470].some(n=>Math.abs(n-t)<50)?0:Math.min(20,Math.max(0,Math.min(Math.abs(e-b(t)),Math.abs(e-S(t)))-17)*.55)*(1+.45*Math.sin(t*.046+e*.057))),He=(e,t,n)=>Math.abs(e-b(t))<4.6?n?"Wet road":"Asphalt":ee(t)&&Math.abs(e-S(t))<4?n&&t>660&&t<895?"Mud":"Gravel":"Grass",T=(e=!1)=>({version:2,free:e,seed:Math.floor(Math.random()*1e4),x:0,d:0,a:0,v:0,steer:0,px:0,pd:0,pa:0,mode:"drive",low:!1,lights:!1,day:1,time:470,money:2500,fuel:81,condition:100,food:91,water:86,phone:76,charging:!1,bag:["Water","Snack"],flags:[],notes:[],distance:0,parcel:"open",tent:!1});function I(e){const t=JSON.parse(e);if(![1,2].includes(t==null?void 0:t.version)||t.version===2&&Object.keys(T()).some(o=>!(o in t)))throw Error();const n={...T(),...t,version:2};if(!["open","active","declined","delivered"].includes(n.parcel)||n.bag.some(o=>!["Snack","Water","Tea","Coffee","Meal","Parcel","Fresh leaves","Seven-layer tea","Satkora curry"].includes(o))||n.day<1||n.time<0||n.time>1439||Math.abs(n.v)>25||n.pd<-20||n.pd>1800||Math.abs(n.px)>160)throw Error();for(const[o,a]of Object.entries(T())){const s=n[o];if(typeof a=="number"&&!Number.isFinite(s)||typeof a!=typeof s||Array.isArray(a)&&(!Array.isArray(s)||s.some(r=>typeof r!="string")))throw Error()}if(!Number.isSafeInteger(n.money)||n.money<0||Math.abs(n.x-b(n.d))>140||n.d<-20||n.d>1800||!["drive","walk","sit"].includes(n.mode)||n.bag.length>8||["food","water","phone","fuel","condition"].some(o=>n[o]<0||n[o]>100))throw Error();return n}function We(e,t,n){return e.money<t||!Number.isSafeInteger(t)||t<0||n&&e.bag.length>=8?!1:(e.money-=t,n&&e.bag.push(n),!0)}function Ue(e){return e.parcel!=="active"||!e.bag.includes("Parcel")?!1:(e.bag.splice(e.bag.indexOf("Parcel"),1),e.money+=350,e.parcel="delivered",!0)}const ze=e=>(e.mode==="drive"?e.d:e.pd)>510&&(e.mode==="drive"?e.d:e.pd)<1040&&(e.day===1||(e.seed+e.day)%3!==0),Re=[];function Be(e,t,n){return t>=-18&&t<=1795&&Math.min(Math.abs(e-b(t)),Math.abs(e-S(t)))<=15&&!(e<b(t)-12&&[0,1470].some(o=>Math.abs(o-t)<50))&&!Re.some(([o,a,s,r])=>Math.abs(e-o)<s+n&&Math.abs(t-a)<r+n)}function Xe(e){!e.free&&e.fuel>0&&(e.money-=Math.min(50,e.money)),e.fuel=Math.max(e.fuel,20),e.mode="drive",e.v=e.steer=0;const t=Math.abs(e.x-b(e.d))<Math.abs(e.x-S(e.d))?b:S;e.x=t(e.d),e.a=Math.atan(t(e.d+1)-e.x)}function $e(e,t,n,o,a=1/60){const s=e.free,r=e.mode==="drive",i=ze(e);if(e.time=Math.min(1439,e.time+a*1.65),e.phone=_(e.phone+a*(e.charging&&r?1:s?0:-.043),0,100),s||(e.food=Math.max(0,e.food-a*.084),e.water=Math.max(0,e.water-a*.11)),!r)return;const c=He(e.x,e.d,i),h=c==="Mud",l=c==="Grass"||h,d=h?.48:c==="Wet road"?.81:c==="Asphalt"?1:.72,m=Math.min(e.low?9:l?13:24,h?e.low?9:5:26)*(.65+e.condition*.0035),x=t*e.v<0?10:e.fuel?(e.low?8:5)*d:0,p=(R(e.d+1)-R(e.d-1))*.5*Math.cos(e.a);e.v+=a*(t*x-p*8-e.v*Math.abs(e.v)*.006),e.v=Math.sign(e.v)*Math.max(0,Math.abs(e.v)-a*(o?17:!t&&Math.abs(e.v)<.5?2:l?1.4:.48)),e.v=_(e.v,-7,Math.max(m,Math.abs(e.v)-a*5)),e.v>m&&(e.v=Math.max(m,e.v-a*7)),e.steer+=(n-e.steer)*a*6,e.a+=a*e.steer*d*Math.sign(e.v)*Math.min(1.25,Math.abs(e.v)*.34);const f=e.v*a,v=e.x+f*Math.sin(e.a),j=e.d+f*Math.cos(e.a);if(!Be(v,j,2.05)){!s&&Math.abs(e.v)>6&&(e.condition=Math.max(0,e.condition-4)),e.v=0;return}e.x=v,e.d=j,e.distance+=Math.abs(f),e.time=Math.min(1439,e.time+Math.abs(f)*.18),s||(e.fuel=Math.max(0,e.fuel-Math.abs(f)*(h?.069:e.low?.044:.026)))}const te=new Promise((e,t)=>{const n=indexedDB.open("mile-monsoon",1);n.onupgradeneeded=()=>n.result.createObjectStore("trips"),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});async function B(e=!1){const t=await te;for(const n of e?["backup"]:["current","backup"]){const o=await new Promise((a,s)=>{const r=t.transaction("trips").objectStore("trips").get(n);r.onsuccess=()=>a(r.result),r.onerror=s});if(o)try{return I(o)}catch{}}}async function H(e){const t=JSON.stringify(e),n=await te;return new Promise((o,a)=>{const s=n.transaction("trips","readwrite"),r=s.objectStore("trips");if(s.oncomplete=()=>o(),s.onabort=()=>a(s.error),!e){r.clear();return}const i=r.get("current");i.onsuccess=()=>{if(i.result)try{I(i.result),r.put(i.result,"backup")}catch{}r.put(t,"current")}})}const Ne={Play:Le,Settings:Te,VolumeX:Pe,Volume2:Oe,Maximize:Ee,Minimize:Ae,ArrowRight:me,Disc3:xe,X:je,Map:Se,Pause:Ce,Camera:ye,Backpack:Me,BookOpen:ge,ChevronLeft:ve,ChevronRight:be,ArrowUp:pe,ArrowDown:fe,LoaderCircle:ke,Compass:we},w=e=>de(Ne[e]).outerHTML,A=document.querySelector("#menu"),Ve=document.querySelector("#hud"),y=e=>document.getElementById(e),u={quality:"Medium",sound:!1,engine:45,fx:55,nature:55,motion:!1,scale:100,sensitivity:100,auto:!1,keys:{forward:"w",back:"s",left:"a",right:"d",interact:"e",camera:"c",map:"m",low:"l",lights:"h",brake:" "}};try{Object.assign(u,JSON.parse(localStorage.options||"{}"))}catch{}function G(e,t=0,n=!1,o=!1,a=0,s=!1){ue(u.engine,u.nature,u.fx,e,t,n,o,a,s)}function P(){try{localStorage.options=JSON.stringify(u)}catch{}document.documentElement.style.fontSize=u.scale+"%",Z(u.sound)}G();document.addEventListener("pointerdown",()=>{u.sound&&Z(!0)});P();let W;function O(e){y("toast").textContent=e,clearTimeout(W),W=window.setTimeout(()=>y("toast").textContent="",2600)}function g(e,t,n="",o=y("choices")){const a=document.createElement("button");return a.innerHTML=e,a.className=n,a.onclick=t,o.append(a),a}function E(e,t,n="",o="Mile & Monsoon"){var a;if(A.querySelector(".home")||(A.innerHTML=""),(a=A.querySelector(".shade"))==null||a.remove(),A.insertAdjacentHTML("beforeend",'<div class="shade"><section class="panel" id="choices"><div class="row"><small>'+o+'</small><button id="close" aria-label="Close" class="round">'+w("X")+"</button></div><h2>"+e+"</h2></section></div>"),y("close").onclick=t,n){const s=document.createElement("p");s.textContent=n,y("choices").append(s)}}function N(e){E("Settings",e);const t={sound:"Sound",engine:"Engine",fx:"Tires, doors & footsteps",nature:"Ambience",quality:"Graphics",motion:"Reduced motion",scale:"Text size",sensitivity:"Camera sensitivity",auto:"Auto throttle"};for(const n in t){const o=u[n],a=document.createElement("label");a.innerHTML=t[n]+(n==="quality"?"<select><option>Low</option><option>Medium</option><option>High</option></select>":typeof o=="boolean"?'<input type="checkbox">':'<input type="range" min="'+(["scale","sensitivity"].includes(n)?70:0)+'" max="'+(["scale","sensitivity"].includes(n)?150:100)+'">');const s=a.lastChild;s.checked=!!o,s.value=o,s.oninput=()=>{u[n]=typeof o=="number"?+s.value:typeof o=="boolean"?s.checked:s.value,P(),G()},y("choices").append(a)}g("Controls",()=>ne(()=>N(e))),g("Save management",()=>qe(()=>N(e))),g("Done",e,"primary")}function ne(e){E("Controls",e,"Tap a binding and press a new key. Arrow keys also work. Esc pauses. Drag to look around.");for(const[t,n]of Object.entries(u.keys)){const o=g(t.toUpperCase()+" · "+(n===" "?"Space":n),()=>{o.textContent="Press a key…",o.onkeydown=a=>{a.preventDefault(),a.stopPropagation();const s=a.key.toLowerCase();s.length===1&&!Object.values(u.keys).includes(s)&&(u.keys[t]=s,P()),ne(e)}})}}function De(e,t){const n=document.createElement("a");n.href=e,n.download=t,n.click()}async function qe(e){E("Local saves",e,"Importing, restoring or resetting ends your current session.");const t=await B().catch(()=>{});t&&g("Export journey",()=>De("data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(t)),"journey.json")),g("Import journey",()=>{const n=document.createElement("input");n.type="file",n.accept=".json",n.onchange=async()=>{try{const o=I(await n.files[0].text());confirm("Replace current journey?")&&(await H(o),location.reload())}catch{O("Cannot load this save")}},n.click()}),g("Restore previous save",async()=>{const n=await B(!0);if(!n)return O("No backup yet");confirm("Restore previous save?")&&(await H(n),location.reload())}),g("Reset journey",async()=>{confirm("Delete journey and backup?")&&(await H(),location.reload())})}async function k(){Ve.innerHTML="",G();const e=await B().catch(()=>{});A.innerHTML=`<main class="home"><div class="hero">
 <svg class="badge" viewBox="0 0 120 44" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.6"><path d="M1 39h16L44 9l13 14L76 4l29 35h14M34 21l10-3 6 5 5-2M40 40L63 18l7 4 6-7 8 6 6 1M22 42h78M64 39l11-12 11 12"/><circle cx="32" cy="10" r="6" fill="currentColor" stroke="none"/></svg>
 <h1><div>Mile <span>&amp;</span></div><div>Monsoon</div></h1>
 <div class="sub">THE OVERLAND DIARIES</div><div class="actions" id="actions"></div></div>
 <div class="tools" id="tools"></div><div class="foot">V 1.0 <i></i> SYLHET &nbsp; / &nbsp; BANGLADESH</div>
 <div class="location"><div><strong>Sylhet · সুরমা নদী</strong>24°53′ N &nbsp; 91°52′ E</div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor"><circle cx="30" cy="32" r="21" stroke-dasharray="1 3"/><circle cx="30" cy="32" r="18"/><path d="M30 9l4 20 18 3-18 3-4 20-4-20-18-3 18-3Z"/><path fill="currentColor" d="M30 9l4 20-4 3-4-3Z"/><text x="30" y="7" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">N</text></svg></div></main>`;const t=(s,r,i,c=!1)=>g(w(s)+r+(c?w("ArrowRight"):""),i,c?"primary":"",y("actions"));e&&t("Play","Continue",()=>U(e),!0);function n(s){const r=()=>U(T(s));if(!e)return r();E("Start fresh?",k,"Your current save will be replaced."),g("Start trip",r,"primary")}t(e?"BookOpen":"Play","New Journey",()=>n(!1),!e),t("Disc3","Free Drive",()=>n(!0)),t("Settings","Settings",()=>N(k));const o=g(w(u.sound?"Volume2":"VolumeX"),()=>{u.sound=!u.sound,P(),o.innerHTML=w(u.sound?"Volume2":"VolumeX"),o.title=u.sound?"Mute":"Enable sound"},"",y("tools"));o.title=u.sound?"Mute":"Enable sound";const a=g(w(document.fullscreenElement?"Minimize":"Maximize"),async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{O("Fullscreen unavailable")}},"",y("tools"));a.title="Toggle fullscreen"}document.onfullscreenchange=()=>{y("tools")&&(y("tools").lastElementChild.innerHTML=w(document.fullscreenElement?"Minimize":"Maximize"))};async function U(e){E("Loading valley…",k);try{await(await ce(()=>import("./game-C4lDd7AN.js"),[],import.meta.url)).launch(e)}catch(t){console.error(t),E("Unable to start",k,String(t)),g("Back",k)}}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>O("Offline cache unavailable"));k();export{y as $,$e as A,We as B,Ue as C,ze as a,S as b,_ as c,u as d,O as e,ee as f,g,R as h,G as i,He as j,Fe as k,Xe as l,A as m,N as n,Re as o,k as p,Be as q,b as r,Je as s,_e as t,Ge as u,De as v,H as w,Ve as x,w as y,E as z};
