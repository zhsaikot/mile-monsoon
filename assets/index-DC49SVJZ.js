(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();const G="modulepreload",J=function(e,t){return new URL(e,t).href},N={},U=function(t,n,s){let o=Promise.resolve();if(n&&n.length>0){let r=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const i=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),y=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));o=r(n.map(u=>{if(u=J(u,s),u in N)return;N[u]=!0;const f=u.endsWith(".css"),v=f?'[rel="stylesheet"]':"";if(!!s)for(let h=i.length-1;h>=0;h--){const g=i[h];if(g.href===u&&(!f||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${v}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":G,f||(p.as="script"),p.crossOrigin="",p.href=u,y&&p.setAttribute("nonce",y),document.head.appendChild(p),f)return new Promise((h,g)=>{p.addEventListener("load",h),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function a(r){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=r,window.dispatchEvent(i),!i.defaultPrevented)throw r}return o.then(r=>{for(const i of r||[])i.status==="rejected"&&a(i.reason);return t().catch(a)})};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=([e,t,n])=>{const s=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(o=>{t[o]!=null&&s.setAttribute(o,String(t[o]))}),n!=null&&n.length&&n.forEach(o=>{const a=q(o);s.appendChild(a)}),s},$=(e,t={})=>{const s={...X,...t};return q(["svg",s,e])};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const te=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const se=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const re=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ue=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const he=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const me=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fe=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pe=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],B=(e,t,n)=>Math.min(n,Math.max(t,e)),Ee=["Rivergate Station","Emerald Tea Estate","Cedar Ridge","Hill Market","Bluebank River","Lantern Camp"],Se=[0,390,660,1120,1470,1770],F=e=>e>510&&e<1020,k=e=>14*Math.sin(e/76)**2-22*Math.sin(e/125)**2,M=e=>k(e)+(F(e)?107*Math.sin(Math.PI*(e-510)/510)**2:0),O=e=>17-17*Math.cos(e/234)+4*Math.sin(e/73)**2,Ae=(e,t)=>O(t)+(e<M(t)&&[0,1470].some(n=>Math.abs(n-t)<50)?0:Math.min(20,Math.max(0,Math.min(Math.abs(e-M(t)),Math.abs(e-k(t)))-17)*.55)*(1+.45*Math.sin(t*.046+e*.057))),ve=(e,t,n)=>Math.abs(e-M(t))<4.6?n?"Wet road":"Asphalt":F(t)&&Math.abs(e-k(t))<4?n&&t>660&&t<895?"Mud":"Gravel":"Grass",A=(e=!1)=>({version:2,free:e,seed:Math.floor(Math.random()*1e4),x:0,d:0,a:0,v:0,steer:0,px:0,pd:0,pa:0,mode:"drive",low:!1,lights:!1,day:1,time:470,money:2500,fuel:81,condition:100,food:91,water:86,phone:76,charging:!1,bag:["Water","Snack"],flags:[],notes:[],distance:0,parcel:"open",tent:!1});function H(e){const t=JSON.parse(e);if(![1,2].includes(t==null?void 0:t.version)||t.version===2&&Object.keys(A()).some(s=>!(s in t)))throw Error();const n={...A(),...t,version:2};if(!["open","active","declined","delivered"].includes(n.parcel)||n.bag.some(s=>!["Snack","Water","Tea","Coffee","Meal","Parcel"].includes(s))||n.day<1||n.time<0||n.time>1439||Math.abs(n.v)>25||n.pd<-20||n.pd>1800||Math.abs(n.px)>160)throw Error();for(const[s,o]of Object.entries(A())){const a=n[s];if(typeof o=="number"&&!Number.isFinite(a)||typeof o!=typeof a||Array.isArray(o)&&(!Array.isArray(a)||a.some(r=>typeof r!="string")))throw Error()}if(!Number.isSafeInteger(n.money)||n.money<0||Math.abs(n.x-M(n.d))>140||n.d<-20||n.d>1800||!["drive","walk","sit"].includes(n.mode)||n.bag.length>8||["food","water","phone","fuel","condition"].some(s=>n[s]<0||n[s]>100))throw Error();return n}function Ce(e,t,n){return e.money<t||!Number.isSafeInteger(t)||t<0||n&&e.bag.length>=8?!1:(e.money-=t,n&&e.bag.push(n),!0)}function Le(e){return e.parcel!=="active"||!e.bag.includes("Parcel")?!1:(e.bag.splice(e.bag.indexOf("Parcel"),1),e.money+=350,e.parcel="delivered",!0)}const Me=e=>e.d>510&&e.d<1040&&(e.day===1||(e.seed+e.day)%3!==0),ye=[];function ge(e,t,n){return t>=-18&&t<=1795&&Math.min(Math.abs(e-M(t)),Math.abs(e-k(t)))<=15&&!(e<M(t)-12&&[0,1470].some(s=>Math.abs(s-t)<50))&&!ye.some(([s,o,a,r])=>Math.abs(e-s)<a+n&&Math.abs(t-o)<r+n)}function Pe(e){!e.free&&e.fuel>0&&(e.money-=Math.min(50,e.money)),e.fuel=Math.max(e.fuel,20),e.mode="drive",e.v=e.steer=0;const t=Math.abs(e.x-M(e.d))<Math.abs(e.x-k(e.d))?M:k;e.x=t(e.d),e.a=Math.atan(t(e.d+1)-e.x)}function Oe(e,t,n,s,o=1/60){const a=e.free,r=e.mode==="drive",i=Me(e);if(e.time=Math.min(1439,e.time+o*1.65),e.phone=B(e.phone+o*(e.charging&&r?1:a?0:-.043),0,100),a||(e.food=Math.max(0,e.food-o*.084),e.water=Math.max(0,e.water-o*.11)),!r)return;const l=ve(e.x,e.d,i),y=l==="Mud",u=l==="Grass"||y,f=y?.48:l==="Wet road"?.81:l==="Asphalt"?1:.72,v=Math.min(e.low?9:u?13:24,y?e.low?9:5:26)*(.65+e.condition*.0035),z=t*e.v<0?10:e.fuel?(e.low?8:5)*f:0,p=(O(e.d+1)-O(e.d-1))*.5*Math.cos(e.a);e.v+=o*(t*z-p*8-e.v*Math.abs(e.v)*.006),e.v=Math.sign(e.v)*Math.max(0,Math.abs(e.v)-o*(s?17:!t&&Math.abs(e.v)<.5?2:u?1.4:.48)),e.v=B(e.v,-7,Math.max(v,Math.abs(e.v)-o*5)),e.v>v&&(e.v=Math.max(v,e.v-o*7)),e.steer+=(n-e.steer)*o*6,e.a+=o*e.steer*f*Math.sign(e.v)*Math.min(1.25,Math.abs(e.v)*.34);const h=e.v*o,g=e.x+h*Math.sin(e.a),V=e.d+h*Math.cos(e.a);if(!ge(g,V,2.05)){!a&&Math.abs(e.v)>6&&(e.condition=Math.max(0,e.condition-4)),e.v=0;return}e.x=g,e.d=V,e.distance+=Math.abs(h),e.time=Math.min(1439,e.time+Math.abs(h)*.18),a||(e.fuel=Math.max(0,e.fuel-Math.abs(h)*(y?.069:e.low?.044:.026)))}const W=new Promise((e,t)=>{const n=indexedDB.open("mile-monsoon",1);n.onupgradeneeded=()=>n.result.createObjectStore("trips"),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});async function R(e=!1){const t=await W;for(const n of e?["backup"]:["current","backup"]){const s=await new Promise((o,a)=>{const r=t.transaction("trips").objectStore("trips").get(n);r.onsuccess=()=>o(r.result),r.onerror=a});if(s)try{return H(s)}catch{}}}async function P(e){const t=JSON.stringify(e),n=await W;return new Promise((s,o)=>{const a=n.transaction("trips","readwrite"),r=a.objectStore("trips");if(a.oncomplete=()=>s(),a.onabort=()=>o(a.error),!e){r.clear();return}const i=r.get("current");i.onsuccess=()=>{if(i.result)try{H(i.result),r.put(i.result,"backup")}catch{}r.put(t,"current")}})}const be={Play:de,Settings:he,VolumeX:fe,Volume2:me,Maximize:ce,Minimize:le,ArrowRight:K,Disc3:se,X:pe,Map:ie,Pause:ue,Camera:te,Backpack:Q,BookOpen:ee,ChevronLeft:ne,ChevronRight:oe,ArrowUp:Y,ArrowDown:Z,LoaderCircle:re,Compass:ae},b=e=>$(be[e]).outerHTML,E=document.querySelector("#menu"),we=document.querySelector("#hud"),m=e=>document.getElementById(e),c={quality:"Medium",sound:!1,engine:45,nature:55,motion:!1,scale:100,sensitivity:100,auto:!1,keys:{forward:"w",back:"s",left:"a",right:"d",interact:"e",camera:"c",map:"m",low:"l",lights:"h",brake:" "}};try{Object.assign(c,JSON.parse(localStorage.options||"{}"))}catch{}const S=[0,1,2].map(e=>{const t=new Audio(["./0.mp3","./1.mp3","./2.mp3"][e]);return t.loop=!0,t.preservesPitch=!1,t});function T(e=-1,t=!1){S[0].playbackRate=.8+Math.abs(e)*.043,S[0].volume=e<0?0:c.engine/120,S[1].volume=c.nature/(t?500:120),S[2].volume=t?c.nature/110:0}function L(){try{localStorage.options=JSON.stringify(c)}catch{}document.documentElement.style.fontSize=c.scale+"%",S.forEach(e=>c.sound?e.play().catch(()=>{}):e.pause())}T();L();let D;function C(e){m("toast").textContent=e,clearTimeout(D),D=window.setTimeout(()=>m("toast").textContent="",2600)}function d(e,t,n="",s=m("choices")){const o=document.createElement("button");return o.innerHTML=e,o.className=n,o.onclick=t,s.append(o),o}function x(e,t,n="",s="Mile & Monsoon"){var o;if(E.querySelector(".home")||(E.innerHTML=""),(o=E.querySelector(".shade"))==null||o.remove(),E.insertAdjacentHTML("beforeend",'<div class="shade"><section class="panel" id="choices"><div class="row"><small>'+s+'</small><button id="close" aria-label="Close" class="round">'+b("X")+"</button></div><h2>"+e+"</h2></section></div>"),m("close").onclick=t,n){const a=document.createElement("p");a.textContent=n,m("choices").append(a)}}function j(e){x("Settings",e);const t={sound:"Sound",engine:"Engine",nature:"Ambience",quality:"Graphics",motion:"Reduced motion",scale:"Text size",sensitivity:"Camera sensitivity",auto:"Auto throttle"};for(const n in t){const s=c[n],o=document.createElement("label");o.innerHTML=t[n]+(n==="quality"?"<select><option>Low</option><option>Medium</option><option>High</option></select>":typeof s=="boolean"?'<input type="checkbox">':'<input type="range" min="'+(["scale","sensitivity"].includes(n)?70:0)+'" max="'+(["scale","sensitivity"].includes(n)?150:100)+'">');const a=o.lastChild;a.checked=!!s,a.value=s,a.oninput=()=>{c[n]=typeof s=="number"?+a.value:typeof s=="boolean"?a.checked:a.value,L(),T()},m("choices").append(o)}d("Controls",()=>_(()=>j(e))),d("Save management",()=>xe(()=>j(e))),d("Done",e,"primary")}function _(e){x("Controls",e,"Tap a binding and press a new key. Arrow keys also work. Esc pauses. Drag to look around.");for(const[t,n]of Object.entries(c.keys)){const s=d(t.toUpperCase()+" · "+(n===" "?"Space":n),()=>{s.textContent="Press a key…",s.onkeydown=o=>{o.preventDefault(),o.stopPropagation();const a=o.key.toLowerCase();a.length===1&&!Object.values(c.keys).includes(a)&&(c.keys[t]=a,L()),_(e)}})}}function ke(e,t){const n=document.createElement("a");n.href=e,n.download=t,n.click()}async function xe(e){x("Local saves",e,"Importing, restoring or resetting ends your current session.");const t=await R().catch(()=>{});t&&d("Export journey",()=>ke("data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(t)),"journey.json")),d("Import journey",()=>{const n=document.createElement("input");n.type="file",n.accept=".json",n.onchange=async()=>{try{const s=H(await n.files[0].text());confirm("Replace current journey?")&&(await P(s),location.reload())}catch{C("Cannot load this save")}},n.click()}),d("Restore previous save",async()=>{const n=await R(!0);if(!n)return C("No backup yet");confirm("Restore previous save?")&&(await P(n),location.reload())}),d("Reset journey",async()=>{confirm("Delete journey and backup?")&&(await P(),location.reload())})}async function w(){we.innerHTML="",T();const e=await R().catch(()=>{});E.innerHTML=`<main class="home"><div class="hero">
 <svg class="badge" viewBox="0 0 120 44" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.6"><path d="M1 39h16L44 9l13 14L76 4l29 35h14M34 21l10-3 6 5 5-2M40 40L63 18l7 4 6-7 8 6 6 1M22 42h78M64 39l11-12 11 12"/><circle cx="32" cy="10" r="6" fill="currentColor" stroke="none"/></svg>
 <h1><div>Mile <span>&amp;</span></div><div>Monsoon</div></h1>
 <div class="sub">THE OVERLAND DIARIES</div><div class="actions" id="actions"></div></div>
 <div class="tools" id="tools"></div><div class="foot">V 1.0 <i></i> CHAPTER 01 &nbsp; / &nbsp; RIVER TO RIDGE</div>
 <div class="location"><div><strong>Rivergate Station</strong>24°53′ N &nbsp; 91°52′ E</div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor"><circle cx="30" cy="32" r="21" stroke-dasharray="1 3"/><circle cx="30" cy="32" r="18"/><path d="M30 9l4 20 18 3-18 3-4 20-4-20-18-3 18-3Z"/><path fill="currentColor" d="M30 9l4 20-4 3-4-3Z"/><text x="30" y="7" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">N</text></svg></div></main>`;const t=(a,r,i,l=!1)=>d(b(a)+r+(l?b("ArrowRight"):""),i,l?"primary":"",m("actions"));e&&t("Play","Continue",()=>I(e),!0);function n(a){const r=()=>I(A(a));if(!e)return r();x("Start fresh?",w,"Your current save will be replaced."),d("Start trip",r,"primary")}t(e?"BookOpen":"Play","New Journey",()=>n(!1),!e),t("Disc3","Free Drive",()=>n(!0)),t("Settings","Settings",()=>j(w));const s=d(b(c.sound?"Volume2":"VolumeX"),()=>{c.sound=!c.sound,L(),s.innerHTML=b(c.sound?"Volume2":"VolumeX"),s.title=c.sound?"Mute":"Enable sound"},"",m("tools"));s.title=c.sound?"Mute":"Enable sound";const o=d(b(document.fullscreenElement?"Minimize":"Maximize"),async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{C("Fullscreen unavailable")}},"",m("tools"));o.title="Toggle fullscreen"}document.onfullscreenchange=()=>{m("tools")&&(m("tools").lastElementChild.innerHTML=b(document.fullscreenElement?"Minimize":"Maximize"))};async function I(e){x("Loading valley…",w);try{await(await U(()=>import("./game-CKl3pTd-.js"),[],import.meta.url)).launch(e)}catch(t){console.error(t),x("Unable to start",w,String(t)),d("Back",w)}}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>C("Offline cache unavailable"));w();export{m as $,Ce as A,Le as B,Me as a,k as b,ge as c,ye as d,C as e,F as f,B as g,O as h,d as i,T as j,Se as k,Pe as l,E as m,j as n,c as o,w as p,ke as q,M as r,Ee as s,Ae as t,we as u,b as v,P as w,x,Oe as y,ve as z};
