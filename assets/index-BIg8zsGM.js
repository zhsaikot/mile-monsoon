(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(a){if(a.ep)return;a.ep=!0;const o=t(a);fetch(a.href,o)}})();const Q="modulepreload",ee=function(e,n){return new URL(e,n).href},I={},te=function(n,t,s){let a=Promise.resolve();if(t&&t.length>0){let r=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const i=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),M=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));a=r(t.map(d=>{if(d=ee(d,s),d in I)return;I[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(!!s)for(let v=i.length-1;v>=0;v--){const g=i[v];if(g.href===d&&(!u||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":Q,u||(p.as="script"),p.crossOrigin="",p.href=d,M&&p.setAttribute("nonce",M),document.head.appendChild(p),u)return new Promise((v,g)=>{p.addEventListener("load",v),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(r){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=r,window.dispatchEvent(i),!i.defaultPrevented)throw r}return a.then(r=>{for(const i of r||[])i.status==="rejected"&&o(i.reason);return n().catch(o)})},B=["./0.mp3","./1.mp3","./2.mp3","./3.mp3","./4.mp3","./5.mp3","./6.mp3","./7.mp3","./8.mp3"];let f;const O=[],R=[];let N=!1,_=B.map(()=>0),W=B.map(()=>1);function U(e){if(N=e,!e){f==null||f.suspend();return}if(window.AudioContext){if(!f){const n=f=new AudioContext,t=n.createDynamicsCompressor();t.threshold.value=-8,t.knee.value=6,t.ratio.value=12,t.connect(n.destination),B.forEach(async(s,a)=>{try{const o=await n.decodeAudioData(await(await fetch(s)).arrayBuffer());if(O[a]=o,a===6)return;const r=n.createBufferSource(),i=n.createGain();r.buffer=o,r.loop=!0,i.gain.value=0,r.connect(i).connect(t),r.start(),R[a]={source:r,volume:i},X(a)}catch{console.warn("Sound unavailable",a)}})}f.resume().catch(()=>{})}}function X(e){const n=R[e];!n||!f||(n.volume.gain.setTargetAtTime(_[e],f.currentTime,.075),n.source.playbackRate.setTargetAtTime(W[e],f.currentTime,.095))}function He(e){if(!f||!N||!O[6])return;const n=f.createBufferSource(),t=f.createGain();n.buffer=O[6],t.gain.value=e/55,n.connect(t).connect(f.destination),n.start()}function ne(e,n,t,s,a,o,r,i,l,M){const d=s>=0,u=Math.max(0,s),h=Math.min(1,u/8+(l?.31:0)),E=Math.min(1,u/9),p=M?0:Math.min(4,Math.floor(u/5));_=[d?e/74*(1-.79*h):0,n/(a?29:11),a?n/75:0,o?0:E*t/143,o?E*t/82:0,r?t/7:0,0,i?n/10:0,h*e/65],W=[.85+h*.41,1,1,.72+u*.028,.8+u*.041,r>3?1.63:1,1,1,.7+(u-p*5)*.074+(l?.14:0)],N&&R.forEach((v,g)=>X(g))}/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=([e,n,t])=>{const s=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(n).forEach(a=>{n[a]!=null&&s.setAttribute(a,String(n[a]))}),t!=null&&t.length&&t.forEach(a=>{const o=$(a);s.appendChild(o)}),s},oe=(e,n={})=>{const s={...ae,...n};return $(["svg",s,e])};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ve=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ye=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Me=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const be=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const we=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ke=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Se=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],G=(e,n,t)=>Math.min(t,Math.max(n,e)),ze=["Surma Ghat","Malnicherra Tea","Jaintapur Ridge","Jaintapur Bazar","Jaflong","Bichanakandi Camp"],Be=[0,390,660,1120,1470,1770],Y=e=>e>510&&e<1020,k=e=>14*Math.sin(e/76)**2-22*Math.sin(e/125)**2,b=e=>k(e)+(Y(e)?107*Math.sin(Math.PI*(e-510)/510)**2:0),P=e=>17-17*Math.cos(e/234)+4*Math.sin(e/73)**2,Re=(e,n)=>P(n)+(e<b(n)&&[0,1470].some(t=>Math.abs(t-n)<50)?0:Math.min(20,Math.max(0,Math.min(Math.abs(e-b(n)),Math.abs(e-k(n)))-17)*.55)*(1+.45*Math.sin(n*.046+e*.057))),Ee=(e,n,t)=>Math.abs(e-b(n))<4.6?t?"Wet road":"Asphalt":Y(n)&&Math.abs(e-k(n))<4?t&&n>660&&n<895?"Mud":"Gravel":"Grass",C=(e=!1)=>({version:2,free:e,seed:Math.floor(Math.random()*1e4),x:0,d:0,a:0,v:0,steer:0,px:0,pd:0,pa:0,mode:"drive",low:!1,lights:!1,day:1,time:470,money:2500,fuel:81,condition:100,food:91,water:86,phone:76,charging:!1,bag:["Water","Snack"],flags:[],notes:[],distance:0,parcel:"open",tent:!1});function V(e){const n=JSON.parse(e);if(![1,2].includes(n==null?void 0:n.version)||n.version===2&&Object.keys(C()).some(s=>!(s in n)))throw Error();const t={...C(),...n,version:2};if(!["open","active","declined","delivered"].includes(t.parcel)||t.bag.some(s=>!["Snack","Water","Tea","Coffee","Meal","Parcel","Fresh leaves","Seven-layer tea","Satkora curry"].includes(s))||t.day<1||t.time<0||t.time>1439||Math.abs(t.v)>25||t.pd<-20||t.pd>1800||Math.abs(t.px)>160)throw Error();for(const[s,a]of Object.entries(C())){const o=t[s];if(typeof a=="number"&&!Number.isFinite(o)||typeof a!=typeof o||Array.isArray(a)&&(!Array.isArray(o)||o.some(r=>typeof r!="string")))throw Error()}if(!Number.isSafeInteger(t.money)||t.money<0||Math.abs(t.x-b(t.d))>140||t.d<-20||t.d>1800||!["drive","walk","sit"].includes(t.mode)||t.bag.length>8||["food","water","phone","fuel","condition"].some(s=>t[s]<0||t[s]>100))throw Error();return t}function Ne(e,n,t){return e.money<n||!Number.isSafeInteger(n)||n<0||t&&e.bag.length>=8?!1:(e.money-=n,t&&e.bag.push(t),!0)}function Ve(e){return e.parcel!=="active"||!e.bag.includes("Parcel")?!1:(e.bag.splice(e.bag.indexOf("Parcel"),1),e.money+=350,e.parcel="delivered",!0)}const Ae=e=>(e.mode==="drive"?e.d:e.pd)>510&&(e.mode==="drive"?e.d:e.pd)<1040&&(e.day===1||(e.seed+e.day)%3!==0),Ce=[];function Le(e,n,t){return n>=-18&&n<=1795&&Math.min(Math.abs(e-b(n)),Math.abs(e-k(n)))<=15&&!(e<b(n)-12&&[0,1470].some(s=>Math.abs(s-n)<50))&&!Ce.some(([s,a,o,r])=>Math.abs(e-s)<o+t&&Math.abs(n-a)<r+t)}function De(e){!e.free&&e.fuel>0&&(e.money-=Math.min(50,e.money)),e.fuel=Math.max(e.fuel,20),e.mode="drive",e.v=e.steer=0;const n=Math.abs(e.x-b(e.d))<Math.abs(e.x-k(e.d))?b:k;e.x=n(e.d),e.a=Math.atan(n(e.d+1)-e.x)}function qe(e,n,t,s,a=1/60){const o=e.free,r=e.mode==="drive",i=Ae(e);if(e.time=Math.min(1439,e.time+a*1.65),e.phone=G(e.phone+a*(e.charging&&r?1:o?0:-.043),0,100),o||(e.food=Math.max(0,e.food-a*.084),e.water=Math.max(0,e.water-a*.11)),!r)return;const l=Ee(e.x,e.d,i),M=l==="Mud",d=l==="Grass"||M,u=M?.48:l==="Wet road"?.81:l==="Asphalt"?1:.72,h=Math.min(e.low?9:d?13:24,M?e.low?9:5:26)*(.65+e.condition*.0035),E=n*e.v<0?10:e.fuel?(e.low?8:5)*u:0,p=(P(e.d+1)-P(e.d-1))*.5*Math.cos(e.a);e.v+=a*(n*E-p*8-e.v*Math.abs(e.v)*.006),e.v=Math.sign(e.v)*Math.max(0,Math.abs(e.v)-a*(s?17:!n&&Math.abs(e.v)<.5?2:d?1.4:.48)),e.v=G(e.v,-7,Math.max(h,Math.abs(e.v)-a*5)),e.v>h&&(e.v=Math.max(h,e.v-a*7)),e.steer+=(t-e.steer)*a*6,e.a+=a*e.steer*u*Math.sign(e.v)*Math.min(1.25,Math.abs(e.v)*.34);const v=e.v*a,g=e.x+v*Math.sin(e.a),q=e.d+v*Math.cos(e.a);if(!Le(g,q,2.05)){!o&&Math.abs(e.v)>6&&(e.condition=Math.max(0,e.condition-4)),e.v=0;return}e.x=g,e.d=q,e.distance+=Math.abs(v),e.time=Math.min(1439,e.time+Math.abs(v)*.18),o||(e.fuel=Math.max(0,e.fuel-Math.abs(v)*(M?.069:e.low?.044:.026)))}const Z=new Promise((e,n)=>{const t=indexedDB.open("mile-monsoon",1);t.onupgradeneeded=()=>t.result.createObjectStore("trips"),t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error)});async function H(e=!1){const n=await Z;for(const t of e?["backup"]:["current","backup"]){const s=await new Promise((a,o)=>{const r=n.transaction("trips").objectStore("trips").get(t);r.onsuccess=()=>a(r.result),r.onerror=o});if(s)try{return V(s)}catch{}}}async function j(e){const n=JSON.stringify(e),t=await Z;return new Promise((s,a)=>{const o=t.transaction("trips","readwrite"),r=o.objectStore("trips");if(o.oncomplete=()=>s(),o.onabort=()=>a(o.error),!e){r.clear();return}const i=r.get("current");i.onsuccess=()=>{if(i.result)try{V(i.result),r.put(i.result,"backup")}catch{}r.put(n,"current")}})}const Te={Play:be,Settings:we,VolumeX:ke,Volume2:xe,Maximize:ye,Minimize:Me,ArrowRight:re,Disc3:me,X:Se,Map:ve,Pause:ge,Camera:ue,Backpack:ce,BookOpen:le,ChevronLeft:de,ChevronRight:he,ArrowUp:ie,ArrowDown:se,LoaderCircle:pe,Compass:fe},w=e=>oe(Te[e]).outerHTML,A=document.querySelector("#menu"),je=document.querySelector("#hud"),y=e=>document.getElementById(e),c={quality:"Medium",sound:!1,engine:45,fx:55,nature:55,motion:!1,scale:100,sensitivity:100,auto:!1,keys:{forward:"w",back:"s",left:"a",right:"d",interact:"e",camera:"c",map:"m",low:"l",lights:"h",brake:" "}};try{Object.assign(c,JSON.parse(localStorage.options||"{}"))}catch{}function D(e=-1,n=!1,t=!1,s=0,a=!1,o=!1,r=!1){ne(c.engine,c.nature,c.fx,e,n,t,s,a,o,r)}function T(){try{localStorage.options=JSON.stringify(c)}catch{}document.documentElement.style.fontSize=c.scale+"%",U(c.sound)}D();document.addEventListener("pointerdown",()=>{c.sound&&U(!0)});T();let J;function L(e){y("toast").textContent=e,clearTimeout(J),J=window.setTimeout(()=>y("toast").textContent="",2600)}function m(e,n,t="",s=y("choices")){const a=document.createElement("button");return a.innerHTML=e,a.className=t,a.onclick=n,s.append(a),a}function S(e,n,t="",s="Mile & Monsoon"){var a;if(A.querySelector(".home")||(A.innerHTML=""),(a=A.querySelector(".shade"))==null||a.remove(),A.insertAdjacentHTML("beforeend",'<div class="shade"><section class="panel" id="choices"><div class="row"><small>'+s+'</small><button id="close" aria-label="Close" class="round">'+w("X")+"</button></div><h2>"+e+"</h2></section></div>"),y("close").onclick=n,t){const o=document.createElement("p");o.textContent=t,y("choices").append(o)}}function z(e){S("Settings",e);const n={sound:"Sound",engine:"Engine",fx:"Tires, doors & footsteps",nature:"Ambience",quality:"Graphics",motion:"Reduced motion",scale:"Text size",sensitivity:"Camera sensitivity",auto:"Auto throttle"};for(const t in n){const s=c[t],a=document.createElement("label");a.innerHTML=n[t]+(t==="quality"?"<select><option>Low</option><option>Medium</option><option>High</option></select>":typeof s=="boolean"?'<input type="checkbox">':'<input type="range" min="'+(["scale","sensitivity"].includes(t)?70:0)+'" max="'+(["scale","sensitivity"].includes(t)?150:100)+'">');const o=a.lastChild;o.checked=!!s,o.value=s,o.oninput=()=>{c[t]=typeof s=="number"?+o.value:typeof s=="boolean"?o.checked:o.value,T(),D()},y("choices").append(a)}m("Controls",()=>K(()=>z(e))),m("Save management",()=>Pe(()=>z(e))),m("Done",e,"primary")}function K(e){S("Controls",e,"Tap a binding and press a new key. Arrow keys also work. Esc pauses. Drag to look around.");for(const[n,t]of Object.entries(c.keys)){const s=m(n.toUpperCase()+" · "+(t===" "?"Space":t),()=>{s.textContent="Press a key…",s.onkeydown=a=>{a.preventDefault(),a.stopPropagation();const o=a.key.toLowerCase();o.length===1&&!Object.values(c.keys).includes(o)&&(c.keys[n]=o,T()),K(e)}})}}function Oe(e,n){const t=document.createElement("a");t.href=e,t.download=n,t.click()}async function Pe(e){S("Local saves",e,"Importing, restoring or resetting ends your current session.");const n=await H().catch(()=>{});n&&m("Export journey",()=>Oe("data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(n)),"journey.json")),m("Import journey",()=>{const t=document.createElement("input");t.type="file",t.accept=".json",t.onchange=async()=>{try{const s=V(await t.files[0].text());confirm("Replace current journey?")&&(await j(s),location.reload())}catch{L("Cannot load this save")}},t.click()}),m("Restore previous save",async()=>{const t=await H(!0);if(!t)return L("No backup yet");confirm("Restore previous save?")&&(await j(t),location.reload())}),m("Reset journey",async()=>{confirm("Delete journey and backup?")&&(await j(),location.reload())})}async function x(){je.innerHTML="",D();const e=await H().catch(()=>{});A.innerHTML=`<main class="home"><div class="hero">
 <svg class="badge" viewBox="0 0 120 44" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.6"><path d="M1 39h16L44 9l13 14L76 4l29 35h14M34 21l10-3 6 5 5-2M40 40L63 18l7 4 6-7 8 6 6 1M22 42h78M64 39l11-12 11 12"/><circle cx="32" cy="10" r="6" fill="currentColor" stroke="none"/></svg>
 <h1><div>Mile <span>&amp;</span></div><div>Monsoon</div></h1>
 <div class="sub">THE OVERLAND DIARIES</div><div class="actions" id="actions"></div></div>
 <div class="tools" id="tools"></div><div class="foot">V 1.0 <i></i> SYLHET &nbsp; / &nbsp; BANGLADESH</div>
 <div class="location"><div><strong>Sylhet · সুরমা নদী</strong>24°53′ N &nbsp; 91°52′ E</div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor"><circle cx="30" cy="32" r="21" stroke-dasharray="1 3"/><circle cx="30" cy="32" r="18"/><path d="M30 9l4 20 18 3-18 3-4 20-4-20-18-3 18-3Z"/><path fill="currentColor" d="M30 9l4 20-4 3-4-3Z"/><text x="30" y="7" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">N</text></svg></div></main>`;const n=(o,r,i,l=!1)=>m(w(o)+r+(l?w("ArrowRight"):""),i,l?"primary":"",y("actions"));e&&n("Play","Continue",()=>F(e),!0);function t(o){const r=()=>F(C(o));if(!e)return r();S("Start fresh?",x,"Your current save will be replaced."),m("Start trip",r,"primary")}n(e?"BookOpen":"Play","New Journey",()=>t(!1),!e),n("Disc3","Free Drive",()=>t(!0)),n("Settings","Settings",()=>z(x));const s=m(w(c.sound?"Volume2":"VolumeX"),()=>{c.sound=!c.sound,T(),s.innerHTML=w(c.sound?"Volume2":"VolumeX"),s.title=c.sound?"Mute":"Enable sound"},"",y("tools"));s.title=c.sound?"Mute":"Enable sound";const a=m(w(document.fullscreenElement?"Minimize":"Maximize"),async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{L("Fullscreen unavailable")}},"",y("tools"));a.title="Toggle fullscreen"}document.onfullscreenchange=()=>{y("tools")&&(y("tools").lastElementChild.innerHTML=w(document.fullscreenElement?"Minimize":"Maximize"))};async function F(e){S("Loading valley…",x);try{await(await te(()=>import("./game-ByGcl4Tn.js"),[],import.meta.url)).launch(e)}catch(n){console.error(n),S("Unable to start",x,String(n)),m("Back",x)}}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>L("Offline cache unavailable"));x();export{y as $,qe as A,Ne as B,Ve as C,Ae as a,k as b,G as c,c as d,L as e,Y as f,m as g,P as h,D as i,Ee as j,Be as k,De as l,A as m,z as n,Ce as o,x as p,Le as q,b as r,ze as s,Re as t,He as u,Oe as v,j as w,je as x,w as y,S as z};
