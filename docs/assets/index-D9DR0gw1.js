var D1=Object.defineProperty;var U1=(i,e,t)=>e in i?D1(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ls=(i,e,t)=>U1(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const si=[["Tamar 4×4","4×4","#e76d27"],["Mercedes-AMG G 63","G 63","#42454a"],["Jeep Wrangler","Wrangler","#c53924"],["Sport Sedan","Sport","#727780"],["Executive Sedan","Executive","#204268"],["1990s Sedan","Sedan","#7bc5c2"],["Kei Canopy Truck","Kei","#5484ac"],["Sylhet CNG","CNG","#087d48"]],wt=(i,e,t)=>Math.min(t,Math.max(e,i)),Di=[{d:2500,name:"Bholaganj Sada Pathor",bn:"ভোলাগঞ্জ সাদা পাথর",flag:"stones",action:"Sketch the white stones",story:"Pale boulders line the Dhalai at Bholaganj. Follow the shore north to the blue boat. Paddle between the white limestone bars and look across to the hills.",water:1481109},{d:3350,name:"Ratargul Swamp Forest",bn:"রাতারগুল জলাবন",flag:"swamp",action:"Log the flooded forest",story:"During the monsoon, water rises among the trunks of the freshwater swamp forest at Ratargul. The blue boat is south of the lookout. Paddle between the trees and turn in the clearings.",water:2575927},{d:4300,name:"Lakkatura Tea Estate",bn:"লাক্কাতুরা চা বাগান",flag:"estate",action:"Draw the tea terraces",story:"Rows of low tea bushes follow the rolling slopes of Lakkatura. Walk around the tea pavilion to see the rows on both sides of the road.",water:0},{d:5250,name:"Lalakhal",bn:"লালাখাল",flag:"khal",action:"Record the colours of the river",story:"The Sari River changes colour with the light and sediment. Watch the painted boats beside the blue water at Lalakhal.",water:556446},{d:6350,name:"Hakaluki Haor",bn:"হাকালুকি হাওর",flag:"haor",action:"Add a birdwatching note",story:"Hakaluki Haor stretches across Sylhet and Moulvibazar. Look over the fishing nets for a flock of birds, then follow the forest road to Lawachara.",water:3565929},{d:7e3,name:"Sreemangal Tea Hills",bn:"শ্রীমঙ্গল",flag:"hills",action:"Sketch the shade trees",story:"Pause beneath the shade trees above the tea rows. A footpath on the right leads to a quiet overlook.",water:0},{d:7550,name:"Lawachara Forest Gate",bn:"লাউয়াছড়া",flag:"forest",action:"Record the forest sounds",story:"At the edge of Lawachara, turn off the engine and listen for the calls in the canopy.",water:0}],li=["Surma Ghat","Malnicherra Tea","Jaintapur Ridge","Jaintapur Bazar","Jaflong","Bichanakandi Camp",...Di.map(i=>i.name)],Ot=[0,390,660,1120,1470,1770,...Di.map(i=>i.d)],Gr=[[510,1020,107],[1920,2180,32],[2780,3070,34],[5580,5890,38]],hl=i=>Gr.some(([e,t])=>i>e&&i<t);function Ct(i){const e=14*Math.sin(i/76)**2-22*Math.sin(i/125)**2;if(i<=1830)return e;const t=i-1830;return e+Math.min(1,t/260)**2*(24*Math.sin(t/139)+9*Math.sin(t/53))}function ue(i){const e=Gr.find(([t,n])=>i>t&&i<n);return Ct(i)+(e?e[2]*Math.sin(Math.PI*(i-e[0])/(e[1]-e[0]))**2:0)}const Cl=i=>17-17*Math.cos(i/234)+4*Math.sin(i/73)**2;function Ye(i){if(i<2200)return Cl(i);const e=Di.find(s=>Math.abs(s.d-i)<(s.d>=7e3?270:300));if(!e)return Cl(i);const t=wt((Math.abs(i-e.d)-117)/(e.d>=7e3?153:183),0,1),n=e.water?6:25;return n+(Cl(i)-n)*t*t*(3-2*t)}const Uh=i=>i>235&&i<510||Math.abs(i-4300)<250||Math.abs(i-7e3)<205,qa=[0,1470,...Di.filter(i=>i.water).map(i=>i.d)],fa=qa;function at(i){const e=qa.find(o=>Math.abs(o-i)<122);if(e===void 0)return;const t=Math.abs(i-e),n=Math.max(0,t-48),s=ue(i)-17.8-1.35*Math.sin(i*.13)-.65*Math.sin(i*.33)-.014*n*n,r=s-(e===6350?104:e===3350?72:e===5250?55:39)-3*Math.sin(i*.092);return{near:s,far:r,level:e===0?-.98:e===1470?.55:5.1,offset:t}}function Cn(i,e){const t=ue(e)-i,n=e>=3600&&e<=4e3&&t>0?Math.min(1,(4e3-e)/30,(e-3600)/30):0,s=Ye(e)+Math.min(20,Math.max(0,Math.min(Math.abs(t),Math.abs(i-Ct(e)))-17)*.55)*(1+.45*Math.sin(e*.046+i*.057))*(1-n*wt((49-t)/8,0,1))*(1-wt((155-Math.abs(e-6350))/50,0,1)*wt((t-18)/25,0,1)*.94),r=at(e);if(!r||t<=11.25)return s;const{near:a,far:o,level:l,offset:c}=r;let u;if(i>a)u=Ye(e)+(l+.15-Ye(e))*((t-11.25)/(ue(e)-a-11.25));else if(i>=o)u=l+.15-Math.min(2.6,(a-i)*.68,(i-o)*.62);else{const f=wt((o-i)/32,0,1);u=l+.15+(s-l-.15)*f*(1.45-.45*f)}const h=wt((i-a-7)/16,0,1);return u+(s-u)*Math.max(h,wt((c-102)/10,0,1))}function Pf(i,e,t){const n=t*(.047+e*.006)+e*2.1,s=i+Math.sin(n)*15,r=at(s),a=r.near-(i===3350?50:16)-e*9-2.4*Math.cos(n),o=(at(s+.1).near-at(s-.1).near)*5;return{x:a,d:s,y:r.level+.025+.031*Math.sin(t*1.7+e),angle:Math.atan2(o*15*Math.cos(n)+2.4*Math.sin(n),-15*Math.cos(n))}}const Ss=[{d:1406,name:"Jaflong ford",kind:"Stone",depth:.31},{d:1706,name:"Bichanakandi cascade",kind:"Moss",depth:.11},{d:2436,name:"Dhalai limestone",kind:"Sand",depth:.16},{d:3286,name:"Ratargul roots",kind:"Mud",depth:.09},{d:4236,name:"Lakkatura tea lanes",kind:"Earth",depth:0},{d:6286,name:"Hakaluki floodplain",kind:"Silt",depth:0}],ci=i=>Ss.find(e=>Math.abs(i-e.d)<=44);function Tn(i){const e=ci(i);if(!e)return Ct(i);const t=wt((44-Math.abs(i-e.d))/28,0,1);return ue(i)-(8.34+.37*Math.sin(i*.19))*t*t*(3-2*t)}const Ia=i=>ci(i)?2.65:4;function Rs(i,e){return(hl(e)||!!ci(e))&&Math.abs(i-ue(e))>=4.6&&Math.abs(i-Tn(e))<Ia(e)}function fl(i,e){const t=ci(i);if(!t)return 0;const n=t.kind==="Silt"?14:7;return(t.kind==="Silt"?e?.39:0:t.depth*(e?1.38:1))*wt((n-Math.abs(i-t.d))/3,0,1)}function qs(i,e,t){if(t&&q1(i,e))return .065;if(!Rs(i,e))return 0;const n=Math.abs(i-Tn(e));return fl(e+.48*Math.sin(3*i+e),t)*wt((2.39+.16*Math.sin(e*2.4)-n)/.64,0,1)}function ji(i,e,t){var s;if(Math.abs(i-ue(e))<4.6)return t?"Wet road":"Asphalt";if(!Rs(i,e))return"Grass";const n=(s=ci(e))==null?void 0:s.kind;return n==="Silt"?t?"Mud":"Silt":n==="Moss"||n==="Stone"?n==="Moss"&&Math.sin(e*1.7+i)>.05?"Moss":t||fl(e,!1)>0?"Wet stone":"Stone":n==="Sand"?Math.abs(i-Tn(e))<1.22?"Sand":"Stone":n==="Mud"||t&&e>660&&e<895?"Mud":n==="Earth"?t?"Mud":"Earth":"Gravel"}function Eu(i,e){return Math.round(e*2)*64+32+Math.round((i-Tn(e))*4)}const Fh=new WeakMap;function Tu(i){let e=Fh.get(i);if(!e){e=new Map;for(const t of i)e.set(t,(e.get(t)||0)+1);Fh.set(i,e)}return e}function F1(i,e,t){if(!Rs(e,t))return;const n=Eu(e,t),s=Tu(i.ruts);if(!((s.get(n)||0)>=4)){if(i.ruts.length>=500){const r=i.ruts.shift(),a=s.get(r);a===1?s.delete(r):s.set(r,a-1)}i.ruts.push(n),s.set(n,(s.get(n)||0)+1)}}function Dr(i,e){if(!Rs(i,e))return 0;const t=ci(e),n=i-Tn(e),s=Math.abs(n),r=wt((Math.abs(i-ue(e))-5.36)*1.4,0,1)*wt((Ia(e)-s)*2,0,1),a=Math.exp(-(((s-.85)/.21)**2)),o=(t==null?void 0:t.kind)==="Stone"||(t==null?void 0:t.kind)==="Moss"||(t==null?void 0:t.kind)==="Sand",l=(t==null?void 0:t.kind)==="Mud"?.081*Math.max(0,Math.sin(2*e+1.4*n))**8:0,c=(t==null?void 0:t.kind)==="Earth"?.23*(1+Math.sin(e*.36))*(.6+.34*Math.sin(n)):0,u=Math.sin(n*3+e*1.7)*Math.cos(e*.88-n)+.33*Math.sin(n*7-e*3);return r*(l+c+(o?.074:.031)*u-.038*a)}function qo(i,e,t){return Rs(i,e)?Ye(e)+Dr(i,e)-.012*(Tu(t).get(Eu(i,e))||0):Ye(e)}const Pn=[...Gr,...Ss.map(i=>[i.d-44,i.d+44])].flatMap(([i,e])=>{var n;const t=[];for(let s=i+16;s<e-7;s+=19){if(((n=ci(s))==null?void 0:n.kind)==="Silt"&&Math.abs(s-6286)<14)continue;const r=Tn(s)-Ia(s)-.34;Math.abs(r-ue(s))>7&&t.push({x:r,d:s})}return t});for(const i of[6270,6302])Pn.push({x:Tn(i)-2.94,d:i});function Lf(i){let e=-1,t=1/0;return Pn.forEach(({x:n,d:s},r)=>{const a=Math.hypot(n-i.x,s-i.d),o=(n-i.x)*Math.sin(i.a)+(s-i.d)*Math.cos(i.a)<0;a>3&&a<24&&a+(o?12:0)<t&&(e=r,t=a+(o?12:0))}),e}function Au(i){i.crawl?(i.low=!1,i.crawl=!1):i.low?i.crawl=!0:i.low=!0}function Pl(i,e,t){const n=ji(i,e,t);return{Asphalt:1,"Wet road":.81,Grass:.72,Gravel:.72,Mud:.48,Moss:t?.32:.46,Stone:.83,"Wet stone":.59,Sand:.56,Silt:.61,Earth:.75}[n]}const If={job:-1,stage:0,jobDay:0,gps:-1,camp:0,mudLevel:0,crawl:!1,locked:!1,psi:32,wear:0,slip:0,winch:-1,ruts:[],photos:[],surmaDock:9,piyainDock:1466,dhalaiDock:2506,ratargulDock:3344,lalaDock:5256,haorDock:6356,boatSpeed:0,riverClock:0,stroke:0},Fo=(i=!1)=>({...If,ruts:[],version:2,free:i,seed:Math.floor(Math.random()*1e4),x:0,d:0,a:0,v:0,steer:0,px:0,pd:0,pa:0,mode:"drive",low:!1,lights:!1,day:1,time:470,money:2500,fuel:81,condition:100,food:91,water:86,phone:76,charging:!1,bag:["Water","Snack"],flags:[],notes:[],distance:0,parcel:"open",tent:!1});function Ru(i){const e={...If,...JSON.parse(i)};if(![1,2].includes(e==null?void 0:e.version)||e.version===2&&Object.keys(Fo()).some(s=>!(s in e)))throw Error();const t={...Fo(),...e,version:2};if(!["open","active","declined","delivered"].includes(t.parcel)||t.bag.some(s=>!["Snack","Water","Tea","Coffee","Meal","Parcel","Fresh leaves","Seven-layer tea","Satkora curry"].includes(s))||t.day<1||t.time<0||t.time>=1440||Math.abs(t.v)>25||t.pd<-20||t.pd>Ht||Math.abs(t.px)>160)throw Error();for(const[s,r]of Object.entries(Fo())){const a=t[s];if(typeof r=="number"&&!Number.isFinite(a)||typeof r!=typeof a||Array.isArray(r)&&(!Array.isArray(a)||(s==="ruts"?a.length>500||a.some(o=>!Number.isSafeInteger(o)||o<0||o>1e6):a.some(o=>typeof o!="string"))))throw Error()}if(t.mode==="boat"&&Math.hypot(t.px-xn.x,t.pd-xn.d)<8.4&&Mi(t.dhalaiDock,2500)&&(t.pd=t.dhalaiDock,t.px=Ys(t.pd).right,t.boatSpeed=0),t.mode==="boat"&&Math.abs(t.pd-3350)<=76&&pl(t.px,t.pd,Pu)&&Number.isFinite(t.ratargulDock)&&Mi(t.ratargulDock,3350)&&(t.pd=t.ratargulDock,t.px=Ys(t.pd).right,t.boatSpeed=0),t.psi<18||t.psi>36||t.wear<0||t.wear>100||t.slip<0||t.slip>1||t.crawl&&!t.low||t.mudLevel<0||t.mudLevel>1||!Number.isSafeInteger(t.jobDay)||t.jobDay<0||t.jobDay>t.day||!Number.isInteger(t.job)||t.job<-1||t.job>5||![0,1].includes(t.stage)||![0,1770,6350].includes(t.camp)||t.gps<-1||t.gps>7600||t.photos.length>12||t.photos.some(s=>!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s)||s.length>14e4)||!Number.isSafeInteger(t.day)||!Number.isSafeInteger(t.money)||t.money<0||Math.abs(t.x-ue(t.d))>140||t.d<-20||t.d>Ht||!["drive","walk","sit","boat"].includes(t.mode)||!Mi(t.surmaDock,0)||!Mi(t.piyainDock,1470)||!Mi(t.dhalaiDock,2500)||!Mi(t.ratargulDock,3350)||!Mi(t.lalaDock,5250)||!Mi(t.haorDock,6350)||Math.abs(t.boatSpeed)>6||t.mode==="boat"&&!Uf(t.px,t.pd)||t.bag.length>8||["food","water","phone","fuel","condition"].some(s=>t[s]<0||t[s]>100))throw Error();const n=at(t.pd);return t.mode==="walk"&&n&&t.px<n.near+1&&(t.px=ue(t.pd)-6),t.winch=-1,t.slip=0,t.ruts=[...t.ruts],t}function On(i,e,t){return i.money<e||!Number.isSafeInteger(e)||e<0||t&&i.bag.length>=8?!1:(i.money-=e,t&&i.bag.push(t),!0)}function O1(i){return i.parcel!=="active"||!i.bag.includes("Parcel")?!1:(i.bag.splice(i.bag.indexOf("Parcel"),1),i.money+=350,i.parcel="delivered",!0)}function Nf(i,e){const t=i.time+e*.4,n=Math.floor((t+1e-8)/1440);i.time=Math.max(0,t-n*1440),i.day+=n}function dl(i){const e=wt(Math.min(i-300,1155-i)/90,0,1);return e*e*(3-2*e)}function an(i){const e=i.mode==="drive"?i.d:i.pd;if(e>510&&e<1040&&(i.day===1||(i.seed+i.day)%3!==0))return!0;const t=(i.seed+37*i.day)%105;return i.time>=535+t&&i.time<595+t||i.time>=944+t&&i.time<1034+t}const ns=-18,Ht=7600;function Cu(i){return i.mode==="drive"&&(Math.cos(i.a)>0?i.d>Ht-24:i.d<ns+14)}function B1(i){return!Cu(i)||Math.abs(i.v)>.65?!1:(i.a=Math.atan(ue(i.d+1)-ue(i.d))+(i.d>Ht-24?Math.PI:0),i.v=i.steer=0,!0)}const En=[];function Mc(i,e,t){return e>=ns&&e<=Ht&&Math.min(Math.abs(i-ue(e)),Math.abs(i-Ct(e)))<=15&&!(at(e)&&i<ue(e)-11.25-(t<1?2:0))&&!Pn.some(n=>Math.abs(n.d-e)<1.1&&Math.hypot(n.x-i,n.d-e)<(t>1?1.1:.4))&&!En.some(([n,s,r,a])=>Math.abs(i-n)<r+t&&Math.abs(e-s)<a+t)}function k1(i){i.winch=-1,i.slip=0,!i.free&&i.fuel>0&&(i.money-=Math.min(50,i.money)),i.fuel=Math.max(i.fuel,20),i.mode="drive",i.v=i.steer=0;const e=Math.abs(i.x-ue(i.d))<Math.abs(i.x-Ct(i.d))?ue:Ct;i.x=e(i.d),i.a=Math.atan(e(i.d+1)-i.x)}const Ya=[.52,.55,.58,.21,.24,.22,.33,.26];function z1(i,e,t,n,s=1/60,r=0){const a=i.free,o=i.mode==="drive",l=an(i);Nf(i,s),i.phone=wt(i.phone+s*(i.charging&&o?1:a?0:-.043),0,100),a||(i.food=Math.max(0,i.food-s*.084),i.water=Math.max(0,i.water-s*.11));const c=i.riverClock+s;if((i.mode!=="boat"||Ff(i.px,i.pd,c))&&(i.riverClock=c),i.mode==="boat"&&X1(i,e,t,n,s),!o){i.winch=-1,i.slip=0;return}const u=ji(i.x,i.d,l),h=u==="Mud",f=u!=="Asphalt"&&u!=="Wet road"&&u!=="Gravel",[d,_,M,p,g]=Oh[r]||Oh[0],x=qs(i.x,i.d,l),S=Rs(i.x,i.d),y=Ya[r]??.3,A=x>y,b=f||u==="Gravel",m=Math.cos(i.a),v=Math.sin(i.a);let T=Pl(i.x,i.d,l);if(b){let K=0;for(const D of[-1.32,1.32]){const X=Pl(i.x+v*D-.83*m,i.d+m*D+.83*v,l),B=Pl(i.x+v*D+.83*m,i.d+m*D-.83*v,l);K+=i.locked?Math.max(X,B):.65*Math.min(X,B)+.175*(X+B)}T=(.35*T+.325*K)*M*(i.locked?1.09:1)*(1+(32-i.psi)*(h||u==="Sand"?.018:.008))}else T*=1-(32-i.psi)*.005;T*=(1-.003*i.wear)*(x>0?1-Math.min(.62,x*1.35):1);const w=e!==0&&i.fuel>0&&!n&&i.v*e>=0;i.slip=w&&!A&&b?wt((.84-T)*(i.crawl?.09:i.low?.38:1.2),0,.85):0;const R=Math.min(i.crawl?2.2:i.low?9:f?13:24,h?i.low?9:5:26,x>.09?6:26)*(.65+i.condition*.0035),P=e*i.v<0?10:!i.fuel||A?0:(i.low?8:5)*T*d,N=(Ye(i.d+1)-Ye(i.d-1))*.5*m+(S?(Dr(i.x+v*.8,i.d+m*.8)-Dr(i.x-v*.8,i.d-m*.8))/1.6:0),O=Pn[i.winch];if(O){const K=O.x-i.x,D=O.d-i.d,X=Math.hypot(K,D),B=Math.min(X-2.8,s*1.55);if(n||X>25||B<=0){i.winch=-1,i.v=0;return}const ae=i.x+B*K/X,oe=i.d+B*D/X;if(!Mc(ae,oe,2.05)||Ur(i)&&Math.abs(oe-770)<5&&Math.abs(ae-Ct(oe))<4.5){i.winch=-1;return}i.x=ae,i.d=oe,i.v=0,i.distance+=B,i.slip=0,X<=2.8+B+.001&&(i.winch=-1);return}i.v+=s*(e*P-N*8-i.v*Math.abs(i.v)*(.006+x*.05)-i.v*x*2),i.v=Math.sign(i.v)*Math.max(0,Math.abs(i.v)-s*(n?17*p*(b?Math.min(1,.46+T*.56):1):!e&&Math.abs(i.v)<.5?2:f?1.4:.48)),i.v=wt(i.v,-7,Math.max(R,Math.abs(i.v)-s*5)),i.v>R&&(i.v=Math.max(R,i.v-s*7)),i.steer+=(t-i.steer)*s*6,i.a+=s*i.steer*T*_*(i.locked?.79:1)*Math.sign(i.v)*Math.min(1.25,Math.abs(i.v)*.34);const F=i.v*s,H=i.x+F*Math.sin(i.a),k=i.d+F*Math.cos(i.a);if(k>Ht&&k>i.d||k<ns&&k<i.d){i.v=0;return}if(Ur(i)&&Math.abs(k-770)<5&&Math.abs(H-Ct(k))<4.5&&Math.abs(k-770)<Math.abs(i.d-770)){i.v=0;return}if(Mc(H,k,2.05))i.x=H,i.d=k;else{!a&&Math.abs(i.v)>6&&(i.condition=Math.max(0,i.condition-4)),i.v=0;return}if(S&&(h||u==="Sand"||u==="Silt")&&(Math.floor(i.distance*3)!==Math.floor((i.distance+Math.abs(F))*3)||i.slip>.32))for(const K of[-1,1])F1(i,H+m*.84*K-v*1.35,k-v*.84*K-m*1.35);i.wear=wt(i.wear+Math.abs(F)*(b?.007:85e-5)*(1+Math.abs(i.psi-32)*.031)+i.slip*s*.24,0,100),i.distance+=Math.abs(F),i.mudLevel=wt(i.mudLevel+Math.abs(F)*(h?.012:x>.1?-.009:b?.002:l?-.001:0),0,1),i.job===5&&i.stage&&Math.abs(k-2050)<25&&Math.abs(H-Ct(k))<3&&yc(i,"survey"),hl(k)&&Math.abs(H-Ct(k))<3&&Math.abs(H-ue(k))>16&&yc(i,"track"+Gr.findIndex(([K,D])=>k>K&&k<D)),a||(i.fuel=Math.max(0,i.fuel-g*Math.abs(F)*(h?.069:i.low?.044:.026)))}const Ci=i=>fa.reduce((e,t)=>Math.abs(i-t)<Math.abs(i-e)?t:e),G1={0:"surmaDock",1470:"piyainDock",2500:"dhalaiDock",3350:"ratargulDock",5250:"lalaDock",6350:"haorDock"},Df=i=>G1[i],ws=Array.from({length:30},(i,e)=>{const t=Math.floor(e/10),s=3344+(e%10-4.5)*14+Math.sin(e*4.72)*1.55;return{x:at(s).near-14-t*12.6-1.34*Math.cos(e*7.22),d:s,h:10+3.2*Math.cos(e*2.1)**2}});for(const[i,e]of[...ws].entries())for(const t of[-1,1]){const n=e.d+t*(2.1+1.55*Math.sin(i*23)**2);if(Math.abs(n-3344)<5.6||Math.abs(n-3359)<5.4)continue;const s=e.x+1.22*Math.sin(i*5.13+t);at(n).near-s<11||at(n).near-s>41||ws.push({x:s,d:n,h:7.6+2.8*Math.cos(i+t)**2})}for(let i=0;i<65;i++){const e=3254+i*3+Math.sin(i*12.1),{far:t,near:n}=at(e);ws.push({x:t+1.6+2.1*Math.sin(i*2.1)**2,d:e,h:11+3*Math.sin(i)}),(Math.abs(e-3350)>79||Math.abs(e-3350)>27&&Math.abs(e-3350)<70)&&ws.push({x:n-13-21*Math.cos(i)**2,d:e,h:9+3*Math.cos(i)})}function pl(i,e,t){if(!(Math.abs(e-3350)>82))return ws.find(n=>(n.x-i)**2+(n.d-e)**2<t*t)}const Pu=4.72;function Mi(i,e){return Math.abs(i-e)<=64&&i<=Ht-1&&i>=-16&&(e!==0||Math.abs(i-22)>8)}function Ys(i){let e=-1/0,t=1/0;for(let n=-4;n<=4;n++){const s=at(i+n),r=Math.sqrt(17-n*n)+.35;e=Math.max(e,s.far+r),t=Math.min(t,s.near-r)}return{left:e,right:t}}function Uf(i,e){if(e<-17||e>Ht||Math.abs(e-Ci(e))>76)return!1;const{left:t,right:n}=Ys(e);return Math.abs(e-xn.d)<10&&Math.hypot(i-xn.x,e-xn.d)<8.4||i<t||i>n||pl(i,e,Pu)?!1:Math.abs(e-22)>7.1||[-12.7,-27.7,-42.7].every(s=>Math.abs(s-i)>4.65)}function Ff(i,e,t){for(let n=0;n<2;n++){const s=Pf(Ci(e),n,t),r=i-s.x,a=s.d-e,o=Math.sin(s.angle),l=Math.cos(s.angle),c=wt(r*o+a*l,-3.15,3.15);if(Math.hypot(r-c*o,a-c*l)<4.75)return!1}return!0}function js(i,e=Ci(i.pd)){const t=i[Df(e)];return{d:t,x:Ys(t).right,shore:at(t).near+2.1}}function Na(i,e,t,n){if(t!==2)return Pf(e,t,i.riverClock);const s=i.mode==="boat"&&Ci(i.pd)===e,{x:r,d:a}=s?{x:i.px,d:i.pd}:js(i,e);return{x:r,d:a,angle:s?Math.PI-i.pa:-Math.PI/2,y:at(a).level+.025+.026*Math.sin(1.7*n+t)}}function Lu(i){if(i.mode!=="walk")return!1;const e=js(i);return Math.hypot(i.px-e.shore,i.pd-e.d)<3.2}function H1(i){if(!Lu(i))return!1;const e=js(i);return i.px=e.x,i.pd=e.d,i.pa=-Math.PI/2,i.boatSpeed=0,i.mode="boat",!0}function V1(i){const e=Ci(i.pd);let t=wt(i.pd,Math.max(-16,e-64),Math.min(Ht-1,e+64));return Mi(t,e)||(t=t<22?13:31),{d:t,x:Ys(t).right}}function ml(i){return i.mode!=="boat"||!Mi(i.pd,Ci(i.pd))?!1:i.px>=Ys(i.pd).right-1.9}function W1(i){return!ml(i)||Math.abs(i.boatSpeed)>.85?!1:(i[Df(Ci(i.pd))]=i.pd,i.mode="walk",i.boatSpeed=0,i.px=js(i).shore,i.pa=Math.PI/2,!0)}function X1(i,e,t,n,s){i.pa+=t*s*1.31;const r=n?0:e*(e>0?5.4:3.1);i.boatSpeed+=(r-i.boatSpeed)*-Math.expm1(-s*(n?6:e?1.65:1.04)),Math.abs(i.boatSpeed)<.02&&(i.boatSpeed=0);const a=Math.sin(i.pa)*i.boatSpeed*s,o=Math.cos(i.pa)*i.boatSpeed*s,l=(d,_)=>Uf(d,_)&&Ff(d,_,i.riverClock),{left:c,right:u}=Ys(i.pd+o),h=wt(i.px+a,c,u),f=pl(h,i.pd+o,Pu);if(f){const d=i.px-f.x,_=i.pd-f.d,M=(a*d+o*_)/(d*d+_*_),p=a-d*M,g=o-_*M;l(i.px+p,i.pd+g)&&(i.px+=p,i.pd+=g),i.boatSpeed*=Math.exp(-s*6);return}(h===i.px+a||Math.abs(o)>Math.abs(a)*.25)&&l(h,i.pd+o)?(i.px=h,i.pd+=o):Math.abs(o)>Math.abs(a)*.25&&l(i.px,i.pd+o)?i.pd+=o:Math.abs(a)>Math.abs(o)*.25&&l(i.px+a,i.pd)?i.px+=a:i.boatSpeed=0,i.stroke+=s*i.boatSpeed*1.01}const Oh=[[1,1,1,1,1],[1.42,.95,1.17,1.13,1.19],[1.09,1.12,1.27,1,.99],[1.56,1.21,.67,1.24,1.08],[1.18,.96,.77,1.08,.91],[.94,1.08,.81,.93,.81],[.85,1.18,.96,.92,.71],[.78,1.07,1.1,.9,.95]],xn={x:at(2543).near-19,d:2543},Ki={x:at(3344).near-31,d:3344},Of=[8,1126,1770,...Di.map(i=>i.d)],Iu=[570,890,1378,2130,3212,5740],q1=(i,e)=>Iu.some(t=>Math.abs(t-e)<5&&Math.abs(i-ue(e)+2)<1.9),Ur=i=>i.day%2===0&&an(i)&&!i.flags.includes("clear"+i.day),Bf=i=>wt(1-Math.abs(i.time-357)/85,0,1);function yc(i,e){i.flags.includes(e)||i.flags.push(e)}const Qi=[{name:"Fresh tea parcel",from:390,to:1120,action:"Collect the tea",finish:"Deliver at the bazar",reward:330},{name:"Shop supplies",from:8,to:1770,action:"Load groceries",finish:"Drop supplies at camp",reward:440},{name:"A lift to Jaflong",from:1120,to:1470,action:"Welcome the traveller",finish:"Drop off at Jaflong",reward:240},{name:"Mud rescue",from:713,to:713,action:"Hook up the tow rope",finish:"Pull in low range",reward:410},{name:"Roadside tyre change",from:2430,to:2430,action:"Jack up the car",finish:"Fit the spare wheel",reward:290},{name:"Scout a detour",from:1880,to:2210,action:"Start the survey",finish:"Report on the dirt road",reward:380}],kf=i=>[[0,2,4],[1,3,5],[2,3,0],[5,1,4],[3,4,2],[1,5,0]][(i.day-1)%6];function Y1(i,e){return i.job!==-1||!kf(i).includes(e)||i.flags.includes("paid"+i.day+"-"+e)?!1:(i.job=e,i.stage=0,i.jobDay=i.day,i.gps=Qi[e].from,i.flags=i.flags.filter(t=>t!=="survey"),!0)}function K1(i){const e=Qi[i.job];if(!e)return"Choose a job first";const t=i.stage?e.to:e.from;if(i.mode!=="drive"||Math.abs(i.v)>.65||Math.hypot(i.x-(i.job===3?Ct:ue)(t),i.d-t)>15)return"Park within 15 m of the marker";if(!i.stage)return i.stage=1,i.gps=e.to,e.action+" ✓";if(i.job===3&&!i.low)return"Select low range with L or 4H";if(i.job===5&&!i.flags.includes("survey"))return"Drive the gravel shortcut at 2050 m";const n="paid"+i.jobDay+"-"+i.job;return i.flags.includes(n)?"Already paid":(yc(i,n),i.money+=e.reward,i.job=-1,i.stage=0,i.gps=-1,"Earned "+e.reward+" credits")}function zf(i,e){const t=[],n=i.time/60;for(const s of[390,1120,4300,5250,7e3]){if(Math.abs(e-s)>70)continue;const r=s===1120,a=s===5250;if(n<(r?7:6)||n>(r?21:a?20:17.5))continue;const o=n>=12&&n<14;for(let l=0;l<(o?2:r?5:4);l++){const c=i.riverClock*.19+l*1.79,u=s+(r?-7-l*3:a?-10-l*1.95:3*l-6)+(r?1:a?.51:2.3)*Math.sin(c),h=ue(u)+(r?-7.26-.61*Math.cos(c):a?10+l*.71:12+l*1.52);t.push({x:h,d:u,phase:c,role:r?"shop":a||o?"rest":"pick",facing:r?-1.57:Math.cos(c)>0?Math.PI:0})}}return t}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nu="188",J1=0,Bh=1,Z1=2,va=1,$1=2,da=3,Es=0,Mn=1,vn=2,wr=0,xa=1,kh=2,zh=3,Gh=4,j1=5,_r=100,Q1=101,ep=102,tp=103,np=104,ip=200,sp=201,rp=202,ap=203,Gf=204,Hf=205,op=206,lp=207,cp=208,up=209,hp=210,fp=211,dp=212,pp=213,mp=214,Sc=0,bc=1,wc=2,Da=3,Ec=4,Tc=5,Ac=6,Rc=7,gl=0,gp=1,_p=2,es=0,Vf=1,Wf=2,Xf=3,qf=4,Yf=5,Kf=6,Jf=7,Hh="attached",vp="detached",Zf=300,Ts=301,Ks=302,Ma=303,Oo=304,is=1e3,Ti=1001,Yo=1002,zt=1003,Bo=1004,Cc=1005,Qt=1006,$f=1007,Pi=1008,An=1009,jf=1010,Qf=1011,Ua=1012,Du=1013,Li=1014,Rn=1015,ui=1016,Uu=1017,Fu=1018,Fr=1020,ed=35902,td=35899,nd=1021,id=1022,ri=1023,ss=1026,qi=1027,Ou=1028,Bu=1029,Js=1030,ku=1031,zu=1033,ko=33776,zo=33777,Go=33778,Ho=33779,Pc=35840,Lc=35841,Ic=35842,Nc=35843,Dc=36196,Uc=37492,Fc=37496,Oc=37488,Bc=37489,Ko=37490,kc=37491,zc=37808,Gc=37809,Hc=37810,Vc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,Kc=37816,Jc=37817,Zc=37818,$c=37819,jc=37820,Qc=37821,eu=36492,tu=36494,nu=36495,iu=36283,su=36284,Jo=36285,ru=36286,Fa=2300,Oa=2301,Ll=2302,Vh=2303,Wh=2400,Xh=2401,qh=2402,xp=2500,Mp=0,sd=1,au=2,yp=3200,Ba=0,Sp=1,xs="",Xt="srgb",zn="srgb-linear",Zo="linear",Tt="srgb",Il=7680,bp=519,wp=512,Ep=513,Tp=514,rd=515,Ap=516,Rp=517,ad=518,od=519,ld=35044,Yh="300 es",ai=2e3,ka=2001;function Cp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lp(){const i=za("canvas");return i.style.display="block",i}const Kh={};function $o(...i){const e="THREE."+i.shift();console.log(e,...i)}function cd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=cd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=cd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oi(...i){const e=i.join(" ");e in Kh||(Kh[e]=!0,Xe(...i))}function Ip(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Np={[Sc]:Sc,[wc]:Ac,[Ec]:Ec,[Da]:Tc,[bc]:bc,[Ac]:wc,[Rc]:Rc,[Tc]:Da};class Qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jh=1234567;const ya=Math.PI/180,Or=180/Math.PI;function Ui(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Gu(i,e){return(i%e+e)%e}function Dp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Up(i,e,t){return i!==e?(t-i)/(e-i):0}function Sa(i,e,t){return(1-t)*i+t*e}function Fp(i,e,t,n){return Sa(i,e,1-Math.exp(-t*n))}function Op(i,e=1){return e-Math.abs(Gu(i,e*2)-e)}function Bp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function kp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function zp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Gp(i,e){return i+Math.random()*(e-i)}function Hp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(Jh=i);let e=Jh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wp(i){return i*ya}function Xp(i){return i*Or}function qp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Yp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*_,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*_,o*c);break;case"ZYZ":i.set(l*_,l*d,o*u,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=_l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=_l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ud={DEG2RAD:ya,RAD2DEG:Or,generateUUID:Ui,clamp:ot,euclideanModulo:Gu,mapLinear:Dp,inverseLerp:Up,lerp:Sa,damp:Fp,pingpong:Op,smoothstep:Bp,smootherstep:kp,randInt:zp,randFloat:Gp,randFloatSpread:Hp,seededRandom:Vp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:qp,ceilPowerOfTwo:Yp,floorPowerOfTwo:jo,setQuaternionFromProperEuler:Kp,normalize:Vu,denormalize:Hu},Mh=class Mh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;let Ie=Mh;class Jn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],M=r[a+3];if(h!==M||l!==f||c!==d||u!==_){let p=l*f+c*d+u*_+h*M;p<0&&(f=-f,d=-d,_=-_,M=-M,p=-p);let g=1-o;if(p<.9995){const x=Math.acos(p),S=Math.sin(x);g=Math.sin(g*x)/S,o=Math.sin(o*x)/S,l=l*g+f*o,c=c*g+d*o,u=u*g+_*o,h=h*g+M*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+_*o,h=h*g+M*o;const x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+u*h+l*d-c*f,e[t+1]=l*_+u*f+c*h-o*d,e[t+2]=c*_+u*d+o*f-l*h,e[t+3]=u*_-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const yh=class yh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yh.prototype.isVector3=!0;let G=yh;const Nl=new G,Zh=new Jn,Sh=class Sh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],M=s[0],p=s[3],g=s[6],x=s[1],S=s[4],y=s[7],A=s[2],b=s[5],m=s[8];return r[0]=a*M+o*x+l*A,r[3]=a*p+o*S+l*b,r[6]=a*g+o*y+l*m,r[1]=c*M+u*x+h*A,r[4]=c*p+u*S+h*b,r[7]=c*g+u*y+h*m,r[2]=f*M+d*x+_*A,r[5]=f*p+d*S+_*b,r[8]=f*g+d*y+_*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,_=t*h+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=h*M,e[1]=(s*c-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sh.prototype.isMatrix3=!0;let tt=Sh;const Dl=new tt,$h=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){const i={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zn]:{primaries:e,whitePoint:n,transfer:Zo,toXYZ:$h,fromXYZ:jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:$h,fromXYZ:jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}const dt=Jp();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let nr;class Zp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=za("canvas")),nr.width=e.width,nr.height=e.height;const s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=za("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $p=0;class Wu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let jp=0;const Fl=new G;class en extends Qs{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=Ti,s=Ti,r=Qt,a=Pi,o=ri,l=An,c=en.DEFAULT_ANISOTROPY,u=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ui(),this.name="",this.source=new Wu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Zf;en.DEFAULT_ANISOTROPY=1;const bh=class bh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ot(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],M=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,y=(d+1)/2,A=(g+1)/2,b=(u+f)/4,m=(h+M)/4,v=(_+p)/4;return S>y&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=m/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-_)*(p-_)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(h-M)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bh.prototype.isVector4=!0;let mt=bh;class Qp extends Qs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Qp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class hd extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class em extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ul=class ul{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,_,M,p)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,_,M,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=_,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ul().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,d=a*h,_=o*u,M=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+_*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,_=c*u,M=c*h;t[0]=f+M*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-_,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,_=c*u,M=c*h;t[0]=f-M*o,t[4]=-a*h,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*u,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,_=o*u,M=o*h;t[0]=l*u,t[4]=_*c-d,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=M-f*h,t[8]=_*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+_,t[10]=f-M*h}else if(e.order==="XZY"){const f=a*l,d=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=a*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=o*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tm,e,nm)}lookAt(e,t,n){const s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),cs.crossVectors(n,Ln),cs.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),cs.crossVectors(n,Ln)),cs.normalize(),Qa.crossVectors(Ln,cs),s[0]=cs.x,s[4]=Qa.x,s[8]=Ln.x,s[1]=cs.y,s[5]=Qa.y,s[9]=Ln.y,s[2]=cs.z,s[6]=Qa.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],M=n[6],p=n[10],g=n[14],x=n[3],S=n[7],y=n[11],A=n[15],b=s[0],m=s[4],v=s[8],T=s[12],w=s[1],R=s[5],P=s[9],N=s[13],O=s[2],F=s[6],H=s[10],k=s[14],K=s[3],D=s[7],X=s[11],B=s[15];return r[0]=a*b+o*w+l*O+c*K,r[4]=a*m+o*R+l*F+c*D,r[8]=a*v+o*P+l*H+c*X,r[12]=a*T+o*N+l*k+c*B,r[1]=u*b+h*w+f*O+d*K,r[5]=u*m+h*R+f*F+d*D,r[9]=u*v+h*P+f*H+d*X,r[13]=u*T+h*N+f*k+d*B,r[2]=_*b+M*w+p*O+g*K,r[6]=_*m+M*R+p*F+g*D,r[10]=_*v+M*P+p*H+g*X,r[14]=_*T+M*N+p*k+g*B,r[3]=x*b+S*w+y*O+A*K,r[7]=x*m+S*R+y*F+A*D,r[11]=x*v+S*P+y*H+A*X,r[15]=x*T+S*N+y*k+A*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],M=e[7],p=e[11],g=e[15],x=l*d-c*f,S=o*d-c*h,y=o*f-l*h,A=a*d-c*u,b=a*f-l*u,m=a*h-o*u;return t*(M*x-p*S+g*y)-n*(_*x-p*A+g*b)+s*(_*S-M*A+g*m)-r*(_*y-M*b+p*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],M=e[13],p=e[14],g=e[15],x=t*o-n*a,S=t*l-s*a,y=t*c-r*a,A=n*l-s*o,b=n*c-r*o,m=s*c-r*l,v=u*M-h*_,T=u*p-f*_,w=u*g-d*_,R=h*p-f*M,P=h*g-d*M,N=f*g-d*p,O=x*N-S*P+y*R+A*w-b*T+m*v;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/O;return e[0]=(o*N-l*P+c*R)*F,e[1]=(s*P-n*N-r*R)*F,e[2]=(M*m-p*b+g*A)*F,e[3]=(f*b-h*m-d*A)*F,e[4]=(l*w-a*N-c*T)*F,e[5]=(t*N-s*w+r*T)*F,e[6]=(p*y-_*m-g*S)*F,e[7]=(u*m-f*y+d*S)*F,e[8]=(a*P-o*w+c*v)*F,e[9]=(n*w-t*P-r*v)*F,e[10]=(_*b-M*y+g*x)*F,e[11]=(h*y-u*b-d*x)*F,e[12]=(o*T-a*R-l*v)*F,e[13]=(t*R-n*T+s*v)*F,e[14]=(M*S-_*A-p*x)*F,e[15]=(u*A-h*S+f*x)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,_=r*h,M=a*u,p=a*h,g=o*h,x=l*c,S=l*u,y=l*h,A=n.x,b=n.y,m=n.z;return s[0]=(1-(M+g))*A,s[1]=(d+y)*A,s[2]=(_-S)*A,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+g))*b,s[6]=(p+x)*b,s[7]=0,s[8]=(_+S)*m,s[9]=(p-x)*m,s[10]=(1-(f+M))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ir.set(s[0],s[1],s[2]).length();const o=ir.set(s[4],s[5],s[6]).length(),l=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);const c=1/a,u=1/o,h=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ai,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let _,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===ai)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ka)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ai,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let _,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===ai)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===ka)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ul.prototype.isMatrix4=!0;let it=ul;const ir=new G,Qn=new it,tm=new G(0,0,0),nm=new G(1,1,1),cs=new G,Qa=new G,Ln=new G,Qh=new it,e0=new Jn;class Ii{constructor(e=0,t=0,n=0,s=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return e0.setFromEuler(this),this.setFromQuaternion(e0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class fd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let im=0;const t0=new G,sr=new Jn,Oi=new it,eo=new G,$r=new G,sm=new G,rm=new Jn,n0=new G(1,0,0),i0=new G(0,1,0),s0=new G(0,0,1),r0={type:"added"},am={type:"removed"},rr={type:"childadded",child:null},Ol={type:"childremoved",child:null};let Bl=!0,kl=!0;class Gt extends Qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new G,t=new Ii,n=new Jn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new tt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=Bl,this.matrixWorldAutoUpdate=kl,this.matrixWorldNeedsUpdate=!1,this.layers=new fd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(n0,e)}rotateY(e){return this.rotateOnAxis(i0,e)}rotateZ(e){return this.rotateOnAxis(s0,e)}translateOnAxis(e,t){return t0.copy(e).applyQuaternion(this.quaternion),this.position.add(t0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(n0,e)}translateY(e){return this.translateOnAxis(i0,e)}translateZ(e){return this.translateOnAxis(s0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt($r,eo,this.up):Oi.lookAt(eo,$r,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Oi),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(r0),rr.child=e,this.dispatchEvent(rr),rr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(r0),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kl=e}}Gt.DEFAULT_UP=new G(0,1,0);class _t extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const om={type:"move"};class zl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const p=t.getJointPose(M,n),g=this._getHandJoint(c,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(om)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Gu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gl(a,r,e+1/3),this.g=Gl(a,r,e),this.b=Gl(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const n=dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return dt.workingToColorSpace(hn.copy(this),e),Math.round(ot(hn.r*255,0,255))*65536+Math.round(ot(hn.g*255,0,255))*256+Math.round(ot(hn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(hn.copy(this),t);const n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Xt){dt.workingToColorSpace(hn.copy(this),e);const t=hn.r,n=hn.g,s=hn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(Ns),ei.s===0&&(ei.h=Ns.h),Ns.s===0&&(Ns.h=ei.h);const n=Sa(ei.h,Ns.h,t),s=Sa(ei.s,Ns.s,t),r=Sa(ei.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Fe;Fe.NAMES=dd;class Xu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new Xu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pd extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ti=new G,Bi=new G,Hl=new G,ki=new G,ar=new G,or=new G,a0=new G,Vl=new G,Wl=new G,Xl=new G,ql=new mt,Yl=new mt,Kl=new mt;class Ms{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Bi.subVectors(n,t),Hl.subVectors(e,t);const a=ti.dot(ti),o=ti.dot(Bi),l=ti.dot(Hl),c=Bi.dot(Bi),u=Bi.dot(Hl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,_=(a*u-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ql.setScalar(0),Yl.setScalar(0),Kl.setScalar(0),ql.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,n),Kl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ql,r.x),a.addScaledVector(Yl,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Bi.subVectors(e,t),ti.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ti.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ms.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ms.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Ms.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Ms.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ms.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ar.subVectors(s,n),or.subVectors(r,n),Vl.subVectors(e,n);const l=ar.dot(Vl),c=or.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Wl.subVectors(e,s);const u=ar.dot(Wl),h=or.dot(Wl);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ar,a);Xl.subVectors(e,r);const d=ar.dot(Xl),_=or.dot(Xl);if(_>=0&&d<=_)return t.copy(r);const M=d*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(or,o);const p=u*_-d*h;if(p<=0&&h-u>=0&&d-_>=0)return a0.subVectors(r,s),o=(h-u)/(h-u+(d-_)),t.copy(s).addScaledVector(a0,o);const g=1/(p+M+f);return a=M*g,o=f*g,t.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class hi{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jr),no.subVectors(this.max,jr),lr.subVectors(e.a,jr),cr.subVectors(e.b,jr),ur.subVectors(e.c,jr),!Jl(lm,lr,cr,ur,no)))return!1;us.subVectors(cr,lr),hs.subVectors(ur,cr),Ds.subVectors(lr,ur);let t=[0,-us.z,us.y,0,-hs.z,hs.y,0,-Ds.z,Ds.y,us.z,0,-us.x,hs.z,0,-hs.x,Ds.z,0,-Ds.x,-us.y,us.x,0,-hs.y,hs.x,0,-Ds.y,Ds.x,0];return Jl(t,lr,cr,ur,no)?(io.crossVectors(us,hs),t=[io.x,io.y,io.z],Jl(t,lr,cr,ur,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const zi=[new G,new G,new G,new G,new G,new G,new G,new G],ni=new G,to=new hi,lr=new G,cr=new G,ur=new G,us=new G,hs=new G,Ds=new G,jr=new G,no=new G,io=new G,Us=new G,lm=[1,0,0,0,1,0,0,0,1];function Jl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Us.fromArray(i,r);const o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=e.dot(Us),c=t.dot(Us),u=n.dot(Us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Jt=new G,so=new Ie;let cm=0;class yn extends Qs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ld,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?_l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXY(t,so.x,so.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vu(e,this.array)}}class md extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class gd extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const um=new hi,Qr=new G,Zl=new G;class Fi{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):um.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);const t=Qr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Zl)),this.expandByPoint(Qr.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let hm=0;const Hn=new it,$l=new Gt,hr=new G,In=new hi,ea=new hi,pi=new G,ro=new G,ao=new G;class Pt extends Qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cp(e)?gd:md)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return $l.lookAt(e),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,In.min),ao.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(ao)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(ro.addVectors(In.min,ea.min),ao.addVectors(In.max,ea.max),In.expandByPoint(ro),In.expandByPoint(ao)):(In.expandByPoint(ea.min),In.expandByPoint(ea.max))}In.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)pi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pi));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pi.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(e,c),pi.add(hr)),s=Math.max(s,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new G,l[T]=new G;const u=new G,h=new G,f=new G,d=new Ie,_=new Ie,M=new Ie,p=new G,g=new G;function x(T,w,R){c[T]=c[w]=c[R]=1,u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,T),_.fromBufferAttribute(r,w),M.fromBufferAttribute(r,R),h.sub(u),f.sub(u),_.sub(d),M.sub(d);const P=1/(_.x*M.y-M.x*_.y);isFinite(P)&&(p.copy(h).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(P),g.copy(f).multiplyScalar(_.x).addScaledVector(h,-M.x).multiplyScalar(P),o[T].add(p),o[w].add(p),o[R].add(p),l[T].add(g),l[w].add(g),l[R].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,w=S.length;T<w;++T){const R=S[T],P=R.start,N=R.count;for(let O=P,F=Math.min(e.count,P+N);O<F;O+=3)x(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new G,A=new G,b=new G,m=new G;function v(T){b.fromBufferAttribute(s,T),m.copy(b);const w=o[T];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),A.crossVectors(m,w);const P=A.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,P)}for(let T=0,w=n.count;T<w;++T)c[T]&&v(T);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){const _=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,_=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let g=0;g<u;g++)f[_++]=c[d++]}return new yn(f,u,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ld,this.updateRanges=[],this.version=0,this.uuid=Ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=o0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=o0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function o0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const mn=new G;class qu{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?_l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new qu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vu(e,this.data.array)}}const jl=new G,dm=new G,pm=new tt;class Xi{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=jl.subVectors(n,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pm.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let mm=0;class Yn extends Qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=xa,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gf,this.blendDst=Hf,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const oo=new G,l0=new G;class gm extends Gt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,s=t.length;n<s;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);const s=this.levels;let r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){oo.setFromMatrixPosition(this.matrixWorld);const s=e.ray.origin.distanceTo(oo);this.getObjectForDistance(s).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){oo.setFromMatrixPosition(e.matrixWorld),l0.setFromMatrixPosition(this.matrixWorld);const n=oo.distanceTo(l0)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){const a=t[s].distance,o=a*(1-Math.min(t[s].hysteresis,1));n>o&&(t[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){const t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}}const Gi=new G,Ql=new G,lo=new G,co=new G;class vl{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ql.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),co.copy(this.origin).sub(Ql);const r=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),u=Math.abs(1-a*a);let h,f,d,_;if(u>0)if(h=a*l-o,f=a*o-l,_=r*u,h>=0)if(f>=-_)if(f<=_){const M=1/u;h*=M,f*=M,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ql).addScaledVector(lo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);const n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,_=t.x-a.x,M=t.y-a.y,p=t.z-a.z,g=n.x-a.x,x=n.y-a.y,S=n.z-a.z,y=Math.abs(l),A=Math.abs(c),b=Math.abs(u);let m,v,T,w,R,P,N,O,F,H,k,K;if(y>=A&&y>=b?(T=l,P=h,F=_,K=g,l>=0?(m=c,v=u,w=f,R=d,N=M,O=p,H=x,k=S):(m=u,v=c,w=d,R=f,N=p,O=M,H=S,k=x)):A>=b?(T=c,P=f,F=M,K=x,c>=0?(m=u,v=l,w=d,R=h,N=p,O=_,H=S,k=g):(m=l,v=u,w=h,R=d,N=_,O=p,H=g,k=S)):(T=u,P=d,F=p,K=S,u>=0?(m=l,v=c,w=h,R=f,N=_,O=M,H=g,k=x):(m=c,v=l,w=f,R=h,N=M,O=_,H=x,k=g)),T===0)return null;const D=m/T,X=v/T,B=1/T,ae=w-D*P,oe=R-X*P,q=N-D*F,j=O-X*F,z=H-D*K,_e=k-X*K,Q=z*j-_e*q,Ne=ae*_e-oe*z,st=q*oe-j*ae;if(s){if(Q<0||Ne<0||st<0)return null}else if((Q<0||Ne<0||st<0)&&(Q>0||Ne>0||st>0))return null;const De=Q+Ne+st;if(De===0)return null;const Qe=B*(Q*P+Ne*F+st*K);return(De>0?Qe<0:Qe>0)?null:this.at(Qe/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const c0=new it,Fs=new vl,uo=new Fi,u0=new G,ho=new G,fo=new G,po=new G,h0=new G,f0=new G,d0=new G,mo=new Ie,go=new Ie,_o=new Ie,ec=new mt,vo=new mt,p0=new G,xo=new G;class Oe extends Gt{constructor(e=new Pt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){vo.setScalar(0);for(let c=0,u=a.length;c<u;c++){const h=l[c];h!==0&&(ec.fromBufferAttribute(a[c],t),o?vo.addScaledVector(ec,h):vo.addScaledVector(ec.sub(n),h))}n.add(vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(uo.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(uo,u0)===null||Fs.origin.distanceToSquared(u0)>(e.far-e.near)**2))&&(c0.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(c0),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],g=a[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,A=S;y<A;y+=3){const b=o.getX(y),m=o.getX(y+1),v=o.getX(y+2);s=Mo(this,g,e,n,c,u,h,b,m,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let p=_,g=M;p<g;p+=3){const x=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);s=Mo(this,a,e,n,c,u,h,x,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],g=a[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,A=S;y<A;y+=3){const b=y,m=y+1,v=y+2;s=Mo(this,g,e,n,c,u,h,b,m,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=_,g=M;p<g;p+=3){const x=p,S=p+1,y=p+2;s=Mo(this,a,e,n,c,u,h,x,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function _m(i,e,t,n,s,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Es,o),l===null)return null;xo.copy(o),xo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:i}}function Mo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ho),i.getVertexAttribute("position",l,fo),i.getVertexAttribute("position",c,po);const u=_m(i,e,t,n,ho,fo,po,p0);if(u){const h=new G;Ms.getBarycoord(p0,ho,fo,po,h),s&&(i.getVertexAttribute("uv",o,mo),i.getVertexAttribute("uv",l,go),i.getVertexAttribute("uv",c,_o),u.uv=new Ie().addScaledVector(mo,h.x).addScaledVector(go,h.y).addScaledVector(_o,h.z)),r&&(i.getVertexAttribute("uv1",o,mo),i.getVertexAttribute("uv1",l,go),i.getVertexAttribute("uv1",c,_o),u.uv1=new Ie().addScaledVector(mo,h.x).addScaledVector(go,h.y).addScaledVector(_o,h.z)),a&&(i.getVertexAttribute("normal",o,h0),i.getVertexAttribute("normal",l,f0),i.getVertexAttribute("normal",c,d0),u.normal=new G().addScaledVector(h0,h.x).addScaledVector(f0,h.y).addScaledVector(d0,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new G,materialIndex:0};Ms.getNormal(ho,fo,po,f.normal),u.face=f,u.barycoord=h}return u}const ta=new mt,m0=new mt,g0=new mt,_0=new mt,na=new mt,yo=new G,tc=new Fi,v0=new it,nc=new vl;class vm extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yo),this.boundingSphere.expandByPoint(yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tc.copy(this.boundingSphere),tc.applyMatrix4(s),e.ray.intersectsSphere(tc)!==!1&&(v0.copy(s).invert(),nc.copy(e.ray).applyMatrix4(v0),!(this.boundingBox!==null&&nc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(na.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,na),n.x=na.x,n.y=na.y,n.z=na.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;m0.fromBufferAttribute(s.attributes.skinIndex,e),g0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ta.copy(t),t.set(0,0,0,0)):(ta.set(t.x,t.y,t.z,1),t.set(0,0,0)),ta.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=g0.getComponent(r);if(a!==0){const o=m0.getComponent(r);_0.copy(ta).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(_0,a)}}return t.isVector4&&(t.w=ta.w),t.applyMatrix4(this.bindMatrixInverse)}}class _d extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ka extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=zt,u=zt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const x0=new it,xm=new it;class Yu{constructor(e=[],t=[]){this.uuid=Ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:xm;x0.multiplyMatrices(o,t[r]),x0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Yu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ka(t,e,e,ri,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Xe("Skeleton: No bone found with UUID:",r),a=new _d),this.bones.push(a),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Qo extends yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fr=new it,M0=new it,So=[],y0=new hi,Mm=new it,ia=new Oe,sa=new Fi;class Ga extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),y0.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(y0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),sa.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),M0.multiplyMatrices(n,fr),ia.matrixWorld=M0,ia.raycast(e,So);for(let a=0,o=So.length;a<o;a++){const l=So[a];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,Ou,Rn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Os=new Fi,ym=new Ie(.5,.5),bo=new G;class Ha{constructor(e=new Xi,t=new Xi,n=new Xi,s=new Xi,r=new Xi,a=new Xi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],M=r[9],p=r[10],g=r[11],x=r[12],S=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,d-u,g-_,A-x).normalize(),s[1].setComponents(c+a,d+u,g+_,A+x).normalize(),s[2].setComponents(c+o,d+h,g+M,A+S).normalize(),s[3].setComponents(c-o,d-h,g-M,A-S).normalize(),n)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,g-p,A-y).normalize();else if(s[4].setComponents(c-l,d-f,g-p,A-y).normalize(),t===ai)s[5].setComponents(c+l,d+f,g+p,A+y).normalize();else if(t===ka)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(e){Os.center.set(0,0,0);const t=ym.distanceTo(e.center);return Os.radius=.7071067811865476+t,Os.applyMatrix4(e.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(bo.x=s.normal.x>0?e.max.x:e.min.x,bo.y=s.normal.y>0?e.max.y:e.min.y,bo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const S0=new it;class Ku{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];S0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ha),n[s].setFromProjectionMatrix(S0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ha),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Ku().copy(this)}}class vd extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const el=new G,tl=new G,b0=new it,ra=new vl,wo=new Fi,ic=new G,w0=new G;class Ju extends Gt{constructor(e=new Pt,t=new vd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new je(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;b0.copy(s).invert(),ra.copy(e.ray).applyMatrix4(b0);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let M=d,p=_-1;M<p;M+=c){const g=u.getX(M),x=u.getX(M+1),S=Eo(this,e,ra,l,g,x,M);S&&t.push(S)}if(this.isLineLoop){const M=u.getX(_-1),p=u.getX(d),g=Eo(this,e,ra,l,M,p,_-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let M=d,p=_-1;M<p;M+=c){const g=Eo(this,e,ra,l,M,M+1,M);g&&t.push(g)}if(this.isLineLoop){const M=Eo(this,e,ra,l,_-1,d,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Eo(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(el.fromBufferAttribute(o,s),tl.fromBufferAttribute(o,r),t.distanceSqToSegment(el,tl,ic,w0)>n)return;ic.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ic);if(!(c<e.near||c>e.far))return{distance:c,point:w0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const E0=new G,T0=new G;class Sm extends Ju{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)E0.fromBufferAttribute(t,s),T0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+E0.distanceTo(T0);e.setAttribute("lineDistance",new je(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bm extends Ju{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Zu extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const A0=new it,ou=new vl,To=new Fi,Ao=new G;class xd extends Gt{constructor(e=new Pt,t=new Zu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;A0.copy(s).invert(),ou.copy(e.ray).applyMatrix4(A0);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,M=d;_<M;_++){const p=c.getX(_);Ao.fromBufferAttribute(h,p),R0(Ao,p,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let _=f,M=d;_<M;_++)Ao.fromBufferAttribute(h,_),R0(Ao,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function R0(i,e,t,n,s,r,a){const o=ou.distanceSqToPoint(i);if(o<t){const l=new G;ou.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Md extends en{constructor(e=[],t=Ts,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ja extends en{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Br extends en{constructor(e,t,n=Li,s,r,a,o=zt,l=zt,c,u=ss,h=1){if(u!==ss&&u!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class yd extends Br{constructor(e,t=Li,n=Ts,s,r,a=zt,o=zt,l,c=ss){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sd extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kt extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2));function _(M,p,g,x,S,y,A,b,m,v,T){const w=y/m,R=A/v,P=y/2,N=A/2,O=b/2,F=m+1,H=v+1;let k=0,K=0;const D=new G;for(let X=0;X<H;X++){const B=X*R-N;for(let ae=0;ae<F;ae++){const oe=ae*w-P;D[M]=oe*x,D[p]=B*S,D[g]=O,c.push(D.x,D.y,D.z),D[M]=0,D[p]=0,D[g]=b>0?1:-1,u.push(D.x,D.y,D.z),h.push(ae/m),h.push(1-X/v),k+=1}}for(let X=0;X<v;X++)for(let B=0;B<m;B++){const ae=f+B+F*X,oe=f+B+F*(X+1),q=f+(B+1)+F*(X+1),j=f+(B+1)+F*X;l.push(ae,oe,j),l.push(oe,q,j),K+=6}o.addGroup(d,K,T),d+=K,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Tr extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new G,u=new Ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Rt extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let _=0;const M=[],p=n/2;let g=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function x(){const y=new G,A=new G;let b=0;const m=(t-e)/n;for(let v=0;v<=r;v++){const T=[],w=v/r,R=w*(t-e)+e;for(let P=0;P<=s;P++){const N=P/s,O=N*l+o,F=Math.sin(O),H=Math.cos(O);A.x=R*F,A.y=-w*n+p,A.z=R*H,h.push(A.x,A.y,A.z),y.set(F,m,H).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-w),T.push(_++)}M.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){const w=M[T][v],R=M[T+1][v],P=M[T+1][v+1],N=M[T][v+1];(e>0||T!==0)&&(u.push(w,R,N),b+=3),(t>0||T!==r-1)&&(u.push(R,P,N),b+=3)}c.addGroup(g,b,0),g+=b}function S(y){const A=_,b=new Ie,m=new G;let v=0;const T=y===!0?e:t,w=y===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),_++;const R=_;for(let P=0;P<=s;P++){const O=P/s*l+o,F=Math.cos(O),H=Math.sin(O);m.x=T*H,m.y=p*w,m.z=T*F,h.push(m.x,m.y,m.z),f.push(0,w,0),b.x=F*.5+.5,b.y=H*.5*w+.5,d.push(b.x,b.y),_++}for(let P=0;P<s;P++){const N=A+P,O=R+P;y===!0?u.push(O,O+1,N):u.push(O+1,O,N),v+=3}c.addGroup(g,v,y===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rs extends Rt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new rs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xl extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const S=new G,y=new G,A=new G;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],y),d(t[b+2],A),l(S,y,A,x)}function l(x,S,y,A){const b=A+1,m=[];for(let v=0;v<=b;v++){m[v]=[];const T=x.clone().lerp(y,v/b),w=S.clone().lerp(y,v/b),R=b-v;for(let P=0;P<=R;P++)P===0&&v===b?m[v][P]=T:m[v][P]=T.clone().lerp(w,P/R)}for(let v=0;v<b;v++)for(let T=0;T<2*(b-v)-1;T++){const w=Math.floor(T/2);T%2===0?(f(m[v][w+1]),f(m[v+1][w]),f(m[v][w])):(f(m[v][w+1]),f(m[v+1][w+1]),f(m[v+1][w]))}}function c(x){const S=new G;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){const x=new G;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const y=p(x)/2/Math.PI+.5,A=g(x)/Math.PI+.5;a.push(y,1-A)}_(),h()}function h(){for(let x=0;x<a.length;x+=6){const S=a[x+0],y=a[x+2],A=a[x+4],b=Math.max(S,y,A),m=Math.min(S,y,A);b>.9&&m<.1&&(S<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,S){const y=x*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function _(){const x=new G,S=new G,y=new G,A=new G,b=new Ie,m=new Ie,v=new Ie;for(let T=0,w=0;T<r.length;T+=9,w+=6){x.set(r[T+0],r[T+1],r[T+2]),S.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),b.set(a[w+0],a[w+1]),m.set(a[w+2],a[w+3]),v.set(a[w+4],a[w+5]),A.copy(x).add(S).add(y).divideScalar(3);const R=p(A);M(b,w+0,x,R),M(m,w+2,S,R),M(v,w+4,y,R)}}function M(x,S,y,A){A<0&&x.x===1&&(a[S]=x.x-1),y.x===0&&y.z===0&&(a[S]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xl(e.vertices,e.indices,e.radius,e.detail)}}class $u extends xl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $u(e.radius,e.detail)}}class as{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ie:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new G,s=[],r=[],a=[],o=new G,l=new it;for(let d=0;d<=e;d++){const _=d/e;s[d]=this.getTangentAt(_,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class bd extends as{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ie){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class wm extends bd{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ju(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const C0=new G,P0=new G,sc=new ju,rc=new ju,ac=new ju;class Ml extends as{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(P0.subVectors(s[0],s[1]).add(s[0]),c=P0);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(C0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=C0),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),_<1e-4&&(_=M),p<1e-4&&(p=M),sc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,_,M,p),rc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,_,M,p),ac.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,_,M,p)}else this.curveType==="catmullrom"&&(sc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),rc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ac.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(sc.calc(l),rc.calc(l),ac.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function L0(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Em(i,e){const t=1-i;return t*t*e}function Tm(i,e){return 2*(1-i)*i*e}function Am(i,e){return i*i*e}function ba(i,e,t,n){return Em(i,e)+Tm(i,t)+Am(i,n)}function Rm(i,e){const t=1-i;return t*t*t*e}function Cm(i,e){const t=1-i;return 3*t*t*i*e}function Pm(i,e){return 3*(1-i)*i*i*e}function Lm(i,e){return i*i*i*e}function wa(i,e,t,n,s){return Rm(i,e)+Cm(i,t)+Pm(i,n)+Lm(i,s)}class Im extends as{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(e,s.x,r.x,a.x,o.x),wa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nm extends as{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wa(e,s.x,r.x,a.x,o.x),wa(e,s.y,r.y,a.y,o.y),wa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dm extends as{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Um extends as{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fm extends as{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(e,s.x,r.x,a.x),ba(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wd extends as{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(e,s.x,r.x,a.x),ba(e,s.y,r.y,a.y),ba(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Om extends as{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(L0(o,l.x,c.x,u.x,h.x),L0(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}}var Bm=Object.freeze({__proto__:null,ArcCurve:wm,CatmullRomCurve3:Ml,CubicBezierCurve:Im,CubicBezierCurve3:Nm,EllipseCurve:bd,LineCurve:Dm,LineCurve3:Um,QuadraticBezierCurve:Fm,QuadraticBezierCurve3:wd,SplineCurve:Om});class bi extends xl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bi(e.radius,e.detail)}}class Qu extends Pt{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new G,f=new Ie,d=new G,_=new G,M=new G;let p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(_)}for(let x=0;x<=t;x++){const S=n+x*u*s,y=Math.sin(S),A=Math.cos(S);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*y,h.y=e[b].y,h.z=e[b].x*A,a.push(h.x,h.y,h.z),f.x=x/t,f.y=b/(e.length-1),o.push(f.x,f.y);const m=l[3*b+0]*y,v=l[3*b+1],T=l[3*b+0]*A;c.push(m,v,T)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){const y=S+x*e.length,A=y,b=y+e.length,m=y+e.length+1,v=y+1;r.push(A,b,v),r.push(m,v,b)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qu(e.points,e.segments,e.phiStart,e.phiLength)}}class jt extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],_=[],M=[],p=[];for(let g=0;g<u;g++){const x=g*f-a;for(let S=0;S<c;S++){const y=S*h-r;_.push(y,-x,0),M.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const S=x+c*g,y=x+c*(g+1),A=x+1+c*(g+1),b=x+1+c*g;d.push(S,y,b),d.push(y,A,b)}this.setIndex(d),this.setAttribute("position",new je(_,3)),this.setAttribute("normal",new je(M,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class er extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new G,f=new G,d=[],_=[],M=[],p=[];for(let g=0;g<=n;g++){const x=[],S=g/n,y=a+S*o,A=e*Math.cos(y),b=Math.sqrt(e*e-A*A);let m=0;g===0&&a===0?m=.5/t:g===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){const T=v/t,w=s+T*r;h.x=-b*Math.cos(w),h.y=A,h.z=b*Math.sin(w),_.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),p.push(T+m,1-S),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const S=u[g][x+1],y=u[g][x],A=u[g+1][x],b=u[g+1][x+1];(g!==0||a>0)&&d.push(S,y,b),(g!==n-1||l<Math.PI)&&d.push(y,A,b)}this.setIndex(d),this.setAttribute("position",new je(_,3)),this.setAttribute("normal",new je(M,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zn extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],h=[],f=new G,d=new G,_=new G;for(let M=0;M<=n;M++){const p=a+M/n*o;for(let g=0;g<=s;g++){const x=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),_.subVectors(d,f).normalize(),u.push(_.x,_.y,_.z),h.push(g/s),h.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){const g=(s+1)*M+p-1,x=(s+1)*(M-1)+p-1,S=(s+1)*(M-1)+p,y=(s+1)*M+p;l.push(g,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Za extends Pt{constructor(e=new wd(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new G,l=new G,c=new Ie;let u=new G;const h=[],f=[],d=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new je(h,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function M(){for(let S=0;S<t;S++)p(S);p(r===!1?t:0),x(),g()}function p(S){u=e.getPointAt(S/t,u);const y=a.normals[S],A=a.binormals[S];for(let b=0;b<=s;b++){const m=b/s*Math.PI*2,v=Math.sin(m),T=-Math.cos(m);l.x=T*y.x+v*A.x,l.y=T*y.y+v*A.y,l.z=T*y.z+v*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){const A=(s+1)*(S-1)+(y-1),b=(s+1)*S+(y-1),m=(s+1)*S+y,v=(s+1)*(S-1)+y;_.push(A,b,v),_.push(b,m,v)}}function x(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)c.x=S/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Za(new Bm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function kr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(I0(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(I0(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){const e={};for(let t=0;t<i.length;t++){const n=kr(i[t]);for(const s in n)e[s]=n[s]}return e}function I0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function km(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ed(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Td={clone:kr,merge:gn};var zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=kr(e.uniforms),this.uniformsGroups=km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Hm extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Et extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gn extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Vm extends Yn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Fe(16777215),this.specular=new Fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wm extends Yn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xm extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qm extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ym(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function N0(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Km(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Hr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Jm extends Hr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xh:r=e,o=2*t-n;break;case qh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:a=e,l=2*n-t;break;case qh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),M=_*_,p=M*_,g=-f*p+2*f*M-f*_,x=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*_+1,S=(-1-d)*p+(1.5+d)*M+.5*_,y=d*p-d*M;for(let A=0;A!==o;++A)r[A]=g*a[u+A]+x*a[c+A]+S*a[l+A]+y*a[h+A];return r}}class Zm extends Hr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}}class $m extends Hr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class jm extends Hr{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const _=(n-t)/(s-t),M=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*_;return r}const f=o*2,d=e-1;for(let _=0;_!==o;++_){const M=a[c+_],p=a[l+_],g=d*f+_*2,x=h[g],S=h[g+1],y=e*f+_*2,A=u[y],b=u[y+1],m=e3(n,t,x,A,s);r[_]=Ad(m,M,S,b,p)}return r}}function Ad(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qm(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function e3(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Ad(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=Qm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class fi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pa(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new jm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fa:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case Ll:t=this.InterpolantFactoryMethodSmooth;break;case Vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return Vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pa(this.settings)&&(D0(this.settings.inTangents,e),D0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pa(this.settings)&&(U0(this.settings.inTangents,e),U0(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Pp(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){const M=t[h+_];if(M!==t[f+_]||M!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function D0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function U0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Oa;class Vr extends fi{constructor(e,t,n){super(e,t,n)}}Vr.prototype.ValueTypeName="bool";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Fa;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;class Rd extends fi{constructor(e,t,n,s){super(e,t,n,s)}}Rd.prototype.ValueTypeName="color";class Va extends fi{constructor(e,t,n,s){super(e,t,n,s)}}Va.prototype.ValueTypeName="number";class t3 extends Hr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Jn.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Wa extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new t3(this.times,this.values,this.getValueSize(),e)}}Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;class Wr extends fi{constructor(e,t,n){super(e,t,n)}}Wr.prototype.ValueTypeName="string";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=Fa;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;class nl extends fi{constructor(e,t,n,s){super(e,t,n,s)}}nl.prototype.ValueTypeName="vector";class n3{constructor(e="",t=-1,n=[],s=xp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(s3(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(fi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=Ym(l);l=N0(l,1,u),c=N0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Va(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function i3(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Va;case"vector":case"vector2":case"vector3":case"vector4":return nl;case"color":return Rd;case"quaternion":return Wa;case"bool":case"boolean":return Vr;case"string":return Wr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function s3(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=i3(i.type);if(i.times===void 0){const n=[],s=[];Km(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),pa(i.settings)&&(t.settings={inTangents:vs(i.settings.inTangents,Float32Array),outTangents:vs(i.settings.outTangents,Float32Array)}),t}const Ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(F0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!F0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function F0(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class r3{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],_=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const a3=new r3;class Xr{constructor(e){this.manager=e!==void 0?e:a3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Xr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class o3 extends Error{constructor(e,t){super(e),this.response=t}}class Cd extends Xr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ji.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Hi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0;let M=0;const p=new ReadableStream({start(g){x();function x(){h.read().then(({done:S,value:y})=>{if(S)g.close();else{M+=y.byteLength;const A=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:d});for(let b=0,m=u.length;b<m;b++){const v=u[b];v.onProgress&&v.onProgress(A)}g.enqueue(y),x()}},S=>{g.error(S)})}}});return new Response(p)}else throw new o3(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(_=>d.decode(_))}}}).then(c=>{Ji.add(`file:${e}`,c);const u=Hi[e];delete Hi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=Hi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const dr=new WeakMap;class l3 extends Xr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ji.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=dr.get(a);h===void 0&&(h=[],dr.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=za("img");function l(){u(),t&&t(this);const h=dr.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}dr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ji.remove(`image:${e}`);const f=dr.get(this)||[];for(let d=0;d<f.length;d++){const _=f[d];_.onError&&_.onError(h)}dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ji.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Pd extends Xr{constructor(e){super(e)}load(e,t,n,s){const r=new en,a=new l3(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class yl extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ld extends yl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const oc=new it,O0=new G,B0=new G;class eh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;O0.setFromMatrixPosition(e.matrixWorld),t.position.copy(O0),B0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(B0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(oc,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ka||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ro=new G,Co=new Jn,mi=new G;let Id=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Co,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ro,Co,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Co,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}};const fs=new G,k0=new Ie,z0=new Ie;class fn extends Id{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,k0,z0),t.subVectors(z0,k0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ya*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class c3 extends eh{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Nd extends yl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new c3}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class u3 extends eh{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}}class th extends yl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new u3}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class nh extends Id{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class h3 extends eh{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ih extends yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new h3}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ea{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const lc=new WeakMap;class f3 extends Xr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ji.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{lc.has(a)===!0?(s&&s(lc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ji.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),lc.set(l,c),Ji.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ji.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const pr=-90,mr=1;class sh extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(pr,mr,e,t);s.layers=this.layers,this.add(s);const r=new fn(pr,mr,e,t);r.layers=this.layers,this.add(r);const a=new fn(pr,mr,e,t);a.layers=this.layers,this.add(a);const o=new fn(pr,mr,e,t);o.layers=this.layers,this.add(o);const l=new fn(pr,mr,e,t);l.layers=this.layers,this.add(l);const c=new fn(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class d3 extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const rh="\\[\\]\\.:\\/",p3=new RegExp("["+rh+"]","g"),ah="[^"+rh+"]",m3="[^"+rh.replace("\\.","")+"]",g3=/((?:WC+[\/:])*)/.source.replace("WC",ah),_3=/(WCOD+)?/.source.replace("WCOD",m3),v3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),x3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),M3=new RegExp("^"+g3+_3+v3+x3+"$"),y3=["material","materials","bones","map"],Po=["__proto__","constructor","prototype"];class S3{constructor(e,t,n){const s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class At{constructor(e,t,n){this.path=t,this.parsedPath=n||At.parseTrackName(t),this.node=At.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new At.Composite(e,t,n):new At(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p3,"")}static parseTrackName(e){const t=M3.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);y3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=At.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Po.includes(n)||Po.includes(t.objectIndex)||Po.includes(s)||Po.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}At.Composite=S3;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function G0(i,e,t,n){const s=b3(n);switch(t){case nd:return i*e;case Ou:return i*e/s.components*s.byteLength;case Bu:return i*e/s.components*s.byteLength;case Js:return i*e*2/s.components*s.byteLength;case ku:return i*e*2/s.components*s.byteLength;case id:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case zu:return i*e*4/s.components*s.byteLength;case ko:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:case Nc:return Math.max(i,16)*Math.max(e,8)/4;case Pc:case Ic:return Math.max(i,8)*Math.max(e,8)/2;case Dc:case Uc:case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Ko:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eu:case tu:case nu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case iu:case su:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jo:case ru:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function b3(i){switch(i){case An:case jf:return{byteLength:1,components:1};case Ua:case Qf:case ui:return{byteLength:2,components:1};case Uu:case Fu:return{byteLength:2,components:4};case Li:case Du:case Rn:return{byteLength:4,components:1};case ed:case td:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nu}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function w3(i){const e=new WeakMap;function t(l,c){const u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){const h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let _=1;_<f.length;_++){const M=f[d],p=f[_];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++d,f[d]=p)}f.length=d+1;for(let _=0,M=f.length;_<M;_++){const p=f[_];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var E3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T3=`#ifdef USE_ALPHAHASH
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
#endif`,A3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,I3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,N3=`#ifdef USE_BATCHING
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
#endif`,D3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B3=`#ifdef USE_IRIDESCENCE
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
#endif`,k3=`#ifdef USE_BUMPMAP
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
#endif`,z3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,K3=`#define PI 3.141592653589793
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
} // validated`,J3=`vec3 transformedNormal = objectNormal;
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
#endif`,Z3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e2="gl_FragColor = linearToOutputTexel( gl_FragColor );",t2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n2=`#ifdef USE_ENVMAP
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
#endif`,i2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s2=`#ifdef USE_ENVMAP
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
#endif`,r2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a2=`#ifdef USE_ENVMAP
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
#endif`,o2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,c2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,f2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,g2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y2=`PhysicalMaterial material;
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
#endif`,S2=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,b2=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,w2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,E2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,A2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D2=`#if defined( USE_POINTS_UV )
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
#endif`,U2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B2=`#if defined( USE_MORPHCOLORS )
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
#endif`,k2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z2=`#ifdef USE_MORPHTARGETS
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
#endif`,G2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y2=`#ifdef USE_NORMALMAP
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
#endif`,K2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,$g=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,e4=`#include <common>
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
}`,t4=`uniform vec3 color;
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
}`,n4=`uniform float rotation;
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
}`,i4=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:E3,alphahash_pars_fragment:T3,alphamap_fragment:A3,alphamap_pars_fragment:R3,alphatest_fragment:C3,alphatest_pars_fragment:P3,aomap_fragment:L3,aomap_pars_fragment:I3,batching_pars_vertex:N3,batching_vertex:D3,begin_vertex:U3,beginnormal_vertex:F3,bsdfs:O3,iridescence_fragment:B3,bumpmap_pars_fragment:k3,clipping_planes_fragment:z3,clipping_planes_pars_fragment:G3,clipping_planes_pars_vertex:H3,clipping_planes_vertex:V3,color_fragment:W3,color_pars_fragment:X3,color_pars_vertex:q3,color_vertex:Y3,common:K3,defaultnormal_vertex:J3,displacementmap_pars_vertex:Z3,displacementmap_vertex:$3,emissivemap_fragment:j3,emissivemap_pars_fragment:Q3,colorspace_fragment:e2,colorspace_pars_fragment:t2,envmap_fragment:n2,envmap_common_pars_fragment:i2,envmap_pars_fragment:s2,envmap_pars_vertex:r2,envmap_physical_pars_fragment:g2,envmap_vertex:a2,fog_vertex:o2,fog_pars_vertex:l2,fog_fragment:c2,fog_pars_fragment:u2,gradientmap_pars_fragment:h2,lightmap_pars_fragment:f2,lights_lambert_fragment:d2,lights_lambert_pars_fragment:p2,lights_pars_begin:m2,lights_toon_fragment:_2,lights_toon_pars_fragment:v2,lights_phong_fragment:x2,lights_phong_pars_fragment:M2,lights_physical_fragment:y2,lights_physical_pars_fragment:S2,lights_fragment_begin:b2,lights_fragment_maps:w2,lights_fragment_end:E2,lightprobes_pars_fragment:T2,logdepthbuf_fragment:A2,logdepthbuf_pars_fragment:R2,logdepthbuf_pars_vertex:C2,logdepthbuf_vertex:P2,map_fragment:L2,map_pars_fragment:I2,map_particle_fragment:N2,map_particle_pars_fragment:D2,metalnessmap_fragment:U2,metalnessmap_pars_fragment:F2,morphinstance_vertex:O2,morphcolor_vertex:B2,morphnormal_vertex:k2,morphtarget_pars_vertex:z2,morphtarget_vertex:G2,normal_fragment_begin:H2,normal_fragment_maps:V2,normal_pars_fragment:W2,normal_pars_vertex:X2,normal_vertex:q2,normalmap_pars_fragment:Y2,clearcoat_normal_fragment_begin:K2,clearcoat_normal_fragment_maps:J2,clearcoat_pars_fragment:Z2,iridescence_pars_fragment:$2,opaque_fragment:j2,packing:Q2,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:og,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:ug,skinning_pars_vertex:hg,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:_g,transmission_fragment:vg,transmission_pars_fragment:xg,uv_pars_fragment:Mg,uv_pars_vertex:yg,uv_vertex:Sg,worldpos_vertex:bg,background_vert:wg,background_frag:Eg,backgroundCube_vert:Tg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Lg,distance_vert:Ig,distance_frag:Ng,equirect_vert:Dg,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:kg,meshlambert_vert:zg,meshlambert_frag:Gg,meshmatcap_vert:Hg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Kg,meshphysical_frag:Jg,meshtoon_vert:Zg,meshtoon_frag:$g,points_vert:jg,points_frag:Qg,shadow_vert:e4,shadow_frag:t4,sprite_vert:n4,sprite_frag:i4};class oh extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Md(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:wr});r.uniforms.tEquirect.value=t;const a=new Oe(s,r),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Qt),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Ud{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sh(1,10,null),this._boxMesh=new Oe(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ts||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=H0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function il(i,e,t){return new oh(i,{minFilter:Pi,generateMipmaps:e,type:ui,colorSpace:zn,depthBuffer:t})}function qr(i,e,t){return new Ni({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Mn,blending:wr,depthTest:!1,depthWrite:!1})}function H0(i){return qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function V0(i){return qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const s4=256,W0=256,r4=512;class a4{constructor(e){this._cubeMapGenerator=new Ud(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jo(6/r),16),s4),o=Math.min(2*a,W0),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=il(a,!1,!1),n.texture.minFilter=Qt);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o4());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ts||e.mapping===Ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(jo(s),W0),r4);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=il(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function o4(){return qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Pe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},wi={basic:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:gn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:gn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:gn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:gn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:gn([Pe.points,Pe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:gn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:gn([Pe.common,Pe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:gn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:gn([Pe.sprite,Pe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:gn([Pe.common,Pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:gn([Pe.lights,Pe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};wi.physical={uniforms:gn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const Lo={r:0,b:0,g:0},l4=new it,Fd=new tt;Fd.set(-1,0,0,0,1,0,0,0,1);function c4(i,e,t,n,s,r){const a=new Fe(0);let o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,_=null;function M(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){const m=b.mapping;(m===Ts||m===Ks||m===Ma||m===Oo)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=e.get(b)}return b}function p(A){const b=A.background;let m=d.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(A,m));const v=A.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==v){const T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;_===null&&(_=new a4(i)),m.renderTarget=_.fromTexture(b,v,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function g(A){let b=!1;const m=M(A);m===null?S(a,o):m&&m.isColor&&(S(m,1),b=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,b){const m=M(b);m&&m.isCubeTexture?(c===void 0&&(c=new Oe(new kt(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:kr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l4.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fd),c.material.toneMapped=dt.getTransfer(m.colorSpace)!==Tt,(u!==m||h!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Oe(new jt(2,2),new Ni({name:"BackgroundMaterial",uniforms:kr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=dt.getTransfer(m.colorSpace)!==Tt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,b){A.getRGB(Lo,Ed(i)),t.buffers.color.setClear(Lo.r,Lo.g,Lo.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:g,addToRenderList:x,dispose:y}}function u4(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(R,P,N,O,F){let H=!1;const k=h(R,O,N,P);r!==k&&(r=k,c(r.object)),H=d(R,O,N,F),H&&_(R,O,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(R,P,N,O),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,P,N,O){const F=O.wireframe===!0;let H=n[P.id];H===void 0&&(H={},n[P.id]=H);const k=R.isInstancedMesh===!0?R.id:0;let K=H[k];K===void 0&&(K={},H[k]=K);let D=K[N.id];D===void 0&&(D={},K[N.id]=D);let X=D[F];return X===void 0&&(X=f(l()),D[F]=X),X}function f(R){const P=[],N=[],O=[];for(let F=0;F<t;F++)P[F]=0,N[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:O,object:R,attributes:{},index:null}}function d(R,P,N,O){const F=r.attributes,H=P.attributes;let k=0;const K=N.getAttributes();for(const D in K)if(K[D].location>=0){const B=F[D];let ae=H[D];if(ae===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor)),B===void 0||B.attribute!==ae||ae&&B.data!==ae.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function _(R,P,N,O){const F={},H=P.attributes;let k=0;const K=N.getAttributes();for(const D in K)if(K[D].location>=0){let B=H[D];B===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(B=R.instanceColor));const ae={};ae.attribute=B,B&&B.data&&(ae.data=B.data),F[D]=ae,k++}r.attributes=F,r.attributesNum=k,r.index=O}function M(){const R=r.newAttributes;for(let P=0,N=R.length;P<N;P++)R[P]=0}function p(R){g(R,0)}function g(R,P){const N=r.newAttributes,O=r.enabledAttributes,F=r.attributeDivisors;N[R]=1,O[R]===0&&(i.enableVertexAttribArray(R),O[R]=1),F[R]!==P&&(i.vertexAttribDivisor(R,P),F[R]=P)}function x(){const R=r.newAttributes,P=r.enabledAttributes;for(let N=0,O=P.length;N<O;N++)P[N]!==R[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function S(R,P,N,O,F,H,k){k===!0?i.vertexAttribIPointer(R,P,N,F,H):i.vertexAttribPointer(R,P,N,O,F,H)}function y(R,P,N,O){M();const F=O.attributes,H=N.getAttributes(),k=P.defaultAttributeValues;for(const K in H){const D=H[K];if(D.location>=0){let X=F[K];if(X===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){const B=X.normalized,ae=X.itemSize,oe=e.get(X);if(oe===void 0)continue;const q=oe.buffer,j=oe.type,z=oe.bytesPerElement,_e=j===i.INT||j===i.UNSIGNED_INT||X.gpuType===Du;if(X.isInterleavedBufferAttribute){const Q=X.data,Ne=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,st=X.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let De=0;De<D.locationSize;De++)g(D.location+De,Q.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let De=0;De<D.locationSize;De++)p(D.location+De);i.bindBuffer(i.ARRAY_BUFFER,q);for(let De=0;De<D.locationSize;De++)S(D.location+De,ae/D.locationSize,j,B,Ne*z,(st+ae/D.locationSize*De)*z,_e)}else{if(X.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)g(D.location+Q,X.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<D.locationSize;Q++)p(D.location+Q);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Q=0;Q<D.locationSize;Q++)S(D.location+Q,ae/D.locationSize,j,B,ae*z,ae/D.locationSize*Q*z,_e)}}else if(k!==void 0){const B=k[K];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(D.location,B);break;case 3:i.vertexAttrib3fv(D.location,B);break;case 4:i.vertexAttrib4fv(D.location,B);break;default:i.vertexAttrib1fv(D.location,B)}}}}x()}function A(){T();for(const R in n){const P=n[R];for(const N in P){const O=P[N];for(const F in O){const H=O[F];for(const k in H)u(H[k].object),delete H[k];delete O[F]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;const P=n[R.id];for(const N in P){const O=P[N];for(const F in O){const H=O[F];for(const k in H)u(H[k].object),delete H[k];delete O[F]}}delete n[R.id]}function m(R){for(const P in n){const N=n[P];for(const O in N){const F=N[O];if(F[R.id]===void 0)continue;const H=F[R.id];for(const k in H)u(H[k].object),delete H[k];delete F[R.id]}}}function v(R){for(const P in n){const N=n[P],O=R.isInstancedMesh===!0?R.id:0,F=N[O];if(F!==void 0){for(const H in F){const k=F[H];for(const K in k)u(k[K].object),delete k[K];delete F[H]}delete N[O],Object.keys(N).length===0&&delete n[P]}}}function T(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:p,disableUnusedAttributes:x}}function h4(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f4(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==ri&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const v=m===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==An&&m!==Rn&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:A,samples:b}}function d4(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Xi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const _=h.clippingPlanes,M=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,S=x*4;let y=g.clippingState||null;l.value=y,y=u(_,f,S,d);for(let A=0;A!==S;++A)y[A]=t[A];g.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){const M=h!==null?h.length:0;let p=null;if(M!==0){if(p=l.value,_!==!0||p===null){const g=d+M*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,y=d;S!==M;++S,y+=4)a.copy(h[S]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}const X0=256,p4=3,m4=20,Od=256,Bd=16,g4=3,_4=new G,v4=new Fe;class sl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ud(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=_4}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(v4));const p=new sh(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(X0,jo(e))}_fromTexture(e,t){e.mapping===Ts||e.mapping===Ks?this._setSize(e.image.length===0?X0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=il(e,!1,!1),n=Math.log2(e)-p4;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=il(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x4(),this._integrationMaterial=M4());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bd);for(let a=0;a<=n;a++){const o=sl.lodToRoughness(a,n);if(a>n-g4)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Od*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y4());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function x4(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Od}u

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
	`)}function M4(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bd}},`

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
	`)}function y4(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m4}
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
	`)}function S4(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Ma||d===Oo)if(e.has(f)){const _=e.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new oh(_.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,_=d===Ma||d===Oo,M=d===Ts||d===Ks;if(_||M){let p=t.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new sl(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const x=f.image;return _&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new sl(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===Ma?f.mapping=Ts:d===Oo&&(f.mapping=Ks),f}function l(f){let d=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&d++;return d===_}function c(f){const d=f.target;d.removeEventListener("dispose",c);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function b4(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function w4(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(_){const M=_.attributes;for(const p in M)e.update(M[p],i.ARRAY_BUFFER)}function h(_){const M=_.index,p=_.attributes.position;let g=0;if(p===void 0)return;const x=M!==null?M.count:p.count-1,S=p.count>=65535?gd:md,y=new S(Math.ceil(x/3)*6,1),A=y.array;if(M!==null){const m=M.array;g=M.version;for(let v=0,T=0;v<x;v+=3){const w=m[v+0],R=m[v+1],P=m[v+2];A[T++]=w,A[T++]=R,A[T++]=R,A[T++]=P,A[T++]=P,A[T++]=w}}else{g=p.version;for(let m=0,v=0;m<x;m+=3){const T=m+0,w=m+1,R=m+2;A[v++]=T,A[v++]=w,A[v++]=w,A[v++]=R,A[v++]=R,A[v++]=T}}y.version=g;const b=r.get(_);b&&e.remove(b),r.set(_,y)}function f(_){const M=r.get(_);if(M){const p=_.index;p!==null&&M.version<p.version&&h(_)}else h(_);return r.get(_)}function d(){for(const _ in s){const M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function E4(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let M=0;for(let p=0;p<d;p++)M+=f[p];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function T4(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A4(i,e,t){const n=new WeakMap,s=new mt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let w=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;_===!0&&(y=1),M===!0&&(y=2),p===!0&&(y=3);let A=o.attributes.position.count*y,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const m=new Float32Array(A*b*4*h),v=new hd(m,A,b,h);v.type=Rn,v.needsUpdate=!0;const T=y*4;for(let R=0;R<h;R++){const P=g[R],N=x[R],O=S[R],F=A*b*4*R;for(let H=0;H<P.count;H++){const k=H*T;_===!0&&(s.fromBufferAttribute(P,H),m[F+k+0]=s.x,m[F+k+1]=s.y,m[F+k+2]=s.z,m[F+k+3]=0),M===!0&&(s.fromBufferAttribute(N,H),m[F+k+4]=s.x,m[F+k+5]=s.y,m[F+k+6]=s.z,m[F+k+7]=0),p===!0&&(s.fromBufferAttribute(O,H),m[F+k+8]=s.x,m[F+k+9]=s.y,m[F+k+10]=s.z,m[F+k+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new Ie(A,b)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function R4(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const C4={[Vf]:"LINEAR_TONE_MAPPING",[Wf]:"REINHARD_TONE_MAPPING",[Xf]:"CINEON_TONE_MAPPING",[qf]:"ACES_FILMIC_TONE_MAPPING",[Kf]:"AGX_TONE_MAPPING",[Jf]:"NEUTRAL_TONE_MAPPING",[Yf]:"CUSTOM_TONE_MAPPING"};function P4(i,e,t,n,s,r){const a=new qn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Pt;u.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new je([0,2,0,0,2,0],2));const h=new Hm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Oe(u,h),d=new nh(-1,1,1,-1,0,1);let _=null,M=null,p=!1,g,x=null,S=[],y=!1,A=performance.now();this.setSize=function(b,m){a.setSize(b,m),o!==null&&o.setSize(b,m),l!==null&&l.setSize(b,m);for(let v=0;v<S.length;v++){const T=S[v];T.setSize&&T.setSize(b,m)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;const m=a.width,v=a.height;S.length>0&&o===null&&(o=new qn(m,v,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new qn(m,v,{type:ui,depthBuffer:!1,stencilBuffer:!1}));const T=s===!0&&S.some(w=>w.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Br(m,v),r===!0&&(c.format=qi,c.type=Fr)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let w=0;w<S.length;w++){const R=S[w];R.setSize&&R.setSize(m,v),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,m){if(p||b.toneMapping===es&&S.length===0)return!1;if(x=m,m!==null){const v=m.width,T=m.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=es,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;const m=performance.now(),v=(m-A)/1e3;A=m;let T=a,w=o;for(let R=0;R<S.length;R++){const P=S[R];P.enabled!==!1&&(P.render(b,w,T,v),P.needsSwap!==!1&&(T=w,w=w===o?l:o))}if(_!==b.outputColorSpace||M!==b.toneMapping){_=b.outputColorSpace,M=b.toneMapping,h.defines={},dt.getTransfer(_)===Tt&&(h.defines.SRGB_TRANSFER="");const R=C4[M];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=T.texture,b.setRenderTarget(x),b.render(f,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const kd=new en,zd=new Br(1,1),Gd=new yd(1),Hd=new hd,Vd=new em,Wd=new Md,q0=[],Y0=[],K0=new Float32Array(16),J0=new Float32Array(9),Z0=new Float32Array(4);function Yr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=q0[s];if(r===void 0&&(r=new Float32Array(s),q0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sl(i,e){let t=Y0[e];t===void 0&&(t=new Int32Array(e),Y0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L4(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function N4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function D4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function U4(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Z0.set(n),i.uniformMatrix2fv(this.addr,!1,Z0),nn(t,n)}}function F4(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;J0.set(n),i.uniformMatrix3fv(this.addr,!1,J0),nn(t,n)}}function O4(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;K0.set(n),i.uniformMatrix4fv(this.addr,!1,K0),nn(t,n)}}function B4(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function z4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function G4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function H4(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function W4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function X4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function bl(i){return i.version===0&&(i.compareFunction=od,i.needsUpdate=!0),i}function q4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bl(zd):r=kd,t.setTexture2D(e||r,s)}function Y4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vd,s)}function K4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bl(Gd):r=Wd,t.setTextureCube(e||r,s)}function J4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hd,s)}function Z4(i){switch(i){case 5126:return L4;case 35664:return I4;case 35665:return N4;case 35666:return D4;case 35674:return U4;case 35675:return F4;case 35676:return O4;case 5124:case 35670:return B4;case 35667:case 35671:return k4;case 35668:case 35672:return z4;case 35669:case 35673:return G4;case 5125:return H4;case 36294:return V4;case 36295:return W4;case 36296:return X4;case 35678:case 36198:case 36298:case 36306:case 35682:return q4;case 35679:case 36299:case 36307:return Y4;case 35680:case 36300:case 36308:case 36293:return K4;case 36289:case 36303:case 36311:case 36292:return J4}}function $4(i,e){i.uniform1fv(this.addr,e)}function j4(i,e){const t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function Q4(i,e){const t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function e5(i,e){const t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function t5(i,e){const t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n5(i,e){const t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i5(i,e){const t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function s5(i,e){i.uniform1iv(this.addr,e)}function r5(i,e){i.uniform2iv(this.addr,e)}function a5(i,e){i.uniform3iv(this.addr,e)}function o5(i,e){i.uniform4iv(this.addr,e)}function l5(i,e){i.uniform1uiv(this.addr,e)}function c5(i,e){i.uniform2uiv(this.addr,e)}function u5(i,e){i.uniform3uiv(this.addr,e)}function h5(i,e){i.uniform4uiv(this.addr,e)}function f5(i,e,t){const n=this.cache,s=e.length,r=Sl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bl(zd):a=kd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function d5(i,e,t){const n=this.cache,s=e.length,r=Sl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vd,r[a])}function p5(i,e,t){const n=this.cache,s=e.length,r=Sl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bl(Gd):a=Wd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function m5(i,e,t){const n=this.cache,s=e.length,r=Sl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hd,r[a])}function g5(i){switch(i){case 5126:return $4;case 35664:return j4;case 35665:return Q4;case 35666:return e5;case 35674:return t5;case 35675:return n5;case 35676:return i5;case 5124:case 35670:return s5;case 35667:case 35671:return r5;case 35668:case 35672:return a5;case 35669:case 35673:return o5;case 5125:return l5;case 36294:return c5;case 36295:return u5;case 36296:return h5;case 35678:case 36198:case 36298:case 36306:case 35682:return f5;case 35679:case 36299:case 36307:return d5;case 35680:case 36300:case 36308:case 36293:return p5;case 36289:case 36303:case 36311:case 36292:return m5}}class _5{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z4(t.type)}}class v5{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g5(t.type)}}class x5{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const cc=/(\w+)(\])?(\[|\.)?/g;function $0(i,e){i.seq.push(e),i.map[e.id]=e}function M5(i,e,t){const n=i.name,s=n.length;for(cc.lastIndex=0;;){const r=cc.exec(n),a=cc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$0(t,c===void 0?new _5(o,i,e):new v5(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new x5(o),$0(t,h)),t=h}}}class Vo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);M5(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function j0(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const y5=37297;let S5=0;function b5(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Q0=new tt;function w5(i){dt._getMatrix(Q0,dt.workingColorSpace,i);const e=`mat3( ${Q0.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Zo:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ef(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+b5(i.getShaderSource(e),o)}else return r}function E5(i,e){const t=w5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const T5={[Vf]:"Linear",[Wf]:"Reinhard",[Xf]:"Cineon",[qf]:"ACESFilmic",[Kf]:"AgX",[Jf]:"Neutral",[Yf]:"Custom"};function A5(i,e){const t=T5[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Io=new G;function R5(){dt.getLuminanceCoefficients(Io);const i=Io.x.toFixed(4),e=Io.y.toFixed(4),t=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function P5(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L5(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ma(i){return i!==""}function tf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const I5=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(i){return i.replace(I5,N5)}function N5(i,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lu(t)}const D5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(D5,U5)}function U5(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const F5={[va]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function O5(i){return F5[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const B5={[Ks]:"ENVMAP_MODE_REFRACTION"};function k5(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":B5[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const z5={[gl]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function G5(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":z5[i.combine]||"ENVMAP_BLENDING_NONE"}function H5(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=O5(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=k5(t),h=G5(t),f=C5(t),d=P5(r),_=s.createProgram();let M,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ma).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ma).join(`
`),p.length>0&&(p+=`
`)):(M=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),p=[rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?ct.tonemapping_pars_fragment:"",t.toneMapping!==es?A5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,E5("linearToOutputTexel",t.outputColorSpace),R5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),a=lu(a),a=tf(a,t),a=nf(a,t),o=lu(o),o=tf(o,t),o=nf(o,t),a=sf(a),o=sf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+M+a,S=g+p+o,y=j0(s,s.VERTEX_SHADER,x),A=j0(s,s.FRAGMENT_SHADER,S);s.attachShader(_,y),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(w){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(y)||"",N=s.getShaderInfoLog(A)||"",O=R.trim(),F=P.trim(),H=N.trim();let k=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,A);else{const D=ef(s,y,"vertex"),X=ef(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+D+`
`+X)}else O!==""?Xe("WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(K=!1);K&&(w.diagnostics={runnable:k,programLog:O,vertexShader:{log:F,prefix:M},fragmentShader:{log:H,prefix:p}})}s.deleteShader(y),s.deleteShader(A),m=new Vo(s,_),v=L5(s,_)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,y5)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S5++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=A,this}let V5=0;class W5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new X5(e),t.set(e,n)),n}}class X5{constructor(e){this.id=V5++,this.code=e,this.usedTimes=0}}function q5(i){return i===Js||i===Ko||i===Jo}function Y5(i,e,t,n,s,r){const a=new fd,o=new W5,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,v,T,w,R,P){const N=w.fog,O=R.geometry,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=e.get(m.envMap||F,H),K=f[m.type];let D=n.precision;m.precision!==null&&(D=n.getMaxPrecision(m.precision),D!==m.precision&&Xe("WebGLProgram.getParameters:",m.precision,"not supported, using",D,"instead."));const X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,B=X!==void 0?X.length:0;let ae=0;O.morphAttributes.position!==void 0&&(ae=1),O.morphAttributes.normal!==void 0&&(ae=2),O.morphAttributes.color!==void 0&&(ae=3);let oe,q,j,z;if(K){const Ce=wi[K];oe=Ce.vertexShader,q=Ce.fragmentShader}else{oe=m.vertexShader,q=m.fragmentShader;const Ce=o.getVertexShaderStage(m),lt=o.getFragmentShaderStage(m);o.update(m,Ce,lt),j=Ce.id,z=lt.id}const _e=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),Ne=R.isInstancedMesh===!0,st=R.isBatchedMesh===!0,De=!!m.map,Qe=!!m.matcap,nt=!!k,Te=nt&&k.isPMREMTexture===!0,et=!!m.aoMap,Ue=!!m.lightMap,yt=!!m.bumpMap&&m.wireframe===!1,ht=!!m.normalMap,qt=!!m.displacementMap,bt=!!m.emissiveMap,We=!!m.metalnessMap,Sn=!!m.roughnessMap,bn=m.anisotropy>0,L=m.clearcoat>0,$=m.diffuseRoughness>0,pe=m.dispersion>0,me=m.retroreflectivity>0,ee=m.iridescence>0,xe=m.sheen>0,ve=m.transmission>0,ye=bn&&!!m.anisotropyMap,U=L&&!!m.clearcoatMap,C=L&&!!m.clearcoatNormalMap,Y=L&&!!m.clearcoatRoughnessMap,ce=$&&!!m.diffuseRoughnessMap,ie=ee&&!!m.iridescenceMap,he=ee&&!!m.iridescenceThicknessMap,ge=xe&&!!m.sheenColorMap,ne=xe&&!!m.sheenRoughnessMap,re=!!m.specularMap,Se=!!m.specularColorMap,Be=!!m.specularIntensityMap,V=ve&&!!m.transmissionMap,se=ve&&!!m.thicknessMap,fe=!!m.gradientMap,Me=!!m.alphaMap,Ae=m.alphaTest>0,Re=!!m.alphaHash,Je=!!m.extensions;let de=es;m.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(de=i.toneMapping);const rt=Te?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ve={shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:oe,fragmentShader:q,defines:m.defines,customVertexShaderID:j,customFragmentShaderID:z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:D,batching:st,batchingColor:st&&R._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&R.instanceColor!==null,instancingMorph:Ne&&R.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:De,matcap:Qe,envMap:nt,envMapMode:nt&&k.mapping,envMapPMREM:Te,envMapMaxLod:Te?rt.length-1:null,envMapSize:Te?rt[0].width:null,aoMap:et,lightMap:Ue,bumpMap:yt,normalMap:ht,displacementMap:qt,emissiveMap:bt,normalMapObjectSpace:ht&&m.normalMapType===Sp,normalMapTangentSpace:ht&&m.normalMapType===Ba,packedNormalMap:ht&&m.normalMapType===Ba&&q5(m.normalMap.format),metalnessMap:We,roughnessMap:Sn,anisotropy:bn,anisotropyMap:ye,clearcoat:L,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:Y,diffuseRoughness:$,diffuseRoughnessMap:ce,dispersion:pe,retroreflection:me,iridescence:ee,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:xe,sheenColorMap:ge,sheenRoughnessMap:ne,specularMap:re,specularColorMap:Se,specularIntensityMap:Be,transmission:ve,transmissionMap:V,thicknessMap:se,gradientMap:fe,opaque:m.transparent===!1&&m.blending===xa&&m.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ae,alphaHash:Re,combine:m.combine,mapUv:De&&d(m.map.channel),aoMapUv:et&&d(m.aoMap.channel),lightMapUv:Ue&&d(m.lightMap.channel),bumpMapUv:yt&&d(m.bumpMap.channel),normalMapUv:ht&&d(m.normalMap.channel),displacementMapUv:qt&&d(m.displacementMap.channel),emissiveMapUv:bt&&d(m.emissiveMap.channel),metalnessMapUv:We&&d(m.metalnessMap.channel),roughnessMapUv:Sn&&d(m.roughnessMap.channel),anisotropyMapUv:ye&&d(m.anisotropyMap.channel),clearcoatMapUv:U&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:he&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(m.sheenRoughnessMap.channel),specularMapUv:re&&d(m.specularMap.channel),specularColorMapUv:Se&&d(m.specularColorMap.channel),specularIntensityMapUv:Be&&d(m.specularIntensityMap.channel),transmissionMapUv:V&&d(m.transmissionMap.channel),thicknessMapUv:se&&d(m.thicknessMap.channel),alphaMapUv:Me&&d(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ht||bn),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(De||Me),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&ht===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ae,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:De&&m.map.isVideoTexture===!0&&dt.getTransfer(m.map.colorSpace)===Tt,decodeVideoTextureEmissive:bt&&m.emissiveMap.isVideoTexture===!0&&dt.getTransfer(m.emissiveMap.colorSpace)===Tt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===vn,flipSided:m.side===Mn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Je&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&m.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function M(m){const v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(const T in m.defines)v.push(T),v.push(m.defines[T]);return m.isRawShaderMaterial===!1&&(p(v,m),g(v,m)),v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function g(m,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function x(m){const v=f[m.type];let T;if(v){const w=wi[v];T=Td.clone(w.uniforms)}else T=m.uniforms;return T}function S(m,v){let T=u.get(v);return T!==void 0?++T.usedTimes:(T=new H5(i,v,m,s),c.push(T),u.set(v,T)),T}function y(m){if(--m.usedTimes===0){const v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:b}}function K5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function J5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function af(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function of(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,M,p,g){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:g},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=_,x.materialVariant=a(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=p,x.group=g),e++,x}function l(f,d,_,M,p,g,x){x.reversedDepth===!0&&(p=-p);const S=o(f,d,_,M,p,g);_.transmission>0?n.push(S):_.transparent===!0?s.push(S):t.push(S)}function c(f,d,_,M,p,g){const x=o(f,d,_,M,p,g);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||J5),n.length>1&&n.sort(d||af),s.length>1&&s.sort(d||af)}function h(){for(let f=e,d=i.length;f<d;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Z5(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new of,i.set(n,[a])):s>=r.length?(a=new of,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Fe};break;case"SpotLight":t={position:new G,direction:new G,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function j5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Q5=0;function e6(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function t6(i){const e=new $5,t=j5(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new it,a=new it;function o(c){let u=0,h=0,f=0,d=0,_=0,M=0,p=0,g=0,x=0,S=0,y=0,A=0,b=0,m=0,v=0,T=0;c.sort(e6);for(let R=0,P=c.length;R<P;R++){const N=c[R],O=N.color,F=N.intensity,H=N.distance;let k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Js?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=O.r*F,h+=O.g*F,f+=O.b*F;else if(N.isSunLight){const K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const D=N.shadow,X=t.get(N);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[_]=X,n.sunShadowMap[_]=k;const B=D.getViewportCount();for(let ae=0;ae<B;ae++)n.sunShadowMatrix[M+ae]=D.getMatrix(ae),n.sunShadowCascade[M+ae]=D._cascadeData[ae];M+=B,_++}n.sun[d]=K,d++}else if(N.isDirectionalLight){const K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const D=N.shadow,X=t.get(N);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=N.shadow.matrix,A++}n.directional[p]=K,p++}else if(N.isSpotLight){const K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(O).multiplyScalar(F),K.distance=H,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,n.spot[x]=K;const D=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,D.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[x]=D.matrix,N.castShadow){const X=t.get(N);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=k,m++}x++}else if(N.isRectAreaLight){const K=e.get(N);K.color.copy(O).multiplyScalar(F),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=K,S++}else if(N.isPointLight){const K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){const D=N.shadow,X=t.get(N);X.shadowIntensity=D.intensity,X.shadowBias=D.bias,X.shadowNormalBias=D.normalBias,X.shadowRadius=D.radius,X.shadowMapSize=D.mapSize,X.shadowCameraNear=D.camera.near,X.shadowCameraFar=D.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=K,g++}else if(N.isHemisphereLight){const K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(F),K.groundColor.copy(N.groundColor).multiplyScalar(F),n.hemi[y]=K,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const w=n.hash;(w.sunLength!==d||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==S||w.hemiLength!==y||w.numSunShadows!==_||w.numDirectionalShadows!==A||w.numPointShadows!==b||w.numSpotShadows!==m||w.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,w.sunLength=d,w.directionalLength=p,w.pointLength=g,w.spotLength=x,w.rectAreaLength=S,w.hemiLength=y,w.numSunShadows=_,w.numDirectionalShadows=A,w.numPointShadows=b,w.numSpotShadows=m,w.numSpotMaps=v,n.version=Q5++)}function l(c,u){let h=0,f=0,d=0,_=0,M=0,p=0;const g=u.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){const y=c[x];if(y.isSunLight){const A=n.sun[h];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),h++}else if(y.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(y.isSpotLight){const A=n.spot[_];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(y.isRectAreaLight){const A=n.rectArea[M];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function lf(i){const e=new t6(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function n6(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new lf(i),e.set(s,[o])):r>=a.length?(o=new lf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const i6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s6=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r6=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],a6=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],cf=new it,aa=new G,uc=new G;function o6(i,e,t){let n=new Ha;const s=new Ie,r=new Ie,a=new mt,o=new Xm,l=new qm,c={},u=t.maxTextureSize,h={[Es]:Mn,[Mn]:Es,[vn]:vn},f=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:i6,fragmentShader:s6}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new Pt;_.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Oe(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let g=this.type;this.render=function(b,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===$1&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);const T=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(wr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=g!==this.type;N&&m.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(F=>F.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,F=b.length;O<F;O++){const H=b[O],k=H.shadow;if(k===void 0){Xe("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const K=k.getFrameExtents();s.multiply(K),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,k.mapSize.y=r.y));const D=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=D,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===da){if(H.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new qn(s.x,s.y,{format:Js,type:ui,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Br(s.x,s.y,Rn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=ss,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zt,k.map.depthTexture.magFilter=zt}else H.isPointLight?(k.map=new oh(s.x),k.map.depthTexture=new yd(s.x,Li)):(k.map=new qn(s.x,s.y),k.map.depthTexture=new Br(s.x,s.y,Li)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=ss,this.type===va?(k.map.depthTexture.compareFunction=D?ad:rd,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=zt,k.map.depthTexture.magFilter=zt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const X=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,v);const B=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let ae=0;ae<X;ae++){const oe=k.getCamera(ae);if(H.isPointLight){const q=k.camera,j=k.matrix,z=H.distance||q.far;z!==q.far&&(q.far=z,q.updateProjectionMatrix()),aa.setFromMatrixPosition(H.matrixWorld),q.position.copy(aa),uc.copy(q.position),uc.add(r6[ae]),q.up.copy(a6[ae]),q.lookAt(uc),q.updateMatrixWorld(),j.makeTranslation(-aa.x,-aa.y,-aa.z),cf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(cf,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(k.map),i.clear());const q=k.getViewport(ae);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),P.viewport(a)}n=k.getFrustum(ae),y(m,v,oe,H,B,this.type)}k.isPointLightShadow!==!0&&this.type===da&&x(k,v),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(T,w,R)};function x(b,m){const v=e.update(M);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new qn(s.x,s.y,{format:Js,type:ui}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,v,f,M,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,v,d,M,null)}function S(b,m,v,T){let w=null;const R=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)w=R;else if(w=v.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const P=w.uuid,N=m.uuid;let O=c[P];O===void 0&&(O={},c[P]=O);let F=O[N];F===void 0&&(F=w.clone(),O[N]=F,m.addEventListener("dispose",A)),w=F}if(w.visible=m.visible,w.wireframe=m.wireframe,T===da?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:h[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const P=i.properties.get(w);P.light=v}return w}function y(b,m,v,T,w,R){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===da)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);const O=e.update(b),F=b.material;if(Array.isArray(F)){const H=O.groups;for(let k=0,K=H.length;k<K;k++){const D=H[k],X=F[D.materialIndex];if(X&&X.visible){const B=S(b,X,T,R);b.onBeforeShadow(i,b,m,v,O,B,D),i.renderBufferDirect(v,null,O,B,b,D),b.onAfterShadow(i,b,m,v,O,B,D)}}}else if(F.visible){const H=S(b,F,T,R);b.onBeforeShadow(i,b,m,v,O,H,null),i.renderBufferDirect(v,null,O,H,b,null),b.onAfterShadow(i,b,m,v,O,H,null)}}const N=b.children;for(let O=0,F=N.length;O<F;O++)y(N[O],m,v,T,w,R)}function A(b){b.target.removeEventListener("dispose",A);for(const v in c){const T=c[v],w=b.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function l6(i,e){function t(){let V=!1;const se=new mt;let fe=null;const Me=new mt(0,0,0,0);return{setMask:function(Ae){fe!==Ae&&!V&&(i.colorMask(Ae,Ae,Ae,Ae),fe=Ae)},setLocked:function(Ae){V=Ae},setClear:function(Ae,Re,Je,de,rt){rt===!0&&(Ae*=de,Re*=de,Je*=de),se.set(Ae,Re,Je,de),Me.equals(se)===!1&&(i.clearColor(Ae,Re,Je,de),Me.copy(se))},reset:function(){V=!1,fe=null,Me.set(-1,0,0,0)}}}function n(){let V=!1,se=!1,fe=null,Me=null,Ae=null;return{setReversed:function(Re){if(se!==Re){const Je=e.get("EXT_clip_control");Re?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),se=Re;const de=Ae;Ae=null,this.setClear(de)}},getReversed:function(){return se},setTest:function(Re){Re?Q(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(Re){fe!==Re&&!V&&(i.depthMask(Re),fe=Re)},setFunc:function(Re){if(se&&(Re=Np[Re]),Me!==Re){switch(Re){case Sc:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case Da:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Ac:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Re}},setLocked:function(Re){V=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,se&&(Re=1-Re),i.clearDepth(Re))},reset:function(){V=!1,fe=null,Me=null,Ae=null,se=!1}}}function s(){let V=!1,se=null,fe=null,Me=null,Ae=null,Re=null,Je=null,de=null,rt=null;return{setTest:function(Ve){V||(Ve?Q(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Ve){se!==Ve&&!V&&(i.stencilMask(Ve),se=Ve)},setFunc:function(Ve,Ce,lt){(fe!==Ve||Me!==Ce||Ae!==lt)&&(i.stencilFunc(Ve,Ce,lt),fe=Ve,Me=Ce,Ae=lt)},setOp:function(Ve,Ce,lt){(Re!==Ve||Je!==Ce||de!==lt)&&(i.stencilOp(Ve,Ce,lt),Re=Ve,Je=Ce,de=lt)},setLocked:function(Ve){V=Ve},setClear:function(Ve){rt!==Ve&&(i.clearStencil(Ve),rt=Ve)},reset:function(){V=!1,se=null,fe=null,Me=null,Ae=null,Re=null,Je=null,de=null,rt=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,_=[],M=null,p=!1,g=null,x=null,S=null,y=null,A=null,b=null,m=null,v=new Fe(0,0,0),T=0,w=!1,R=null,P=null,N=null,O=null,F=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,K=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(D)[1]),k=K>=1):D.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),k=K>=2);let X=null,B={};const ae=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),q=new mt().fromArray(ae),j=new mt().fromArray(oe);function z(V,se,fe,Me){const Ae=new Uint8Array(4),Re=i.createTexture();i.bindTexture(V,Re),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<fe;Je++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(se+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Re}const _e={};_e[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Da),ht(!1),qt(Bh),Q(i.CULL_FACE),Ue(wr);function Q(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Ne(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function st(V,se){return V===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===se&&f[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),f[i.DRAW_FRAMEBUFFER]=se,f[i.READ_FRAMEBUFFER]=se,!0):f[V]===se?!1:(i.bindFramebuffer(V,se),f[V]=se,!0)}function De(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),f[V]||null}function Qe(V,se){let fe=_,Me=!1;if(V){fe=d.get(se),fe===void 0&&(fe=[],d.set(se,fe));const Ae=V.textures;if(fe.length!==Ae.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Je=Ae.length;Re<Je;Re++)fe[Re]=i.COLOR_ATTACHMENT0+Re;fe.length=Ae.length,Me=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Me=!0);Me&&i.drawBuffers(fe)}function nt(V){return M!==V?(i.useProgram(V),M=V,!0):!1}const Te={[_r]:i.FUNC_ADD,[Q1]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};Te[tp]=i.MIN,Te[np]=i.MAX;const et={[ip]:i.ZERO,[sp]:i.ONE,[rp]:i.SRC_COLOR,[Gf]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[op]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[Hf]:i.ONE_MINUS_SRC_ALPHA,[up]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[fp]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[pp]:i.CONSTANT_ALPHA,[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(V,se,fe,Me,Ae,Re,Je,de,rt,Ve){if(V===wr){p===!0&&(Ne(i.BLEND),p=!1);return}if(p===!1&&(Q(i.BLEND),p=!0),V!==j1){if(V!==g||Ve!==w){if((x!==_r||A!==_r)&&(i.blendEquation(i.FUNC_ADD),x=_r,A=_r),Ve)switch(V){case xa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",V);break}else switch(V){case xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zh:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",V);break}S=null,y=null,b=null,m=null,v.set(0,0,0),T=0,g=V,w=Ve}return}Ae=Ae||se,Re=Re||fe,Je=Je||Me,(se!==x||Ae!==A)&&(i.blendEquationSeparate(Te[se],Te[Ae]),x=se,A=Ae),(fe!==S||Me!==y||Re!==b||Je!==m)&&(i.blendFuncSeparate(et[fe],et[Me],et[Re],et[Je]),S=fe,y=Me,b=Re,m=Je),(de.equals(v)===!1||rt!==T)&&(i.blendColor(de.r,de.g,de.b,rt),v.copy(de),T=rt),g=V,w=!1}function yt(V,se){V.side===vn?Ne(i.CULL_FACE):Q(i.CULL_FACE);let fe=V.side===Mn;se&&(fe=!fe),ht(fe),V.blending===xa&&V.transparent===!1?Ue(wr):Ue(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);const Me=V.stencilWrite;o.setTest(Me),Me&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),We(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(V){R!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),R=V)}function qt(V){V!==J1?(Q(i.CULL_FACE),V!==P&&(V===Bh?i.cullFace(i.BACK):V===Z1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),P=V}function bt(V){V!==N&&(k&&i.lineWidth(V),N=V)}function We(V,se,fe){V?(Q(i.POLYGON_OFFSET_FILL),(O!==se||F!==fe)&&(O=se,F=fe,a.getReversed()&&(se=-se,fe=-fe),i.polygonOffset(se,fe))):Ne(i.POLYGON_OFFSET_FILL)}function Sn(V){V?Q(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function bn(V){V===void 0&&(V=i.TEXTURE0+H-1),X!==V&&(i.activeTexture(V),X=V)}function L(V,se,fe){fe===void 0&&(X===null?fe=i.TEXTURE0+H-1:fe=X);let Me=B[fe];Me===void 0&&(Me={type:void 0,texture:void 0},B[fe]=Me),(Me.type!==V||Me.texture!==se)&&(X!==fe&&(i.activeTexture(fe),X=fe),i.bindTexture(V,se||_e[V]),Me.type=V,Me.texture=se)}function $(){const V=B[X];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(V){$e("WebGLState:",V)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(V){$e("WebGLState:",V)}}function ee(){try{i.texSubImage2D(...arguments)}catch(V){$e("WebGLState:",V)}}function xe(){try{i.texSubImage3D(...arguments)}catch(V){$e("WebGLState:",V)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(V){$e("WebGLState:",V)}}function ye(){try{i.compressedTexSubImage3D(...arguments)}catch(V){$e("WebGLState:",V)}}function U(){try{i.texStorage2D(...arguments)}catch(V){$e("WebGLState:",V)}}function C(){try{i.texStorage3D(...arguments)}catch(V){$e("WebGLState:",V)}}function Y(){try{i.texImage2D(...arguments)}catch(V){$e("WebGLState:",V)}}function ce(){try{i.texImage3D(...arguments)}catch(V){$e("WebGLState:",V)}}function ie(V){return h[V]!==void 0?h[V]:i.getParameter(V)}function he(V,se){h[V]!==se&&(i.pixelStorei(V,se),h[V]=se)}function ge(V){q.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),q.copy(V))}function ne(V){j.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),j.copy(V))}function re(V,se){let fe=c.get(se);fe===void 0&&(fe=new WeakMap,c.set(se,fe));let Me=fe.get(V);Me===void 0&&(Me=i.getUniformBlockIndex(se,V.name),i.uniformBlockBinding(se,Me,Me),fe.set(V,Me))}function Se(V,se,fe){const Ae=c.get(se).get(V);l[Ae]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ae,fe),l[Ae]=fe)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,B={},f={},l={},d=new WeakMap,_=[],M=null,p=!1,g=null,x=null,S=null,y=null,A=null,b=null,m=null,v=new Fe(0,0,0),T=0,w=!1,R=null,P=null,N=null,O=null,F=null,q.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:Ne,bindFramebuffer:st,getBoundFramebuffer:De,drawBuffers:Qe,useProgram:nt,setBlending:Ue,setMaterial:yt,setFlipSided:ht,setCullFace:qt,setLineWidth:bt,setPolygonOffset:We,setScissorTest:Sn,activeTexture:bn,bindTexture:L,unbindTexture:$,compressedTexImage2D:pe,compressedTexImage3D:me,texImage2D:Y,texImage3D:ce,pixelStorei:he,getParameter:ie,updateUBOMapping:re,uniformBlockBinding:Se,texStorage2D:U,texStorage3D:C,texSubImage2D:ee,texSubImage3D:xe,compressedTexSubImage2D:ve,compressedTexSubImage3D:ye,scissor:ge,viewport:ne,reset:Be}}function c6(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,u=new WeakMap,h=new Set;let f;const d=new WeakMap,_=new Set,M=new FinalizationRegistry(U=>_.delete(U));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,C){return p?new OffscreenCanvas(U,C):za("canvas")}function x(U,C,Y){let ce=1;const ie=ye(U);if((ie.width>Y||ie.height>Y)&&(ce=Y/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const he=Math.floor(ce*ie.width),ge=Math.floor(ce*ie.height);f===void 0&&(f=g(he,ge));const ne=C?g(he,ge):f;return ne.width=he,ne.height=ge,ne.getContext("2d").drawImage(U,0,0,he,ge),Xe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+ge+")."),ne}else return"data"in U&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),U;return U}function S(U){return U.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function y(U){i.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(U,C,Y,ce,ie,he=!1){if(U!==null){if(i[U]!==void 0)return i[U];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ge;ce&&(ge=e.get("EXT_texture_norm16"),ge||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=C;if(C===i.RED&&(Y===i.FLOAT&&(ne=i.R32F),Y===i.HALF_FLOAT&&(ne=i.R16F),Y===i.UNSIGNED_BYTE&&(ne=i.R8),Y===i.UNSIGNED_SHORT&&ge&&(ne=ge.R16_EXT),Y===i.SHORT&&ge&&(ne=ge.R16_SNORM_EXT)),C===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.R8UI),Y===i.UNSIGNED_SHORT&&(ne=i.R16UI),Y===i.UNSIGNED_INT&&(ne=i.R32UI),Y===i.BYTE&&(ne=i.R8I),Y===i.SHORT&&(ne=i.R16I),Y===i.INT&&(ne=i.R32I)),C===i.RG&&(Y===i.FLOAT&&(ne=i.RG32F),Y===i.HALF_FLOAT&&(ne=i.RG16F),Y===i.UNSIGNED_BYTE&&(ne=i.RG8),Y===i.UNSIGNED_SHORT&&ge&&(ne=ge.RG16_EXT),Y===i.SHORT&&ge&&(ne=ge.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Y===i.UNSIGNED_INT&&(ne=i.RG32UI),Y===i.BYTE&&(ne=i.RG8I),Y===i.SHORT&&(ne=i.RG16I),Y===i.INT&&(ne=i.RG32I)),C===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Y===i.UNSIGNED_INT&&(ne=i.RGB32UI),Y===i.BYTE&&(ne=i.RGB8I),Y===i.SHORT&&(ne=i.RGB16I),Y===i.INT&&(ne=i.RGB32I)),C===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Y===i.BYTE&&(ne=i.RGBA8I),Y===i.SHORT&&(ne=i.RGBA16I),Y===i.INT&&(ne=i.RGBA32I)),C===i.RGB&&(Y===i.UNSIGNED_SHORT&&ge&&(ne=ge.RGB16_EXT),Y===i.SHORT&&ge&&(ne=ge.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),C===i.RGBA){const re=he?Zo:dt.getTransfer(ie);Y===i.FLOAT&&(ne=i.RGBA32F),Y===i.HALF_FLOAT&&(ne=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ne=re===Tt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&ge&&(ne=ge.RGBA16_EXT),Y===i.SHORT&&ge&&(ne=ge.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function m(U,C){let Y;return U?C===null||C===Li||C===Fr?Y=i.DEPTH24_STENCIL8:C===Rn?Y=i.DEPTH32F_STENCIL8:C===Ua&&(Y=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Li||C===Fr?Y=i.DEPTH_COMPONENT24:C===Rn?Y=i.DEPTH_COMPONENT32F:C===Ua&&(Y=i.DEPTH_COMPONENT16),Y}function v(U,C){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==zt&&U.minFilter!==Qt?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function T(U){const C=new WeakRef(U);n.get(U).__ref=C,_.add(C),M.register(U,C,C)}function w(U){const C=n.get(U).__ref;C!==void 0&&(_.delete(C),M.unregister(C))}function R(U){N(U.target)}function P(U){O(U.target)}function N(U){U.removeEventListener("dispose",R),w(U),H(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function O(U){U.removeEventListener("dispose",P),w(U),K(U)}function F(){for(const U of _){const C=U.deref();C!==void 0&&(C.isRenderTarget===!0?O(C):N(C))}_.clear(),h.clear()}function H(U){const C=n.get(U);if(C.__webglInit===void 0)return;const Y=U.source,ce=d.get(Y);if(ce){const ie=ce[C.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&k(U),Object.keys(ce).length===0&&d.delete(Y)}n.remove(U)}function k(U){const C=n.get(U);i.deleteTexture(C.__webglTexture);const Y=U.source,ce=d.get(Y);delete ce[C.__cacheKey],a.memory.textures--}function K(U){const C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();const Y=U.depthTexture;if(Y&&Y.renderTarget===U&&N(Y),U.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(C.__webglFramebuffer[ie]))for(let he=0;he<C.__webglFramebuffer[ie].length;he++)i.deleteFramebuffer(C.__webglFramebuffer[ie][he]);else i.deleteFramebuffer(C.__webglFramebuffer[ie]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ie])}else{if(Array.isArray(C.__webglFramebuffer))for(let ie=0;ie<C.__webglFramebuffer.length;ie++)i.deleteFramebuffer(C.__webglFramebuffer[ie]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ie=0;ie<C.__webglColorRenderbuffer.length;ie++)C.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ie]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ce=U.textures;for(let ie=0,he=ce.length;ie<he;ie++){const ge=n.get(ce[ie]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(ce[ie])}n.remove(U)}let D=0;function X(){D=0}function B(){return D}function ae(U){D=U}function oe(){const U=D;return U>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,U}function q(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function j(U,C){const Y=n.get(U);if(U.isVideoTexture&&xe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Y.__version!==U.version){const ce=U.image;if(ce===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(Y,U,C);return}}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+C)}function z(U,C){const Y=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){Ue(Y,U,C);return}else U.isExternalTexture&&(Y.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+C)}function _e(U,C){const Y=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Y.__version!==U.version){Ue(Y,U,C);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+C)}function Q(U,C){const Y=n.get(U);if(U.version>0&&Y.__version!==U.version){yt(Y,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+C)}const Ne={[is]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},st={[zt]:i.NEAREST,[Bo]:i.NEAREST_MIPMAP_NEAREST,[Cc]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[$f]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},De={[wp]:i.NEVER,[od]:i.ALWAYS,[Ep]:i.LESS,[rd]:i.LEQUAL,[Tp]:i.EQUAL,[ad]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function Qe(U,C){let Y=C.magFilter,ce=C.minFilter;if(C.type===Rn&&C.format!==ss&&C.format!==qi&&e.has("OES_texture_float_linear")===!1&&((Y!==zt||ce!==zt&&ce!==Bo)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=zt,ce=ce!==zt&&ce!==Qt&&C.mipmaps.length>0?Bo:zt),i.texParameteri(U,i.TEXTURE_WRAP_S,Ne[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Ne[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Ne[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,st[Y]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,st[ce]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,De[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===zt||C.minFilter!==Cc&&C.minFilter!==Pi||C.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function nt(U,C){let Y=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",R),T(C));const ce=C.source;let ie=d.get(ce);ie===void 0&&(ie={},d.set(ce,ie));const he=q(C);if(he!==U.__cacheKey){ie[he]===void 0&&(ie[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ie[he].usedTimes++;const ge=ie[U.__cacheKey];ge!==void 0&&(ie[U.__cacheKey].usedTimes--,ge.usedTimes===0&&k(C)),U.__cacheKey=he,U.__webglTexture=ie[he].texture}return Y}function Te(U,C,Y){return Math.floor(Math.floor(U/Y)/C)}function et(U,C,Y,ce){const he=U.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Y,ce,C.data);else{he.sort((Be,V)=>Be.start-V.start);let ge=0;for(let Be=1;Be<he.length;Be++){const V=he[ge],se=he[Be],fe=V.start+V.count,Me=Te(se.start,C.width,4),Ae=Te(V.start,C.width,4);se.start<=fe+1&&Me===Ae&&Te(se.start+se.count-1,C.width,4)===Me?V.count=Math.max(V.count,se.start+se.count-V.start):(++ge,he[ge]=se)}he.length=ge+1;const ne=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Be=0,V=he.length;Be<V;Be++){const se=he[Be],fe=Math.floor(se.start/4),Me=Math.ceil(se.count/4),Ae=fe%C.width,Re=Math.floor(fe/C.width),Je=Me,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Re,Je,de,Y,ce,C.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Ue(U,C,Y){let ce=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ce=i.TEXTURE_3D);const ie=nt(U,C),he=C.source;t.bindTexture(ce,U.__webglTexture,i.TEXTURE0+Y);const ge=n.get(he);if(he.version!==ge.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const de=dt.getPrimaries(dt.workingColorSpace),rt=C.colorSpace===xs?null:dt.getPrimaries(C.colorSpace),Ve=C.colorSpace===xs||de===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let re=x(C.image,!1,s.maxTextureSize);re=ve(C,re);const Se=r.convert(C.format,C.colorSpace),Be=r.convert(C.type);let V=b(C.internalFormat,Se,Be,C.normalized,C.colorSpace,C.isVideoTexture);Qe(ce,C);let se;const fe=C.mipmaps,Me=C.isVideoTexture!==!0,Ae=ge.__version===void 0||ie===!0,Re=he.dataReady,Je=v(C,re);if(C.isDepthTexture)V=m(C.format===qi,C.type),Ae&&(Me?t.texStorage2D(i.TEXTURE_2D,1,V,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,V,re.width,re.height,0,Se,Be,null));else if(C.isDataTexture)if(fe.length>0){Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,Je,V,fe[0].width,fe[0].height);for(let de=0,rt=fe.length;de<rt;de++)se=fe[de],Me?Re&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,se.width,se.height,Se,Be,se.data):t.texImage2D(i.TEXTURE_2D,de,V,se.width,se.height,0,Se,Be,se.data);C.generateMipmaps=!1}else Me?(Ae&&t.texStorage2D(i.TEXTURE_2D,Je,V,re.width,re.height),Re&&et(C,re,Se,Be)):t.texImage2D(i.TEXTURE_2D,0,V,re.width,re.height,0,Se,Be,re.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Me&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,V,fe[0].width,fe[0].height,re.depth);for(let de=0,rt=fe.length;de<rt;de++)if(se=fe[de],C.format!==ri)if(Se!==null)if(Me){if(Re)if(C.layerUpdates.size>0){const Ve=G0(se.width,se.height,C.format,C.type);for(const Ce of C.layerUpdates){const lt=se.data.subarray(Ce*Ve/se.data.BYTES_PER_ELEMENT,(Ce+1)*Ve/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ce,se.width,se.height,1,Se,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,re.depth,Se,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,V,se.width,se.height,re.depth,0,se.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,se.width,se.height,re.depth,Se,Be,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,V,se.width,se.height,re.depth,0,Se,Be,se.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,Je,V,fe[0].width,fe[0].height);for(let de=0,rt=fe.length;de<rt;de++)se=fe[de],C.format!==ri?Se!==null?Me?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,se.width,se.height,Se,se.data):t.compressedTexImage2D(i.TEXTURE_2D,de,V,se.width,se.height,0,se.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Re&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,se.width,se.height,Se,Be,se.data):t.texImage2D(i.TEXTURE_2D,de,V,se.width,se.height,0,Se,Be,se.data)}else if(C.isDataArrayTexture)if(Me){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,V,re.width,re.height,re.depth),Re)if(C.layerUpdates.size>0){const de=G0(re.width,re.height,C.format,C.type);for(const rt of C.layerUpdates){const Ve=re.data.subarray(rt*de/re.data.BYTES_PER_ELEMENT,(rt+1)*de/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,re.width,re.height,1,Se,Be,Ve)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,Be,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,re.width,re.height,re.depth,0,Se,Be,re.data);else if(C.isData3DTexture)Me?(Ae&&t.texStorage3D(i.TEXTURE_3D,Je,V,re.width,re.height,re.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,Be,re.data)):t.texImage3D(i.TEXTURE_3D,0,V,re.width,re.height,re.depth,0,Se,Be,re.data);else if(C.isFramebufferTexture){if(Ae)if(Me)t.texStorage2D(i.TEXTURE_2D,Je,V,re.width,re.height);else{let de=re.width,rt=re.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,V,de,rt,0,Se,Be,null),de>>=1,rt>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const de=i.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==de){de.appendChild(re),h.add(C),de.onpaint=lt=>{const Kt=lt.changedElements;for(const $n of h)Kt.includes($n.image)&&($n.needsUpdate=!0)},de.requestPaint();return}let rt;try{rt=de.getElementImageDefaultSize(re)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;de.requestPaint();return}const Ve=Math.ceil(rt.width),Ce=Math.ceil(rt.height);if(Ve===0||Ce===0)return;(Ae||U.__width!==Ve||U.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Ve,U.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:Ve,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(Me&&Ae){const de=ye(fe[0]);t.texStorage2D(i.TEXTURE_2D,Je,V,de.width,de.height)}for(let de=0,rt=fe.length;de<rt;de++)se=fe[de],Me?Re&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Se,Be,se):t.texImage2D(i.TEXTURE_2D,de,V,Se,Be,se);C.generateMipmaps=!1}else if(Me){if(Ae){const de=ye(re);t.texStorage2D(i.TEXTURE_2D,Je,V,de.width,de.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Be,re)}else t.texImage2D(i.TEXTURE_2D,0,V,Se,Be,re);S(C)&&C.mipmapsAutoUpdate===!0&&y(ce),ge.__version=he.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function yt(U,C,Y){if(C.image.length!==6)return;const ce=nt(U,C),ie=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Y);const he=n.get(ie);if(ie.version!==he.__version||ce===!0){t.activeTexture(i.TEXTURE0+Y);const ge=dt.getPrimaries(dt.workingColorSpace),ne=C.colorSpace===xs?null:dt.getPrimaries(C.colorSpace),re=C.colorSpace===xs||ge===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Se=C.isCompressedTexture||C.image[0].isCompressedTexture,Be=C.image[0]&&C.image[0].isDataTexture,V=[];for(let Ce=0;Ce<6;Ce++)!Se&&!Be?V[Ce]=x(C.image[Ce],!0,s.maxCubemapSize):V[Ce]=Be?C.image[Ce].image:C.image[Ce],V[Ce]=ve(C,V[Ce]);const se=V[0],fe=r.convert(C.format,C.colorSpace),Me=r.convert(C.type);let Ae=b(C.internalFormat,fe,Me,C.normalized,C.colorSpace);const Re=C.isVideoTexture!==!0,Je=he.__version===void 0||ce===!0,de=ie.dataReady;let rt=v(C,se);Qe(i.TEXTURE_CUBE_MAP,C);let Ve;if(C.isDepthTexture){if(Ae=m(C.format===qi,C.type),Je)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,se.width,se.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,se.width,se.height,0,fe,Me,null)}else if(Se){Re&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ae,se.width,se.height);for(let Ce=0;Ce<6;Ce++){Ve=V[Ce].mipmaps;for(let lt=0;lt<Ve.length;lt++){const Kt=Ve[lt];C.format!==ri?fe!==null?Re?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,0,0,Kt.width,Kt.height,fe,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,Ae,Kt.width,Kt.height,0,Kt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,0,0,Kt.width,Kt.height,fe,Me,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt,Ae,Kt.width,Kt.height,0,fe,Me,Kt.data)}}}else{if(Ve=C.mipmaps,Re&&Je){Ve.length>0&&rt++;const Ce=ye(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ae,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Be){Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,V[Ce].width,V[Ce].height,fe,Me,V[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,V[Ce].width,V[Ce].height,0,fe,Me,V[Ce].data);for(let lt=0;lt<Ve.length;lt++){const $n=Ve[lt].image[Ce].image;Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,0,0,$n.width,$n.height,fe,Me,$n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,Ae,$n.width,$n.height,0,fe,Me,$n.data)}}else{Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,fe,Me,V[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ae,fe,Me,V[Ce]);for(let lt=0;lt<Ve.length;lt++){const Kt=Ve[lt];Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,0,0,fe,Me,Kt.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,lt+1,Ae,fe,Me,Kt.image[Ce])}}}S(C)&&C.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),he.__version=ie.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ht(U,C,Y,ce,ie,he){const ge=r.convert(Y.format,Y.colorSpace),ne=r.convert(Y.type),re=b(Y.internalFormat,ge,ne,Y.normalized,Y.colorSpace),Se=n.get(C),Be=n.get(Y);if(Be.__renderTarget=C,!Se.__hasExternalTextures){const V=Math.max(1,C.width>>he),se=Math.max(1,C.height>>he);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,re,V,se,C.depth,0,ge,ne,null):t.texImage2D(ie,he,re,V,se,0,ge,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ie,Be.__webglTexture,0,me(C)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ie,Be.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(U,C,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){const ce=C.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,he=m(C.stencilBuffer,ie),ge=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ee(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(C),he,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(C),he,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,he,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,U)}else{const ce=C.textures;for(let ie=0;ie<ce.length;ie++){const he=ce[ie],ge=r.convert(he.format,he.colorSpace),ne=r.convert(he.type),re=b(he.internalFormat,ge,ne,he.normalized,he.colorSpace);ee(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(C),re,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(C),re,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,re,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(U,C,Y){const ce=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(C.depthTexture);ie.__renderTarget=C;const he=ce?C.depthTexture.image[0]:C.depthTexture.image;(!ie.__webglTexture||he.width!==C.width||he.height!==C.height)&&(he.width=C.width,he.height=C.height,C.depthTexture.needsUpdate=!0),ce?Q(C.depthTexture,0):j(C.depthTexture,0);const ge=ie.__webglTexture,ne=me(C),re=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Se=C.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===ss)ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,ge,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,ge,0);else if(C.depthTexture.format===qi)ee(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,ge,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(U){const C=n.get(U),Y=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const ce=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ce){const ie=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),C.__depthDisposeCallback=ie}C.__boundDepthTexture=ce}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(Y)for(let ce=0;ce<6;ce++)bt(C.__webglFramebuffer[ce],U,ce);else U.texture.mipmaps.length>0?bt(C.__webglFramebuffer[0],U,0):bt(C.__webglFramebuffer,U,0);else if(Y){C.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ce]),C.__webglDepthbuffer[ce]===void 0)C.__webglDepthbuffer[ce]=i.createRenderbuffer(),qt(C.__webglDepthbuffer[ce],U,!1);else{const ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,he)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),qt(C.__webglDepthbuffer,U,!1);else{const ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(U,C,Y){const ce=n.get(U);C!==void 0&&ht(ce.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&We(U)}function bn(U){const C=U.texture,Y=n.get(U),ce=n.get(C);U.addEventListener("dispose",P),T(U);const ie=U.textures,he=U.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=C.version,a.memory.textures++),he){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let re=0;re<C.mipmaps.length;re++)Y.__webglFramebuffer[ne][re]=i.createFramebuffer()}else Y.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<C.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ne=0,re=ie.length;ne<re;ne++){const Se=n.get(ie[ne]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&ee(U)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<ie.length;ne++){const re=ie[ne];Y.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);const Se=r.convert(re.format,re.colorSpace),Be=r.convert(re.type),V=b(re.internalFormat,Se,Be,re.normalized,re.colorSpace,U.isXRRenderTarget===!0),se=me(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,V,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(Y.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,C);for(let ne=0;ne<6;ne++)if(C.mipmaps.length>0)for(let re=0;re<C.mipmaps.length;re++)ht(Y.__webglFramebuffer[ne][re],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else ht(Y.__webglFramebuffer[ne],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);S(C)?y(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ne=0,re=ie.length;ne<re;ne++){const Se=ie[ne],Be=n.get(Se);let V=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(V=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,Be.__webglTexture),Qe(V,Se),ht(Y.__webglFramebuffer,U,Se,i.COLOR_ATTACHMENT0+ne,V,0),S(Se)&&y(V)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ne=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ce.__webglTexture),Qe(ne,C),C.mipmaps.length>0)for(let re=0;re<C.mipmaps.length;re++)ht(Y.__webglFramebuffer[re],U,C,i.COLOR_ATTACHMENT0,ne,re);else ht(Y.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,ne,0);S(C)?y(ne):C.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&We(U)}function L(U){const C=U.textures;for(let Y=0,ce=C.length;Y<ce;Y++){const ie=C[Y];if(S(ie)&&ie.mipmapsAutoUpdate===!0){const he=A(U),ge=n.get(ie).__webglTexture;t.bindTexture(he,ge),y(he),t.unbindTexture()}}}const $=[];function pe(U){if(U.samples>0){if(ee(U)===!1){const C=U.textures,Y=U.width,ce=U.height;let ie=i.COLOR_BUFFER_BIT;const he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(U),ne=C.length>1;if(ne)for(let Se=0;Se<C.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Se=0;Se<C.length;Se++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Se]);const Be=n.get(C[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,Y,ce,0,0,Y,ce,ie,i.NEAREST),l===!0&&($.length=0,$.push(i.COLOR_ATTACHMENT0+Se),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&$.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Se=0;Se<C.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,ge.__webglColorRenderbuffer[Se]);const Be=n.get(C[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function me(U){return Math.min(s.maxSamples,U.samples)}function ee(U){const C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function xe(U){const C=a.render.frame;u.get(U)!==C&&(u.set(U,C),U.update())}function ve(U,C){const Y=U.colorSpace,ce=U.format,ie=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Y!==zn&&Y!==xs&&(dt.getTransfer(Y)===Tt?(ce!==ri||ie!==An)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",Y)),C}function ye(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=X,this.getTextureUnits=B,this.setTextureUnits=ae,this.setTexture2D=j,this.setTexture2DArray=z,this.setTexture3D=_e,this.setTextureCube=Q,this.rebindTextures=Sn,this.setupRenderTarget=bn,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=ee,this.dispose=F}function u6(i,e){function t(n,s=xs){let r;const a=dt.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Uu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ed)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jf)return i.BYTE;if(n===Qf)return i.SHORT;if(n===Ua)return i.UNSIGNED_SHORT;if(n===Du)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===nd)return i.ALPHA;if(n===id)return i.RGB;if(n===ri)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Ou)return i.RED;if(n===Bu)return i.RED_INTEGER;if(n===Js)return i.RG;if(n===ku)return i.RG_INTEGER;if(n===zu)return i.RGBA_INTEGER;if(n===ko||n===zo||n===Go||n===Ho)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Lc||n===Ic||n===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Uc||n===Fc||n===Oc||n===Bc||n===Ko||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Uc)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return r.COMPRESSED_R11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ko)return r.COMPRESSED_RG11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===Gc||n===Hc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===Jc||n===Zc||n===$c||n===jc||n===Qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eu||n===tu||n===nu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eu)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===iu||n===su||n===Jo||n===ru)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===iu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const h6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f6=`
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

}`;class d6{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Sd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ni({vertexShader:h6,fragmentShader:f6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class p6 extends Qs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null;const M=typeof XRWebGLBinding<"u",p=new d6,g={},x=t.getContextAttributes();let S=null,y=null;const A=[],b=[],m=new Ie;let v=null,T=null;const w=new fn;w.viewport=new mt;const R=new fn;R.viewport=new mt;const P=[w,R],N=new d3;let O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=A[q];return j===void 0&&(j=new zl,A[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=A[q];return j===void 0&&(j=new zl,A[q]=j),j.getGripSpace()},this.getHand=function(q){let j=A[q];return j===void 0&&(j=new zl,A[q]=j),j.getHandSpace()};function H(q){const j=b.indexOf(q.inputSource);if(j===-1)return;const z=A[j];z!==void 0&&(z.update(q.inputSource,q.frame,c||a),z.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let q=0;q<A.length;q++){const j=b[q];j!==null&&(b[q]=null,A[q].disconnect(j))}O=null,F=null,p.reset();for(const q in g)delete g[q];if(e.setRenderTarget(S),d=null,f=null,h=null,s=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),T!==null){const q=T.camera;q.fov=T.fov,q.zoom=T.zoom,q.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,_e=null,Q=null;x.depth&&(Q=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=x.stencil?qi:ss,_e=x.stencil?Fr:Li);const Ne={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new qn(f.textureWidth,f.textureHeight,{format:ri,type:An,depthTexture:new Br(f.textureWidth,f.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,z),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new qn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:An,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(q){for(let j=0;j<q.removed.length;j++){const z=q.removed[j],_e=b.indexOf(z);_e>=0&&(b[_e]=null,A[_e].disconnect(z))}for(let j=0;j<q.added.length;j++){const z=q.added[j];let _e=b.indexOf(z);if(_e===-1){for(let Ne=0;Ne<A.length;Ne++)if(Ne>=b.length){b.push(z),_e=Ne;break}else if(b[Ne]===null){b[Ne]=z,_e=Ne;break}if(_e===-1)break}const Q=A[_e];Q&&Q.connect(z)}}function D(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,z=q.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(z=p.depthFar)),N.near=R.near=w.near=j,N.far=R.far=w.far=z,(O!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,F=N.far),N.layers.mask=q.layers.mask|6,w.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;const _e=q.parent,Q=N.cameras;D(N,_e);for(let Ne=0;Ne<Q.length;Ne++)D(Q[Ne],_e);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&q.isPerspectiveCamera&&(T={camera:q,fov:q.fov,zoom:q.zoom}),X(q,N,_e)};function X(q,j,z){z===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(z.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Or*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(q){return g[q]};let B=null;function ae(q,j){if(u=j.getViewerPose(c||a),_=j,u!==null){const z=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let _e=!1;z.length!==N.cameras.length&&(N.cameras.length=0,_e=!0);for(let De=0;De<z.length;De++){const Qe=z[De];let nt=null;if(d!==null)nt=d.getViewport(Qe);else{const et=h.getViewSubImage(f,Qe);nt=et.viewport,De===0&&(e.setRenderTargetTextures(y,et.colorTexture,et.depthStencilTexture),e.setRenderTarget(y))}let Te=P[De];Te===void 0&&(Te=new fn,Te.layers.enable(De),Te.viewport=new mt,P[De]=Te),Te.matrix.fromArray(Qe.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Qe.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(nt.x,nt.y,nt.width,nt.height),De===0&&(N.matrix.copy(Te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),_e===!0&&N.cameras.push(Te)}const Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();const De=h.getDepthInformation(z[0]);De&&De.isValid&&De.texture&&p.init(De,s.renderState)}if(Q&&Q.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let De=0;De<z.length;De++){const Qe=z[De].camera;if(Qe){let nt=g[Qe];nt||(nt=new Sd,g[Qe]=nt);const Te=h.getCameraImage(Qe);nt.sourceTexture=Te}}}}for(let z=0;z<A.length;z++){const _e=b[z],Q=A[z];_e!==null&&Q!==void 0&&Q.update(_e,j,c||a)}B&&B(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),_=null}const oe=new Dd;oe.setAnimationLoop(ae),this.setAnimationLoop=function(q){B=q},this.dispose=function(){}}}const m6=new it,Xd=new tt;Xd.set(-1,0,0,0,1,0,0,0,1);function g6(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ed(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),M(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Mn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Mn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=e.get(g),S=x.envMap,y=x.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(m6.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=S*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){const x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _6(i,e,t,n){let s={},r={};function a(x,S){const y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,S){let y=s[x.id];y===void 0&&(_(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",p));const A=S.program;n.updateUBOMapping(x,A);const b=e.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){const S=i.createBuffer(),y=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){const S=s[x.id],y=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,m=y.length;b<m;b++){const v=y[b];if(Array.isArray(v))for(let T=0,w=v.length;T<w;T++)u(v[T],b,T,A);else u(v,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,y,A){if(f(x,S,y,A)===!0){const b=x.__offset,m=x.value;if(Array.isArray(m)){let v=0;for(let T=0;T<m.length;T++){const w=m[T],R=M(w,!0);h(w,x.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function h(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function f(x,S,y,A){const b=x.value,m=S+"_"+y;if(Array.isArray(b)){A[m]===void 0&&(A[m]=[]);const v=A[m];let T=!1;for(let w=0;w<b.length;w++)d(b[w],v,w)===!0&&(T=!0);return T}return d(b,A,m)}function d(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{const A=S[y];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function _(x){const S=x.uniforms;let y=0;const A=16;for(let m=0,v=S.length;m<v;m++){const T=Array.isArray(S[m])?S[m]:[S[m]];for(let w=0,R=T.length;w<R;w++){const P=T[w],N=Array.isArray(P.value)?P.value:[P.value],O=Array.isArray(S[m])||Array.isArray(P.value);let F=y;for(let k=0,K=N.length;k<K;k++){const D=N[k],X=M(D,O),B=y%A,ae=B%X.boundary,oe=B+ae;y+=ae,oe!==0&&A-oe<X.storage&&(y+=A-oe),k===0&&(F=y),y+=X.storage}const H=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new H((y-F)/Float32Array.BYTES_PER_ELEMENT),P.__offset=F}}const b=y%A;return b>0&&(y+=A-b),x.__size=y,x.__cache={},this}function M(x,S){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){const S=x.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const v6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gi=null;function x6(){return gi===null&&(gi=new Ka(v6,16,16,Js,ui),gi.name="DFG_LUT",gi.minFilter=Qt,gi.magFilter=Qt,gi.wrapS=Ti,gi.wrapT=Ti,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}class M6{constructor(e={}){const{canvas:t=Lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=An}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=d,p=new Set([zu,ku,Bu]),g=new Set([An,Li,Ua,Fr,Uu,Fu]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,b=null;const m=[],v=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let R=!1,P=null,N=null,O=null,F=null;this._outputColorSpace=Xt;let H=0,k=0,K=null,D=-1,X=null;const B=new mt,ae=new mt;let oe=null;const q=new Fe(0);let j=0,z=t.width,_e=t.height,Q=1,Ne=null,st=null;const De=new mt(0,0,z,_e),Qe=new mt(0,0,z,_e);let nt=!1;const Te=new Ha,et=new Ku;let Ue=!1,yt=!1;const ht=new it,qt=new G,bt=new mt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Sn=!1;function bn(){return K===null?Q:1}let L=n;function $(I,W){return t.getContext(I,W)}let pe,me,ee,xe,ve,ye,U,C,Y,ce,ie,he,ge,ne,re,Se,Be,V,se,fe,Me,Ae,Re;try{const I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nu}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),L===null){const W="webgl2";if(L=$(W,I),L===null)throw $(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(I){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),$e("WebGLRenderer: "+I.message),I}function Je(){pe=new b4(L),pe.init(),Me=new u6(L,pe),me=new f4(L,pe,e,Me),ee=new l6(L,pe),me.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),N=L.createFramebuffer(),O=L.createFramebuffer(),F=L.createFramebuffer(),xe=new T4(L),ve=new K5,ye=new c6(L,pe,ee,ve,me,Me,xe),U=new S4(w),C=new w3(L),Ae=new u4(L,C),Y=new w4(L,C,xe,Ae),ce=new R4(L,Y,C,Ae,xe),V=new A4(L,me,ye),re=new d4(ve),ie=new Y5(w,U,pe,me,Ae,re),he=new g6(w,ve),ge=new Z5,ne=new n6(pe),Be=new c4(w,U,ee,ce,_,l),Se=new o6(w,ce,me),Re=new _6(L,xe,me,ee),se=new h4(L,pe,xe),fe=new E4(L,pe,xe),xe.programs=ie.programs,w.capabilities=me,w.extensions=pe,w.properties=ve,w.renderLists=ge,w.shadowMap=Se,w.state=ee,w.info=xe}M!==An&&(T=new P4(M,t.width,t.height,o,s,r));const de=new p6(w,L);this.xr=de,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const I=pe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=pe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(I){I===void 0||I===Q||(Q=I,this.setSize(z,_e,!1))},this.getSize=function(I){return I.set(z,_e)},this.setSize=function(I,W,te=!0){if(de.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}z=I,_e=W,t.width=Math.floor(I*Q),t.height=Math.floor(W*Q),te===!0&&(t.style.width=I+"px",t.style.height=W+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(z*Q,_e*Q).floor()},this.setDrawingBufferSize=function(I,W,te){z=I,_e=W,Q=te,t.width=Math.floor(I*te),t.height=Math.floor(W*te),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,I,W)},this.setEffects=function(I){if(M===An){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let W=0;W<I.length;W++)if(I[W].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(B)},this.getViewport=function(I){return I.copy(De)},this.setViewport=function(I,W,te,J){I.isVector4?De.set(I.x,I.y,I.z,I.w):De.set(I,W,te,J),ee.viewport(B.copy(De).multiplyScalar(bn()).round())},this.getScissor=function(I){return I.copy(Qe)},this.setScissor=function(I,W,te,J){I.isVector4?Qe.set(I.x,I.y,I.z,I.w):Qe.set(I,W,te,J),ee.scissor(ae.copy(Qe).multiplyScalar(bn()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(I){ee.setScissorTest(nt=I)},this.setOpaqueSort=function(I){Ne=I},this.setTransparentSort=function(I){st=I},this.getClearColor=function(I){return I.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,te=!0){let J=0;if(I){let Z=!1;if(K!==null){const we=K.texture.format;Z=p.has(we)}if(Z){const we=K.texture.type,ke=g.has(we),Ee=Be.getClearColor(),Le=Be.getClearAlpha(),Ke=Ee.r,Ze=Ee.g,pt=Ee.b;ke?(x[0]=Ke,x[1]=Ze,x[2]=pt,x[3]=Le,L.clearBufferuiv(L.COLOR,0,x)):(S[0]=Ke,S[1]=Ze,S[2]=pt,S[3]=Le,L.clearBufferiv(L.COLOR,0,S))}else J|=L.COLOR_BUFFER_BIT}W&&(J|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),P=I},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),T!==null&&T.dispose(),Be.dispose(),ge.dispose(),ne.dispose(),ye.dispose(),ve.dispose(),U.dispose(),ce.dispose(),Y.dispose(),Ae.dispose(),Re.dispose(),ie.dispose(),de.dispose(),de.removeEventListener("sessionstart",Eh),de.removeEventListener("sessionend",Th),Ps.stop()};function rt(I){I.preventDefault(),$o("WebGLRenderer: Context Lost."),R=!0}function Ve(){$o("WebGLRenderer: Context Restored."),R=!1;const I=xe.autoReset,W=Se.enabled,te=Se.autoUpdate,J=Se.needsUpdate,Z=Se.type;Je(),xe.autoReset=I,Se.enabled=W,Se.autoUpdate=te,Se.needsUpdate=J,Se.type=Z}function Ce(I){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function lt(I){const W=I.target;W.removeEventListener("dispose",lt),Kt(W)}function Kt(I){$n(I),ve.remove(I)}function $n(I){const W=ve.get(I).programs;W!==void 0&&(W.forEach(function(te){ie.releaseProgram(te)}),(I.isShaderMaterial||I.isNodeMaterial)&&ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,te,J,Z,we){W===null&&(W=We);const ke=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ee=L1(I,W,te,J,Z);ee.setMaterial(J,ke);let Le=te.index,Ke=1;if(J.wireframe===!0){if(Le=Y.getWireframeAttribute(te),Le===void 0)return;Ke=2}const Ze=te.drawRange,pt=te.attributes.position;let Ge=Ze.start*Ke,ft=(Ze.start+Ze.count)*Ke;we!==null&&(Ge=Math.max(Ge,we.start*Ke),ft=Math.min(ft,(we.start+we.count)*Ke)),Le!==null?(Ge=Math.max(Ge,0),ft=Math.min(ft,Le.count)):pt!=null&&(Ge=Math.max(Ge,0),ft=Math.min(ft,pt.count));const Wt=ft-Ge;if(Wt<0||Wt===1/0)return;Ae.setup(Z,J,Ee,te,Le);let Nt,Lt=se;if(Le!==null&&(Nt=C.get(Le),Lt=fe,Lt.setIndex(Nt)),Z.isMesh)J.wireframe===!0?(ee.setLineWidth(J.wireframeLinewidth*bn()),Lt.setMode(L.LINES)):Lt.setMode(L.TRIANGLES);else if(Z.isLine){let ln=J.linewidth;ln===void 0&&(ln=1),ee.setLineWidth(ln*bn()),Z.isLineSegments?Lt.setMode(L.LINES):Z.isLineLoop?Lt.setMode(L.LINE_LOOP):Lt.setMode(L.LINE_STRIP)}else Z.isPoints?Lt.setMode(L.POINTS):Z.isSprite&&Lt.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const ln=Z._multiDrawStarts,ze=Z._multiDrawCounts,pn=Z._multiDrawCount,St=Le?C.get(Le).bytesPerElement:1,Ls=ve.get(J).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)Ls.setValue(L,"_gl_DrawID",cn),Lt.render(ln[cn]/St,ze[cn])}else if(Z.isInstancedMesh)Lt.renderInstances(Ge,Wt,Z.count);else if(te.isInstancedBufferGeometry){const ln=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ze=Math.min(te.instanceCount,ln);Lt.renderInstances(Ge,Wt,ze)}else Lt.render(Ge,Wt)};function wh(I,W,te,J){P!==null&&I.isNodeMaterial&&P.setObject(J,I),Ue===!0&&re.setState(I,te,!1),I.transparent===!0&&I.side===vn&&I.forceSinglePass===!1?(I.side=Mn,I.needsUpdate=!0,Zr(I,W,J),I.side=Es,I.needsUpdate=!0,Zr(I,W,J),I.side=vn):Zr(I,W,J)}this.compile=function(I,W,te=null){te===null&&(te=I),P!==null&&P.renderStart(I,W,te),b=ne.get(te),b.init(W),v.push(b),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),I!==te&&I.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),yt=this.localClippingEnabled,Ue=re.init(this.clippingPlanes,yt),Ue===!0&&re.setGlobalState(this.clippingPlanes,W),P!==null&&Se.render(b.state.shadowsArray,te,W);const J=new Set;return I.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const we=Z.material;if(we)if(Array.isArray(we))for(let ke=0;ke<we.length;ke++){const Ee=we[ke];wh(Ee,te,W,Z),J.add(Ee)}else wh(we,te,W,Z),J.add(we)}),b=v.pop(),P!==null&&P.renderEnd(),J},this.compileAsync=function(I,W,te=null){const J=this.compile(I,W,te);return new Promise(Z=>{function we(){if(J.forEach(function(ke){const Le=ve.get(ke).currentProgram;(Le===void 0||Le.isReady())&&J.delete(ke)}),J.size===0){Z(I);return}setTimeout(we,10)}pe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Al=null;function C1(I){Al&&Al(I)}function Eh(){Ps.stop()}function Th(){Ps.start()}const Ps=new Dd;Ps.setAnimationLoop(C1),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(I){Al=I,de.setAnimationLoop(I),I===null?Ps.stop():Ps.start()},de.addEventListener("sessionstart",Eh),de.addEventListener("sessionend",Th),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(I,W);const te=de.enabled===!0&&de.isPresenting===!0,J=T!==null&&(K===null||te)&&T.begin(w,K);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(W),W=de.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,W,K),b=ne.get(I,v.length),b.init(W),b.state.textureUnits=ye.getTextureUnits(),v.push(b),ht.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?et.setFromArrayCamera(W):Te.setFromProjectionMatrix(ht,ai,W.reversedDepth),yt=this.localClippingEnabled,Ue=re.init(this.clippingPlanes,yt),A=ge.get(I,m.length),A.init(),m.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const ke=w.xr.getDepthSensingMesh();ke!==null&&Rl(ke,W,-1/0,w.sortObjects)}Rl(I,W,0,w.sortObjects),A.finish(),P!==null&&P.updateLights(b.state.lightsArray),w.sortObjects===!0&&A.sort(Ne,st),Sn=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Sn&&Be.addToRenderList(A,I),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&re.beginShadows();const Z=b.state.shadowsArray;if(Se.render(Z,I,W),Ue===!0&&re.endShadows(),(J&&T.hasRenderPass())===!1){const ke=A.opaque,Ee=A.transmissive;if(b.setupLights(),W.isArrayCamera){const Le=W.cameras;if(Ee.length>0)for(let Ke=0,Ze=Le.length;Ke<Ze;Ke++){const pt=Le[Ke];Rh(ke,Ee,I,pt)}Sn&&Be.render(I);for(let Ke=0,Ze=Le.length;Ke<Ze;Ke++){const pt=Le[Ke];Ah(A,I,pt,pt.viewport)}}else Ee.length>0&&Rh(ke,Ee,I,W),Sn&&Be.render(I),Ah(A,I,W)}K!==null&&k===0&&(ye.updateMultisampleRenderTarget(K),ye.updateRenderTargetMipmap(K)),J&&T.end(w),I.isScene===!0&&I.onAfterRender(w,I,W),Ae.resetDefaultState(),D=-1,X=null,v.pop(),v.length>0?(b=v[v.length-1],ye.setTextureUnits(b.state.textureUnits),Ue===!0&&re.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,P!==null&&P.renderEnd()};function Rl(I,W,te,J){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)te=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){const ke=W.isArrayCamera?et:Te;if(!I.frustumCulled||I.intersectsFrustum(ke)){J&&bt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ht);const Ee=ce.update(I),Le=I.material;Le.visible&&A.push(I,Ee,Le,te,bt.z,null,W)}}else if(I.isMesh||I.isLine||I.isPoints){const ke=W.isArrayCamera?et:Te;if(!I.frustumCulled||I.intersectsFrustum(ke)){const Ee=ce.update(I),Le=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),bt.copy(I.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),bt.copy(Ee.boundingSphere.center)),bt.applyMatrix4(I.matrixWorld).applyMatrix4(ht)),Array.isArray(Le)){const Ke=Ee.groups;for(let Ze=0,pt=Ke.length;Ze<pt;Ze++){const Ge=Ke[Ze],ft=Le[Ge.materialIndex];ft&&ft.visible&&A.push(I,Ee,ft,te,bt.z,Ge,W)}}else Le.visible&&A.push(I,Ee,Le,te,bt.z,null,W)}}}const we=I.children;for(let ke=0,Ee=we.length;ke<Ee;ke++)Rl(we[ke],W,te,J)}function Ah(I,W,te,J){const{opaque:Z,transmissive:we,transparent:ke}=I;b.setupLightsView(te),Ue===!0&&re.setGlobalState(w.clippingPlanes,te),J&&ee.viewport(B.copy(J)),Z.length>0&&$a(Z,W,te),we.length>0&&$a(we,W,te),ke.length>0&&$a(ke,W,te),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function Rh(I,W,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){const Ge=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new qn(1,1,{generateMipmaps:!0,type:Ge?ui:An,minFilter:Pi,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const we=b.state.transmissionRenderTarget[J.id],ke=J.viewport||B;we.setSize(ke.z*w.transmissionResolutionScale,ke.w*w.transmissionResolutionScale);const Ee=w.getRenderTarget(),Le=w.getActiveCubeFace(),Ke=w.getActiveMipmapLevel();w.setRenderTarget(we),w.getClearColor(q),j=w.getClearAlpha(),j<1&&w.setClearColor(16777215,.5),w.clear(),Sn&&Be.render(te);const Ze=w.toneMapping;w.toneMapping=es;const pt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),Ue===!0&&re.setGlobalState(w.clippingPlanes,J),$a(I,te,J),ye.updateMultisampleRenderTarget(we),ye.updateRenderTargetMipmap(we),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ft=0,Wt=W.length;ft<Wt;ft++){const Nt=W[ft],{object:Lt,geometry:ln,material:ze,group:pn}=Nt;if(ze.side===vn&&Lt.layers.test(J.layers)){const St=ze.side;ze.side=Mn,ze.needsUpdate=!0,Ch(Lt,te,J,ln,ze,pn),ze.side=St,ze.needsUpdate=!0,Ge=!0}}Ge===!0&&(ye.updateMultisampleRenderTarget(we),ye.updateRenderTargetMipmap(we))}w.setRenderTarget(Ee,Le,Ke),w.setClearColor(q,j),pt!==void 0&&(J.viewport=pt),w.toneMapping=Ze}function $a(I,W,te){const J=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,we=I.length;Z<we;Z++){const ke=I[Z],{object:Ee,geometry:Le,group:Ke}=ke;let Ze=ke.material;Ze.allowOverride===!0&&J!==null&&(Ze=J),Ee.layers.test(te.layers)&&Ch(Ee,W,te,Le,Ze,Ke)}}function Ch(I,W,te,J,Z,we){P!==null&&Z.isNodeMaterial&&P.setObject(I,Z),I.onBeforeRender(w,W,te,J,Z,we),I.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Z.onBeforeRender(w,W,te,J,I,we),Z.transparent===!0&&Z.side===vn&&Z.forceSinglePass===!1?(Z.side=Mn,Z.needsUpdate=!0,w.renderBufferDirect(te,W,J,Z,I,we),Z.side=Es,Z.needsUpdate=!0,w.renderBufferDirect(te,W,J,Z,I,we),Z.side=vn):w.renderBufferDirect(te,W,J,Z,I,we),I.onAfterRender(w,W,te,J,Z,we)}function Ph(I){let W=0;for(const te of I)te.texture!==null&&W++;return W}function Zr(I,W,te){W.isScene!==!0&&(W=We);const J=ve.get(I),Z=b.state.lights,we=b.state.shadowsArray,ke=Z.state.version,Ee=ie.getParameters(I,Z.state,we,W,te,b.state.lightProbeGridArray),Le=ie.getProgramCacheKey(Ee);let Ke=J.programs;J.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;const Ze=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;J.envMap=U.get(I.envMap||J.environment,Ze),J.envMapRotation=J.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Ke===void 0&&(I.addEventListener("dispose",lt),Ke=new Map,J.programs=Ke,J.programVariants=new Map);let pt=Ke.get(Le);if(pt!==void 0){if(J.currentProgram===pt&&J.lightsStateVersion===ke)return Ih(I,Ee),pt}else Ee.uniforms=ie.getUniforms(I),P!==null&&I.isNodeMaterial&&P.build(I,te,Ee),I.onBeforeCompile(Ee,w),pt=ie.acquireProgram(Ee,Le),Ke.set(Le,pt),J.uniforms=Ee.uniforms;const Ge=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ge.clippingPlanes=re.uniform),Ih(I,Ee),J.needsLights=N1(I),J.lightsStateVersion=ke,J.needsLights&&(Ge.ambientLightColor.value=Z.state.ambient,Ge.sunLights.value=Z.state.sun,Ge.sunLightShadows.value=Z.state.sunShadow,Ge.directionalLights.value=Z.state.directional,Ge.directionalLightShadows.value=Z.state.directionalShadow,Ge.spotLights.value=Z.state.spot,Ge.spotLightShadows.value=Z.state.spotShadow,Ge.rectAreaLights.value=Z.state.rectArea,Ge.ltc_1.value=Z.state.rectAreaLTC1,Ge.ltc_2.value=Z.state.rectAreaLTC2,Ge.pointLights.value=Z.state.point,Ge.pointLightShadows.value=Z.state.pointShadow,Ge.hemisphereLights.value=Z.state.hemi,Ge.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ge.sunShadowCascade.value=Z.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Z.state.spotLightMatrix,Ge.spotLightMap.value=Z.state.spotLightMap,Ge.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.numLightProbeGrids=Ph(b.state.lightProbeGridArray),J.currentProgram=pt,J.uniformsList=null,pt}function P1(I,W,te,J,Z){const we=ve.get(I),ke=we.currentProgram.id+","+J+","+Z;let Ee=we.programVariants.get(ke);return Ee===void 0?(Ee=Zr(I,W,te),we.programVariants.set(ke,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=J,we.toneMapping=Z),Ee}function Lh(I){if(I.uniformsList===null){const W=I.currentProgram.getUniforms();I.uniformsList=Vo.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Ih(I,W){const te=ve.get(I);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.batchingColor=W.batchingColor,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.instancingMorph=W.instancingMorph,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}function L1(I,W,te,J,Z){W.isScene!==!0&&(W=We),ye.resetTextureUnits();const we=W.fog,ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Ee=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:dt.workingColorSpace,Le=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ke=U.get(J.envMap||ke,Le),Ze=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pt=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ge=!!te.morphAttributes.position,ft=!!te.morphAttributes.normal,Wt=!!te.morphAttributes.color;let Nt=es;J.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Nt=w.toneMapping);const Lt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ln=Lt!==void 0?Lt.length:0,ze=ve.get(J),pn=b.state.lights;if(Ue===!0&&(yt===!0||I!==X)){const Bt=I===X&&J.id===D;re.setState(J,I,Bt)}let St=!1,Ls=!1;J.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==pn.state.version||Z.isBatchedMesh&&ze.batching===!1||!Z.isBatchedMesh&&ze.batching===!0||Z.isBatchedMesh&&ze.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&ze.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&ze.instancing===!1||!Z.isInstancedMesh&&ze.instancing===!0||Z.isSkinnedMesh&&ze.skinning===!1||!Z.isSkinnedMesh&&ze.skinning===!0||Z.isInstancedMesh&&ze.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&ze.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&ze.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&ze.instancingMorph===!1&&Z.morphTexture!==null||ze.envMap!==Ke||J.fog===!0&&ze.fog!==we||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==re.numPlanes||ze.numIntersection!==re.numIntersection)||ze.vertexAlphas!==Ze||ze.vertexTangents!==pt||ze.morphTargets!==Ge||ze.morphNormals!==ft||ze.morphColors!==Wt||ze.morphTargetsCount!==ln||ze.numLightProbeGrids!==Ph(b.state.lightProbeGridArray)?St=!0:(ze.outputColorSpace!==Ee||ze.toneMapping!==Nt)&&(Ls=!0):(St=!0,ze.__version=J.version);let cn=ze.currentProgram;(St===!0||Ls===!0)&&(cn=Ls===!0?P1(J,W,Z,Ee,Nt):Zr(J,W,Z),P&&J.isNodeMaterial&&P.onUpdateProgram(J,cn,ze));let ja=!1,os=!1,Is=!1;const xt=cn.getUniforms(),sn=ze.uniforms;if(ee.useProgram(cn.program)&&(ja=!0,os=!0,Is=!0),J.id!==D&&(D=J.id,os=!0),ja||X!==I){ee.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),xt.setValue(L,"projectionMatrix",I.projectionMatrix),xt.setValue(L,"viewMatrix",I.matrixWorldInverse);const $t=xt.map.cameraPosition;$t!==void 0&&$t.setValue(L,qt.setFromMatrixPosition(I.matrixWorld)),me.logarithmicDepthBuffer&&xt.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&xt.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),X!==I&&(X=I,os=!0,Is=!0)}if(ze.needsLights&&(pn.state.sunShadowMap.length>0&&xt.setValue(L,"sunShadowMap",pn.state.sunShadowMap,ye),pn.state.directionalShadowMap.length>0&&xt.setValue(L,"directionalShadowMap",pn.state.directionalShadowMap,ye),pn.state.spotShadowMap.length>0&&xt.setValue(L,"spotShadowMap",pn.state.spotShadowMap,ye),pn.state.pointShadowMap.length>0&&xt.setValue(L,"pointShadowMap",pn.state.pointShadowMap,ye)),Z.isSkinnedMesh){xt.setOptional(L,Z,"bindMatrix"),xt.setOptional(L,Z,"bindMatrixInverse");const Bt=Z.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),xt.setValue(L,"boneTexture",Bt.boneTexture,ye))}Z.isBatchedMesh&&(xt.setOptional(L,Z,"batchingTexture"),xt.setValue(L,"batchingTexture",Z._matricesTexture,ye),xt.setOptional(L,Z,"batchingIdTexture"),xt.setValue(L,"batchingIdTexture",Z._indirectTexture,ye),xt.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xt.setValue(L,"batchingColorTexture",Z._colorsTexture,ye));const jn=te.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&V.update(Z,te,cn),(os||ze.receiveShadow!==Z.receiveShadow)&&(ze.receiveShadow=Z.receiveShadow,xt.setValue(L,"receiveShadow",Z.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(sn.envMapIntensity.value=W.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=x6()),os){if(xt.setValue(L,"toneMappingExposure",w.toneMappingExposure),ze.needsLights&&I1(sn,Is),we&&J.fog===!0&&he.refreshFogUniforms(sn,we),he.refreshMaterialUniforms(sn,J,Q,_e,b.state.transmissionRenderTarget[I.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Bt=y;let $t=0;for(const di of b.state.lightProbeGridArray)di.texture!==null&&(Bt.textures[$t]=di.texture,Bt.min[$t]=di.boundingBox.min,Bt.max[$t]=di.boundingBox.max,Bt.resolution[$t]=di.resolution,Bt.intensity[$t]=di.intensity,$t++);for(const di in Bt)Bt[di].length=$t;sn.probesSH.value=Bt.textures,sn.probesMin.value=Bt.min,sn.probesMax.value=Bt.max,sn.probesResolution.value=Bt.resolution,sn.probesIntensity.value=Bt.intensity}Vo.upload(L,Lh(ze),sn,ye)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Vo.upload(L,Lh(ze),sn,ye),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&xt.setValue(L,"center",Z.center),xt.setValue(L,"modelViewMatrix",Z.modelViewMatrix),xt.setValue(L,"normalMatrix",Z.normalMatrix),xt.setValue(L,"modelMatrix",Z.matrixWorld),J.uniformsGroups!==void 0){const Bt=J.uniformsGroups;for(let $t=0,di=Bt.length;$t<di;$t++){const Dh=Bt[$t];Re.update(Dh,cn),Re.bind(Dh,cn)}}return cn}function I1(I,W){I.ambientLightColor.needsUpdate=W,I.sunLights.needsUpdate=W,I.sunLightShadows.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function N1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(I,W,te){const J=ve.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ve.get(I.texture).__webglTexture=W,ve.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){const te=ve.get(I);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,te=0){K=I,H=W,k=te;let J=null,Z=!1,we=!1;if(I){const Ee=ve.get(I);if(Ee.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(L.FRAMEBUFFER,Ee.__webglFramebuffer),B.copy(I.viewport),ae.copy(I.scissor),oe=I.scissorTest,ee.viewport(B),ee.scissor(ae),ee.setScissorTest(oe),D=-1;return}else if(Ee.__webglFramebuffer===void 0)ye.setupRenderTarget(I);else if(Ee.__hasExternalTextures)ye.rebindTextures(I,ve.get(I.texture).__webglTexture,ve.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ze=I.depthTexture;if(Ee.__boundDepthTexture!==Ze){if(Ze!==null&&ve.has(Ze)&&(I.width!==Ze.image.width||I.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(I)}}const Le=I.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);const Ke=ve.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ke[W])?J=Ke[W][te]:J=Ke[W],Z=!0):I.samples>0&&ye.useMultisampledRTT(I)===!1?J=ve.get(I).__webglMultisampledFramebuffer:Array.isArray(Ke)?J=Ke[te]:J=Ke,B.copy(I.viewport),ae.copy(I.scissor),oe=I.scissorTest}else B.copy(De).multiplyScalar(Q).round(),ae.copy(Qe).multiplyScalar(Q).round(),oe=nt;if(te!==0&&(J=N),ee.bindFramebuffer(L.FRAMEBUFFER,J)&&ee.drawBuffers(I,J),ee.viewport(B),ee.scissor(ae),ee.setScissorTest(oe),Z){const Ee=ve.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee.__webglTexture,te)}else if(we){const Ee=W;for(let Le=0;Le<I.textures.length;Le++){const Ke=ve.get(I.textures[Le]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Le,Ke.__webglTexture,te,Ee)}}else if(I!==null&&te!==0){const Ee=ve.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,te)}D=-1};function Nh(I){const W=ve.get(I);return(W.__readFormat!==I.format||W.__readType!==I.type)&&(W.__readFormat=I.format,W.__readType=I.type,W.__formatReadable=me.textureFormatReadable(I.format),W.__typeReadable=me.textureTypeReadable(I.type)),W}this.readRenderTargetPixels=function(I,W,te,J,Z,we,ke,Ee=0){if(!(I&&I.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ve.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ke!==void 0&&(Le=Le[ke]),Array.isArray(Le)&&(Le=Le[0]),Le){const Ke=ee.getBoundFramebuffer(L.READ_FRAMEBUFFER);ee.bindFramebuffer(L.READ_FRAMEBUFFER,Le);try{const Ze=I.textures[Ee],pt=Ze.format,Ge=Ze.type;I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee);const ft=Nh(Ze);if(ft.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-J&&te>=0&&te<=I.height-Z&&L.readPixels(W,te,J,Z,Me.convert(pt),Me.convert(Ge),we)}finally{ee.bindFramebuffer(L.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(I,W,te,J,Z,we,ke,Ee=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ve.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ke!==void 0&&(Le=Le[ke]),Array.isArray(Le)&&(Le=Le[0]),Le)if(W>=0&&W<=I.width-J&&te>=0&&te<=I.height-Z){const Ke=ee.getBoundFramebuffer(L.READ_FRAMEBUFFER);ee.bindFramebuffer(L.READ_FRAMEBUFFER,Le);const Ze=I.textures[Ee],pt=Ze.format,Ge=Ze.type;I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee);const ft=Nh(Ze);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.bufferData(L.PIXEL_PACK_BUFFER,we.byteLength,L.STREAM_READ),L.readPixels(W,te,J,Z,Me.convert(pt),Me.convert(Ge),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ee.bindFramebuffer(L.READ_FRAMEBUFFER,Ke);const Nt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ip(L,Nt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Wt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,we),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Wt),L.deleteSync(Nt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,te=0){const J=Math.pow(2,-te),Z=Math.floor(I.image.width*J),we=Math.floor(I.image.height*J),ke=W!==null?W.x:0,Ee=W!==null?W.y:0;ye.setTexture2D(I,0),ee.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,te,0,0,ke,Ee,Z,we),ee.unbindTexture()},this.copyTextureToTexture=function(I,W,te=null,J=null,Z=0,we=0){let ke,Ee,Le,Ke,Ze,pt,Ge,ft,Wt;const Nt=I.isCompressedTexture?I.mipmaps[we]:I.image;if(te!==null)ke=te.max.x-te.min.x,Ee=te.max.y-te.min.y,Le=te.isBox3?te.max.z-te.min.z:1,Ke=te.min.x,Ze=te.min.y,pt=te.isBox3?te.min.z:0;else{const xt=Math.pow(2,-Z);ke=Math.floor(I.width*xt),Ee=Math.floor(I.height*xt),I.isDataArrayTexture?Le=Nt.depth:I.isData3DTexture?Le=Math.floor(Nt.depth*xt):Le=1,Ke=0,Ze=0,pt=0}J!==null?(Ge=J.x,ft=J.y,Wt=J.z):(Ge=0,ft=0,Wt=0);const Lt=Me.convert(W.format),ln=Me.convert(W.type);let ze;W.isData3DTexture?(ye.setTexture3D(W,0),ze=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ye.setTexture2DArray(W,0),ze=L.TEXTURE_2D_ARRAY):(ye.setTexture2D(W,0),ze=L.TEXTURE_2D),ee.activeTexture(L.TEXTURE0),ee.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),ee.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ee.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);const pn=ee.getParameter(L.UNPACK_ROW_LENGTH),St=ee.getParameter(L.UNPACK_IMAGE_HEIGHT),Ls=ee.getParameter(L.UNPACK_SKIP_PIXELS),cn=ee.getParameter(L.UNPACK_SKIP_ROWS),ja=ee.getParameter(L.UNPACK_SKIP_IMAGES);ee.pixelStorei(L.UNPACK_ROW_LENGTH,Nt.width),ee.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Nt.height),ee.pixelStorei(L.UNPACK_SKIP_PIXELS,Ke),ee.pixelStorei(L.UNPACK_SKIP_ROWS,Ze),ee.pixelStorei(L.UNPACK_SKIP_IMAGES,pt);const os=I.isDataArrayTexture||I.isData3DTexture,Is=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){const xt=ve.get(I),sn=ve.get(W),jn=ve.get(xt.__renderTarget),Bt=ve.get(sn.__renderTarget);ee.bindFramebuffer(L.READ_FRAMEBUFFER,jn.__webglFramebuffer),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let $t=0;$t<Le;$t++)os&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(I).__webglTexture,Z,pt+$t),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(W).__webglTexture,we,Wt+$t)),L.blitFramebuffer(Ke,Ze,Ke+ke,Ze+Ee,Ge,ft,Ge+ke,ft+Ee,L.DEPTH_BUFFER_BIT,L.NEAREST);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||I.isRenderTargetTexture||ve.has(I)){const xt=ve.get(I),sn=ve.get(W);ee.bindFramebuffer(L.READ_FRAMEBUFFER,O),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,F);for(let jn=0;jn<Le;jn++)os?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.__webglTexture,Z,pt+jn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,Z),Is?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,sn.__webglTexture,we,Wt+jn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,sn.__webglTexture,we),Z!==0?L.blitFramebuffer(Ke,Ze,Ke+ke,Ze+Ee,Ge,ft,Ge+ke,ft+Ee,L.COLOR_BUFFER_BIT,L.NEAREST):Is?L.copyTexSubImage3D(ze,we,Ge,ft,Wt+jn,Ke,Ze,ke,Ee):L.copyTexSubImage2D(ze,we,Ge,ft,Ke,Ze,ke,Ee);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Is?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(ze,we,Ge,ft,Wt,ke,Ee,Le,Lt,ln,Nt.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(ze,we,Ge,ft,Wt,Nt.width,Nt.height,Le,Lt,Nt.data):L.texSubImage3D(ze,we,Ge,ft,Wt,ke,Ee,Le,Lt,ln,Nt):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,we,Ge,ft,ke,Ee,Lt,ln,Nt.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,we,Ge,ft,Nt.width,Nt.height,Lt,Nt.data):L.texSubImage2D(L.TEXTURE_2D,we,Ge,ft,ke,Ee,Lt,ln,Nt);ee.pixelStorei(L.UNPACK_ROW_LENGTH,pn),ee.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St),ee.pixelStorei(L.UNPACK_SKIP_PIXELS,Ls),ee.pixelStorei(L.UNPACK_SKIP_ROWS,cn),ee.pixelStorei(L.UNPACK_SKIP_IMAGES,ja),we===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&L.generateMipmap(ze),ee.unbindTexture()},this.initRenderTarget=function(I){ve.get(I).__webglFramebuffer===void 0&&ye.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ye.setTextureCube(I,0):I.isData3DTexture?ye.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ye.setTexture2DArray(I,0):ye.setTexture2D(I,0),ee.unbindTexture()},this.resetState=function(){H=0,k=0,K=null,ee.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function tr(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in h.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(h.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in h.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(h.morphAttributes[_]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=h.index.count;else if(h.attributes.position!==void 0)_=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let _=0;_<d.count;++_)h.push(d.getX(_)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=uf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let M=0;M<a[u].length;++M)d.push(a[u][M][f]);const _=uf(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function uf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=u.isInterleavedBufferAttribute?Rn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new yn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let _=0;_<t;_++){const M=u.getComponent(f,_);o.setComponent(f+h,_,M)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const y6=new Float64Array(1);new Int32Array(y6.buffer);function hf(i,e){if(e===Mp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===au||e===sd){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===au)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const lh=["সুরমা নদী","মালনীছড়া চা বাগান","জৈন্তাপুর","জৈন্তাপুর বাজার","জাফলং","বিছানাকান্দি",...Di.map(i=>i.bn)],ch=[{label:"Keane Bridge · সুরমা",x:-10,d:12,story:"Red steel crosses the Surma at Keane Bridge. Beside it stands the riverside clock tower of Ali Amjad. Look up at the dial to check the time.",action:"Sketch the bridge",flag:"bridge"},{label:"Malnicherra · চা বাগান",x:ue(402)-12,d:402,story:"Pick the tender tip with two young leaves. Anila will brew a cup of garden tea for you.",action:"Pick two leaves and a bud",flag:"leaves"},{label:"Jaflong · পিয়াইন নদী",x:ue(1470)-11,d:1461,story:"The Piyain runs down from the Khasi Hills. Watch the boats drift past the smooth stones on its banks.",action:"Record a river memory",flag:"piyain"},...Di.map(i=>({...i,label:i.name+" · "+i.bn,x:ue(i.d)-9}))];function S6(i,e){const o=[];let l=new _t;const c=new Map;function u(m){l=new _t,l.position.set(ue(m),Ye(m),-m),i.add(l),o.push({group:l,d:m})}function h(m,v,T,w,R,P=0,N=0,O=0){m.index&&(m=m.toNonIndexed()),m.rotateX(P),m.rotateY(N),m.rotateZ(O),m.translate(T,w,R),c.has(v)||c.set(v,[]),c.get(v).push(m)}function f(m,v,T,w,R,P,N,O=0){h(new kt(R,P,N),m,v,T,w,0,0,O)}function d(){for(const[m,v]of c){const T=new Oe(tr(v),new Et({color:m,map:[9735296,5791064,12958631,7500910].includes(m)?e:null,bumpMap:[16052959,15262936,12371140,16775399].includes(m)?e:null,bumpScale:.035,roughness:.63}));T.castShadow=T.receiveShadow=!0,l.add(T)}c.clear()}function _(m,v,T,w,R,P,N=0){const O=document.createElement("canvas");O.width=768,O.height=176;const F=O.getContext("2d");F.fillStyle="#075548",F.fillRect(0,0,768,176),F.strokeStyle=F.fillStyle="#fff4cc",F.lineWidth=6,F.strokeRect(9,9,750,158),F.textAlign="center",F.font="700 78px Sylhet, sans-serif",F.fillText(m,384,115,700);const H=new Ja(O);H.colorSpace=Xt;const k=new Oe(new jt(R,P),new It({map:H}));l.add(k),k.position.set(v,T,w),k.rotation.y=N}for(let m=0;m<Ot.length;m++)u(Ot[m]-21),_(lh[m],5.8,3.12,0,4,.89);u(0),f(2041639,-35,3.36,-22,46,.53,5.7);for(let m=0;m<3;m++){const v=-19.5-m*15;f(8811617,v+6.8,-.8,-22,1.55,8.32,6);for(const T of[-24.55,-19.45]){f(12072481,v,3.74,T,15,.43,.31),f(12072481,v,8.46,T,9,.35,.32),f(12072481,v,4.7,T,15,.13,.15);for(const w of[-1,1])f(12072481,v+w*6,6.1,T,5.62,.32,.31,-w*1.01);for(let w=-1;w<=1;w++)f(12072481,v+3*w,6.1,T,5.4,.17,.2,w===0?1.01:-1.01),f(12072481,v+3*w+1.5,6.1,T,.18,4.7,.21)}for(let T=-4;T<=4;T+=2)f(12072481,v+T,8.49,-22,.24,.2,5.32)}const M=-10.4,p=-17;f(9518633,M,3.49,p,2.5,7,2.5);for(const m of[-1.18,1.18])for(const v of[-1.18,1.18])f(16769953,M+m,3.68,p+v,.16,7.35,.16);for(const m of[.28,.67,5.29,5.56,7.47,10.49,10.86])f(16769953,M,m,p,2.91,.22,2.91);f(9384480,M,8.64,p,2.55,3.79,2.55),h(new rs(2.17,2.64,4),4274996,M,12.23,p,0,Math.PI/4),f(16769953,M,13.7,p,.06,1.1,.06);for(let m=0;m<4;m++){const v=m*Math.PI/2;for(const T of[-.67,0,.67])f(2041639,M+1.26*Math.sin(v)+T*Math.cos(v),3.55,p+1.26*Math.cos(v)-T*Math.sin(v),m%2?.04:.37,2.56,m%2?.37:.04)}En.push([M,-p,1.43,1.43]);const g=[];for(let m=0;m<4;m++){const v=new _t;v.rotation.y=m*Math.PI/2,v.position.set(M,9,p),l.add(v);const T=new Oe(new Tr(1.1,48),new It({color:16769953}));T.position.z=1.295,v.add(T);for(let w=0;w<12;w++){const R=new Oe(new kt(.056,.182,.013),new It({color:2041639}));R.rotation.z=-Math.PI*w/6,R.position.set(.91*Math.sin(-R.rotation.z),.91*Math.cos(R.rotation.z),1.32),v.add(R)}for(const w of[.54,.79]){const R=new _t,P=new Oe(new kt(.066,w,.032),new It({color:2041639}));R.position.z=1.36,P.position.y=w/2,R.add(P),v.add(R),g.push(R)}}_("কীন ব্রিজ • সিলেট",-10,1.82,-12,3.3,.83,.6),f(7421218,-10,.78,-12,.12,1.65,.12),d();const x=[],S=[],y=[];for(const m of fa){if(u(m),m===1470){for(let v=0;v<260;v++){const T=m+Math.sin(v*31.44)*23,w=at(T).near+Math.sin(v*4.61)*1.63+.32,R=.13+.49*Math.sin(v*43.53)**4,P=Math.max(Cn(w,T)-.21,at(T).level-R*.38);h(new bi(R,1).scale(1.28,.8,.91),[9735296,5791064,12958631,7500910][v%4],w-ue(m),P-Ye(m),m-T,0,v,v*.16)}_("জাফলং • পিয়াইন",-11,1.84,9,3,.78,Math.PI/2),f(7421218,-11,.78,9,.12,1.65,.12)}d(),u(m),S.push(l);for(let v=0;v<10;v++)f(v%2?8803121:10249022,-.85+v*.23,.34,0,.216,.13,1.65);for(const v of[-.77,.77])f(7421218,-.82,-.23,v,.12,2.24,.12),f(16759875,-.82,.84,v,.15,.16,.15);f(7421218,.7,1.45,-.78,.09,2.26,.1),_("নৌকা • BOAT",.7,2.28,-.78,2.25,.56,1.31),d();for(let v=0;v<3;v++){u(m),x.push(l);const T=[12072481,362076,2315899][v];for(const w of[-1,1])for(let R=0;R<3;R++){const P=new jt(1,1,32,1),N=P.attributes.position;for(let F=0;F<=32;F++){const H=(F-16)/16;for(let k=0;k<=1;k++){const K=R+k,D=[.54,.75,.85,.88][K]*(1-H*H),X=[-.28,.12,.38,.434][K]+.52*H**4;N.setXYZ(F+k*33,w*D,X,H*3.65)}}P.computeVertexNormals();const O=new Oe(P,new Et({color:[7421218,T,13409113][R],side:vn}));O.castShadow=!0,l.add(O)}for(let w=-6;w<=6;w++)f(7421218,0,.155+.44*(w/8)**4,w*.42,1.5*(1-(w/8)**2),.1,.4);for(const w of[-1.69,1.94])f(11897169,0,.33,w,1.22,.09,.33);if(v!==2){for(const w of[-.98,-.26,.46,1.18,1.9])h(new Zn(.82,.029,6,20,Math.PI),7421218,0,.38,w);h(new Rt(.796,.796,2.84,24,1,!0,-Math.PI/2,Math.PI),v===0?11963224:3565689,0,.38,.46,-Math.PI/2)}if(v===2){f(12618571,0,.505,0,1.68,.105,.47);for(const w of[-1,1]){const R=new _t;R.position.set(w*.27,.73,.41),l.add(R),y.push(R);for(const[P,N,O,F,H]of[[1.02,2.25,.046,.046,13277018],[2.22,.72,.11,.21,7815458]]){const k=new Oe(new kt(N,O,F),new Et({color:H}));k.position.x=w*P,R.add(k)}}d();continue}f(2041639,0,.85,-1.76,.043,1.6,.05),f(362076,.399,1.42,-1.76,.76,.45,.036),h(new Tr(.14,24),15019556,.385,1.42,-1.735),h(new Tr(.14,24),15019556,.385,1.42,-1.79,0,Math.PI),d()}}const A=[];for(const m of Di){const v=m.d;u(v);const T=l;A.push({board:T,x:ue(v)-9,d:v}),_(m.bn,-9,1.91,0,3.4,.84,.92),_("PHOTO   •   FUEL",-9,1.23,0,2.5,.48,.92);for(const w of[-1,1])f(7421218,-9+w*.58,.79,-w*.78,.11,1.65,.11);if(d(),u(v),f(16769953,-9,.72,3,.72,1.44,.72),f(12072481,-9,.42,3,.76,.84,.76),f(2041639,-8.62,1.13,3,.06,.32,.55),f(12072481,-9,1.48,3,.83,.12,.83),_("FUEL",-8.57,1.15,3,.55,.24,Math.PI/2),En.push([ue(v)-9,v-3,.44,.44]),m.flag==="stones")for(let w=0;w<355;w++){const R=v+Math.sin(w*2.43)*39,P=at(R),O=w%3===0||Math.abs(R-2506)<2.4?P.far-.8+Math.cos(w*4.2)**2:P.near+.2+2.2*Math.sin(w*14.3)**2,F=.16+.78*Math.sin(w*4.17)**6,H=Math.max(Cn(O,R)-.26,4.9-F*.22);h(new bi(F,1).scale(1.34,.77,1),[16052959,15262936,12371140,16775399][w%4],O-ue(v),H-Ye(v),v-R,0,w,w*.14)}if(m.flag==="swamp")for(const[w,R]of ws.entries()){const P=R.x-ue(v),N=v-R.d,O=at(R.d).level-Ye(v),F=[4601894,5325614,5851701][w%3];h(new Rt(.24,.46,6.4,10),F,P,O+2.9,N);for(let H=0;H<6;H++){const k=w*1.6+H*Math.PI/3,K=(B,ae,oe,q,j)=>{const z=new G(oe*Math.cos(k),q,oe*Math.sin(k)),_e=new Rt(j*.4,j,z.length(),7);_e.applyQuaternion(new Jn().setFromUnitVectors(new G(0,1,0),z.clone().normalize())),h(_e,F,P+B*Math.cos(k)+z.x/2,O+ae+q/2,N+B*Math.sin(k)+z.z/2)};K(.16,1.1+H*.11,1.05,-2.1,.24);const D=3.4+1.55*Math.cos(H+w),X=1.85+H*.38+.4*Math.sin(w);K(.05,X,D,2.55,.23),K(D*.56,X+1.4,D*.13,2.3,.11),H%2===0&&K(D*.9,X+2.3,.36,-1.35-.54*Math.sin(w),.027)}}if(m.flag==="swamp"||m.flag==="estate"){const w=m.flag==="swamp",R=-14,P=-5,N=w?8:2.9,O=w?7421218:15784880;En.push([ue(v)+R,v-P,2.18,2.18]);for(const H of[-1,1])for(const k of[-1,1])if(f(O,R+1.86*H,N*.5-.31,P+1.86*k,.23,N+1,.23),w)for(let K=0;K<2;K++)f(7421218,R,1.65+K*2.85,P+1.86*k,4.65,.14,.15,H*.61);const F=N-2.38;f(7421218,R,F,P,4.74,.24,4.74);for(const H of[-1,1]){f(O,R+2.21*H,F+1,P,.1,.14,4.5),f(O,R,F+1,P+2.21*H,4.5,.14,.1);for(let k=-5;k<=5;k++)f(O,R+k*.4,F+.5,P+2.21*H,.056,1,.056),f(O,R+2.21*H,F+.5,P+k*.4,.056,1,.056)}for(let H=0;H<2;H++)h(new rs(4-H*.42,1.52,4),H?11749672:7614243,R,N+.55+H*.34,P,0,Math.PI/4);if(!w){for(let H=0;H<5;H++)f(11766113,R+2.5+H*.28,.32-H*.12,P,.4,.31,2);for(let H=0;H<7;H++)h(new Rt(.26,.18,.51,10),11959352,R+3.3,.29,P+3+H*.58)}}if(m.flag==="haor")for(const w of[-16,15,29]){const R=at(v-w).near-ue(v)+.2;f(7421218,R,1.9,w,.11,6,.11),f(7421218,R-2,2.6,w,8,.11,.11,-.29);for(let P=-5;P<=5;P++){const N=P*.48,O=.29+N*N*.067;f(12363132,R-5.8,O,w+N,4.8,.026,.028),f(12363132,R-5.8+N,O,w,.026,.025,4.8)}for(const P of[-1,1])for(const N of[-1,1]){const O=new G(P*2.4,-2.96,N*2.4),F=new Rt(.034,.046,O.length(),6);F.applyQuaternion(new Jn().setFromUnitVectors(new G(0,1,0),O.clone().normalize())),h(F,11174214,R-5.8+P*1.2,2.19,w+N*1.2)}}d()}u(6350);const b=l;for(let m=0;m<15;m++){const v=-35+Math.sin(m*7)*4,T=6+Math.sin(m*3)+m*.17,w=m*1.72-14,R=m%3?2828325:16774886;for(const P of[-1,1])h(new kt(.19,.06,.52),R,v,T+.086,w+P*.233,-P*.39),h(new kt(.12,.05,.4),R,v,T+.134,w+P*.652,P*.23);f(R,v,T,w,.42,.1,.095)}d();for(const m of[ns-3,Ht+3]){u(m);for(let v=-5;v<=5;v++)f(v%2?16769953:12072481,v,.72,0,1,.47,.21);for(const v of[-1,1])f(7421218,v*1.5,1,0,.16,2.4,.16);_("↶   TURN AROUND",0,2.12,0,4,.88,m<0?Math.PI:0),d()}u(402),_("মালনীছড়া চা বাগান",-12,1.92,0,3.65,.9,.66),f(7421218,-12,.86,0,.13,1.8,.13),d();for(const m of[0,390,660,1120,1470,1770,2500,4300,5250,6350]){u(m);const v=(w,R)=>ue(m-R)-ue(m)+w,T=(w,R)=>Cn(ue(m)+w,m-R)-Ye(m);if(m===0||m===5250){const w=m===0?8:17,R=at(m-w),P=R.near-ue(m);for(let N=0;N<10;N++){const O=(R.level-Ye(m))*(1-N/10);f(m?10051875:11574917,P+.58*N,O-.15,w,.64,.35,5.1);for(const F of[-1,1])f(m?7620899:9735296,P+.58*N,O,w+2.42*F,.62,.46,.28)}for(const N of[-1,1]){f(7421218,P+.26,1.06,w+2.4*N,.13,4.8,.13);for(let O=0;O<5;O++)f(16769953,P+.26,.41+O*.083,w+2.4*N,.157,.048,.157)}_(m?"সারি নদী • লালাখাল":"সুরমা ঘাট",P+.26,2.72,w,4.86,.64,Math.PI/2)}if(m===390||m===4300)for(let w=0;w<8;w++){const R=(m===390?-8:8)+.72*(w%4),P=v(-11.7-Math.floor(w/4)*.82,R),N=T(P,R);h(new Rt(.343,.202,.77,14),11763009,P,N+.383,R);for(let O=0;O<6;O++)h(new Zn(.223+O*.023,.018,4,16),7423263,P,N+.107+O*.121,R,Math.PI/2);for(let O=0;O<6;O++)h(new bi(.159,0),[5803300,8760888,4352291][O%3],P+.16*Math.sin(O),N+.738+.046*Math.cos(w+O),R+.16*Math.cos(O))}if(m===660){for(let R=0;R<24;R++){const P=R>=18?10:3+Math.max(0,Math.floor((R-12)/3));for(let N=0;N<10;N++)N>=P&&N<10-P||R>20&&N%4<R-21||f([9917241,11563595,8406578,7819838][(N*7+R*R)%4],-11.9,.19*R-.15,(N-4.5)*.484+.1*(R%2),1.36-.02*R,.185,.477)}for(const R of[-1,1]){En.push([ue(m)+-11.9,m+R*1.7,.75,.79]);for(let P=0;P<14;P++)h(new bi(.31,0),4742443,-11.9+.32*Math.cos(P),3.65+.33*Math.sin(P),1.64*R+.51*Math.cos(5*P))}}if(m===1120)for(let w=0;w<4;w++){const R=7+w*4.1,P=v(-9.6,R),N=T(P,R);for(const O of[-1,1])f(7421218,P,N+1.06,R+O*1.65,.105,2.69,.105);for(let O=-5;O<=5;O++)f(O%2?16769953:[362076,12072481,14391591,1404307][w],P,N+2.38,R+O*.343,2.92,.085,.35,.13);f(7421218,P,N+.553,R,1.18,1.13,3.38),En.push([ue(m)+P,m-R,.61,1.75]);for(let O=0;O<40;O++)h(new bi(.14,0),[9218105,15309095,13058595,13087831][(w+Math.floor(O/20))%4],P+.31*Math.cos(O),N+1.23+.16*Math.sin(O)**2,R+1.46*Math.sin(7*O))}if(m===1770||m===1470||m===2500)for(let w=0;w<300;w++){const R=42*Math.sin(w*5.31),P=at(m-R),N=P?P.far-ue(m)-4.6*Math.sin(w*2.2)**2:v(-13.7-4*Math.sin(w*2.12),R);if(!P&&Math.abs(R)<7)continue;const O=.15+.68*Math.sin(w*7.61)**6;h(new bi(O,0).scale(1.36,.72,1),m===2500?[12371140,16775399][w%2]:[9735296,5791064,7500910][w%3],N,T(N,R)-.08,R,0,w)}if(m===5250||m===6350)for(const w of m===6350?[-27,-17,12]:[-11]){const R=at(m-w).far-ue(m)-2;for(const P of[-1,1]){for(const N of[-1,1])f(7421218,R+1.45*P,.54,w+1.92*N,.145,5.44,.145);f(5535867,R+.98*P,3.21,w,2.2,.099,5.06,-P*.38)}f(7421218,R,.99,w,3.6,.19,4.5);for(let P=0;P<32;P++)f(P%3?11237441:9003065,R-1.57,1.99,w+P*.122-1.89,.085,2.03,.116)}d()}for(const m of[0,1120]){u(m);const v=8,T=3;f(362076,v,.79,T,1.38,.79,2.29),f(362076,v,.7,T-.99,1.07,.62,.93),f(2041639,v,1.89,T,1.52,.19,2.39),f(2041639,v,1.55,T+.91,1.37,.65,.43),f(16769953,v,1.33,T+1.154,.62,.19,.019),f(3625555,v,1.51,T-1.08,1.32,.65,.056);for(const w of[-1,1]){for(const R of[-1.1,.82])f(2041639,v+w*.651,1.48,T+R,.06,.84,.071);f(16769953,v+w*.695,.968,T,.026,.047,2.3),f(12072481,v+w*.59,.87,T+1.15,.097,.31,.08)}for(const w of[-.71,0,.71]){const R=w===0?T-1.25:T+.664;for(const P of[.325,.17])h(new Rt(P,P,P>.2?.165:.19,20),P>.2?2041639:11252131,v+w,.337,R,0,0,Math.PI/2)}En.push([ue(m)+v,m-T,.78,1.52]),d()}return(m,v,T,w)=>{o.forEach(R=>R.group.visible=Math.abs(m-R.d)<150);for(const{board:R,x:P,d:N}of A){if(w.mode!=="walk"||Math.abs(w.pd-N)>6)continue;const O=P-w.px,F=N-w.pd,H=-O*Math.sin(w.pa)-F*Math.cos(w.pa);H>-.35&&H<5&&Math.abs(O*Math.cos(w.pa)-F*Math.sin(w.pa))<1.92&&(R.visible=!1)}b.position.z=-6350+31*Math.sin(T*.1),b.position.y=Ye(6350)+1.6*Math.cos(T*.41),g.forEach((R,P)=>R.rotation.z=-Math.PI*2*v/(P%2?60:720)),S.forEach((R,P)=>{const N=fa[P],O=js(w,N);R.visible=Math.abs(m-N)<150&&!(w.mode==="boat"&&Math.abs(w.pd-N)<100),R.position.set(at(O.d).near,at(O.d).level,-O.d)}),y.forEach((R,P)=>{const N=P%2?1:-1,O=w.mode==="boat"&&Math.abs(w.pd-fa[Math.floor(P/2)])<100;R.visible=O,R.rotation.z=N*(-.285+.116*Math.cos(w.stroke)),R.rotation.y=N*.42*Math.sin(w.stroke)}),x.forEach((R,P)=>{const N=Na(w,fa[Math.floor(P/3)],P%3,T);R.position.set(N.x,N.y,-N.d),R.rotation.y=N.angle,R.rotation.z=.018*Math.sin(T*1.2+P)})}}const b6=JSON.parse("[[[23,511,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[36,511,63,3,5,8,10,12,15,17,19,21,23,24,26,28,29,30,31,32,33,33,33,33,33,33,33,32,31,30,29,28,26,24,23,21,19,17,15,12,10,8,5,3],[49,511,108,3,7,11,15,19,23,27,30,33,37,40,42,45,47,49,51,52,53,54,55,55,55,54,53,52,51,49,47,45,42,40,37,33,30,27,23,19,15,11,7,3],[63,511,130,3,8,13,18,22,27,31,36,40,44,47,51,54,56,59,61,62,64,65,65,66,65,65,64,62,61,59,56,54,51,47,44,40,36,31,27,22,18,13,8,3],[76,511,147,3,9,14,19,25,30,35,40,45,49,53,57,60,63,66,68,70,72,73,73,74,73,73,72,70,68,66,63,60,57,53,49,45,40,35,30,25,19,14,9,3],[89,511,160,3,9,15,21,27,32,38,43,48,53,57,62,65,69,72,74,76,78,79,80,80,80,79,78,76,74,72,69,65,62,57,53,48,43,38,32,27,21,15,9,3],[102,511,171,3,9,16,22,28,34,40,46,51,56,61,65,69,73,76,79,81,83,84,85,85,85,84,83,81,79,76,73,69,65,61,56,51,46,40,34,28,22,16,9,3],[115,511,180,3,10,17,23,30,36,42,48,54,59,64,69,73,77,80,83,85,87,88,89,89,89,88,87,85,83,80,77,73,69,64,59,54,48,42,36,30,23,17,10,3],[129,511,188,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,92,93,94,93,92,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[142,511,196,3,10,18,25,32,39,46,52,58,64,70,75,79,83,87,90,93,95,96,97,97,97,96,95,93,90,87,83,79,75,70,64,58,52,46,39,32,25,18,10,3],[155,511,203,3,11,18,26,33,40,47,54,60,66,72,77,82,86,90,93,96,98,99,100,100,100,99,98,96,93,90,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[168,511,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[181,511,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,100,102,103,103,103,102,100,98,95,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[195,511,209,3,11,19,26,34,41,49,55,62,68,74,79,84,88,92,96,98,100,102,103,103,103,102,100,98,96,92,88,84,79,74,68,62,55,49,41,34,26,19,11,3],[208,511,209,3,11,19,26,34,42,49,56,62,68,74,80,84,89,93,96,99,101,102,103,104,103,102,101,99,96,93,89,84,80,74,68,62,56,49,42,34,26,19,11,3],[221,511,210,3,11,19,27,34,42,49,56,62,69,74,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,74,69,62,56,49,42,34,27,19,11,3],[234,511,210,3,11,19,27,34,42,49,56,62,69,75,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,75,69,62,56,49,42,34,27,19,11,3],[247,511,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,96,99,101,102,103,103,103,102,101,98,96,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[261,511,211,3,11,19,27,34,42,49,56,63,69,75,80,84,89,93,96,98,100,102,103,103,102,101,100,98,95,92,88,84,80,75,69,63,56,49,42,34,27,19,11,3],[274,511,211,3,11,19,27,34,42,49,56,63,69,75,80,84,89,93,96,98,100,102,102,103,102,101,100,98,95,91,87,82,78,74,69,63,56,49,42,34,27,19,11,3],[287,511,211,3,11,19,27,34,42,49,56,63,69,74,79,85,89,93,97,99,101,102,103,103,102,102,100,98,95,92,87,82,76,71,68,63,56,49,42,34,27,19,11,3],[300,511,211,3,11,19,27,34,42,49,56,62,68,74,80,86,91,95,98,100,102,103,103,103,103,102,101,99,96,93,88,83,76,69,64,62,56,49,42,34,27,19,11,3],[313,511,211,3,11,19,27,34,42,49,56,60,67,75,83,88,93,96,99,101,102,103,104,104,103,103,101,100,97,94,90,85,78,70,62,61,56,49,42,34,27,19,11,3],[327,511,211,3,11,19,27,34,42,49,55,60,68,78,85,90,93,96,98,100,101,103,104,104,103,102,101,99,97,94,91,87,81,72,62,57,55,49,42,34,27,19,11,3],[340,511,210,3,11,19,27,34,42,49,53,59,70,79,85,89,92,94,95,96,98,100,102,103,102,100,98,96,94,92,90,87,82,74,64,55,53,49,42,34,27,19,11,3],[353,511,210,3,11,19,27,34,42,47,51,59,70,78,83,86,88,90,91,91,93,96,100,101,99,95,92,91,90,89,87,84,80,74,64,54,49,48,42,34,27,19,11,3],[366,511,209,3,11,19,26,34,41,45,50,60,69,75,79,82,84,86,86,86,88,93,98,101,97,91,87,86,85,85,83,80,76,71,64,54,47,46,41,34,26,19,11,3],[379,511,208,3,11,19,26,34,41,45,51,59,67,71,75,78,81,83,84,84,86,92,100,103,99,90,84,83,83,82,79,76,72,68,62,54,46,43,41,34,26,19,11,3],[393,511,207,3,11,19,26,34,41,46,52,59,65,70,73,77,80,82,83,84,87,95,104,108,103,93,86,83,82,81,78,75,71,67,62,55,47,43,41,34,26,19,11,3],[406,511,207,3,11,19,26,34,41,46,53,60,66,70,74,77,80,82,84,86,90,99,109,113,108,98,89,85,83,81,79,76,72,68,63,57,49,43,41,34,26,19,11,3],[419,511,206,3,11,18,26,34,40,45,54,61,67,72,76,79,81,83,85,88,95,105,114,117,113,103,94,88,85,83,80,78,74,70,65,58,50,44,41,34,26,18,11,3],[432,511,205,3,11,18,26,33,39,45,54,62,68,73,77,80,83,85,87,91,99,110,119,122,118,109,98,91,87,84,82,79,76,72,66,59,51,44,40,33,26,18,11,3],[445,511,204,3,11,18,26,33,38,43,54,63,69,74,79,82,84,87,90,95,104,115,123,126,123,114,103,94,89,86,84,81,78,73,67,61,51,43,40,33,26,18,11,3],[459,511,203,3,11,18,26,33,38,44,54,64,70,75,80,83,86,88,91,97,107,118,124,127,124,117,107,96,90,88,85,82,79,74,68,62,52,43,38,33,26,18,11,3],[472,511,202,3,11,18,26,33,38,44,54,63,70,76,80,84,86,89,91,97,106,115,121,123,121,114,106,96,91,88,86,83,80,75,69,62,53,42,37,33,26,18,11,3],[485,511,201,3,11,18,26,33,38,44,54,63,70,76,80,84,87,88,91,96,102,108,113,116,113,108,101,95,90,88,86,83,80,75,69,63,53,42,37,33,26,18,11,3],[498,511,199,4,11,19,26,33,38,45,54,63,70,75,80,83,86,88,91,95,99,103,106,108,106,103,99,95,91,88,85,83,79,74,69,62,53,44,38,33,26,19,11,4],[511,511,198,6,13,20,27,34,39,45,54,62,69,74,79,82,85,88,91,95,99,102,104,105,104,102,98,95,91,87,84,82,78,73,68,61,53,45,39,34,27,20,13,6],[525,511,196,8,15,22,29,36,40,45,53,60,67,72,77,81,84,87,90,94,98,101,103,104,103,102,98,94,90,86,83,80,77,72,66,59,52,44,40,36,29,22,15,8],[538,511,193,12,19,25,32,38,42,46,52,59,65,71,75,79,82,85,88,92,97,100,102,103,102,100,97,92,88,84,81,78,75,70,64,58,51,44,41,38,32,25,19,12],[551,511,191,16,22,28,34,40,45,46,50,57,63,69,73,77,79,82,85,89,94,97,100,101,100,98,95,90,85,81,79,76,73,69,63,56,49,44,42,40,34,28,22,16],[564,511,188,21,27,32,38,43,48,46,48,55,61,67,72,75,78,80,84,88,93,96,99,99,99,97,94,89,84,80,77,75,71,67,61,55,48,44,44,43,38,32,27,21],[577,511,184,26,31,36,41,46,51,49,48,53,59,65,70,74,77,80,84,88,92,96,98,99,98,97,93,89,84,80,77,73,70,65,59,53,48,46,49,46,41,36,31,26],[591,511,180,31,36,40,45,49,54,55,49,51,57,63,68,72,76,79,83,87,91,94,96,97,96,95,92,88,84,80,76,72,68,63,57,51,47,50,53,49,45,40,36,31],[604,511,175,37,41,45,49,53,57,59,52,49,54,60,66,71,75,79,83,86,90,92,93,94,94,92,90,87,84,80,76,71,67,61,55,50,51,57,56,53,49,45,41,37],[617,511,170,42,45,49,53,56,59,62,61,53,53,58,64,70,74,79,82,86,89,91,92,93,92,91,90,87,83,80,75,71,66,60,54,55,61,62,59,56,53,49,45,42],[630,511,162,47,50,53,56,59,62,65,67,65,59,60,65,70,75,79,83,86,88,90,91,92,91,91,89,87,84,80,76,71,66,61,60,66,67,65,62,59,56,53,50,47],[643,511,152,51,54,57,59,62,64,67,69,71,70,66,68,72,76,79,82,85,87,88,89,90,89,89,88,86,84,81,77,73,69,67,70,71,69,67,64,62,59,57,54,51],[657,511,139,56,58,60,62,64,66,68,70,72,73,73,72,74,77,79,81,83,85,85,86,86,86,86,85,84,82,80,78,75,73,73,73,72,70,68,66,64,62,60,58,56],[670,511,122,59,61,62,64,66,67,69,70,72,73,74,75,76,77,78,79,80,81,82,82,82,82,82,81,81,80,79,77,76,75,74,73,72,70,69,67,66,64,62,61,59],[683,511,93,62,63,64,65,66,68,69,70,71,72,73,73,74,75,75,76,76,77,77,77,77,77,77,77,76,76,75,75,74,73,73,72,71,70,69,68,66,65,64,63,62],[696,511,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[709,511,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,511,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[50,511,64,3,5,8,10,13,15,17,19,21,23,25,27,28,29,31,32,32,33,34,34,34,34,34,33,32,32,31,29,28,27,25,23,21,19,17,15,13,10,8,5,3],[63,511,110,3,7,11,15,19,23,27,31,34,37,40,43,46,48,50,52,53,54,55,56,56,56,55,54,53,52,50,48,46,43,40,37,34,31,27,23,19,15,11,7,3],[76,511,133,3,8,13,18,23,27,32,36,40,44,48,51,55,57,60,62,64,65,66,67,67,67,66,65,64,62,60,57,55,51,48,44,40,36,32,27,23,18,13,8,3],[89,511,150,3,9,14,20,25,31,36,41,45,50,54,58,61,64,67,70,72,73,74,75,75,75,74,73,72,70,67,64,61,58,54,50,45,41,36,31,25,20,14,9,3],[102,511,163,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,79,81,81,82,81,81,79,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[115,511,174,3,10,16,23,29,35,41,47,52,57,62,67,71,74,78,80,83,84,86,86,87,86,86,84,83,80,78,74,71,67,62,57,52,47,41,35,29,23,16,10,3],[127,511,183,3,10,17,24,30,37,43,49,55,60,65,70,74,78,82,84,87,89,90,91,91,91,90,89,87,84,82,78,74,70,65,60,55,49,43,37,30,24,17,10,3],[140,511,192,3,10,17,25,32,38,45,51,57,63,68,73,78,82,85,88,91,93,94,95,95,95,94,93,91,88,85,82,78,73,68,63,57,51,45,38,32,25,17,10,3],[153,511,200,3,11,18,25,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,25,18,11,3],[166,511,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,97,100,101,102,102,102,101,100,97,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[179,511,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,101,103,104,104,104,103,101,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[192,511,212,3,11,19,27,34,42,49,56,63,69,75,80,85,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,85,80,75,69,63,56,49,42,34,27,19,11,3],[205,511,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,98,100,102,104,105,105,105,104,102,100,98,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[218,511,214,3,11,19,27,35,42,50,57,63,70,76,81,86,91,94,98,101,103,104,105,106,105,104,103,101,98,94,91,86,81,76,70,63,57,50,42,35,27,19,11,3],[231,511,214,3,11,19,27,35,42,50,57,64,70,76,81,86,91,95,98,101,103,105,106,106,106,105,103,101,98,95,91,86,81,76,70,64,57,50,42,35,27,19,11,3],[244,511,215,3,11,19,27,35,43,50,57,64,70,76,81,87,91,95,98,101,103,104,105,106,105,104,103,101,98,95,91,87,81,76,70,64,57,50,43,35,27,19,11,3],[257,511,215,3,11,19,27,35,43,50,57,64,70,76,81,86,90,94,97,100,102,103,104,104,104,103,102,100,97,94,90,86,81,76,70,64,57,50,43,35,27,19,11,3],[270,511,216,3,11,19,27,35,43,50,57,64,70,76,80,84,89,93,96,99,101,102,103,103,103,102,101,99,96,92,88,84,79,75,70,64,57,50,43,35,27,19,11,3],[282,511,216,3,11,19,27,35,43,50,57,64,69,73,78,83,88,92,96,98,100,102,102,103,102,101,100,98,95,91,87,82,77,72,69,64,57,50,43,35,27,19,11,3],[295,511,216,3,11,19,27,35,43,50,57,64,66,70,77,83,88,92,96,98,100,101,102,102,102,101,100,98,95,91,87,82,76,69,65,63,57,50,43,35,27,19,11,3],[308,511,216,3,11,19,27,35,43,50,57,62,64,71,78,85,89,93,96,98,100,101,102,102,102,101,100,98,95,92,88,83,77,69,63,61,57,50,43,35,27,19,11,3],[321,511,216,3,11,19,27,35,43,50,55,57,63,72,80,86,90,93,96,98,100,101,102,102,101,101,99,98,95,92,89,84,78,70,61,56,55,50,43,35,27,19,11,3],[334,511,215,3,11,19,27,35,43,49,51,54,63,73,81,86,90,92,95,97,98,100,101,101,101,100,98,96,94,92,89,85,79,71,61,52,50,49,43,35,27,19,11,3],[347,511,215,3,11,19,27,35,42,49,49,54,64,74,80,85,88,90,91,93,95,97,99,100,99,97,95,92,91,89,87,84,79,73,63,53,48,49,42,35,27,19,11,3],[360,511,214,3,11,19,27,35,42,47,48,55,65,73,78,82,84,86,87,88,90,94,97,99,97,93,90,88,87,86,84,81,77,72,64,53,47,47,42,35,27,19,11,3],[373,511,213,3,11,19,27,35,42,44,47,55,64,70,75,78,81,83,84,84,86,90,96,99,96,90,86,84,84,83,81,78,74,70,63,54,46,43,42,35,27,19,11,3],[386,511,212,3,11,19,27,35,42,44,48,56,63,68,72,76,79,81,83,83,84,89,97,101,97,89,84,82,82,81,78,75,71,67,62,54,46,43,41,35,27,19,11,3],[399,511,212,3,11,19,27,34,42,45,50,57,63,67,71,75,79,81,82,83,85,91,100,104,99,90,84,82,82,80,78,74,70,66,61,55,48,44,41,34,27,19,11,3],[412,511,211,3,11,19,27,34,42,47,52,58,64,68,72,76,79,81,83,84,88,95,104,108,104,94,87,84,82,81,78,75,71,67,62,56,49,45,41,34,27,19,11,3],[425,511,210,3,11,19,27,34,42,46,52,60,66,70,74,78,80,82,84,86,91,100,109,113,108,99,90,86,83,81,79,76,73,69,64,58,51,45,41,34,27,19,11,3],[437,511,209,3,11,19,26,34,41,45,52,60,67,72,76,79,82,84,86,89,94,104,114,117,113,103,93,88,85,83,81,78,75,71,65,59,51,45,41,34,26,19,11,3],[450,511,208,3,11,19,26,34,40,44,52,61,68,73,78,81,83,86,88,91,98,109,118,122,118,108,97,90,87,85,82,80,76,72,66,60,51,44,41,34,26,19,11,3],[463,511,207,3,11,19,26,34,39,43,53,62,69,74,79,82,85,87,89,93,101,113,122,124,121,112,101,92,89,86,84,81,78,73,67,61,52,44,40,34,26,19,11,3],[476,511,206,3,11,19,26,34,38,43,53,62,69,75,80,83,86,88,90,95,104,115,123,125,122,114,103,94,90,87,85,82,79,74,68,61,52,43,39,34,26,19,11,3],[489,511,205,3,11,18,26,33,37,42,52,62,69,75,80,84,87,88,90,95,103,112,119,121,119,112,103,94,90,88,86,83,79,74,68,61,52,41,37,33,26,18,11,3],[502,511,203,4,11,19,26,34,37,42,53,62,69,75,80,84,86,88,90,94,99,105,111,114,111,105,99,93,90,88,86,83,79,74,68,61,52,42,37,34,26,19,11,4],[515,511,202,6,13,20,28,35,38,42,52,62,69,74,79,83,86,88,90,94,97,102,105,107,105,101,97,93,90,87,85,82,79,74,68,61,52,43,39,35,28,20,13,6],[528,511,200,8,16,23,29,36,39,42,51,60,67,73,78,82,85,87,91,94,98,101,104,104,103,101,97,93,90,87,84,81,78,72,66,60,51,43,40,36,29,23,16,8],[541,511,197,12,19,25,32,38,43,45,51,59,65,71,77,80,83,86,90,94,98,101,103,104,103,101,97,93,89,86,83,80,76,71,64,58,51,45,43,38,32,25,19,12],[554,511,195,16,22,29,35,41,46,47,49,56,63,70,75,79,82,84,88,92,96,100,102,103,102,100,96,92,87,84,81,78,74,69,63,56,49,47,46,41,35,29,22,16],[567,511,191,21,27,32,38,44,48,46,47,54,61,68,73,77,80,82,85,90,94,98,100,101,100,97,94,89,85,82,79,76,72,67,61,53,47,46,48,44,38,32,27,21],[580,511,188,26,31,36,42,47,51,48,47,53,59,66,71,75,78,81,85,89,94,97,99,100,99,97,94,89,84,81,78,75,71,65,59,52,47,48,51,47,42,36,31,26],[592,511,183,31,36,41,45,50,54,55,49,51,57,63,69,73,77,81,85,89,93,96,98,99,98,96,93,89,84,80,77,73,69,63,57,51,49,55,54,50,45,41,36,31],[605,511,179,37,41,45,49,53,57,59,52,48,54,61,67,72,76,80,84,88,91,94,96,96,96,94,91,88,84,80,76,72,67,61,54,49,53,59,57,53,49,45,41,37],[618,511,173,42,46,49,53,56,60,63,61,53,52,59,65,70,75,80,84,87,90,92,94,94,94,92,90,87,84,80,75,70,65,59,53,54,62,63,60,56,53,49,46,42],[631,511,166,47,50,53,56,59,62,65,67,65,59,59,65,70,75,80,84,87,89,91,92,93,92,91,89,87,84,80,75,70,65,60,59,66,67,65,62,59,56,53,50,47],[644,511,155,51,54,57,59,62,64,67,69,71,70,66,67,72,76,80,84,86,88,90,90,91,90,90,88,86,83,80,76,72,68,66,70,71,69,67,64,62,59,57,54,51],[657,511,142,56,58,60,62,64,66,68,70,72,74,73,73,74,77,80,82,84,86,87,87,87,87,87,86,84,82,80,77,74,72,73,74,72,70,68,66,64,62,60,58,56],[670,511,125,59,61,63,64,66,68,69,71,72,74,75,76,77,77,79,80,81,82,82,83,83,83,82,82,81,80,79,77,76,75,75,74,72,71,69,68,66,64,63,61,59],[683,511,95,62,63,64,65,67,68,69,70,71,72,73,74,74,75,76,76,77,77,77,77,78,77,77,77,77,76,76,75,74,74,73,72,71,70,69,68,67,65,64,63,62],[696,511,52,63,64,65,65,66,66,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[709,511,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[40,515,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[52,515,62,3,5,8,10,12,14,17,19,21,22,24,26,27,28,30,31,31,32,32,33,33,33,32,32,31,31,30,28,27,26,24,22,21,19,17,14,12,10,8,5,3],[65,515,106,3,7,11,15,19,23,26,30,33,36,39,42,44,46,48,50,51,53,53,54,54,54,53,53,51,50,48,46,44,42,39,36,33,30,26,23,19,15,11,7,3],[77,515,128,3,8,13,17,22,27,31,35,39,43,46,50,53,55,58,60,61,63,64,64,64,64,64,63,61,60,58,55,53,50,46,43,39,35,31,27,22,17,13,8,3],[90,515,145,3,8,14,19,24,30,35,39,44,48,52,56,59,62,65,67,69,71,72,72,72,72,72,71,69,67,65,62,59,56,52,48,44,39,35,30,24,19,14,8,3],[102,515,157,3,9,15,21,26,32,37,43,47,52,57,61,64,68,70,73,75,77,78,78,79,78,78,77,75,73,70,68,64,61,57,52,47,43,37,32,26,21,15,9,3],[115,515,168,3,9,16,22,28,34,40,45,50,55,60,64,68,72,75,78,80,81,83,83,84,83,83,81,80,78,75,72,68,64,60,55,50,45,40,34,28,22,16,9,3],[127,515,177,3,10,16,23,29,35,42,47,53,58,63,68,72,75,79,81,84,86,87,88,88,88,87,86,84,81,79,75,72,68,63,58,53,47,42,35,29,23,16,10,3],[139,515,185,3,10,17,24,31,37,43,50,55,61,66,71,75,79,82,85,88,90,91,92,92,92,91,90,88,85,82,79,75,71,66,61,55,50,43,37,31,24,17,10,3],[152,515,193,3,10,18,25,32,38,45,51,58,63,69,74,78,82,86,89,91,93,95,95,96,95,95,93,91,89,86,82,78,74,69,63,58,51,45,38,32,25,18,10,3],[164,515,199,3,11,18,25,33,40,46,53,59,65,71,76,80,85,88,91,94,96,98,98,99,98,98,96,94,91,88,85,80,76,71,65,59,53,46,40,33,25,18,11,3],[177,515,203,3,11,18,26,33,40,47,54,60,66,72,77,82,86,90,93,96,98,99,100,101,100,99,98,96,93,90,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[189,515,204,3,11,18,26,33,41,48,54,61,67,72,78,82,87,90,94,96,98,100,101,101,101,100,98,96,94,90,87,82,78,72,67,61,54,48,41,33,26,18,11,3],[202,515,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,102,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[214,515,206,3,11,18,26,34,41,48,55,61,67,73,78,83,87,91,94,97,99,101,102,102,102,101,99,97,94,91,87,83,78,73,67,61,55,48,41,34,26,18,11,3],[226,515,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[239,515,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,97,100,101,102,102,102,101,99,97,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[251,515,207,3,11,19,26,34,41,48,55,62,68,73,79,84,88,92,95,97,99,101,102,102,102,101,99,97,94,91,87,83,79,73,68,62,55,48,41,34,26,19,11,3],[264,515,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,99,101,102,102,101,101,99,97,94,91,87,82,78,73,68,62,55,48,41,34,26,19,11,3],[276,515,208,3,11,19,26,34,41,48,55,62,68,74,79,84,89,92,95,98,100,101,102,102,102,101,99,97,94,91,87,82,76,72,68,62,55,48,41,34,26,19,11,3],[288,515,208,3,11,19,26,34,41,48,55,62,68,74,80,85,90,93,96,99,100,101,102,102,102,101,100,98,95,92,88,83,77,71,67,62,55,48,41,34,26,19,11,3],[301,515,208,3,11,19,26,34,41,48,55,61,67,75,82,87,91,95,97,99,101,102,102,102,102,101,100,98,96,93,89,85,78,71,64,60,55,48,41,34,26,19,11,3],[313,515,208,3,11,19,26,34,41,48,55,61,68,77,84,89,92,95,98,100,101,102,102,103,102,101,100,98,96,93,90,86,80,72,63,57,55,48,41,34,26,19,11,3],[326,515,207,3,11,19,26,34,41,48,54,61,70,78,84,88,91,94,96,98,100,101,102,102,101,100,98,96,94,92,89,86,81,73,63,55,53,48,41,34,26,19,11,3],[338,515,207,3,11,19,26,34,41,48,53,61,71,78,83,87,89,91,93,95,97,99,100,101,100,97,95,93,91,89,87,84,80,74,64,54,49,48,41,34,26,19,11,3],[351,515,206,3,11,18,26,34,41,46,52,61,70,77,81,84,87,88,89,90,93,96,99,99,98,94,91,89,88,87,84,82,78,72,64,54,48,47,41,34,26,18,11,3],[363,515,205,3,11,18,26,33,40,45,52,61,69,74,78,81,84,86,86,87,89,93,97,99,96,91,87,86,85,84,82,79,75,70,64,55,48,46,41,34,26,18,11,3],[375,515,205,3,11,18,26,33,39,44,52,61,67,72,75,79,82,84,85,85,86,91,98,101,97,90,85,84,84,83,80,76,73,68,63,56,47,43,40,33,26,18,11,3],[388,515,204,3,11,18,26,33,39,45,53,60,66,70,74,78,81,83,84,84,86,92,100,103,99,91,85,84,83,82,80,76,72,68,63,57,49,44,40,33,26,18,11,3],[400,515,203,3,11,18,26,33,39,46,54,61,66,71,74,78,81,83,84,85,88,95,103,107,103,94,88,85,84,82,80,77,73,69,65,59,51,46,40,33,26,18,11,3],[413,515,202,3,11,18,26,33,40,47,55,62,68,72,76,79,81,83,85,87,91,99,107,111,107,99,91,87,84,83,81,78,75,71,66,60,52,45,40,33,26,18,11,3],[425,515,202,3,11,18,26,33,40,47,56,63,69,74,77,80,82,84,86,89,94,102,111,115,112,103,94,89,86,84,82,80,77,73,68,61,52,44,40,33,26,18,11,3],[438,515,201,3,11,18,26,33,38,45,55,64,70,75,79,82,84,86,88,91,97,106,115,119,116,107,97,91,88,86,84,81,78,74,69,62,53,44,40,33,26,18,11,3],[450,515,200,3,11,18,25,33,38,45,56,64,71,76,80,83,85,87,89,93,100,110,119,122,120,112,101,93,89,87,85,82,79,75,70,63,54,45,40,33,25,18,11,3],[462,515,199,3,10,18,25,32,38,45,56,65,71,76,81,84,86,88,90,94,102,112,120,123,122,115,104,94,90,88,86,83,80,76,70,63,54,45,39,33,25,18,10,3],[475,515,197,3,10,18,25,32,37,44,55,64,71,76,81,84,87,88,90,94,102,111,118,121,119,112,103,94,90,88,86,84,81,76,70,63,53,44,39,32,25,18,10,3],[487,515,196,4,11,18,26,33,38,44,54,64,70,76,80,84,86,88,90,93,98,104,111,114,112,106,99,93,90,88,86,84,80,76,70,61,52,44,39,33,26,18,11,4],[500,515,194,6,13,20,27,34,40,45,54,63,70,75,80,83,86,87,89,92,96,100,104,106,105,101,97,93,90,87,85,83,80,75,68,58,48,43,40,34,27,20,13,6],[512,515,192,8,15,22,29,35,41,45,53,61,68,73,78,82,84,86,89,92,96,99,102,103,102,100,97,93,89,86,84,81,78,73,67,58,49,44,41,35,29,22,15,8],[525,515,190,12,18,25,31,37,43,46,51,59,65,71,76,80,82,85,88,91,95,99,101,102,102,100,97,92,88,84,82,79,76,71,65,58,50,46,43,37,31,25,18,12],[537,515,187,16,22,28,34,40,45,46,49,56,63,69,74,77,80,82,85,89,94,97,100,101,100,98,95,90,86,82,79,77,74,69,63,56,48,45,45,40,34,28,22,16],[549,515,184,21,26,32,37,43,48,47,46,52,60,66,71,75,78,80,83,87,92,95,98,99,98,97,93,89,84,80,78,75,72,67,61,54,47,47,47,43,37,32,26,21],[562,515,181,26,31,36,41,46,51,52,47,50,57,63,69,73,76,79,82,86,91,95,97,98,98,96,93,89,84,80,76,73,70,65,59,52,49,52,51,46,41,36,31,26],[574,515,177,31,36,40,45,49,53,56,50,48,54,60,66,70,74,78,81,86,90,94,96,97,97,95,92,88,84,79,76,72,67,62,56,51,52,56,53,49,45,40,36,31],[587,515,172,37,41,45,49,53,56,60,59,51,51,57,63,68,73,77,81,84,88,91,93,94,94,93,90,87,83,79,75,70,65,59,53,53,60,60,56,53,49,45,41,37],[599,515,167,42,45,49,52,56,59,62,65,63,55,55,60,66,71,76,80,84,87,89,91,92,92,91,89,86,83,79,74,69,63,57,56,63,65,62,59,56,52,49,45,42],[612,515,160,47,50,53,56,59,62,65,67,69,67,60,61,65,71,76,80,83,86,88,89,90,90,89,88,85,83,79,74,69,63,60,66,69,67,65,62,59,56,53,50,47],[624,515,150,51,54,57,59,62,64,66,69,71,72,71,67,68,72,76,80,83,85,87,88,88,88,88,87,85,82,79,75,71,67,67,71,71,69,66,64,62,59,57,54,51],[636,515,137,56,58,60,62,64,66,68,70,71,73,74,74,73,74,77,79,81,83,84,85,85,85,85,84,83,81,79,76,74,74,74,73,71,70,68,66,64,62,60,58,56],[649,515,120,59,61,62,64,66,67,69,70,72,73,74,75,76,77,77,78,79,80,81,81,81,81,81,81,80,79,78,77,76,75,74,73,72,70,69,67,66,64,62,61,59],[661,515,92,62,63,64,65,66,67,69,70,71,71,72,73,74,75,75,76,76,76,77,77,77,77,77,76,76,76,75,74,74,73,72,71,71,70,69,67,66,65,64,63,62],[674,515,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,70,71,71,71,71,71,71,71,71,71,70,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[686,515,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[27,495,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[40,495,64,3,5,8,10,13,15,17,19,21,23,25,27,28,29,31,32,32,33,34,34,34,34,34,33,32,32,31,29,28,27,25,23,21,19,17,15,13,10,8,5,3],[52,495,110,3,7,11,15,19,23,27,31,34,37,40,43,46,48,50,52,53,54,55,56,56,56,55,54,53,52,50,48,46,43,40,37,34,31,27,23,19,15,11,7,3],[65,495,133,3,8,13,18,23,27,32,36,41,44,48,52,55,57,60,62,64,65,66,67,67,67,66,65,64,62,60,57,55,52,48,44,41,36,32,27,23,18,13,8,3],[78,495,150,3,9,14,20,25,31,36,41,45,50,54,58,61,65,67,70,72,73,74,75,75,75,74,73,72,70,67,65,61,58,54,50,45,41,36,31,25,20,14,9,3],[90,495,164,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,79,81,81,82,81,81,79,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[103,495,174,3,10,16,23,29,35,41,47,52,57,62,67,71,74,78,80,83,84,86,87,87,87,86,84,83,80,78,74,71,67,62,57,52,47,41,35,29,23,16,10,3],[116,495,184,3,10,17,24,30,37,43,49,55,60,65,70,74,78,82,85,87,89,90,91,91,91,90,89,87,85,82,78,74,70,65,60,55,49,43,37,30,24,17,10,3],[128,495,192,3,10,17,25,32,38,45,51,57,63,68,73,78,82,85,88,91,93,94,95,96,95,94,93,91,88,85,82,78,73,68,63,57,51,45,38,32,25,17,10,3],[141,495,201,3,11,18,25,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,25,18,11,3],[154,495,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,98,100,101,102,102,102,101,100,98,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[166,495,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,102,103,104,104,104,103,102,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[179,495,212,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[191,495,213,3,11,19,27,35,42,49,57,63,70,75,81,86,90,94,98,100,103,104,105,105,105,104,103,100,98,94,90,86,81,75,70,63,57,49,42,35,27,19,11,3],[204,495,214,3,11,19,27,35,42,50,57,63,70,76,81,86,91,95,98,101,103,105,105,106,105,105,103,101,98,95,91,86,81,76,70,63,57,50,42,35,27,19,11,3],[217,495,215,3,11,19,27,35,42,50,57,64,70,76,81,86,91,95,98,101,103,105,106,106,106,105,103,101,98,95,91,86,81,76,70,64,57,50,42,35,27,19,11,3],[229,495,215,3,11,19,27,35,43,50,57,64,70,76,81,86,91,94,98,101,103,104,105,105,105,104,103,100,97,94,90,86,81,76,70,64,57,50,43,35,27,19,11,3],[242,495,215,3,11,19,27,35,43,50,57,64,70,76,81,85,90,94,97,100,102,103,104,104,104,103,102,99,96,93,89,84,79,75,70,64,57,50,43,35,27,19,11,3],[255,495,216,3,11,19,27,35,43,50,57,64,70,75,80,85,90,93,97,99,101,102,103,103,103,102,100,98,95,92,87,82,76,72,69,64,57,50,43,35,27,19,11,3],[267,495,216,3,11,19,27,35,43,50,57,63,68,73,80,85,90,94,97,99,101,102,102,102,102,101,100,98,95,91,87,81,75,68,64,63,57,50,43,35,27,19,11,3],[280,495,216,3,11,19,27,35,43,50,57,61,66,74,80,86,90,94,96,99,100,101,102,102,101,100,99,97,94,91,87,81,74,66,59,60,57,50,43,35,27,19,11,3],[293,495,216,3,11,19,27,35,43,50,56,59,66,75,82,87,90,93,95,97,99,100,100,100,100,98,96,95,92,90,86,81,74,65,56,54,56,50,43,35,27,19,11,3],[305,495,216,3,11,19,27,35,43,50,52,57,67,76,82,86,89,91,92,93,95,97,99,99,97,95,92,91,89,87,84,80,74,65,55,48,52,50,43,35,27,19,11,3],[318,495,215,3,11,19,27,35,43,48,50,57,67,76,81,84,86,87,88,89,91,94,97,97,94,90,88,86,86,84,82,78,73,66,55,46,46,49,43,35,27,19,11,3],[331,495,215,3,11,19,27,35,42,45,48,57,67,74,78,81,83,84,85,85,87,91,96,96,92,87,84,83,83,81,78,75,71,65,56,47,45,48,42,35,27,19,11,3],[343,495,214,3,11,19,27,35,42,44,48,57,65,71,74,78,80,82,82,82,84,90,97,98,92,85,82,82,81,79,76,72,68,64,57,49,45,47,42,35,27,19,11,3],[356,495,213,3,11,19,27,35,42,45,50,57,64,68,72,75,78,81,82,82,84,91,100,102,95,86,82,81,80,78,75,71,67,63,57,50,44,42,42,35,27,19,11,3],[369,495,213,3,11,19,27,35,42,46,51,57,63,67,71,75,78,81,82,83,87,95,104,106,100,90,84,82,81,79,76,73,69,64,59,52,44,41,41,35,27,19,11,3],[381,495,212,3,11,19,27,34,42,47,52,58,64,68,72,76,79,81,83,85,90,100,109,111,105,95,88,84,82,80,78,75,71,66,61,54,46,42,41,34,27,19,11,3],[394,495,211,3,11,19,27,34,42,46,52,59,65,70,74,77,80,82,84,87,94,104,114,116,110,100,91,86,84,82,80,77,73,68,63,56,47,43,41,34,27,19,11,3],[407,495,210,3,11,19,27,34,41,46,52,60,66,71,76,79,82,84,86,90,97,109,118,121,115,105,95,89,86,84,81,79,75,70,64,57,47,42,41,34,27,19,11,3],[419,495,210,3,11,19,27,34,41,44,51,60,67,72,77,80,83,86,88,93,101,113,122,124,120,111,99,92,88,86,83,80,76,71,65,58,48,42,40,34,27,19,11,3],[432,495,209,3,11,19,26,34,41,44,51,60,67,73,78,82,84,87,90,95,105,116,123,125,122,114,103,94,89,87,84,81,77,72,66,59,49,42,38,34,26,19,11,3],[444,495,208,3,11,19,26,34,41,45,51,61,68,73,79,83,85,88,91,97,106,115,121,123,120,113,104,95,90,88,85,82,78,73,66,59,50,41,37,34,26,19,11,3],[457,495,206,3,11,19,26,34,41,43,50,60,67,73,79,83,86,88,90,95,102,109,115,117,114,108,101,94,90,88,86,83,78,73,67,60,50,41,37,33,26,19,11,3],[470,495,205,3,11,18,26,33,40,43,49,59,67,73,79,83,86,88,90,94,98,104,108,109,107,103,98,94,90,88,85,83,78,73,67,60,52,44,39,33,26,18,11,3],[482,495,204,4,11,19,26,34,41,44,50,59,67,73,78,82,85,88,90,94,97,101,104,105,104,102,98,94,91,88,85,82,78,73,67,60,53,45,39,34,26,19,11,4],[495,495,202,6,13,20,28,35,41,45,50,59,66,72,77,81,85,87,91,94,98,101,104,105,104,102,99,95,91,88,84,81,77,72,66,59,52,44,40,35,28,20,13,6],[508,495,200,8,16,23,30,36,42,44,49,57,64,70,75,80,84,87,90,94,98,101,104,105,104,102,99,95,90,87,83,80,76,71,65,58,52,45,41,36,30,23,16,8],[520,495,198,12,19,25,32,38,44,45,48,55,62,68,74,79,82,85,88,92,97,100,103,104,103,101,98,93,89,85,82,79,75,70,64,57,50,45,42,38,32,25,19,12],[533,495,195,16,22,29,35,41,46,45,46,53,60,67,73,77,80,83,86,90,94,98,101,101,101,99,96,91,87,83,80,78,74,69,63,57,50,45,43,41,35,29,22,16],[546,495,192,21,27,32,38,44,49,47,45,50,58,65,71,76,79,81,84,88,93,97,100,101,100,99,96,92,87,83,80,77,73,68,62,56,51,46,46,44,38,32,27,21],[558,495,188,26,31,36,42,47,51,52,47,50,57,64,70,74,78,81,84,88,93,97,99,100,100,99,96,92,87,83,80,76,72,67,61,56,51,49,50,47,42,36,31,26],[571,495,184,31,36,41,45,50,54,57,51,49,55,62,68,73,77,80,84,88,92,95,98,98,98,97,95,91,87,83,80,75,71,66,60,55,51,52,54,50,45,41,36,31],[584,495,179,37,41,45,49,53,57,61,59,50,52,60,66,71,76,80,84,87,91,94,95,96,96,95,93,91,87,83,79,75,70,65,59,54,54,58,57,53,49,45,41,37],[596,495,173,42,46,49,53,56,60,63,64,54,51,57,64,70,75,79,83,87,90,93,94,95,95,94,93,90,87,84,79,75,70,64,59,58,63,63,60,56,53,49,46,42],[609,495,166,47,50,53,56,59,62,65,68,65,58,59,64,70,75,79,83,87,90,92,93,94,94,93,92,90,87,84,80,76,70,65,62,66,68,65,62,59,56,53,50,47],[622,495,156,51,54,57,59,62,65,67,69,71,70,66,67,71,76,80,83,86,88,90,91,92,92,91,90,89,86,84,81,77,72,68,67,70,69,67,65,62,59,57,54,51],[634,495,142,56,58,60,62,64,66,68,70,72,74,73,73,74,77,79,82,84,86,87,87,88,88,87,87,86,84,82,80,77,74,72,72,72,70,68,66,64,62,60,58,56],[647,495,125,59,61,63,64,66,68,69,71,72,74,75,76,76,77,79,80,81,82,83,83,83,83,83,82,82,81,80,78,77,76,75,73,72,71,69,68,66,64,63,61,59],[660,495,95,62,63,64,65,67,68,69,70,71,72,73,74,74,75,76,76,77,77,77,78,78,78,77,77,77,76,76,75,74,74,73,72,71,70,69,68,67,65,64,63,62],[672,495,52,63,64,65,65,66,66,67,68,68,69,69,69,70,70,71,71,71,71,71,71,71,71,71,71,71,71,71,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[685,495,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,523,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[49,523,63,3,5,8,10,12,15,17,19,21,23,24,26,27,29,30,31,32,32,33,33,33,33,33,32,32,31,30,29,27,26,24,23,21,19,17,15,12,10,8,5,3],[61,523,107,3,7,11,15,19,23,26,30,33,36,39,42,45,47,49,51,52,53,54,54,54,54,54,53,52,51,49,47,45,42,39,36,33,30,26,23,19,15,11,7,3],[73,523,129,3,8,13,17,22,27,31,35,39,43,47,50,53,56,58,60,62,63,64,65,65,65,64,63,62,60,58,56,53,50,47,43,39,35,31,27,22,17,13,8,3],[84,523,146,3,9,14,19,25,30,35,40,44,49,53,56,60,63,66,68,70,71,72,73,73,73,72,71,70,68,66,63,60,56,53,49,44,40,35,30,25,19,14,9,3],[96,523,159,3,9,15,21,27,32,38,43,48,53,57,61,65,68,71,74,76,77,79,79,79,79,79,77,76,74,71,68,65,61,57,53,48,43,38,32,27,21,15,9,3],[108,523,169,3,9,16,22,28,34,40,46,51,56,61,65,69,72,76,78,80,82,83,84,84,84,83,82,80,78,76,72,69,65,61,56,51,46,40,34,28,22,16,9,3],[120,523,178,3,10,16,23,30,36,42,48,53,59,64,68,72,76,79,82,85,86,88,89,89,89,88,86,85,82,79,76,72,68,64,59,53,48,42,36,30,23,16,10,3],[132,523,187,3,10,17,24,31,37,44,50,56,61,67,71,76,80,83,86,89,90,92,93,93,93,92,90,89,86,83,80,76,71,67,61,56,50,44,37,31,24,17,10,3],[144,523,195,3,10,18,25,32,39,46,52,58,64,69,74,79,83,86,90,92,94,96,96,97,96,96,94,92,90,86,83,79,74,69,64,58,52,46,39,32,25,18,10,3],[156,523,201,3,11,18,26,33,40,47,54,60,66,71,77,81,85,89,92,95,97,98,99,100,99,98,97,95,92,89,85,81,77,71,66,60,54,47,40,33,26,18,11,3],[167,523,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,102,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[179,523,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[191,523,207,3,11,19,26,34,41,48,55,62,68,73,79,84,88,92,95,98,100,101,102,103,102,101,100,98,95,92,88,84,79,73,68,62,55,48,41,34,26,19,11,3],[203,523,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,100,102,103,103,103,102,100,98,95,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[215,523,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,96,98,100,102,103,103,103,102,100,98,96,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[227,523,209,3,11,19,26,34,41,49,55,62,68,74,79,84,88,92,95,97,99,101,102,102,101,101,99,97,95,92,88,84,79,74,68,62,55,49,41,34,26,19,11,3],[239,523,209,3,11,19,26,34,42,49,56,62,68,74,79,83,86,89,92,94,96,98,99,99,99,98,96,94,92,89,86,83,79,74,68,62,56,49,42,34,26,19,11,3],[250,523,210,3,11,19,27,34,42,49,56,62,68,72,74,78,82,86,89,92,94,95,96,96,96,95,93,91,88,85,81,78,78,74,68,62,56,49,42,34,27,19,11,3],[262,523,210,3,11,19,27,34,42,49,56,62,67,67,70,75,81,85,88,90,92,93,94,94,94,93,91,89,86,83,78,74,71,71,68,62,56,49,42,34,27,19,11,3],[274,523,210,3,11,19,27,34,42,49,56,62,65,63,69,75,80,84,87,89,91,92,92,92,92,91,90,88,85,82,78,72,66,62,64,62,56,49,42,34,27,19,11,3],[286,523,210,3,11,19,27,34,42,49,55,59,58,62,69,76,80,84,86,87,88,89,91,91,91,90,89,87,84,82,78,73,65,56,54,60,56,49,42,34,27,19,11,3],[298,523,210,3,11,19,27,34,42,49,52,50,53,62,70,76,79,82,83,84,84,86,88,90,89,88,86,84,82,80,77,73,66,56,49,55,55,49,42,34,27,19,11,3],[310,523,209,3,11,19,26,34,41,48,46,46,54,63,70,75,77,79,80,80,81,83,86,89,88,86,82,79,78,77,75,72,67,58,47,47,54,49,41,34,26,19,11,3],[322,523,209,3,11,19,26,34,41,46,44,47,56,64,69,72,75,78,79,78,78,80,86,90,89,84,78,76,76,75,73,70,66,59,48,44,52,49,41,34,26,19,11,3],[333,523,208,3,11,19,26,34,41,43,44,50,57,64,68,71,74,76,78,78,78,81,88,94,92,85,77,75,74,73,71,67,64,58,49,43,49,48,41,34,26,19,11,3],[345,523,207,3,11,19,26,34,40,43,46,53,59,64,68,71,74,77,78,79,80,84,93,99,98,89,80,75,74,72,70,66,62,57,49,41,43,47,41,34,26,19,11,3],[357,523,207,3,11,19,26,34,39,43,49,56,61,66,70,73,76,78,80,81,84,90,99,106,105,96,85,78,76,73,70,67,62,57,50,42,41,46,41,34,26,19,11,3],[369,523,206,3,11,18,26,34,39,44,52,59,64,69,73,76,79,81,82,84,88,96,105,112,111,103,91,82,78,75,73,69,65,60,53,45,42,46,41,34,26,18,11,3],[381,523,205,3,11,18,26,33,40,46,54,62,67,72,76,79,81,83,85,88,93,101,111,117,117,109,97,87,81,78,75,72,68,63,56,48,43,46,41,33,26,18,11,3],[393,523,204,3,11,18,26,33,40,47,56,64,69,74,78,81,84,86,88,91,97,107,116,121,120,114,103,92,85,81,78,75,71,65,59,51,44,45,41,33,26,18,11,3],[405,523,204,3,11,18,26,33,40,48,57,65,71,76,80,83,86,88,90,94,101,110,117,121,121,116,106,95,88,84,81,77,73,68,61,52,42,41,40,33,26,18,11,3],[416,523,203,3,11,18,26,33,41,49,59,67,72,77,82,85,88,90,91,95,102,108,114,117,117,113,105,96,90,86,83,80,75,69,63,53,42,40,40,33,26,18,11,3],[428,523,202,3,11,18,26,33,41,50,60,68,74,78,83,86,89,91,93,95,100,105,109,111,111,107,102,96,90,87,85,81,77,71,64,56,46,41,39,33,26,18,11,3],[440,523,201,3,11,18,26,33,41,51,60,69,75,79,83,87,90,92,94,96,100,103,106,107,107,104,100,96,91,88,86,82,77,72,65,57,47,41,39,33,26,18,11,3],[452,523,199,3,11,18,25,33,42,52,61,69,75,80,84,87,90,92,95,98,101,104,106,107,107,105,101,97,93,89,86,83,78,73,66,57,46,40,39,33,25,18,11,3],[464,523,198,4,11,19,26,34,43,52,62,69,75,80,84,87,90,93,96,99,102,105,108,108,108,106,102,98,94,90,86,83,78,72,66,58,48,42,39,33,26,19,11,4],[476,523,196,6,13,20,27,35,43,53,62,69,75,80,84,87,90,93,96,99,103,106,108,108,108,106,102,98,94,90,86,82,78,72,65,58,49,43,40,34,27,20,13,6],[488,523,194,8,15,22,29,36,45,54,62,69,75,80,84,87,90,92,95,98,102,105,107,107,106,104,101,97,92,89,86,82,77,71,65,57,49,43,42,36,29,22,15,8],[499,523,192,12,19,25,31,38,46,55,63,69,75,80,84,87,90,92,94,97,101,105,106,107,106,104,100,95,91,88,85,81,77,71,64,56,49,45,43,38,31,25,19,12],[511,523,189,16,22,28,34,41,48,56,63,70,76,80,84,87,90,92,94,98,102,105,107,108,107,105,101,96,91,88,85,81,77,71,64,55,48,45,45,40,34,28,22,16],[523,523,186,21,27,32,38,43,50,57,64,70,76,80,84,87,90,93,96,99,102,105,107,107,106,105,101,97,92,89,85,81,77,71,64,56,48,47,48,43,38,32,27,21],[535,523,183,26,31,36,41,46,52,58,64,71,76,80,84,87,90,93,96,99,102,104,105,105,105,103,101,97,93,89,85,81,77,71,64,57,52,53,51,46,41,36,31,26],[547,523,178,31,36,40,45,49,54,59,65,71,76,80,84,88,91,94,97,99,102,103,104,104,104,102,100,97,93,90,86,81,76,71,64,57,54,57,54,49,45,40,36,31],[559,523,174,37,41,45,49,53,56,61,65,71,76,80,84,88,91,95,98,100,102,104,104,104,104,102,100,97,94,90,86,81,76,70,63,57,56,59,56,53,49,45,41,37],[571,523,168,42,45,49,52,56,59,63,66,71,76,80,84,88,92,95,98,101,103,104,105,105,104,103,101,98,95,91,86,81,76,70,64,61,63,62,59,56,52,49,45,42],[582,523,161,47,50,53,56,59,62,65,68,71,75,80,84,88,91,95,97,100,101,102,103,103,102,101,100,97,94,90,86,82,76,71,67,68,67,65,62,59,56,53,50,47],[594,523,151,51,54,57,59,62,64,67,69,71,75,79,83,86,89,92,94,96,97,98,98,98,98,97,96,94,91,89,85,81,77,73,72,71,69,67,64,62,59,57,54,51],[606,523,138,56,58,60,62,64,66,68,70,72,74,77,80,83,85,87,89,90,91,91,92,92,91,91,90,89,87,85,83,80,77,75,73,72,70,68,66,64,62,60,58,56],[618,523,122,59,61,62,64,66,67,69,70,72,73,75,76,78,80,81,82,83,84,84,85,85,84,84,84,83,82,81,79,78,76,74,73,72,70,69,67,66,64,62,61,59],[630,523,93,62,63,64,65,66,68,69,70,71,72,72,73,74,75,75,76,76,77,77,77,78,77,77,77,77,76,75,75,74,73,72,72,71,70,69,68,66,65,64,63,62],[642,523,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[653,523,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,515,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[50,515,66,3,6,8,10,13,15,17,20,22,24,26,27,29,30,31,32,33,34,34,35,35,35,34,34,33,32,31,30,29,27,26,24,22,20,17,15,13,10,8,6,3],[63,515,113,3,7,12,16,20,24,28,31,35,38,42,44,47,49,52,53,55,56,57,57,57,57,57,56,55,53,52,49,47,44,42,38,35,31,28,24,20,16,12,7,3],[76,515,137,3,8,13,18,23,28,33,37,42,46,49,53,56,59,62,64,65,67,68,68,69,68,68,67,65,64,62,59,56,53,49,46,42,37,33,28,23,18,13,8,3],[89,515,155,3,9,15,20,26,31,37,42,47,51,56,59,63,66,69,72,74,75,76,77,77,77,76,75,74,72,69,66,63,59,56,51,47,42,37,31,26,20,15,9,3],[101,515,168,3,9,16,22,28,34,40,45,51,56,60,65,68,72,75,78,80,82,83,84,84,84,83,82,80,78,75,72,68,65,60,56,51,45,40,34,28,22,16,9,3],[114,515,179,3,10,16,23,30,36,42,48,54,59,64,69,73,76,80,83,85,87,88,89,89,89,88,87,85,83,80,76,73,69,64,59,54,48,42,36,30,23,16,10,3],[127,515,189,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,93,93,94,93,93,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[140,515,198,3,10,18,25,32,39,46,53,59,65,70,75,80,84,88,91,93,96,97,98,98,98,97,96,93,91,88,84,80,75,70,65,59,53,46,39,32,25,18,10,3],[153,515,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[166,515,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,98,100,102,104,105,105,105,104,102,100,98,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[179,515,217,3,11,19,27,35,43,50,57,64,71,77,82,87,92,96,99,102,104,106,107,107,107,106,104,102,99,96,92,87,82,77,71,64,57,50,43,35,27,19,11,3],[192,515,218,3,11,19,27,35,43,51,58,65,71,77,83,88,92,96,100,103,105,107,108,108,108,107,105,103,100,96,92,88,83,77,71,65,58,51,43,35,27,19,11,3],[205,515,219,3,11,19,28,36,43,51,58,65,71,77,83,88,93,97,100,103,105,107,108,108,108,107,105,103,100,97,93,88,83,77,71,65,58,51,43,36,28,19,11,3],[218,515,220,3,11,20,28,36,43,51,58,65,72,78,83,89,93,97,101,104,106,107,108,109,108,107,106,104,101,97,93,89,83,78,72,65,58,51,43,36,28,20,11,3],[230,515,221,3,11,20,28,36,44,51,58,65,72,78,84,89,93,97,101,104,106,108,109,109,109,108,106,104,101,97,93,89,84,78,72,65,58,51,44,36,28,20,11,3],[243,515,221,3,11,20,28,36,44,51,59,65,72,78,84,89,94,98,101,104,106,108,109,109,109,108,106,104,101,98,94,89,84,78,72,65,59,51,44,36,28,20,11,3],[256,515,222,3,11,20,28,36,44,51,59,66,72,78,84,89,93,96,99,102,104,106,107,107,107,106,105,103,100,97,94,89,84,78,72,66,59,51,44,36,28,20,11,3],[269,515,222,3,11,20,28,36,44,51,59,66,72,78,83,86,90,93,97,100,102,104,105,105,105,104,103,101,98,95,92,89,84,78,72,66,59,51,44,36,28,20,11,3],[282,515,222,3,11,20,28,36,44,51,59,66,72,77,79,82,87,92,95,98,101,102,103,104,104,103,102,100,97,94,90,86,82,78,72,66,59,51,44,36,28,20,11,3],[295,515,222,3,11,20,28,36,44,51,59,66,70,71,75,81,87,91,95,98,100,102,102,103,103,102,101,99,97,94,90,85,80,76,71,65,59,51,44,36,28,20,11,3],[308,515,222,3,11,20,28,36,44,51,59,62,62,67,74,81,87,91,95,98,100,101,102,102,102,102,101,99,97,94,90,86,81,74,67,63,59,51,44,36,28,20,11,3],[321,515,222,3,11,20,28,36,44,51,57,55,57,67,76,83,88,92,96,98,100,101,102,103,102,102,101,100,98,95,92,88,83,76,68,61,58,51,44,36,28,20,11,3],[334,515,221,3,11,20,28,36,44,51,57,53,58,69,78,85,89,93,96,98,100,102,102,103,103,102,101,100,98,96,93,89,85,78,70,61,56,51,44,36,28,20,11,3],[346,515,221,3,11,20,28,36,44,51,54,52,60,71,80,85,89,92,94,96,98,100,102,102,102,101,100,98,97,95,93,90,86,80,71,62,54,50,44,36,28,20,11,3],[359,515,220,3,11,20,28,36,44,50,48,50,61,71,78,83,86,89,91,92,94,97,100,101,101,99,96,94,94,92,91,88,85,80,73,63,53,48,43,36,28,20,11,3],[372,515,220,3,11,20,28,36,43,49,47,51,60,69,74,79,82,85,86,86,88,92,97,100,99,95,91,89,89,88,87,85,82,78,72,63,53,46,42,36,28,20,11,3],[385,515,219,3,11,19,28,35,43,48,47,52,59,66,71,75,78,81,82,83,84,89,96,101,98,92,87,85,85,84,83,81,77,74,69,62,52,45,41,35,28,19,11,3],[398,515,218,3,11,19,27,35,43,44,46,53,59,64,69,73,77,79,81,81,83,89,99,104,101,92,85,83,82,82,80,77,74,70,66,60,53,45,40,35,27,19,11,3],[411,515,217,3,11,19,27,35,42,42,46,54,60,66,70,74,77,80,81,83,86,94,104,109,106,96,87,83,82,81,80,76,73,69,64,59,53,45,40,35,27,19,11,3],[424,515,216,3,11,19,27,35,42,43,47,56,62,68,72,76,79,81,83,85,91,100,110,114,111,101,92,86,83,82,80,77,73,69,65,60,53,45,40,35,27,19,11,3],[437,515,216,3,11,19,27,35,42,43,48,57,64,70,74,78,81,83,85,89,95,106,115,120,116,106,96,89,85,83,81,79,75,71,67,61,54,45,40,35,27,19,11,3],[450,515,215,3,11,19,27,35,42,43,50,59,66,72,76,80,83,85,88,92,101,112,121,124,121,112,100,92,88,85,83,80,77,73,68,62,54,45,40,35,27,19,11,3],[463,515,214,3,11,19,27,35,41,44,52,61,67,73,78,81,84,87,90,96,106,117,124,127,124,116,105,95,90,87,85,82,79,74,69,63,54,44,39,35,27,19,11,3],[475,515,212,3,11,19,27,34,39,42,52,62,68,74,79,83,86,88,91,97,107,117,124,127,125,118,107,96,91,88,86,83,80,75,69,63,54,44,39,34,27,19,11,3],[488,515,211,3,11,19,27,34,38,42,53,62,69,75,80,83,86,88,91,97,104,113,119,122,120,114,105,96,91,89,87,84,80,75,70,63,54,44,39,34,27,19,11,3],[501,515,210,4,12,19,27,35,39,44,54,62,69,75,79,83,86,88,91,96,101,106,111,113,111,107,101,95,91,89,87,84,80,75,70,63,54,43,39,34,27,19,12,4],[514,515,208,6,13,21,28,35,40,46,54,62,68,74,79,83,86,88,92,96,100,103,106,107,106,103,99,95,91,89,86,84,80,75,69,63,54,44,39,35,28,21,13,6],[527,515,206,8,16,23,30,37,41,45,53,60,67,73,78,82,85,88,92,96,100,103,105,105,105,102,99,95,91,88,86,83,79,74,68,62,53,45,41,37,30,23,16,8],[540,515,203,12,19,26,33,39,42,46,52,59,65,72,76,80,83,86,90,95,99,102,104,105,104,102,98,94,90,87,84,81,77,72,66,60,52,45,42,39,33,26,19,12],[553,515,200,16,23,29,35,41,44,45,51,58,64,70,75,78,81,84,88,93,97,100,102,103,102,100,96,92,88,85,82,79,75,70,64,57,51,47,46,42,35,29,23,16],[566,515,197,21,27,33,39,44,46,46,50,57,63,69,73,77,80,83,87,92,96,99,100,101,100,98,94,89,85,82,80,77,73,68,61,54,48,47,49,44,39,33,27,21],[579,515,193,26,31,37,42,47,51,49,51,56,62,67,72,76,79,83,87,91,95,98,100,100,99,97,93,88,84,81,78,75,71,66,59,52,46,47,51,47,42,37,31,26],[592,515,189,31,36,41,46,50,54,53,51,54,60,66,71,75,79,83,87,90,94,96,97,98,97,95,92,88,84,81,77,74,69,64,57,51,47,50,54,50,46,41,36,31],[604,515,184,37,41,45,49,54,58,58,52,53,58,64,70,74,79,83,87,90,93,94,95,95,95,93,90,87,84,80,76,72,67,61,54,49,51,58,57,54,49,45,41,37],[617,515,178,42,46,49,53,57,60,62,56,52,57,63,69,74,79,83,87,90,92,94,94,94,94,92,90,87,83,79,75,70,65,59,52,50,60,63,60,57,53,49,46,42],[630,515,171,47,50,53,57,60,63,66,65,58,58,64,70,75,79,83,87,90,92,93,94,94,93,92,90,87,83,79,75,70,65,59,55,58,67,66,63,60,57,53,50,47],[643,515,160,51,54,57,60,62,65,67,69,69,66,67,72,76,80,84,86,89,90,91,92,92,91,90,88,86,83,80,76,72,68,66,69,70,70,67,65,62,60,57,54,51],[656,515,146,56,58,60,62,64,67,69,71,72,73,72,74,77,80,82,84,86,87,87,88,88,88,87,86,84,82,80,77,74,73,74,74,72,71,69,67,64,62,60,58,56],[669,515,129,59,61,63,64,66,68,69,71,73,74,75,76,77,79,80,81,82,83,83,83,83,83,83,82,81,80,79,78,76,76,75,74,73,71,69,68,66,64,63,61,59],[682,515,98,62,63,64,65,67,68,69,70,71,72,73,74,75,75,76,77,77,78,78,78,78,78,78,77,77,77,76,75,75,74,73,72,71,70,69,68,67,65,64,63,62],[695,515,53,63,64,65,65,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,72,72,72,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,65,65,64,63],[708,515,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[28,512,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[41,512,64,3,5,8,10,12,15,17,19,21,23,25,26,28,29,30,31,32,33,33,34,34,34,33,33,32,31,30,29,28,26,25,23,21,19,17,15,12,10,8,5,3],[54,512,109,3,7,11,15,19,23,27,30,34,37,40,43,45,48,50,51,53,54,55,55,55,55,55,54,53,51,50,48,45,43,40,37,34,30,27,23,19,15,11,7,3],[67,512,131,3,8,13,18,23,27,32,36,40,44,48,51,54,57,59,61,63,64,65,66,66,66,65,64,63,61,59,57,54,51,48,44,40,36,32,27,23,18,13,8,3],[80,512,149,3,9,14,20,25,30,35,40,45,49,54,57,61,64,67,69,71,72,74,74,74,74,74,72,71,69,67,64,61,57,54,49,45,40,35,30,25,20,14,9,3],[93,512,162,3,9,15,21,27,33,38,44,49,54,58,62,66,69,72,75,77,79,80,81,81,81,80,79,77,75,72,69,66,62,58,54,49,44,38,33,27,21,15,9,3],[106,512,173,3,10,16,22,29,35,41,46,52,57,62,66,70,74,77,80,82,84,85,86,86,86,85,84,82,80,77,74,70,66,62,57,52,46,41,35,29,22,16,10,3],[119,512,182,3,10,17,23,30,36,43,49,54,60,65,69,74,77,81,84,86,88,89,90,90,90,89,88,86,84,81,77,74,69,65,60,54,49,43,36,30,23,17,10,3],[131,512,190,3,10,17,24,31,38,45,51,57,62,68,73,77,81,85,88,90,92,93,94,95,94,93,92,90,88,85,81,77,73,68,62,57,51,45,38,31,24,17,10,3],[144,512,198,3,10,18,25,32,39,46,53,59,65,70,76,80,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,76,70,65,59,53,46,39,32,25,18,10,3],[157,512,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,101,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[170,512,209,3,11,19,26,34,41,49,55,62,68,74,79,84,89,92,96,98,101,102,103,103,103,102,101,98,96,92,89,84,79,74,68,62,55,49,41,34,26,19,11,3],[183,512,210,3,11,19,27,34,42,49,56,62,69,74,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,74,69,62,56,49,42,34,27,19,11,3],[196,512,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,102,103,104,104,104,103,102,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[209,512,212,3,11,19,27,34,42,49,56,63,69,75,80,85,90,94,97,100,102,103,104,105,104,103,102,100,97,94,90,85,80,75,69,63,56,49,42,34,27,19,11,3],[222,512,212,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[235,512,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,93,97,99,102,103,104,104,104,103,101,99,97,93,90,85,81,75,69,63,56,49,42,35,27,19,11,3],[248,512,213,3,11,19,27,35,42,50,57,63,70,75,80,84,88,92,96,98,100,102,103,103,103,102,100,98,95,92,88,84,80,75,70,63,57,50,42,35,27,19,11,3],[261,512,213,3,11,19,27,35,42,50,57,63,70,75,79,83,87,91,95,98,100,101,102,102,102,101,99,97,94,91,87,82,78,75,70,63,57,50,42,35,27,19,11,3],[274,512,214,3,11,19,27,35,42,50,57,63,68,72,77,83,87,91,95,97,99,100,101,101,101,100,98,96,94,90,86,81,75,71,68,63,57,50,42,35,27,19,11,3],[287,512,214,3,11,19,27,35,42,50,57,62,64,70,77,83,88,92,95,97,99,100,100,100,100,99,98,96,94,91,87,81,75,68,63,61,57,50,42,35,27,19,11,3],[300,512,214,3,11,19,27,35,42,50,56,57,61,70,79,84,89,92,94,96,97,99,99,100,99,98,97,95,93,90,87,82,76,68,59,55,56,50,42,35,27,19,11,3],[312,512,213,3,11,19,27,35,42,49,54,54,61,72,80,85,88,90,91,93,94,96,98,98,98,96,94,91,90,88,85,82,77,69,59,51,53,49,42,35,27,19,11,3],[325,512,213,3,11,19,27,35,42,49,50,53,63,73,79,83,86,87,88,89,90,93,96,97,96,93,89,87,86,85,83,80,76,70,60,50,47,49,42,35,27,19,11,3],[338,512,213,3,11,19,27,35,42,47,47,53,64,72,77,81,83,85,85,85,86,89,94,97,95,89,85,83,83,82,80,78,74,69,60,50,45,48,42,35,27,19,11,3],[351,512,212,3,11,19,27,34,42,44,46,54,63,70,74,78,80,82,83,83,83,87,95,99,95,88,82,81,81,80,78,75,71,67,60,51,45,46,42,34,27,19,11,3],[364,512,211,3,11,19,27,34,41,44,48,55,63,68,72,75,79,81,82,82,83,88,97,102,98,89,82,80,80,79,76,72,69,64,59,51,44,42,41,34,27,19,11,3],[377,512,210,3,11,19,27,34,41,45,50,57,63,68,72,75,78,81,82,83,85,92,102,107,103,93,85,81,80,78,76,72,68,64,59,52,44,41,41,34,27,19,11,3],[390,512,210,3,11,19,27,34,41,45,51,59,64,69,73,76,79,81,83,85,89,98,108,112,109,99,89,83,81,79,77,73,70,65,60,53,44,41,41,34,27,19,11,3],[403,512,209,3,11,19,26,34,40,45,53,61,66,71,75,79,81,83,85,88,93,103,113,118,114,104,93,87,83,81,78,76,72,68,62,55,46,42,41,34,26,19,11,3],[416,512,208,3,11,19,26,34,39,45,54,62,68,74,78,81,83,85,87,91,98,109,119,123,120,110,98,90,86,83,80,78,74,70,64,57,49,43,41,34,26,19,11,3],[429,512,207,3,11,19,26,34,38,44,55,64,70,75,80,83,85,87,90,94,103,114,123,125,123,115,103,94,88,85,83,80,76,72,66,59,50,43,40,34,26,19,11,3],[442,512,206,3,11,19,26,34,39,45,56,65,71,77,81,84,87,89,92,97,107,117,124,126,124,118,107,97,90,87,84,81,78,73,67,61,51,43,40,34,26,19,11,3],[455,512,205,3,11,18,26,33,39,46,57,66,73,78,82,86,88,90,92,97,106,114,120,123,121,115,107,97,91,88,86,83,79,74,68,62,53,43,39,33,26,18,11,3],[468,512,204,3,11,18,26,33,39,46,57,67,73,78,83,86,88,90,92,97,103,108,113,116,114,109,103,96,91,88,86,84,80,75,69,62,52,42,37,33,26,18,11,3],[481,512,203,3,11,18,26,33,40,47,58,67,74,79,83,86,88,90,93,96,101,105,108,109,108,104,100,96,91,88,86,83,80,75,70,63,53,42,37,33,26,18,11,3],[494,512,202,4,11,19,26,34,41,49,58,67,73,78,82,85,87,90,93,97,100,104,106,106,105,103,100,96,92,88,85,83,79,75,69,62,54,44,38,33,26,19,11,4],[506,512,200,6,13,20,27,35,42,50,58,65,71,77,81,84,87,89,93,97,101,104,105,106,105,103,100,96,92,88,85,82,78,73,68,61,53,45,40,34,27,20,13,6],[519,512,198,8,15,22,29,36,42,49,57,64,70,75,79,82,85,88,92,96,100,103,105,106,105,103,100,96,91,86,83,80,76,71,66,60,53,46,42,36,29,22,15,8],[532,512,196,12,19,25,32,38,44,49,56,63,68,73,77,80,83,85,89,94,98,101,103,104,103,101,98,94,88,84,81,78,74,70,64,58,51,47,44,38,32,25,19,12],[545,512,193,16,22,29,35,41,45,48,54,61,67,72,76,79,81,84,88,93,97,99,101,102,101,99,96,92,87,82,79,76,73,68,63,56,49,46,46,41,35,29,22,16],[558,512,190,21,27,32,38,43,46,48,54,60,66,71,75,78,81,84,88,93,97,100,102,102,101,100,97,92,87,82,79,75,72,67,61,55,48,46,48,43,38,32,27,21],[571,512,186,26,31,36,41,46,48,49,54,59,64,69,74,77,81,84,88,93,97,100,102,102,102,100,97,92,87,83,78,75,71,66,60,54,48,49,51,46,41,36,31,26],[584,512,182,31,36,41,45,50,53,53,53,57,63,68,72,77,81,84,88,92,96,99,100,101,100,98,95,91,87,83,78,74,69,64,58,52,50,55,54,50,45,41,36,31],[597,512,177,37,41,45,49,53,57,58,56,56,61,66,71,76,80,84,88,92,95,97,98,99,98,97,94,91,87,83,78,73,68,62,55,50,53,59,57,53,49,45,41,37],[610,512,171,42,45,49,53,56,60,63,63,59,60,65,71,76,80,85,89,92,95,97,98,98,98,96,94,91,87,83,78,73,67,60,54,54,62,63,60,56,53,49,45,42],[623,512,164,47,50,53,56,59,62,65,67,67,64,66,71,76,81,85,88,91,94,96,97,97,96,95,93,91,87,83,78,73,67,62,60,66,67,65,62,59,56,53,50,47],[636,512,154,51,54,57,59,62,64,67,69,71,71,70,73,77,81,84,87,90,92,93,93,94,93,93,91,89,86,83,79,74,70,68,70,71,69,67,64,62,59,57,54,51],[649,512,141,56,58,60,62,64,66,68,70,72,73,74,75,77,80,83,85,86,88,88,89,89,89,88,87,86,84,82,79,76,74,74,73,72,70,68,66,64,62,60,58,56],[662,512,124,59,61,63,64,66,67,69,71,72,73,75,76,77,78,80,81,82,83,83,83,84,83,83,83,82,81,79,78,76,75,75,73,72,71,69,67,66,64,63,61,59],[675,512,94,62,63,64,65,66,68,69,70,71,72,73,73,74,75,76,76,77,77,77,77,78,77,77,77,77,76,76,75,74,73,73,72,71,70,69,68,66,65,64,63,62],[688,512,51,63,64,65,65,66,66,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[700,512,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[36,517,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[48,517,61,3,5,8,10,12,14,16,18,20,22,24,25,27,28,29,30,31,31,32,32,32,32,32,31,31,30,29,28,27,25,24,22,20,18,16,14,12,10,8,5,3],[61,517,104,3,7,11,15,18,22,26,29,32,35,38,41,43,46,47,49,50,51,52,53,53,53,52,51,50,49,47,46,43,41,38,35,32,29,26,22,18,15,11,7,3],[73,517,125,3,8,12,17,22,26,30,34,38,42,46,49,52,54,57,59,60,61,62,63,63,63,62,61,60,59,57,54,52,49,46,42,38,34,30,26,22,17,12,8,3],[85,517,141,3,8,14,19,24,29,34,39,43,47,51,55,58,61,64,66,68,69,70,71,71,71,70,69,68,66,64,61,58,55,51,47,43,39,34,29,24,19,14,8,3],[97,517,154,3,9,15,20,26,31,37,42,47,51,55,59,63,66,69,71,73,75,76,77,77,77,76,75,73,71,69,66,63,59,55,51,47,42,37,31,26,20,15,9,3],[110,517,164,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,80,81,82,82,82,81,80,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[122,517,173,3,10,16,22,29,35,41,46,52,57,62,66,70,74,77,80,82,84,85,86,86,86,85,84,82,80,77,74,70,66,62,57,52,46,41,35,29,22,16,10,3],[134,517,181,3,10,17,23,30,36,43,49,54,60,65,69,73,77,81,83,86,88,89,90,90,90,89,88,86,83,81,77,73,69,65,60,54,49,43,36,30,23,17,10,3],[147,517,189,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,93,93,94,93,93,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[159,517,195,3,10,18,25,32,39,46,52,58,64,69,74,79,83,86,90,92,94,95,96,97,96,95,94,92,90,86,83,79,74,69,64,58,52,46,39,32,25,18,10,3],[171,517,199,3,10,18,25,32,40,46,53,59,65,70,76,80,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,76,70,65,59,53,46,40,32,25,18,10,3],[184,517,200,3,11,18,25,33,40,47,53,59,65,71,76,81,85,89,92,94,96,98,99,99,99,98,96,94,92,89,85,81,76,71,65,59,53,47,40,33,25,18,11,3],[196,517,201,3,11,18,26,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,26,18,11,3],[208,517,201,3,11,18,26,33,40,47,54,60,66,71,77,81,86,89,92,95,97,99,99,100,99,99,97,95,92,89,86,81,77,71,66,60,54,47,40,33,26,18,11,3],[220,517,202,3,11,18,26,33,40,47,54,60,66,72,77,82,86,89,93,95,97,99,100,100,100,99,97,95,93,89,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[233,517,202,3,11,18,26,33,40,47,54,60,66,72,77,82,85,89,92,95,97,98,99,99,99,98,97,95,92,89,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[245,517,203,3,11,18,26,33,40,47,54,60,66,72,77,81,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,77,72,66,60,54,47,40,33,26,18,11,3],[257,517,203,3,11,18,26,33,40,47,54,60,66,71,75,79,84,87,91,93,95,96,97,97,97,96,95,93,90,87,83,78,74,71,66,60,54,47,40,33,26,18,11,3],[270,517,203,3,11,18,26,33,40,47,54,60,65,69,74,79,84,88,91,93,95,96,96,97,96,95,94,92,90,87,83,78,72,68,65,60,54,47,40,33,26,18,11,3],[282,517,203,3,11,18,26,33,40,47,54,59,62,68,74,80,85,88,91,93,94,96,96,96,96,95,94,92,90,87,83,78,72,65,61,60,54,47,40,33,26,18,11,3],[294,517,203,3,11,18,26,33,40,47,54,55,60,68,76,81,85,88,90,92,93,94,95,95,95,94,93,91,89,86,83,79,73,65,58,58,54,47,40,33,26,18,11,3],[307,517,203,3,11,18,26,33,40,47,52,53,60,70,77,81,84,86,87,89,90,92,94,94,94,92,90,88,86,85,82,79,74,66,57,53,53,47,40,33,26,18,11,3],[319,517,203,3,11,18,26,33,40,47,49,53,62,70,76,80,82,84,85,85,87,89,92,94,93,90,87,85,83,82,80,78,74,67,58,51,51,47,40,33,26,18,11,3],[331,517,202,3,11,18,26,33,40,46,47,53,62,70,74,78,80,82,83,83,84,87,91,94,92,88,83,82,81,80,78,76,72,67,58,49,46,46,40,33,26,18,11,3],[343,517,202,3,11,18,26,33,40,44,47,54,62,68,72,76,78,81,81,81,82,85,92,96,93,86,81,80,79,78,76,73,70,65,58,49,45,46,40,33,26,18,11,3],[356,517,201,3,11,18,26,33,40,44,48,55,62,67,71,74,77,80,81,81,81,86,94,99,96,87,81,79,79,77,75,71,68,63,57,50,45,45,40,33,26,18,11,3],[368,517,200,3,11,18,25,33,39,44,50,57,63,67,71,75,78,80,81,82,84,90,99,104,101,91,83,80,79,77,75,71,67,63,58,51,44,42,39,33,25,18,11,3],[380,517,200,3,11,18,25,33,38,44,51,59,64,69,73,76,79,81,82,84,87,95,104,110,107,97,87,82,80,78,76,72,69,64,59,53,45,41,39,33,25,18,11,3],[393,517,199,3,10,18,25,32,38,44,53,61,67,71,75,78,81,82,84,86,91,100,110,115,112,102,92,85,82,80,77,75,71,67,61,55,47,41,39,33,25,18,10,3],[405,517,198,3,10,18,25,32,39,46,55,63,69,74,78,81,83,85,87,90,95,105,115,119,117,108,96,88,85,82,80,77,74,69,63,56,48,42,39,32,25,18,10,3],[417,517,197,3,10,18,25,32,39,47,57,65,70,75,80,83,85,87,89,93,100,110,119,122,120,112,101,92,87,85,82,79,76,71,65,58,48,41,39,32,25,18,10,3],[430,517,196,3,10,18,25,32,39,47,57,66,72,77,81,84,87,89,91,95,103,112,119,122,121,114,104,94,89,86,84,81,78,73,67,59,49,42,39,32,25,18,10,3],[442,517,195,3,10,18,25,32,40,48,59,67,73,78,82,86,88,90,91,95,102,110,115,118,117,111,103,95,90,88,85,83,79,74,68,61,50,43,39,32,25,18,10,3],[454,517,194,3,10,18,25,32,40,49,59,68,74,79,83,86,88,90,92,95,100,105,109,112,110,106,100,95,90,88,86,84,80,75,69,62,51,43,38,32,25,18,10,3],[466,517,193,3,10,18,25,32,39,48,59,68,75,79,83,86,88,90,92,95,99,103,106,107,106,103,99,95,91,88,86,84,80,76,70,63,52,43,38,32,25,18,10,3],[479,517,192,4,11,18,25,32,39,49,59,68,74,79,83,86,88,90,93,96,100,103,105,105,105,103,99,95,92,89,86,83,80,75,70,63,54,45,39,32,25,18,11,4],[491,517,190,6,13,20,26,33,40,50,59,67,73,78,82,85,87,89,92,96,100,103,105,105,105,103,100,96,92,88,85,83,79,74,69,62,54,46,40,33,26,20,13,6],[503,517,188,8,15,22,28,35,41,50,59,66,72,77,81,83,85,88,91,95,99,102,104,105,104,102,99,95,91,87,84,81,77,73,67,61,53,46,41,35,28,22,15,8],[516,517,186,12,18,25,31,37,43,50,58,65,71,76,79,82,84,86,88,92,97,100,102,103,102,100,97,93,89,85,82,80,76,71,66,60,52,47,43,37,31,25,18,12],[528,517,183,16,22,28,34,39,44,50,56,64,70,75,78,81,83,85,88,93,97,99,101,102,101,99,97,93,88,84,81,78,75,70,65,58,51,47,45,39,34,28,22,16],[540,517,180,21,26,32,37,42,46,50,56,63,68,73,77,80,83,86,89,93,97,100,102,103,102,100,97,93,88,84,81,78,74,69,64,57,49,47,47,42,37,32,26,21],[553,517,177,26,31,36,41,45,49,51,56,62,67,72,76,79,83,86,90,93,97,100,102,103,102,100,97,93,88,84,80,77,73,68,63,56,50,49,50,45,41,36,31,26],[565,517,173,31,36,40,45,49,52,53,56,61,66,71,75,79,83,86,90,93,96,99,100,101,100,99,96,92,88,84,80,76,72,67,61,55,52,54,53,49,45,40,36,31],[577,517,168,37,41,44,48,52,55,55,55,59,64,69,74,78,83,86,90,93,96,98,99,100,99,98,95,92,89,84,80,76,71,65,59,54,55,58,56,52,48,44,41,37],[589,517,163,42,45,49,52,55,59,60,58,60,63,68,73,78,83,87,91,94,96,98,99,99,99,98,95,92,89,85,80,75,70,64,58,57,61,62,59,55,52,49,45,42],[602,517,156,47,50,53,56,59,61,64,66,66,66,69,73,78,83,87,90,93,95,97,98,98,97,96,94,92,89,85,80,75,70,65,63,66,66,64,61,59,56,53,50,47],[614,517,146,51,54,56,59,61,64,66,68,70,71,72,74,78,82,85,88,91,92,94,94,94,94,93,92,90,87,84,80,76,72,69,70,70,68,66,64,61,59,56,54,51],[626,517,134,56,58,60,62,64,66,68,69,71,73,74,75,78,81,83,85,86,88,88,89,89,89,88,87,86,84,82,79,76,74,73,73,71,69,68,66,64,62,60,58,56],[639,517,118,59,61,62,64,66,67,69,70,71,73,74,75,76,78,79,81,82,82,83,83,83,83,83,82,81,80,79,78,76,75,74,73,71,70,69,67,66,64,62,61,59],[651,517,90,62,63,64,65,66,67,68,69,70,71,72,73,74,74,75,75,76,76,77,77,77,77,77,76,76,76,75,74,74,73,72,71,70,69,68,67,66,65,64,63,62],[663,517,49,63,64,65,65,66,66,67,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,67,66,66,65,65,64,63],[676,517,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]]]");function qd(i){const{x:e,d:t,a:n,v:s,steer:r,px:a,pd:o,pa:l,boatSpeed:c,stroke:u,distance:h}=i;return{x:e,d:t,a:n,v:s,steer:r,px:a,pd:o,pa:l,boatSpeed:c,stroke:u,distance:h}}function w6(i,e,t){const n={...i};for(const s of Object.keys(e))n[s]=e[s]+(i[s]-e[s])*wt(t,0,1);return n}function Ta(i,e){const t=Math.min(Math.abs(i-ue(e)),Math.abs(i-Ct(e)));return Cn(i,e)+Dr(i,e)+(t<5?.065:t<12?.02:-.09)}function Yd(i,e,t){return En.some(([n,s,r,a])=>Math.abs(i-n)<r+t&&Math.abs(e-s)<a+t)}function Kd(i,e,t,n){const s=e-i.x,r=t-i.d;return Math.abs(s*Math.cos(i.a)-r*Math.sin(i.a))<1.14+n&&Math.abs(s*Math.sin(i.a)+r*Math.cos(i.a))<2.55+n}function E6(i,e,t,n){const s=Math.max(1,Math.hypot(e,t)),r=(n?5:2.55)/60/s,a=Math.cos(i.pa),o=Math.sin(i.pa),l=r*(a*e+o*t),c=r*(a*t-o*e),u=i.px,h=i.pd;function f(d,_){var M;return!(_<ns||_>Ht||Math.min(Math.abs(d-ue(_)),Math.abs(d-Ct(_)))>36||d<(((M=at(_))==null?void 0:M.near)??-1/0)+1||i.tent&&Math.hypot(d-ue(1770)+9,_-1774)<2.1||Math.abs(Cn(d,_)-Cn(u,h))>.33||Yd(d,_,.23)||Kd(i,d,_,.2))}return f(u+l,h+c)?(i.px+=l,i.pd+=c):f(u+l,h)?i.px+=l:f(u,h+c)&&(i.pd+=c),Math.hypot(i.px-u,i.pd-h)}class T6{constructor(){ls(this,"heading",0);ls(this,"radius",0);ls(this,"tilt",0)}update(e,t,n,s,r,a){const o=e.mode==="drive",l=o?e.x:e.px,c=o?e.d:e.pd,u=a?1:-Math.expm1(-r*(o?11:20)),h=t-this.heading;this.heading+=Math.atan2(Math.sin(h),Math.cos(h))*u,this.tilt+=(n-this.tilt)*u;const f=Math.sin(this.heading),d=-Math.cos(this.heading);let _=s;const M=o?2.9:e.mode==="sit"?1.55:.48;for(let S=M;S<s;S+=.13){const y=l-f*S,A=c+d*S;if(e.mode==="boat"&&pl(y,A,1.45)||Yd(y,A,.19)||!o&&Kd(e,y,A,.14)||e.mode!=="boat"&&Cn(y,A)>Ta(l,c)+1.25){_=Math.max(M,S-.19);break}}e.mode==="boat"&&Math.abs(c-3350)<80&&(this.radius=Math.min(this.radius,_)),this.radius+=(_-this.radius)*(a?1:-Math.expm1(-r*(_<this.radius?24:6)));const g=(e.mode==="boat"?at(c).level:o?Ye(c)+.07:Ta(l,c))+(o?1.3:e.mode==="sit"?1.04:1.22),x=(o?.25:e.mode==="boat"?.38:.29)-this.tilt;return{x:l-f*this.radius,d:c+d*this.radius,y:Math.max(g+this.radius*x,Ta(l-f*this.radius,c+d*this.radius)+.35),aimY:g}}}const A6=new Pd,Jd=[];function ff(){return Promise.all(Jd)}function _n(i,e=!1){let t,n;Jd.push(new Promise((r,a)=>{t=r,n=a}));const s=A6.load(i,()=>t(),void 0,()=>n(new Error("Could not load scenery. Check your connection and reload.")));return e||(s.colorSpace=Xt),s.wrapS=s.wrapT=is,s.anisotropy=4,s}function R6(){const i=_n("./reflection.webp");i.mapping=Ma;const e=_n("./tarmac.webp"),t=_n("./tarmac-n.webp",!0),n=_n("./tarmac-r.webp",!0),s=new Et({map:e,normalMap:t,normalScale:new Ie(.29,.29),roughnessMap:n,roughness:.58,envMap:i,envMapIntensity:.56,vertexColors:!0});s.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 float damp = texture2D(roughnessMap, vRoughnessMapUv * .19).g;
 float lane=pow(abs(sin(vRoughnessMapUv.x*6.3)),6.);
 float patchy=texture2D(roughnessMap,vRoughnessMapUv*.71+vec2(.2,.8)).g;
 roughnessFactor *= mix(.6,1.34,smoothstep(.6,.87,damp))*(1.-lane*.22);
 diffuseColor.rgb*=.91+.14*patchy-.055*lane;
 `)};const r=_n("./earth.webp"),a=new Et({map:r,vertexColors:!0}),o=new Et({map:_n("./meadow.webp"),color:9747548,vertexColors:!0}),l=new Et({map:n,vertexColors:!0,roughness:.65}),c=new Et({map:_n("./stone.webp"),color:11574147,envMap:i,bumpMap:_n("./stone.webp",!0),bumpScale:.012}),u=_n("./trees.webp"),h=_n("./plants.webp");u.anisotropy=h.anisotropy=1;const f=p=>new It({map:p,alphaTest:.39,side:vn,vertexColors:!0,forceSinglePass:!0}),d=new Et({map:_n("./verge.webp"),vertexColors:!0}),_=_n("./planks.webp"),M=_n("./iron.webp");return _.repeat.set(2,1.2),{env:i,planks:_,verge:d,iron:M,asphalt:s,grass:o,earth:a,stripe:l,stone:c,canopy:f(u),understory:f(h)}}const C6=[[[.01,.35],[.01,.35],[.01,.35],[.01,.354],[.01,.354]],[[.379,.625],[.38,.626],[.382,.66],[.354,.686],[.35,.686]],[[.64,.999],[.64,.999],[.66,.999],[.69,.999],[.69,.999]]];function rl(i,e){const t=[],n=[],s=[],r=[];function a(l,c,u,h,f,d,_,M,p=!1){const g=e?4:1,x=t.length/3;for(let S=0;S<=g;S++){const y=S/g,A=M*(e?.22+.67*y:.07+.66*y);for(let b=0;b<=1;b++){const m=f*(b-.5);if(t.push(c+m*Math.cos(_),u+y*d,-h-m*Math.sin(_)),e){const v=p?l===0?.236:.078:0;n.push(C6[l][S][b],.005+.993*(v+(1-v)*y))}else n.push(l%2*.5+.006+b*.488,(l<2?.515:.012)+y*.48);s.push(A,A*.994,A*.93)}if(S>0){const b=x+S*2;r.push(b-2,b-1,b,b,b-1,b+1)}}}function o(){const l=new Pt;l.setAttribute("position",new je(t,3)),l.setAttribute("uv",new je(n,2)),l.setAttribute("color",new je(s,3)),l.setIndex(r);const c=new Oe(l,i);return c.castShadow=e,c}return{add:a,mesh:o}}function P6(i,e,t,n){const s=rl(t.canopy,!0),r=rl(t.understory,!1);function a(o,l,c,u){const h=at(l);if(l>=3600&&l<4e3&&o<ue(l)&&o>ue(l)-47||Math.abs(l-6350)<95&&h&&o<h.far-10||h&&o<ue(l)-7&&o>h.far-4)return;const f=Cn(o,l)-.52,d=(n()-.5)*.86+(h&&o<h.far?1.53:-Math.sign(o-ue(l))*.49),_=c*(u===1?.68:.72+n()*.25),M=.45+n()*.51;s.add(u,o,f,l,_,c,d,M)}for(const[o,{x:l,d:c,h:u}]of ws.entries()){if(c<e||c>=e+100)continue;const h=at(c).level;for(let f=0;f<3;f++){const d=o+f*Math.PI/3;s.add(f===1?0:2,l,h+4.1+.42*Math.sin(o),c,u*1.52,u*.76,d,1.06+.19*Math.sin(o),!0),r.add(2,l+Math.cos(d)*1.5,h+4.16+.44*Math.sin(o+f),c+Math.sin(d)*1.5,7,4.3,d,.8)}}for(let o=0;o<(e<1900?360:185);o++){const l=e+n()*100,c=ue(l)+(n()-.5)*205,u=Math.min(Math.abs(c-ue(l)),Math.abs(c-Ct(l)));u<16||Uh(l)&&u<42||a(c,l,8+n()*18,o%9===0?1:o%2?2:0)}for(let o=e;o<e+100;o+=.5){const l=at(o);if(l&&l.offset<100&&Number.isInteger(o)){const f=l.far-1.1-3.1*Math.sin(o*1.61)**2,d=1.65+2.3*Math.sin(o*2.354)**2;r.add(o%2?2:3,f,Cn(f,o)-.6,o,d*1.36,d,1.54+.52*Math.sin(o*4.37),.42+.22*Math.sin(o*1.84)**2),o>6200?o%5===0&&Math.sin(o*.078)>.03&&a(l.far-5,o,4+Math.sin(o*3.4)**2*6,o%3):o%4===0&&a(l.far-5,o,10+6*Math.sin(o*.8)**2,2)}const c=Ot.some(f=>Math.abs(o-f)<15),u=Uh(o),h=Ye(o);for(const f of[-1,1]){const d=ue(o);if(!(f<0&&ci(o))){if(f<0&&o>=3600&&o<4e3){if(Number.isInteger(o))for(let _=0;_<16;_++){const M=d-8.8-_*1.94;r.add(0,M,h+.12,o,2.44,.63+n()*.26,.8+n()*.6,.81)}continue}if(c){if(o>1900||u){if(u&&Number.isInteger(o))for(let _=0;_<10;_++){const M=d+f*(19+_*2.62);r.add(2,M,Cn(M,o)-.34,o,3.5,2,-f*.8,.79)}continue}Number.isInteger(o)&&f===1&&(a(d+17+n()*9,o,10+n()*11,o%4===0?1:2),r.add(3,d+14,h-.31,o,5.6,4.7,-.7,.8));continue}if(!(f<0&&Math.abs(d-Ct(o))>1&&Math.abs(d-Ct(o))<21)){if(o%7===0&&(!u||o%24===0)){const _=d+f*(9+n()*5);a(_,o,9+n()*10,n()<.205?1:n()>.5?0:2)}for(let _=0;_<(e<1900?3:2);_++){const M=d+f*(5.16+n()*3.9),p=.35+n()*.83;r.add(_<2?0:1,M,h-.23,o+n(),p*1.61,p,.8*(n()-.5),.52+n()*.59)}if(Number.isInteger(o)){const _=1+n()*2.1;if(r.add(o%5===0?3:o%3===0?2:1,d+f*(8.2+n()*(f<0&&at(o)?2:4)),h-.36,o,_*1.53,_,n()-.5,.72),u)for(let M=0;M<10;M++){const p=d+f*(12+3.2*M);r.add(2,p,Cn(p,o)-.36,o,3.42,1.98,-f*.8,.65+n()*.31)}}}}}}i.add(s.mesh(),r.mesh())}function L6(i,e){const t=new G,n=new Ni({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{sunUv:{value:new Ie},light:{value:0},aspect:{value:1}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform vec2 sunUv;uniform float light,aspect;
 void main(){
 vec2 p=(st-sunUv)*vec2(aspect,1.);
 float d=length(p);
 float glare=light*(.28*exp(-5.*d)+.32*exp(-19.*d));
 float edge=.27*smoothstep(.32,.79,length(st-.5));
 gl_FragColor=vec4(mix(vec3(.005,.012,.019),vec3(1.,.69,.29),glare/max(.001,glare+edge)),glare+edge);
 #include <colorspace_fragment>
 }`}),s=new Oe(new jt(2,2),n);return s.frustumCulled=!1,s.renderOrder=100,i.add(s),(r,a)=>{e.updateMatrixWorld(),t.set(.066,.142,-1).transformDirection(e.matrixWorldInverse),n.uniforms.light.value=t.z<-.2&&!r&&!a?1:0,t.applyMatrix4(e.projectionMatrix),n.uniforms.sunUv.value.set(t.x*.5+.5,t.y*.5+.5),n.uniforms.aspect.value=innerWidth/innerHeight}}const cu=[1518145,7612471,16772571,15655350,12917302,1648715,6797222,3553345],uu=[0,1,2,-1,3,4,5,-1,-1];function Zd(i){const e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){const r=(s+n*128)*4,a=7*Math.sin(s*39+n*19)+6*((s+n)%2),o=i&&s%16<2?48:0;e[r]=e[r+1]=e[r+2]=194+a+o,e[r+3]=255}const t=new Ka(e,128,128);return t.wrapS=t.wrapT=is,t.generateMipmaps=!0,t.minFilter=Pi,t.magFilter=Qt,t.repeat.set(5,2),t.needsUpdate=!0,t}const I6=Zd(!1),N6=Zd(!0),D6=new er(1,18,14),hc=new Map;function U6(i){if(!hc.has(i)){const e=cu.includes(i)||i===1911100||i===15458508;hc.set(i,new Et({color:i,roughness:e?.97:.79,map:e?i===cu[7]?N6:I6:null}))}return hc.get(i)}function ms(i,e,t,n){const s=new _t;return i.add(s),s.position.set(e,t,n),s}function Ai(i,e,t,n,s,r){const a=new Oe(e,typeof t=="number"?U6(t):t);return a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,i.add(a),a}function wn(i,e,t,n,s,r,a,o){const l=Ai(i,D6,e,t,n,s);return l.scale.set(r,a,o),l}function Vi(i,e,t){const n=t.map(([a,o])=>new Ie(o,a)),s=new Qu(n,40),r=s.attributes.position;for(let a=0;a<r.count;a++){const[,o,l,c=0]=t[a%t.length],u=r.getY(a),h=Math.atan2(r.getX(a),r.getZ(a)),d=1+Math.min(1,o*10)*Math.sin(Math.PI*(a%t.length)/(t.length-1))*(.024*Math.sin(9*h+3*u)+.018*Math.sin(15*h-11*u));r.setX(a,r.getX(a)*d),r.setZ(a,r.getZ(a)*l/(o||1)*d+c)}return s.computeVertexNormals(),Ai(i,s,e,0,0,0)}function gs(i,e,t,...n){const s=new Ml(n.map(([r,a,o])=>new G(r,a,o)));return Ai(i,new Za(s,12,t,6,!1),e,0,0,0)}function F6(i,e,t,n){const s=ms(i,0,.669,.004),r=1446676,a=b6[e],o=[],l=[],c=[],u=[],h=[],f=new Fe(n),d=new Fe(r),_=ud.smoothstep,M=80;for(let x=0;x<a.length;x++){const[S,y,A,...b]=a[x],m=x/(a.length-1),v=_(m,.67,1),T=A*445e-6,w=.157-m*.267,R=.003+.061*v;for(let P=0;P<M;P++){const N=(P-20)*Math.PI/40,O=Math.cos(N),F=Math.sin(N),H=Math.max(O,0),k=F*T,K=P<=40?b[P]/1e3:R+O*T*(1.34-.48*v),D=.32+.33*_(-O,-.24,.57)+.025*Math.sin(4*N),X=1-_(m,D-.035,D+.03),ae=.001*(X*(1-_(O,.15,.85)))*Math.sin(P*7+x*11);o.push(k+F*ae,w+ae,K+O*ae),l.push((e%4+(y+F*A)/1e3)/4,1-(Math.floor(e/4)+S/1e3)/2);const oe=f.clone().lerp(d,X);if(c.push(oe.r,oe.g,oe.b),u.push(_(H,.12,.68)*_(m,.018,.135)*(1-_(m,.93,1))),x){const q=x*M+P,j=x*M+(P+1)%M;h.push(q-M,q,j,j,j-M,q-M)}}}const p=new Pt;for(const[x,S,y]of[["position",o,3],["uv",l,2],["color",c,3],["blend",u,1]])p.setAttribute(x,new je(S,y));p.setIndex(h),p.computeVertexNormals();const g=new Et({map:t,vertexColors:!0,roughness:.84});g.onBeforeCompile=x=>{x.vertexShader=`attribute float blend;varying float portraitMix;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
portraitMix=blend;`),x.fragmentShader=`varying float portraitMix;
`+x.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb=mix(diffuseColor.rgb, texture2D(map,vMapUv).rgb,portraitMix);`)},Ai(s,p,g,0,0,0);for(const x of[-1,1])wn(s,n,.096*x,.001,.001,.015,.03,.018),wn(s,n,.096*x,-.019,.003,.012,.016,.013),(e===6||e===7)&&gs(s,1578009,.003,[x*.072,.021,.063],[x*.087,.018,.041],[x*.101,.024,-.007]);if(e===1||e===2){const x=e===1,S=[],y=[],A=[[],[]];for(const[m,v,T,w]of[[.169,.003,.004,.9],[.158,.055,.071,.85],[.13,.09,.111,.82],[.086,.11,.136,.85],[.015,.121,.141,.91],[-.045,.125,.143,.89],[-.124,.136,.148,.77],[-.184,.16,.144,.92],[-.262,.175,.148,1.48],[-.334,.159,.15,1.71]]){const R=S.length/3;for(let P=0;P<=44;P++){const N=w+(2*Math.PI-2*w)*P/44,O=.003*Math.sin(13*N+m*3)*_(-m,-.04,.24),F=Math.sin(N)*(v+O),H=Math.cos(N)*(T+O)-.003;S.push(F,m,H),(P===0||P===44)&&A[P===0?0:1].push(new G(F,m,H));const k=R+P;R&&P&&y.push(k-46,k-1,k,k,k-45,k-46)}}const b=new Pt;b.setAttribute("position",new je(S,3)),b.setIndex(y),b.computeVertexNormals(),Ai(s,b,new Et({color:x?6758450:r,side:vn}),0,0,0);for(const m of A)Ai(s,new Za(new Ml(m),32,x?.003:.009,6,!1),x?14462064:2301472,0,0,0)}return s}function No(i,e){const t=new _t,n=ms(t,0,.91,0),s=ms(n,0,0,0),r=cu[i],a=[12154192,10379840,13141089,12089677,10971462,10183237,9920329,9590589][i],o=i===0||i===7,l=i>=1&&i<=4,c=i===1||i===2,u=l?15458508:1911100;Vi(s,r,[[l?-.23:-.077,.201,.14],[0,.185,.123],[.032,.19,.122],[.044,.184,.117],[.056,.187,.121],[.13,c?.15:.174,.108],[.22,.177,.115],[.32,.195,.122],[.39,.215,.121],[.432,.219,.114],[.48,.17,.098],[.523,.082,.072],[.526,.001,.001]]),Vi(s,a,[[.47,.091,.083],[.516,.067,.065],[.552,.058,.056,-.004],[.608,.055,.055,-.007],[.665,.062,.055,-.007]]);const h=ms(s,0,.004,0);if(Vi(h,o?16774106:i===6?5607299:r,[[.493,.098,.096],[.515,.09,.094],[o||l?.538:.522,.076,.083],[o||l?.538:.524,.062,.061]]),o){for(const p of[-1,1]){const g=new Pt;g.setAttribute("position",new je([p*.061,.517,.102,p*.152,.462,.108,p*.113,.412,.128,p*.155,.406,.115,0,.171,.124,p*.047,.369,.137],3)),g.setIndex([0,1,2,0,2,5,5,2,3,5,3,4]),g.computeVertexNormals(),Ai(s,g,new Et({color:i===0?2373452:4605262,side:vn}),0,0,0)}for(let p=0;p<2;p++)wn(s,1053722,0,.151-p*.09,.117,.009,.009,.004)}i===6&&(gs(s,4816242,.006,[-.087,.506,.035],[-.06,.489,.089],[0,.478,.105],[.06,.489,.089],[.087,.506,.035]),gs(s,5344642,.002,[-.129,.355,.096],[-.117,.287,.102],[-.084,.27,.114],[-.048,.29,.121],[-.047,.356,.125],[-.129,.355,.096]));const f=F6(s,i,e,a),d=new Oe(new Tr(.37,24),new It({color:1447698,transparent:!0,opacity:.31,depthWrite:!1}));if(d.rotation.x=-Math.PI/2,d.position.y=.024,d.scale.y=.72,t.add(d),i===6){for(const p of[-1,1])gs(s,5519138,.019,[p*.159,.17,.066],[p*.158,.383,.099],[p*.132,.5,.016],[p*.129,.434,-.12],[p*.126,.22,-.148]);wn(s,5716777,0,.265,-.149,.166,.215,.088),wn(s,11168045,0,.231,-.177,.157,.178,.087),wn(s,8078887,0,.18,-.228,.118,.084,.057),gs(s,5322017,.01,[-.133,.34,-.204],[0,.31,-.257],[.133,.34,-.204])}const _=[],M=[];for(const p of[-1,1]){const g=ms(n,.096*p,0,0);Vi(g,u,[[-.424,.065,.074],[-.35,.072,.077],[-.1,.085,.093],[.015,.076,.078],[.04,.068,.07]]);const x=ms(g,0,-.413,0);Vi(x,u,[[-.418,.059,.063],[-.39,.065,.06],[-.16,.067,.075],[-.04,.062,.068],[.036,.063,.069]]),wn(x,2105120,0,-.433,.037,.069,.058,.139),wn(x,i===6?14866107:1249810,0,-.47,.04,.071,.023,.14),_.push({thigh:g,shin:x});const S=ms(s,.196*p,.399,0);S.rotation.z=p*.116,Vi(S,i===6?a:r,[[-.322,.031,.037],[-.288,.052,.057],[-.244,.056,.062],[-.157,.065,.071],[-.1,.068,.074],[-.019,.074,.082],[.023,.069,.079],[.056,.05,.06],[.071,.021,.031],[.074,.001,.001]]),i===6&&Vi(S,r,[[-.176,.068,.074],[-.174,.076,.081],[-.163,.076,.081],[-.157,.074,.079],[-.09,.077,.085],[-.02,.079,.09],[.021,.076,.086],[.058,.058,.065],[.075,.024,.032],[.079,.001,.001]]);const y=ms(S,0,-.29,0);Vi(y,i===6?a:r,[[-.28,.032,.037],[-.248,.036,.039],[-.215,.041,.051],[-.066,.059,.062],[.027,.051,.055]]),i!==6&&Vi(y,r,[[-.265,.04,.046],[-.261,.044,.048],[-.224,.044,.049],[-.218,.04,.045]]),wn(y,a,0,-.292,.005,.032,.058,.047);for(let A=0;A<4;A++){const b=wn(y,a,-p*.008,-.352+.004*Math.abs(A-2),-.025+.02*A,.014,.039-.004*Math.abs(A-2),.011);b.rotation.z=-p*.24}wn(y,a,-p*.03,-.285,.038,.016,.043,.019),p===1&&wn(y,2105376,0,-.228,0,.046,.024,.061),M.push({shoulder:S,elbow:y})}if(o){const p=new Pt;p.setAttribute("position",new je([-.065,.519,.089,0,.517,.096,.065,.519,.089,-.064,.435,.115,0,.435,.126,.064,.435,.115,-.045,.33,.128,0,.33,.132,.045,.33,.128,0,.207,.125],3)),p.setIndex([0,3,1,1,3,4,1,4,2,2,4,5,3,6,4,4,6,7,4,7,5,5,7,8,6,9,7,7,9,8]),p.computeVertexNormals(),Ai(s,p,16774886,0,0,0);for(let g=0;g<3;g++)wn(s,12298386,0,.433-g*.068,.133,.005,.005,.004)}if(l||i===5){gs(s,i===2?16358038:i===1?14064217:i===3?13408605:2695212,.012,[0,.49,.095],[0,.32,.124],[0,.185,.117]);for(let g=0;g<5;g++)wn(s,13806951,0,.453-g*.054,.133,.007,.007,.006)}if(c){const p=i===2?16361635:6957618;for(let g=0;g<4;g++)gs(s,p,.023,[-.18,.437+g*.011,.051],[-.071,.384+g*.019,.136],[.048,.361+g*.022,.145],[.171,.417+g*.014,.082],[.154+g*.014,.267,.116],[.073+g*.021,-.16,.153]);gs(s,i===2?16768975:14793083,.004,[-.18,.43,.073],[-.071,.379,.159],[.048,.356,.165],[.177,.421,.104],[.146,.27,.136],[.066,-.16,.171])}return t.scale.setScalar(c?.94:1),i===5&&(t.scale.x=1.13),{root:t,pose(p,g,x,S,y=0){n.position.y=x?.685:.91+Math.sin(p*2)*.018*g,s.rotation.y=Math.cos(p)*g*.14,s.rotation.x=y+(x?.13:g*.064),f.rotation.y=S,f.rotation.x=.025*Math.cos(p*2)*g,n.rotation.y=-.064*Math.cos(p)*g,s.rotation.z=.029*Math.sin(p)*g,_.forEach(({thigh:A,shin:b},m)=>{const v=Math.sin(p+m*Math.PI)*g;A.rotation.x=x?-1.57:-v*.55,b.rotation.x=x?1.54:Math.max(0,Math.cos(p+m*Math.PI))*g*.65,M[m].shoulder.rotation.x=x?-.58:v*.45+.052-y*1.55,M[m].elbow.rotation.z=(m?1:-1)*(-.11+.045*g),M[m].elbow.rotation.x=x?-.81:-.18-.35*g})}}}function O6(i,e){const t=_n("./people.webp"),n=[No(6,t),No(7,t)],s=uu.map((d,_)=>{if(d<0)return;const M=No(d,t),p=e[_];return i.add(M.root),M.root.position.set(p.x,Ye(p.d)+.04,-p.d),M}),r=[];function a(d){if(!r[d]){const _=No([1,4,2,3,5,3,4][d],t),M=Ai(_.root,new Rt(.247,.17,.49,12),11763521,0,1,-.244);M.name="basket";const p=Ai(_.root,new kt(.22,.295,.22),13341511,.336,.604,.04);p.name="bag",i.add(_.root),r[d]=_}return r[d]}n.forEach(d=>i.add(d.root));let o=0,l=0,c=0,u=0,h=0,f=!1;return(d,_,M)=>{r.forEach(b=>b.root.visible=!1);const p=d.mode==="drive"?d.d:d.pd;if(zf(d,p).forEach(({x:b,d:m,phase:v,role:T,facing:w},R)=>{if(Math.abs(p-m)>39)return;const P=a(R),N=T==="pick";P.root.visible=!0,P.root.position.set(b,Ta(b,m),-m),P.root.getObjectByName("basket").visible=N,P.root.getObjectByName("bag").visible=T==="shop",P.root.rotation.y=w,P.pose(v*22,T==="rest"?0:Math.abs(Math.cos(v))*.6,!1,.25*Math.sin(v),N?.36+.24*Math.sin(v*11):0)}),d.job===2&&!d.stage&&Math.abs(p-1120)<36){const b=a(6);b.root.visible=!0,b.root.getObjectByName("basket").visible=!1,b.root.getObjectByName("bag").visible=!0,b.root.position.set(ue(1120)+5.7,Ye(1120),-1117),b.root.rotation.y=-Math.PI/2,b.pose(0,0,!1,.23*Math.sin(M))}if(at(p))for(let b=0;b<2;b++){const m=Na(d,Ci(p),b,M);if(Math.abs(m.d-p)>62)continue;const v=a(5+b);v.root.visible=!0,v.root.getObjectByName("basket").visible=v.root.getObjectByName("bag").visible=!1,v.root.position.set(m.x+2.24*Math.sin(m.angle),m.y+.07,-m.d+2.24*Math.cos(m.angle)),v.root.rotation.y=m.angle+Math.PI,v.pose(0,0,!0,.26*Math.sin(M),.06*Math.cos(M*2))}const g=d.mode!=="drive",x=d.mode==="sit",S=d.px-u,y=d.pd-h,A=Math.hypot(S,y);if(!f||A>1)l=d.pa,c=0;else if(A>1e-4&&g){const b=Math.atan2(S,y)-l;l+=Math.atan2(Math.sin(b),Math.cos(b))*(1-Math.exp(-_*19)),o+=A*3.94}c+=(Math.min(1,A/Math.max(.001,_)/2.5)-c)*(1-Math.exp(-_*17)),f=g,u=d.px,h=d.pd,n.forEach((b,m)=>{if(b.root.visible=g&&m===Number(d.flags.includes("blazer")),!!b.root.visible){if(d.mode==="boat"){const v=Na(d,Ci(h),2,M);b.root.position.set(u,v.y+.014,-h),b.root.rotation.y=v.angle,b.pose(0,0,!0,0);return}if(b.root.position.set(u,Ta(u,h),-h),x){const v=[e[3],e[7],e[8]].find(T=>Math.hypot(T.x-u,T.d-h)<4);v&&b.root.position.set(v.x,Ye(v.d),-v.d)}b.root.rotation.y=Math.PI-(x?-Math.PI/2:l),b.pose(o,c,x,0)}}),s.forEach((b,m)=>{if(!b)return;const v=e[m],T=(f?u:d.x)-v.x,w=(f?h:d.d)-v.d;if(b.root.visible=Math.abs(w)<58,!b.root.visible)return;const P=(Math.hypot(T,w)<6?Math.atan2(T,-w):Math.sign(-v.x)*1.18)-b.root.rotation.y;b.root.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-_*6)),b.pose(0,0,!1,.11*Math.sin(d.time*.38+m))})}}const B6=[370,245,164,116],k6=[462,307,213,160,123,102,86,72,61];function ds(i,e,t,n,s,r,a,o,l){return{idle:i,up:e,down:t,launch:n,ratios:s,cylinders:r,tone:a,noise:o,insulation:l}}const hu=[ds(840,2680,1260,1150,B6,4,86,.68,.74),ds(700,3950,1710,1380,k6,8,71,1.05,.78),ds(740,3720,1480,1420,[490,320,212,158,123,99],6,112,.31,.76),ds(890,5150,2090,1800,[595,390,265,192,149,111],4,159,.5,.69),ds(650,3050,1200,1120,[415,260,180,132,98,80],6,91,.16,.46),ds(810,3480,1430,1340,[435,272,186,133,98],4,124,.34,.77),ds(960,4740,1980,1720,[690,435,291,208,163],3,190,.6,.86),ds(1320,4450,1850,2e3,[850,522,341,224],1,146,.85,.98)];class $d{constructor(e=0){ls(this,"id");ls(this,"gear",0);ls(this,"rpm",840);ls(this,"shift",0);this.id=e,this.rpm=hu[e].idle}display(e,t){return e<-.1?"R":t?"4L":Math.abs(e)<.14?"P":"D"+(this.gear+1)}update(e,t,n,s,r,a){const{ratios:o,idle:l,up:c,down:u,launch:h}=hu[this.id],f=Math.abs(e),d=n||e*t<0,_=r&&!d&&t!==0,M=e<0||e===0&&t<0;if(this.shift=Math.max(0,this.shift-a),s||M||f<1)this.gear=0,this.shift=0;else if(!this.shift){const b=this.gear;for(;this.gear<o.length-1&&f*o[this.gear]>c;)this.gear++;for(;this.gear>0&&f*o[this.gear]<u;)this.gear--;this.gear>b&&(this.shift=.135)}const p=f*(s?425:M?341:o[this.gear]),g=h+p*.33,x=_?Math.max(g,p+105):p,S=Math.max(l,Math.min(d?this.rpm:this.id===1?5800:c+700,x));this.rpm+=(S-this.rpm)*-Math.expm1(-a/(d?.052:S>this.rpm?.092:.075));const y=Math.min(1,Math.max(0,(this.rpm-900)/570)),A=_?1-.52*Math.min(1,this.shift/.1):d?.08:.23;return{rpm:this.rpm,load:A,blend:y,stopping:d,speed:f}}}const jd=1500;function z6(i){const t=576e4/jd,n=new Float32Array(50*t),s=[1,5,4,8,6,3,7,2];let r=1987;const a=()=>(r=Math.imul(1664525,r)+1013904223|0)/2147483648;for(let o=0;o<400;o++){const l=+(s[o%8]>4)===i,c=o*t/8+Math.round(24*a())+(s[o%8]>4?83:0)+(l?0:94),u=(l?1:.29)*(s[o%8]>4?1.23:.71)*(1+.24*a());let h=0;for(let f=0;f<3200;f++){const d=f/48e3,_=2*Math.PI*d;h+=.19*(a()-h);const M=Math.sin(_*71)*Math.exp(-96*d)+.52*Math.sin(_*151)*Math.exp(-129*d)+.33*Math.sin(_*307)*Math.exp(-221*d)+.21*Math.sin(_*519)*Math.exp(-303*d)+1.05*Math.min(1,f/32)*h*Math.exp(-134*d);n[(n.length+c+f)%n.length]+=u*M}}for(let o=0;o<n.length;o++)n[o]=Math.tanh(n[o]*1.4);return n}function G6(i,e){const t=i.createBuffer(2,192e3,48e3);for(let o=0;o<2;o++)t.copyToChannel(z6(o),o);const n=i.createBufferSource(),s=i.createBiquadFilter(),r=i.createBiquadFilter(),a=i.createGain();return n.buffer=t,n.loop=!0,a.gain.value=0,s.type="lowpass",s.Q.value=-3,r.type="highpass",r.frequency.value=24,r.Q.value=-3,n.connect(r).connect(s).connect(a).connect(e),n.start(),(o,l,c,u)=>{const h=i.currentTime;n.playbackRate.setTargetAtTime(o/jd,h,.021),s.frequency.setTargetAtTime((320+o*.24+l*2050)*(u?.51:1),h,.052),a.gain.setTargetAtTime(c*(u?.78:1)*(.116+.243*l),h,.025)}}function H6(i,e,t){const{cylinders:n,tone:s,noise:r,insulation:a}=hu[t],o=3200,l=i.createBuffer(1,o*40,48e3),c=l.getChannelData(0);let u=27+t;function h(){return u=Math.imul(u,1664525)+1013904223|0,u/2147483648}for(let p=0;p<40*n;p++){const g=t===2&&p%2===1,x=Math.round(p*o/n+h()*r*32+(g?91:0)),S=(1+h()*(t===4?.07:.19))*(p%2?1:.68+t*.024);let y=0;for(let A=0;A<2400;A++){const b=A/48e3,m=2*Math.PI*b*s;y+=.27*(h()-y);const T=(t===0||t===6||t===7?.39:.11)*Math.sin(m*7.1)*Math.exp(-b*410)+Math.sin(m)*Math.exp(-b*(t===7?66:107))+(.18+r*.46)*Math.sin(m*2.13)*Math.exp(-b*158)+(.12+r*.35)*Math.sin(m*4.7)*Math.exp(-b*234)+1.36*r*y*Math.min(1,A/24)*Math.exp(-b*130);c[(c.length+x+A)%c.length]+=S*T}}for(let p=0;p<c.length;p++)c[p]=Math.tanh(c[p]*(t===7?2.6:1.65));const f=i.createBufferSource(),d=i.createBiquadFilter(),_=i.createBiquadFilter(),M=i.createGain();return d.type="highpass",d.frequency.value=26,d.Q.value=-3,_.Q.value=-3,f.loop=!0,f.buffer=l,M.gain.value=0,f.connect(d).connect(_).connect(M).connect(e),f.start(),{id:t,stop(){M.gain.setTargetAtTime(0,i.currentTime,.013),f.stop(i.currentTime+.09),f.onended=()=>M.disconnect()},update(p,g,x,S){const y=i.currentTime,A=S?a:1;f.playbackRate.setTargetAtTime(p/1800,y,.022),_.frequency.setTargetAtTime((340+p*.27+g*s*18)*A,y,.04),M.gain.setTargetAtTime(x*A*(t===7?1.45:t===4?.72:1)*(.094+.242*g),y,.025)}}}let oa,Wo,_i;const uh=["./0.mp3","./1.mp3","./2.mp3","./3.mp3","./4.mp3",null,"./6.mp3","./7.mp3","./8.mp3"];function V6(i,e){const t=i.sampleRate,[n,s]=e===8?[.382354,5.38]:e===3?[3.830938,7.87]:[e===0?.283229:.05,i.duration-.05],r=Math.round(n*t),a=Math.round(s*t),o=Math.round(.1*t);for(let l=0;l<i.numberOfChannels;l++){const c=i.getChannelData(l);for(let u=0;u<o;u++){const h=.5-.5*Math.cos(Math.PI*u/(o-1));c[a-o+u]=c[a-o+u]*(1-h)+c[r+u]*h}}return{start:(r+o)/t,end:a/t}}let rn,vr;const fu=[],hh=[];let Aa=!1,Qd=uh.map(()=>0),e1=uh.map(()=>1);function t1(i){if(Aa=i,!i){rn==null||rn.suspend();return}if(window.AudioContext){if(!rn){const e=rn=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-8,t.knee.value=6,t.ratio.value=12,Wo=t,t.connect(e.destination),uh.forEach(async(n,s)=>{if(n)try{const r=await e.decodeAudioData(await(await fetch(n)).arrayBuffer());if(fu[s]=r,s===6)return;const a=e.createBufferSource(),o=e.createGain(),l=V6(r,s);a.loopStart=l.start,a.loopEnd=l.end,a.buffer=r,a.loop=!0,o.gain.value=0,s===8?(vr=e.createBiquadFilter(),vr.type="lowpass",vr.Q.value=-3,a.connect(vr).connect(o).connect(t)):a.connect(o).connect(t),a.start(0,l.start),hh[s]={source:a,volume:o},n1(s)}catch{console.warn("Sound unavailable",s)}})}rn.resume().catch(()=>{})}}function n1(i){const e=hh[i];!e||!rn||(e.volume.gain.setTargetAtTime(Qd[i],rn.currentTime,i===8||i===0?.022:.054),e.source.playbackRate.setTargetAtTime(e1[i],rn.currentTime,.022))}function df(i){if(!rn||!Aa||!fu[6])return;const e=rn.createBufferSource(),t=rn.createGain();e.buffer=fu[6],t.gain.value=i/55,e.connect(t).connect(rn.destination),e.start()}let zs=new $d;function i1(i,e){return zs.display(i,e)}function W6(i,e,t,n,s=0,r=!1,a=!1,o=0){const l=(n==null?void 0:n.vehicle)??0,c=l===1;(l!==zs.id||!n&&(zs.rpm!==840||zs.gear!==0))&&(zs=new $d(l));const{speed:u,load:h,rpm:f,blend:d,stopping:_}=zs.update(((n==null?void 0:n.v)??0)+Math.sign((n==null?void 0:n.v)||(n==null?void 0:n.pedal)||1)*((n==null?void 0:n.slip)??0)*5,(n==null?void 0:n.pedal)??0,(n==null?void 0:n.brake)??!1,(n==null?void 0:n.low)??!1,!!(n!=null&&n.fuel),s),M=n!=null&&n.fuel?i/45:0;Aa&&rn&&Wo&&(n&&!c&&(_i==null?void 0:_i.id)!==l&&(_i==null||_i.stop(),_i=H6(rn,Wo,l)),_i==null||_i.update(f,h,n&&!c?M:0,!!(n!=null&&n.cabin)),c&&!oa&&(oa=G6(rn,Wo)),oa==null||oa(f,h,c?M:0,!!(n!=null&&n.cabin)));const p=M*(c?n!=null&&n.cabin?.21:.31:l===7?0:l===0?.54:.16),g=Math.min(1,u/14)**.76*(_?1.52:1),x=n?.05/(1+u*.18):1;Aa&&vr&&rn&&vr.frequency.setTargetAtTime(1100+1.1*f+h*4e3,rn.currentTime,.036);const S=d*Math.PI/2;Qd=[p*Math.cos(S)*(.69+.29*h),x*e/(r?29:11),r?e/(n?190:85):0,a?0:g*t/155,a?g*t/132:0,0,0,o*x*e/49,p*Math.sin(S)*(.23+.56*h)*(.8+.2*f/2700)],e1=[Math.min(1.8,f/840),1,1,.7+u*.022,.78+u*.028,1,1,1,f/1740],Aa&&hh.forEach((y,A)=>n1(A))}const X6=()=>zs.rpm;function q6(i,e){const t={value:0},n={value:0},s=e.earth;s.bumpMap=s.map,s.bumpScale=.007,s.envMap=e.env,s.onBeforeCompile=F=>{Object.assign(F.uniforms,{stones:{value:e.stone.map},meadow:{value:e.grass.map},rain:t}),F.vertexShader=`attribute float groove; varying float cut;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
cut=groove;`),F.fragmentShader=`uniform sampler2D stones,meadow;uniform float rain; varying float cut;
`+F.fragmentShader.replace("#include <map_fragment>",`
 vec2 p=vMapUv*3.4;
 vec3 grit=texture2D(stones,vMapUv*2.6).rgb;
 float patchiness=texture2D(map,vMapUv*.31).r;
 float track=exp(-pow(abs(abs(p.x)-.84-.06*sin(p.y*.94))/(.12+.11*grit.r),2.));
 float edge=smoothstep(1.93,2.8,abs(p.x)+patchiness*.39+grit.g*.3);
 float water=rain*clamp(track*.92+cut*1.72-.35-patchiness*.81+.33*sin(p.y*2.3+p.x)+grit.r*.43,0.,1.)*(1.-edge);
 vec3 dirt=mix(texture2D(map,vMapUv).rgb,grit,smoothstep(.24,.87,patchiness+grit.g*.5)*.77);
 diffuseColor.rgb*=mix(dirt,texture2D(meadow,vMapUv*1.6).rgb*vec3(.66,1.31,.48),edge)*(1.-rain*.28-water*.28-cut*.31);
 `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(.92-.24*rain,.12,smoothstep(.13,.9,water));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),smoothstep(.5,.98,water))); `)};const r=new Et({color:5868677,envMap:e.env,envMapIntensity:.78,transparent:!0,opacity:.62,roughness:.17,metalness:.21,bumpMap:e.stone.map,bumpScale:.002,depthWrite:!1});r.onBeforeCompile=F=>{F.uniforms.flow=n,F.fragmentShader=`uniform float flow;
`+F.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 float crest=sin(32.*vBumpMapUv.x+flow*3.+sin(vBumpMapUv.y*16.))+sin(40.*vBumpMapUv.y+flow*2.);
 normal=normalize(normal+.041*vec3(crest,0.,sin(crest+flow)));
 diffuseColor.rgb+=.18*smoothstep(1.79,2.,crest);`)};const a=[],o=new bi(1,1),l=o.attributes.position;for(let F=0;F<l.count;F++){const H=l.getX(F),k=l.getY(F),K=l.getZ(F),D=1+.148*Math.sin(5*H+K)*Math.cos(7*k-H);l.setXYZ(F,H*D,k*D,K*D)}o.computeVertexNormals();const c=new Gt;let u=709;const h=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=new Map,d=[];for(const[F,H]of[...Gr,...Ss.map(k=>[k.d-44,k.d+44])])for(let k=F;k<H;k+=80){const K=Math.min(k+80,H),D=(k+K)/2,X=new _t;i.add(X),a.push({g:X,mid:D,span:(K-k)/2});const B=rl(e.understory,!1),ae=rl(e.canopy,!0);for(let Te=k;Te<K;Te+=.59)for(const et of[-1,1]){const Ue=Tn(Te)+et*(Ia(Te)-.2+h()*.98);if(Math.abs(Ue-ue(Te))<5.48)continue;const yt=.45+.92*h();if(B.add(h()>.43?0:2,Ue,Ye(Te)-.21,Te,yt*1.59,yt,.9-h()*1.8,.73),Math.abs(Te-4236)<42&&et<0)for(let ht=0;ht<6;ht++)B.add(2,Ue-2.55*ht,Ye(Te)-.32,Te,3.3,1.72,.55,.86);et<0&&!Ss.some(ht=>Math.abs(Te-ht.d)<45)&&h()<.21&&ae.add(0,Ue-1.7,Ye(Te)-.27,Te,9,11+h()*5,.4,1)}for(const Te of Pn)if(Te.d>=k&&Te.d<K)for(const et of[0,1.54])ae.add(0,Te.x,Ye(Te.d)+2.26,Te.d,7.8,8.5,et,.93,!0);X.add(B.mesh(),ae.mesh());const oe=_(D),q=oe*2+1,j=new jt(oe/2,K-k,q-1,(K-k)*2),z=j.getAttribute("position"),_e=j.getAttribute("uv"),Q=new yn(new Float32Array(z.count),1),Ne=new yn(new Float32Array(z.count*3),3),st=new Fe;for(let Te=0;Te<z.count;Te++){const et=K-Math.floor(Te/q)*.5,Ue=(Te%q-oe)*.25,yt=Tn(et)+Ue,ht=Math.abs(yt-ue(et)),qt=Ye(et)+(ht<5.35?-.035:.026)+Dr(yt,et);z.setXYZ(Te,yt,qt,-et),_e.setXY(Te,Ue/3.4,et/3.4);const bt=ji(yt,et,!1);if(st.set(bt==="Stone"||bt==="Wet stone"?14737364:bt==="Sand"?16772039:bt==="Moss"?7640148:bt==="Mud"?9595731:13085840),Ne.setXYZ(Te,st.r,st.g,st.b),ht>5.4){const We=Eu(yt,et);f.has(We)||f.set(We,[]),f.get(We).push({pos:z,cut:Q,index:Te,y:qt})}}j.setAttribute("color",Ne),j.setAttribute("groove",Q),j.computeVertexNormals();const De=new Oe(j,s);De.receiveShadow=!0,X.add(De);const Qe=(K-k)*(oe===10?18:7),nt=new Ga(o,e.stone,Qe);nt.count=0;for(let Te=0;Te<Qe;Te++){const et=k+h()*(K-k),Ue=Te%2?1:-1,yt=h()<.72,ht=Ue*(yt?oe*.25-.44+h()*.63:h()*1.84),qt=Tn(et)+ht;if(Math.abs(qt-ue(et))<5.65)continue;const bt=.015+h()**2*(yt?.32:.103);c.position.set(qt,Ye(et)+.012+Dr(qt,et),-et),c.scale.set(bt,bt*(.31+h()*.32),bt*.87),c.rotation.set(h()*.21,h()*6,h()*.22),c.updateMatrix(),nt.setMatrixAt(nt.count,c.matrix),nt.setColorAt(nt.count++,st.set(Math.abs(et-2436)<44?16777203:ji(qt,et,!0)==="Moss"?7443533:12363921).multiplyScalar(.6+h()*.56))}nt.receiveShadow=!0,nt.castShadow=!0,X.add(nt)}function _(F){return Ia(F)<4?10:16}for(const F of Ss){const H=F.kind==="Silt"?14:7;if(!F.depth&&H===7)continue;const k=new jt(5,H*2,20,H*4),K=new Oe(k,r);K.frustumCulled=!1,i.add(K),d.push({mesh:K,d:F.d,row:H})}const M=new Et({map:e.planks,color:6901819}),p=new It({color:16168001}),g=new Rt(.138,.224,4.9,9),x=new Rt(.223,.224,.147,10);for(const{x:F,d:H}of Pn){const k=new _t;i.add(k),a.push({g:k,mid:H,span:0}),k.position.set(F,Ye(H),-H);const K=new Oe(g,M);K.position.y=2.24,K.castShadow=!0,k.add(K);for(const D of[.73,1.04]){const X=new Oe(x,p);X.position.y=D,k.add(X)}}const S=new _t;i.add(S),a.push({g:S,mid:1706,span:6});for(let F=-4;F<=4;F++){const H=1706+F*.41,k=Tn(H)-3.46,K=Ye(H);for(let D=0;D<3;D++){const X=new Oe(o,e.stone);X.scale.set(.73,.53,.56),X.position.set(k-D*.51,K+.21+D*.49,-H),S.add(X)}if(F%3!==0){const D=new Oe(new jt(.49,2.64),r);D.position.set(k+.11,K+.79,-H),D.rotation.set(-.82,Math.PI/2,0,"YXZ"),S.add(D)}}const y=new Oe(new Rt(.021,.021,1,8),p);i.add(y);const A=new Ga(new bi(1,0),new It({transparent:!0,opacity:.78}),132);i.add(A),A.frustumCulled=!1;const b=Array.from({length:132},()=>({p:new G,v:new G,age:0,size:0,tint:new Fe}));let m=0,v=0,T=-1,w=new Map,R,P=-1,N=0;function O(F,H){for(const{pos:k,cut:K,index:D,y:X}of f.get(F)??[])k.setY(D,X-.012*H),K.setX(D,H/4),k.needsUpdate=K.needsUpdate=!0}return(F,H,k,K,D)=>{if(n.value=K,t.value=+k,R!==F.ruts||N!==F.ruts.length||P!==(F.ruts.at(-1)??-1)){const j=Tu(F.ruts);for(const z of w.keys())j.has(z)||O(z,0);for(const[z,_e]of j)w.get(z)!==_e&&O(z,_e);w=new Map(j),N=F.ruts.length,R=F.ruts,P=F.ruts.at(-1)??-1}a.forEach(({g:j,mid:z,span:_e})=>j.visible=Math.abs(z-H)<_e+115);for(const{mesh:j,d:z,row:_e}of d){if(j.visible=Math.abs(H-z)<125&&fl(z,k)>0,T===+k)continue;const Q=j.geometry,Ne=Q.getAttribute("position");for(let st=0;st<Ne.count;st++){const De=z+_e-Math.floor(st/21)*.5,Qe=Tn(De)+(st%21-10)*.25,nt=qs(Qe,De,k);Ne.setXYZ(st,Qe,Ye(De)+nt+(nt<.008?-.12:.033),-De)}Ne.needsUpdate=!0,Q.computeVertexNormals()}T=+k;const X=Pn[F.winch];if(y.visible=!!X,X){const j=new G(F.x,qo(F.x,F.d,F.ruts)+.58,-F.d),z=new G(X.x,Ye(X.d)+.81,-X.d);y.position.lerpVectors(j,z,.5),y.scale.y=j.distanceTo(z),y.quaternion.setFromUnitVectors(new G(0,1,0),z.sub(j).normalize())}const B=Math.abs(F.v),ae=qs(F.x,F.d,k),oe=ji(F.x,F.d,k)==="Mud";if(F.mode==="drive"&&(ae>0||oe||k&&Rs(F.x,F.d))&&(B>.45||F.slip>.2))for(v+=D*Math.min(180,12*B+80*F.slip);v>=1;){v--;const j=b[m++%b.length],z=m%2?1:-1,_e=F.a+z*1.57,Q=Math.min(1.7,.37+B*.09+ae+F.slip);j.p.set(F.x+.88*Math.sin(_e),qo(F.x,F.d,F.ruts)+ae+.086,-F.d-.88*Math.cos(_e)),j.v.set(Math.sin(_e)*(1+h())-Math.sin(F.a)*F.v*.42,Q*(1+h()*2.2),-Math.cos(_e)*(1+h())+Math.cos(F.a)*F.v*.42),j.age=.54,j.size=.013+h()*.036,j.tint.set(ae>.02?12772582:oe?7820086:9729884)}A.count=0;for(const j of b)if(!(j.age<=0)){if(j.age-=D,j.v.y-=9.81*D,j.p.addScaledVector(j.v,D),j.age<=0||j.p.y<Ye(-j.p.z)){j.age=0;continue}c.position.copy(j.p),c.scale.setScalar(j.size*Math.min(1,j.age*6)),c.updateMatrix(),A.setMatrixAt(A.count,c.matrix),A.setColorAt(A.count++,j.tint)}A.count&&(A.instanceMatrix.needsUpdate=!0,A.instanceColor.needsUpdate=!0)}}const la=new G;function Vn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;la.copy(e),la[n]=0,la.normalize();const c=.5*a/(a+o),u=1-la.angleTo(i)/l;return Math.sign(la[t])===1?u*c:o/(a+o)+c+c*(1-u)}class As extends kt{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new G,c=new G,u=new G(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=h.length/6,M=new G,p=.5/a;for(let g=0,x=0;g<h.length;g+=3,x+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/_)){case 0:M.set(1,0,0),d[x+0]=Vn(M,c,"z","y",r,n),d[x+1]=1-Vn(M,c,"y","z",r,t);break;case 1:M.set(-1,0,0),d[x+0]=1-Vn(M,c,"z","y",r,n),d[x+1]=1-Vn(M,c,"y","z",r,t);break;case 2:M.set(0,1,0),d[x+0]=1-Vn(M,c,"x","z",r,e),d[x+1]=Vn(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),d[x+0]=1-Vn(M,c,"x","z",r,e),d[x+1]=1-Vn(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),d[x+0]=1-Vn(M,c,"x","y",r,e),d[x+1]=1-Vn(M,c,"y","x",r,t);break;case 5:M.set(0,0,-1),d[x+0]=Vn(M,c,"x","y",r,e),d[x+1]=1-Vn(M,c,"y","x",r,t);break}}static fromJSON(e){return new As(e.width,e.height,e.depth,e.segments,e.radius)}}function Y6(i){const e=i===0,t=i===1,n=i===2,s=i===3,r=i===4,a=i===5,o=i===6,l=i===7,c=[.41,.41,.41,.379,.39,.375,.32,0][i],u=[1.69,1.61,1.56,1.13,1.21,1.18,1.51,1.38][i],h=[16760404,6938367,16740670,16725051,7724543,9827755,16765024,16637253][i],f=new pd,d=new fn(72,1,.012,6),_=new qn(384,112);_.texture.repeat.x=-1,_.texture.offset.x=1;const M=new It({map:_.texture}),p=new ih(16769979),g=new Ld(15398399,11237730);p.position.set(-2,4,-1),f.add(p,g);const x=(L,$=12)=>new Vm({color:L,shininess:$,specular:$>30?12303291:1513239}),S=x(1118743),y=x(197897),A=x(11121596,65),b=x(4738646,40),m=x([7361595,9913383,3289657,7804969,12424808,5661290,4345687,7880994][i]),v=x(t?14259812:h),T=x(11036232),w=x(13272166),R=x(1595478),P=x(4213070,55),N=L=>new It({color:L}),O=N(6938367),F=N(15399679),H=N(16003876),k=G,K=Math.PI;function D(L,$=0,pe=0,me=0){const ee=new _t;return L.add(ee),ee.position.set($,pe,me),ee}function X(L,$,pe,me,ee,xe){const ve=new Oe(pe,$);return ve.position.set(me,ee,xe),L.add(ve),ve}function B(L,$,pe,me,ee,xe,ve,ye,U=0){return X(L,$,U?new As(xe,ve,ye,2,U):new kt(xe,ve,ye),pe,me,ee)}function ae(L,$,pe,me,ee,xe,ve){return X(L,$,new Zn(xe,ve,10,56),pe,me,ee)}function oe(L,$,pe,me,ee,xe,ve,ye){const U=X(L,$,new er(1,20,14),pe,me,ee);return U.scale.set(xe,ve,ye),U}function q(L,$,pe,me){const ee=new Ml(pe.map(xe=>new k(...xe)));return X(L,$,new Za(ee,pe.length*4,me,8),0,0,0)}function j(L){const $=new Map;for(const pe of[...L.children])if(pe instanceof Oe){pe.updateMatrix();const me=pe.geometry.index?pe.geometry.toNonIndexed():pe.geometry;$.has(pe.material)||$.set(pe.material,[]),$.get(pe.material).push(me.applyMatrix4(pe.matrix)),L.remove(pe)}$.forEach((pe,me)=>X(L,me,tr(pe),0,0,0))}const z=D(f),_e=s||r||a,Q=-c,Ne=l?.58:o?.723:_e?.84:.89,st=_e?.225:o?.32:.305,De=o?.459:l?1.52:_e?1.75:2.04,Qe=x([5530705,0,9511201,3817805,6960416,5589046,6649474,29511][i],38),nt=N(h),Te=r?m:S;if(t){B(z,P,-.41,-.372,-1.73,1.87,.13,1.57,.052);for(const L of[-1.21,.39])B(z,P,L,-.325,-1.79,.22,.16,1.45,.046),B(z,y,L,-.243,-2.26,.124,.034,.21,.016),B(z,A,L,-.225,-2.26,.11,.025,.19,.012);B(z,y,-.41,-1.23,.53,1.83,.14,3.3),B(z,S,-.41,.302,.55,1.85,.096,3.29,.042),B(z,y,-.41,.253,.08,1.09,.024,1.16,.012),B(z,b,-.41,.24,.08,1.04,.012,1.11),B(z,S,-.41,.262,-.82,1.82,.15,.29,.055),B(z,S,-.41,-.68,2.11,1.82,.99,.105),B(z,S,-.41,.19,2.11,1.82,.2,.115),oe(z,y,-.41,-.49,2.3,.41,.41,.14);for(const L of[-1,1]){const $=-.41+L*.89;B(z,S,$,.192,.57,.134,.16,3,.04),B(z,S,$,-.67,.54,.111,.99,3,.032),B(z,S,$,-.035,-.907,.106,.64,.144,.032).rotation.x=.42;for(const xe of[.315,1.46,2.06])B(z,S,$,-.03,xe,.117,.59,xe>2?.32:.145,.02);B(z,S,$-L*.43,.223,-.69,.69,.102,.038,.018);for(const xe of[-.29,.877]){const ve=$-L*.065;B(z,m,ve,-.505,xe,.072,.388,.99,.035),B(z,A,ve,-.259,xe,.065,.052,1.01,.015),B(z,O,ve-L*.034,-.291,xe,.008,.006,1),B(z,S,ve-L*.054,-.535,xe,.17,.083,.82,.036),B(z,y,ve-L*.04,-.374,xe-.186,.04,.081,.215,.02),B(z,A,ve-L*.06,-.36,xe-.186,.021,.027,.18,.01);for(let ye=-6;ye<=6;ye++)B(z,v,ve-L*.037,-.45,xe+ye*.058,.002,.205,.002).rotation.x=.39}const pe=$+L*.138;B(z,S,$,-.171,-.713,.32,.058,.092,.02),B(z,P,pe,-.104,-.729,.262,.158,.091,.042),B(z,y,pe,-.104,-.682,.246,.144,.022,.01);const me=new jt(.224,.123),ee=me.getAttribute("uv");for(let xe=0;xe<ee.count;xe++)ee.setX(xe,ee.getX(xe)*.51+(L>0?.49:0));X(z,M,me,pe,-.104,-.669)}for(const[L,$]of[[-.82,.21],[0,.21],[-.92,1.43],[-.41,1.43],[.1,1.43]]){B(z,m,L,-.769,$-.26,.51,.17,.56,.061),B(z,m,L,-.46,$,.509,.65,.14,.069).rotation.x=.105;for(const pe of[-1,1])B(z,m,L+pe*.207,-.465,$-.05,.098,.604,.13,.048),B(z,v,L+pe*.157,-.465,$-.076,.004,.53,.004).rotation.x=.105,B(z,A,L+pe*.078,-.114,$+.03,.015,.159,.015);for(let pe=-4;pe<=4;pe++)for(const me of[-1,1])B(z,v,L+pe*.029,-.445,$-.076,.0017,.438,.002).rotation.set(.105,0,me*.38);B(z,m,L,-.043,$+.046,.294,.212,.137,.059)}B(z,S,-.41,-.762,-.25,.299,.469,1.05,.05),B(z,m,-.41,-.523,.042,.303,.102,.46,.041),B(z,b,-.41,-.522,-.423,.265,.04,.414,.018),B(z,y,-.41,-.497,-.416,.241,.023,.382,.01),B(z,S,-.41,-.471,-.39,.111,.046,.139,.02);for(const L of[-1,1]){ae(z,A,-.41+L*.076,-.482,-.546,.052,.005).rotation.x=K/2;for(let $=0;$<4;$++)B(z,A,-.41+L*.091,-.48,-.455+$*.044,.044,.017,.024,.005);oe(z,S,L*.116,-.671,-.317,.108,.132,.323)}B(z,S,-.183,-.145,-.754,.764,.027,.249,.013),B(z,A,-.183,-.314,-.652,.752,.008,.058,.004),B(z,S,-.41,-.593,-.941,1.81,.819,.386,.06),B(z,S,-.41,-.264,-.821,1.8,.116,.325,.043),B(z,A,-.41,-.372,-.751,1.79,.104,.059,.019),B(z,O,-.41,-.316,-.704,1.78,.008,.01),B(z,m,-.41,-.466,-.782,1.788,.105,.16,.033),B(z,S,-.971,-.367,-.662,.478,.049,.057,.021);for(const L of[-1.186,-.593,-.463,-.333,-.203,.291]){oe(z,y,L,-.394,-.681,.063,.063,.032),ae(z,A,L,-.394,-.665,.057,.005),ae(z,b,L,-.394,-.65,.045,.004);for(let $=0;$<6;$++)B(z,b,L,-.394,-.649,.087,.006,.007).rotation.z=$*K/6;ae(z,A,L,-.394,-.641,.013,.003)}for(let L=0;L<13;L++)B(z,L===6?H:A,-.624+L*.038,-.484,-.672,.033,.017,.023,.005)}else{if(!o&&!l&&(B(z,P,Q,-.377,-1.635,Ne*2,.156,1.39,.07).rotation.x=_e?-.105:0,n||e)){for(const L of[-1,1])B(z,P,Q+L*.57,-.298,-1.65,.065,.054,1.31,.022),B(z,y,Q+L*.576,-.262,-1.32,.086,.024,.118,.009);n&&B(z,y,Q,-.286,-1.45,.44,.023,.204,.01)}if(B(z,y,Q,-1.15,(De-1)/2,2*Ne,.12,De+1),B(z,Te,Q,st,(De-.93)/2,2*Ne+.064,.092,De+.99,.042),(r||s)&&(B(z,y,Q,st-.048,.045,1.1,.026,1.12,.012),B(z,b,Q,st-.062,.045,1.04,.012,1.04)),B(z,Te,Q,st-.054,-.803,Ne*2,.115,.253,.038),B(z,Te,Q,-.682,De,2*Ne,.94,.094),B(z,Te,Q,st-.078,De,2*Ne,.18,.117),o){B(z,b,Q,-.68,.54,1.5,1.67,.079);for(let L=-5;L<=5;L++)B(z,P,Q+L*.122,-.012,.395,.022,.44,.027)}if(l){B(z,m,0,-.722,1.08,1.054,.165,.644,.071),B(z,m,0,-.431,1.349,1.054,.558,.113,.055);for(let L=-6;L<=6;L++)B(z,v,.072*L,-.43,1.29,.004,.481,.006);B(z,Qe,0,-.704,.236,1.1,.782,.065),B(z,m,0,-.739,-.038,.494,.123,.438,.06);for(let L=-7;L<=7;L++)B(z,b,L*.07,-.061,.23,.006,.524,.009);for(let L=-4;L<=4;L++)B(z,b,0,-.061+L*.059,.23,1.08,.006,.009);for(let L=-9;L<=9;L++)oe(z,L%2?H:nt,L*.052,.143+.036*(L/9)**2,-.741,.021,.023,.022)}for(const L of[-1,1]){const $=Q+L*Ne;B(z,Te,$,st-.076,(De-.92)/2,.095,.153,De+.96,.029),B(z,n||l||o?P:Te,$,-.052,-.88,l?.052:.088,.805,.112,.024).rotation.x=_e?.69:o?.15:.32;for(const xe of o?[.41]:[.352,De-.06])B(z,l?P:Te,$,-.088,xe,l?.045:.119,.72,.102,.021);if(l){B(z,Qe,$,-.767,.871,.073,.67,1.36);for(let xe=0;xe<5;xe++)B(z,A,$,-.412+xe*.078,.88,.02,.014,1.24)}else{B(z,Te,$,-.685,(De-.98)/2,.112,.946,De+1,.032);for(const xe of o?[-.267]:[-.267,.941]){const ve=$-L*.059;B(z,m,ve,-.485,xe,.052,.369,.953,.024),B(z,Qe,ve,-.275,xe,.071,r?.088:.045,.978,.019),B(z,y,ve-L*.047,-.507,xe,.118,.079,.649,.028),B(z,A,ve-L*.043,-.345,xe-.17,.032,.027,.166,.011),(s||r)&&B(z,nt,ve-L*.037,-.316,xe,.007,.005,.95),(a||o)&&(B(z,b,ve-L*.05,-.593,xe-.201,.032,.032,.144),oe(z,y,ve-L*.078,-.593,xe-.138,.029,.03,.03))}}(n||e)&&(q(z,y,[[$,-.083,-.88],[$-L*.072,-.066,-.732],[$-L*.072,.071,-.692],[$,.142,-.792]],.021),q(z,S,[[$,-.115,.32],[$,.147,.32],[Q,.193,.32]],.049));const pe=$+L*(l?.143:.096);B(z,y,$,-.153,-.719,.279,.033,.061,.014),B(z,l?Qe:y,pe,-.082,-.726,.224,.139,.064,.031);const me=new jt(.194,.108),ee=me.getAttribute("uv");for(let xe=0;xe<ee.count;xe++)ee.setX(xe,ee.getX(xe)*.51+(L>0?.49:0));X(z,M,me,pe,-.082,-.692)}if(!l){const L=o?[]:[Q-.476,Q,Q+.476];for(const[$,pe]of[[0,.213],[2*Q,.213],...L.map(me=>[me,De-.548])]){const me=s&&pe<.3;B(z,m,$,-.774,pe-.272,.467,.163,.565,.053),B(z,m,$,-.455,pe,.465,.657,.139,.062).rotation.x=.102;for(const ee of[-1,1])B(z,me?Qe:m,$+ee*.189,-.451,pe-.069,.099,.583,me?.215:.132,.046),B(z,A,$+ee*.068,-.111,pe+.032,.014,.133,.014);for(let ee=-3;ee<=3;ee++)B(z,v,$,-.461+ee*.056,pe-.076-ee*.0057,.266,.003,.004);B(z,m,$,-.038,pe+.039,me?.334:.272,me?.296:.188,.139,.049)}if(B(z,S,Q,-.752,-.223,.25,.387,1.09,.049),B(z,Qe,Q,-.559,-.38,.22,.026,.42,.012),r)B(z,m,Q,-.51,-.244,.249,.102,.567,.04);else{const $=o||a?y:A;q(z,b,[[Q,-.57,-.414],[Q,-.46,-.421],[Q,-.406,-.397]],.012),oe(z,$,Q,-.407,-.398,.034,.034,.041),(n||e)&&oe(z,y,Q+.085,-.504,-.309,.031,.056,.033)}}for(const L of[-1,1])oe(z,S,L*.116,-.671,-.317,.108,.132,.323)}B(z,y,Q,.159,-.769,.033,.16,.045),B(z,S,Q,l?.116:.088,-.739,.268,.086,.036,.017),X(z,M,new jt(.248,.068),Q,l?.116:.088,-.719);const et=document.createElement("canvas");et.width=1536,et.height=336;const Ue=et.getContext("2d"),yt=new Ja(et);if(yt.colorSpace=Xt,t){const L=D(z,-.183,-.227,-.642);L.rotation.x=-.14,B(L,b,0,0,0,.756,.184,.048,.014),B(L,y,0,0,.02,.751,.179,.024,.011),X(L,new It({map:yt}),new jt(.718,.157),0,0,.033),j(L)}else{let L=function($,pe,me,ee,xe,ve){const ye=D(z,$,pe,me);ye.rotation.x=-.135,B(ye,r?A:y,0,0,0,ee+.028,xe+.026,.073,.012);const U=new jt(ee,xe),C=U.getAttribute("uv");for(let Y=0;Y<C.count;Y++)C.setX(Y,.5*C.getX(Y)+(ve?.5:0));X(ye,new It({map:yt}),U,0,0,.038),j(ye)};if(l){B(z,S,0,-1.04,-.14,1.18,.079,1.36),q(z,y,[[0,-.98,-.639],[0,-.592,-.578],[0,-.397,-.479]],.043);for(const $ of[-1,1]){q(z,b,[[.112*$,-.391,-.494],[.076*$,-.475,-.591],[.078*$,-.708,-.686]],.008),B(z,A,$*.412,-.495,-.674,.231,.017,.05);for(let pe=0;pe<6;pe++)B(z,y,$*.398,-.563-.018*pe,-.689,.16,.009,.012)}B(z,Qe,0,-.721,-.792,1.15,.893,.19,.053),B(z,y,0,-.299,-.772,1.13,.061,.201,.028),L(0,-.237,-.686,.352,.149,!0),L(-.369,-.259,-.657,.267,.135,!1);for(let $=0;$<3;$++)oe(z,$===0?H:A,.234+$*.067,-.345,-.688,.019,.019,.02)}else{B(z,Te,Q,-.645,-.938,Ne*2,.852,.405,.074),B(z,S,Q,-.25,-.851,Ne*2,.106,.286,.044),B(z,Qe,Q,-.333,-.746,Ne*2,.121,.101,.029),(s||r)&&B(z,nt,Q,-.334,-.691,Ne*2,.006,.009);const $=n||e;if($&&B(z,y,Q-.455,-.356,-.617,.411,.048,.058,.02),e)for(let me=0;me<3;me++){const ee=Q+(me-1)*.093;oe(z,S,ee,-.176,-.819,.049,.049,.052),ae(z,A,ee,-.176,-.787,.039,.004),B(z,nt,ee,-.17,-.761,.003,.029,.005).rotation.z=me*.62-.37}for(const me of[Q-Ne+.136,Q+Ne-.137,...$?[Q-.211,Q+.211]:[Q-.087,Q+.087]]){const ee=$?-.299:Math.abs(me-Q)<.17?a||o?-.268:-.393:-.302;if($){oe(z,y,me,ee,-.675,.061,.061,.027),ae(z,A,me,ee,-.659,.058,.006);for(let xe=-2;xe<=2;xe++)B(z,b,me,ee+.018*xe,-.644,.086,.006,.008)}else{B(z,A,me,ee,-.684,.161,.073,.048,.01),B(z,y,me,ee,-.656,.154,.065,.011);for(let xe=-2;xe<=2;xe++)B(z,b,me,ee+.011*xe,-.648,.149,.004,.009);B(z,A,me,ee,-.643,.029,.009,.013)}}B(z,S,0,-.222,-.711,o?.336:.413,.192,.153,.055),L(0,-.226,-.671,o?.299:.368,.148,!0);const pe=a||o?-.399:n?-.262:e?-.329:r?-.246:-.206;if(L(Q-(a||o?.128:0),pe,s?-.582:-.662,o?.226:e?.262:.316,a||o?.112:n?.195:.147,!1),a||o){const me=Q+.111;B(z,y,me,-.395,-.671,.177,.089,.068,.009);for(const ee of[-1,1])oe(z,b,me+ee*.066,-.396,-.624,.019,.019,.02);B(z,nt,me,-.378,-.635,.083,.014,.008);for(let ee=-2;ee<=2;ee++)B(z,A,me+ee*.016,-.417,-.636,.011,.015,.012)}for(let me=-1;me<=1;me++){const ee=Q+me*.094;oe(z,y,ee,-.522,-.668,.039,.039,.039),ae(z,A,ee,-.522,-.647,.033,.004),B(z,nt,ee,-.499,-.635,.004,.011,.005)}for(let me=-3;me<=3;me++)B(z,me===0?H:b,Q+me*.039,-.467,-.647,.034,.019,.039,.004);if(n)for(const me of[-1,1])ae(z,b,me*.103,-.227,-.626,.077,.005)}}B(z,R,0,-.453,.033,.406,.51,.248,.095);for(const L of[-1,1])oe(z,R,.177*L,-.275,.047,.114,.098,.107);j(z);let ht="";function qt(L,$){const pe=Math.round(Math.abs(L.v)*3.6),me=L.fuel>0&&qs(L.x,L.d,an(L))<=Ya[i]?Math.round(X6()/50)*50:0,ee=L.crawl?"CR":i1(L.v,L.low),xe=[pe,me,ee,$,Math.floor(L.time),Math.round(L.fuel),Math.round(L.phone)].join();if(ht===xe)return;ht=xe;const ve=Ue.createLinearGradient(0,0,0,336);ve.addColorStop(0,"#09111b"),ve.addColorStop(.65,"#11304b"),ve.addColorStop(1,"#030508"),Ue.fillStyle=ve,Ue.fillRect(0,0,1536,336);function ye(U,C,Y,ce,ie="#fff",he=710){Ue.fillStyle=ie,Ue.textAlign="center",Ue.font="bold "+ce+"px sans-serif",Ue.fillText(U,C,Y,he)}if(!t){let U=function(Y,ce,ie,he){const ge=ne=>K*(.78+1.44*ne);for(let ne=0;ne<=he*4;ne++){const re=ge(ne/(he*4));Ue.save(),Ue.translate(Y,161),Ue.rotate(re),Ue.fillStyle=ne>he*3.45?"#ff573c":C,Ue.fillRect(124,0,ne%4?9:21,4),Ue.restore(),ne%4===0&&ye(String(ie*ne/(he*4)),Y+Math.cos(re)*99,170+Math.sin(re)*99,24)}Ue.save(),Ue.translate(Y,161),Ue.rotate(ge(Math.min(1,ce/ie))),Ue.fillStyle="#fc5237",Ue.fillRect(-15,-4,146,8),Ue.restore()};const C="#"+h.toString(16).padStart(6,"0");if(Ue.fillStyle=r?"#142331":a?"#14251e":"#080d12",Ue.fillRect(0,0,1536,336),Ue.fillStyle=C,Ue.fillRect(40,98,680,4),ye(si[i][0].toUpperCase(),382,72,47,C),ye($||"SYLHET   /   FREE DRIVE",382,194,53),ye("Fuel "+Math.round(L.fuel)+"%    •    Phone "+Math.round(L.phone)+"%",382,285,38,C),s||r){for(let Y=0;Y<42;Y++)Ue.fillStyle=Y<me/175?Y>33?"#ff3722":C:"#293444",Ue.fillRect(833+15*Y,74,10,30+Y*.54);ye(pe+" km/h",1115,220,82),ye(ee,1344,217,59,C),ye(me+" RPM   •   "+Math.round(L.fuel)+"%",1152,275,34,C)}else U(946,pe,l?80:o?120:180,l?4:6),U(1363,me/1e3,e?5:8,e?5:8),ye(String(pe),1152,157,75,C),ye("km/h",1152,199,32),ye(ee,1152,261,48,C),ye("km/h",946,286,27),ye("×1000",1363,286,27);yt.needsUpdate=!0;return}for(const[U,C,Y,ce]of[[950,pe,240,"km/h"],[1364,me,8e3,"rpm"]]){for(let ie=0;ie<=48;ie++){const he=K*(.77+ie*1.46/48);Ue.save(),Ue.translate(U,167),Ue.rotate(he),Ue.fillStyle=ie>38?"#ff5942":"#94dfff",Ue.fillRect(122,0,ie%4?9:22,4),Ue.restore()}Ue.beginPath(),Ue.arc(U,167,116,.77*K,(.77+1.46*C/Y)*K),Ue.lineWidth=11,Ue.strokeStyle="#ff5931",Ue.stroke(),ye(String(C),U,182,68),ye(ce,U,229,31,"#a6dbff")}ye(ee,1157,166,57),ye(Math.round(L.fuel)+"%",1157,236,34),ye("AMG     /     G 63",1157,47,29),ye("SYLHET     •     NAVIGATION",373,74,36,"#8cdaff"),ye($||"Free drive",373,185,53),ye("Phone   "+Math.round(L.phone)+"%",530,279,35,"#a6dbff"),ye([Math.floor(L.time/60)%24,Math.floor(L.time%60)].map(U=>String(U).padStart(2,"0")).join(":"),210,279,44,"#fdd59d"),yt.needsUpdate=!0}const bt=D(f,0,l?-.365:-.306,l?-.485:-.526);bt.rotation.x=-.29;const We=D(bt);if(t){ae(We,S,0,0,0,.185,.019),ae(We,v,0,0,.013,.174,.0014),B(We,H,0,.184,0,.013,.04,.04,.005);for(const L of[-1,1]){B(We,A,L*.112,-.015,0,.13,.065,.028,.012).rotation.z=L*.15,B(We,y,L*.108,-.012,.012,.093,.051,.02,.009);for(let $=0;$<3;$++)for(const pe of[-1,1])B(We,$===1?A:F,L*(.082+.023*$),-.012+pe*.011,.023,.012,$===1?.012:.002,.002);B(We,A,L*.028,-.116,0,.024,.129,.022,.007).rotation.z=L*.166}oe(We,S,0,0,.013,.084,.079,.033),ae(We,A,0,0,.045,.031,.0027);for(let L=0;L<3;L++){const $=L*2*K/3;X(We,A,new rs(.005,.031,6),-.015*Math.sin($),.015*Math.cos($),.049).rotation.z=$}B(We,y,0,-.146,.015,.072,.021,.013,.005);for(let L=0;L<5;L++)B(We,F,(L-2)*.008,-.146,.023,.004,.009,.001).rotation.z=-.35}else if(l){q(We,A,[[-.237,.015,0],[-.129,.015,0],[0,-.023,0],[.129,.015,0],[.237,.015,0]],.013),B(We,y,0,-.031,0,.111,.068,.071,.02);for(const L of[-1,1])B(We,y,L*.192,.016,0,.113,.035,.036,.015),B(We,H,L*.126,.021,0,.018,.026,.04,.007),q(We,A,[[L*.123,.01,0],[L*.161,.046,-.061],[L*.251,.043,-.074]],.006)}else{ae(We,a?b:S,0,0,0,.185,s?.021:a?.014:.018),(s||n)&&ae(We,Qe,0,0,.013,.174,.002),s&&B(We,H,0,.184,0,.012,.044,.043,.005);const L=a||o||e;for(const $ of[-1,1])if(B(We,L?S:A,$*.113,-.018,0,.138,L?.047:.061,.034,.013).rotation.z=$*(a?-.18:.199),!L){B(We,y,$*.111,-.014,.014,.078,.048,.023,.01);for(let pe=-1;pe<=1;pe++)B(We,pe?F:A,$*.113+pe*.019,-.014,.027,.011,pe?.003:.018,.004);B(We,s?Qe:b,$*.029,-.116,0,.029,.131,.024,.007).rotation.z=$*(n?.47:.196),s&&B(We,A,$*.135,.039,-.038,.028,.088,.01,.004)}if(e){for(const $ of[-1,1])B(We,b,$*.074,-.106,0,.032,.132,.028,.009).rotation.z=$*.59;ae(We,v,0,0,.011,.173,.001)}if(o&&B(We,S,0,-.106,0,.053,.148,.03,.012),n||s?oe(We,y,0,0,.011,.078,.074,.041):B(We,S,0,0,.014,a?.225:.164,o?.084:.111,.062,.029),n){ae(We,A,0,0,.048,.048,.003);for(let $=-3;$<=3;$++)B(We,A,$*.008,0,.053,.004,.025,.003)}else if(s)for(let $=-1;$<=1;$++)B(We,$===1?H:A,$*.017,0,.054,.011,.032,.004).rotation.z=-.38;else r?ae(We,A,0,0,.047,.022,.003):B(We,Qe,0,0,.046,.086,.019,.005,.002)}j(We);const Sn=[-1,1].map(L=>{const $=D(We,L*.185,.018,0);l&&($.rotation.z=L*1.43),oe($,T,L*.009,-.007,.014,.037,.052,.028);for(let he=0;he<4;he++){const ge=.034-he*.02;q($,T,[[L*.019,ge-.009,.034],[L*.036,ge,.018],[L*.038,ge,.001],[L*.016,ge,-.026],[-L*.012,ge,-.025],[-L*.021,ge,-.011]],.0103-he*45e-5)}q($,T,[[L*.011,-.028,.028],[-L*.016,-.011,.032],[-L*.032,.019,.016],[-L*.029,.032,.003]],.015),oe($,w,-L*.032,.023,.024,.009,.012,.004),j($);const pe=D($,L*.012,-.044,.026),me=X(f,T,new Rt(.031,.052,1,24),0,0,0),ee=X(f,R,new Rt(.061,.077,1,24),0,0,0),xe=D(f);L<0&&(X(xe,S,new Rt(.039,.041,.028,24),0,0,0),oe(xe,A,-.013,0,.036,.024,.024,.006),oe(xe,y,-.013,0,.04,.021,.021,.004),B(xe,F,-.013,.007,.045,.002,.015,.001),B(xe,F,-.007,0,.045,.012,.002,.001));const ve=new k(.204*L,-.266,.058),ye=new k(0,1,0),U=new k,C=new k,Y=new k,ce=new k;function ie(he,ge,ne){he.position.lerpVectors(ge,ne,.5),he.scale.y=ge.distanceTo(ne)+.026,he.quaternion.setFromUnitVectors(ye,Y.subVectors(ne,ge).normalize())}return()=>{pe.getWorldPosition(U),Y.subVectors(U,ve).normalize(),C.set(.45*L,-1,0),C.addScaledVector(Y,-C.dot(Y)).normalize(),ce.lerpVectors(ve,U,.5).addScaledVector(C,Math.sqrt(Math.max(.001,.33**2-ve.distanceToSquared(U)/4))),ie(ee,ve,ce),ie(me,ce,U),xe.position.lerpVectors(U,ce,.17),xe.quaternion.copy(me.quaternion)}}),bn=(l?[.33]:[-.386,.366]).map(L=>{const $=D(f,L,-.25,-1.047);return B($,y,-.266,0,0,.531,.009,.012),B($,S,-.405,.017,0,.567,.014,.011),$});return{mirror:_,eye:d,id:i,seatX:c,seatY:u,dispose(){const L=new Set;f.traverse($=>{$ instanceof Oe&&($.geometry.dispose(),L.add($.material))}),L.forEach($=>$.dispose()),yt.dispose(),_.dispose()},draw(L,$,pe,me,ee,xe,ve){g.intensity=.65+1.55*pe,p.intensity=.21+1.85*pe,P.color.set(t?xe:si[i][2]),R.color.set($.flags.includes("blazer")?3421502:1595478),l?We.rotation.y=-$.steer*.48:We.rotation.z=-$.steer*1.19,Sn.forEach(ye=>ye()),bn.forEach(ye=>ye.rotation.z=me?-.77*(1-Math.cos(ee*5)):0),qt($,ve),L.autoClear=!1;try{L.clearDepth(),L.render(f,d)}finally{L.autoClear=!0}}}}function K6(i){const e=[],t=new Et({color:4405542,emissive:16754232}),n=new kt,s=new er(1,10,7),r=new Map;function a(S,y=ue(S),A=Cn(y,S)){const b=new _t;return b.position.set(y,A,-S),e.push({g:b,d:S}),i.add(b),b}function o(S,y,A,b,m,v,T,w,R=n){typeof y=="number"&&!r.has(y)&&r.set(y,new Et({color:y}));const P=new Oe(R,typeof y=="number"?r.get(y):y);return P.position.set(A,b,m),P.scale.set(v,T,w),S.add(P),P.castShadow=P.receiveShadow=!0,P}for(const S of[49,58,170,1140,1150,1722,1900,2730,3520,3532,4400,5262,6100,6112,6955,7530]){const y=a(S,ue(S)+14);o(y,S%3?11307867:9073751,0,1.34,0,5.23,3.2,6.95),o(y,3615521,-2.63,1.126,0,.1,2.31,1.12);for(const A of[-1,1]){o(y,4020052,-.5,3.35,2*A,6.74,.123,4.49).rotation.x=A*.352,o(y,t,-2.65,1.61,2*A,.104,1.13,1.58);for(const b of[-1,0,1])o(y,3485217,-2.72,1.61,2*A+b*.77,.068,1.19,.069);o(y,5060897,-3.6,1.42,3*A,.13,3.35,.13)}}const l=a(770,Ct(770));o(l,5780766,0,.42,0,9,.68,.71).rotation.y=.12;for(let S=0;S<6;S++)o(l,5454115,S-2,.91,-.56,.17,1.87,.16).rotation.x=-.62,o(l,3956769,S-2,1.34,-1,.95,.52,.81,s);const c=Iu.map(S=>{const y=a(S,ue(S)-2,Ye(S)+.059),A=o(y,new Et({color:6717575,roughness:.07,metalness:.41}),0,0,0,1.72,.014,4.8,s);return A.rotation.x=Math.atan(Ye(S+.5)-Ye(S-.5)),y}),u=a(xn.d,xn.x,at(xn.d).level);for(let S=0;S<62;S++){const y=3.51*Math.sqrt(S/62);o(u,S%2?15525589:12433577,y*Math.sin(S*2.4),.36-y*.102,y*Math.cos(S*2.4),.85,.59,.776,s)}const h=a(Ki.d,Ki.x,at(Ki.d).level),f=o(h,1277861,0,1.53,0,.157,.237,.16,s);o(h,13128225,.087,1.539,0,.103,.136,.098,s),o(h,1003877,0,1.741,0,.14,.134,.14,s),o(h,14909992,.185,1.747,0,.183,.032,.036,s),o(h,6307113,0,.58,0,.082,1.67,.085);for(const S of[570,2210,3870,7040]){const y=a(S,ue(S)+12);for(const A of[-1.1,1.1])o(y,6308391,0,.38,A,.26,.72,.19);o(y,10052920,0,.72,0,.87,.11,2.55),o(y,8409130,.42,1.01,0,.096,.55,2.55)}const d=a(5250,ue(5250)+11);for(const S of[-3,0,3]){o(d,5848870,0,1.43,S,.08,2.86,.08),o(d,S?12863778:15580777,0,2.61,S,1,.59,1,new rs(1.71,1,10)),o(d,9987118,0,.84,S,.96,.084,.96,s);for(const y of[-1,1])o(d,6836275,y,.275,S,.47,.55,.46)}const _=[1770,6350].map(S=>{const y=a(S,ue(S)+10),A=o(y,13529650,0,1,0,1,1,1,new rs(2.3,2.6,5)),b=o(y,3222311,-1.16,.53,0,.11,1.14,1.28);b.rotation.z=-.54;const m=new _t,v=new _t,T=new _t;y.add(m,v,T),m.position.set(-.24,0,2.68);const w=o(m,4216899,.27,.889,0,.051,.63,.696);w.rotation.z=-.17,o(m,5400137,0,.566,0,.618,.043,.683);for(const N of[-1,1]){for(const O of[-1,1])o(m,3618615,0,.318,N*.323,.039,.813,.039).rotation.z=.68*O;o(m,12422499,0,.711,N*.344,.684,.059,.069),o(m,2500903,.291,.864,N*.332,.049,.78,.041).rotation.z=-.17}v.position.set(-2,.23,2.42),o(v,3487793,0,0,0,1,1,1,new Rt(.322,.251,.35,16));for(let N=0;N<12;N++){const O=N*Math.PI/6;o(v,7431768,Math.cos(O)*.31,.016,Math.sin(O)*.31,.032,.299,.024)}for(const N of[-1,1])o(v,4408904,N*.28,.335,0,.028,.514,.039),o(v,3750457,N*.31,.626,0,.194,.043,.046);o(v,9212558,0,.649,0,1,1,1,new Rt(.288,.23,.226,22)),o(v,5199191,0,.781,0,.309,.058,.309,s),o(v,1513496,0,.864,0,.062,.046,.062,s),T.position.set(-2,.508,2.42);const R=new It({color:16756786});for(let N=0;N<8;N++)o(T,R,.161*Math.cos(N*.785),.06*Math.sin(N),.161*Math.sin(N*.785),.094,.194,.09,s);const P=new th(16745522,5,5);return P.position.copy(T.position),y.add(P),{g:y,d:S,tent:A,door:b,chair:m,back:w,stove:v,flame:T,glow:P}}),M=new Ga(new jt(.215,.82).rotateX(-Math.PI/2),new It({color:3156257,transparent:!0,opacity:.47,depthWrite:!1}),160);M.count=0,M.frustumCulled=!1,i.add(M);let p=0,g=-1;const x=new Gt;return(S,y,A)=>{var b;for(const{g:m,d:v}of e)m.visible=Math.abs(y-v)<110;t.emissiveIntensity=2.7*(1-dl(S.time)),l.visible&&(l.visible=Ur(S)),c.forEach(m=>m.visible&&(m.visible=an(S))),f.rotation.z=.21*Math.sin(A*2);for(const m of _)(b=m.g).visible&&(b.visible=S.camp===m.d),m.tent.visible=m.door.visible=S.flags.includes("pitched"),m.chair.visible=m.back.visible=S.flags.includes("chair"),m.stove.visible=S.flags.includes("stove"),m.glow.visible=m.flame.visible=S.flags.includes("fire"),m.flame.scale.y=.94+.193*Math.sin(A*14),m.glow.intensity=6+Math.sin(A*13);if(S.distance<g&&(M.count=p=0,g=-1),S.distance-g>.58&&S.mode==="drive"&&(g=S.distance,S.mudLevel>.04||an(S)||Math.abs(S.x-ue(S.d))>4.6))for(const m of[-1,1]){const v=S.x+.84*m*Math.cos(S.a)-1.4*Math.sin(S.a),T=S.d-.84*m*Math.sin(S.a)-1.4*Math.cos(S.a),w=Math.abs(v-ue(T));x.position.set(v,qo(v,T,S.ruts)+(w<4.6?.055:w<5.35?.024:.036),-T),x.rotation.set(Math.atan(Ye(T+.5)-Ye(T-.5)),-S.a,0),x.updateMatrix(),M.setMatrixAt(p,x.matrix),p=(p+1)%160,M.count=Math.min(160,M.count+1),M.instanceMatrix.needsUpdate=!0}}}class wl extends Oe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=t.color!==void 0?new Fe(t.color):new Fe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||wl.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Xi,h=new G,f=new G,d=new G,_=new it,M=new G(0,0,-1),p=new mt,g=new G,x=new G,S=new mt,y=new it,A=new qn(r,a,{samples:c,type:ui}),b=new Ni({name:l.name!==void 0?l.name:"unspecified",uniforms:Td.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});b.uniforms.tDiffuse.value=A.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=y,this.material=b,this.onBeforeRender=function(m,v,T){const w=this.getReflectionCamera(T);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(T.matrixWorld),_.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(_),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),_.extractRotation(T.matrixWorld),M.set(0,0,-1),M.applyMatrix4(_),M.add(d),x.subVectors(f,M),x.reflect(h).negate(),x.add(f),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(_),w.up.reflect(h),w.lookAt(x),w.far=T.far,w.updateMatrixWorld(),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(w.projectionMatrix),y.multiply(w.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(w.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const P=w.projectionMatrix;w.isOrthographicCamera?(S.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],S.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],S.z=-T.far,S.w=1):(S.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],S.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],S.z=-1,S.w=(1+P.elements[10])/P.elements[14]),p.multiplyScalar(2/p.dot(S)),P.elements[2]=p.x,P.elements[6]=p.y,w.isOrthographicCamera?(P.elements[10]=p.z-o,P.elements[14]=p.w-1):(P.elements[10]=p.z+1-o,P.elements[14]=p.w),n.visible=!1;const N=m.getRenderTarget(),O=m.xr.enabled,F=m.shadowMap.autoUpdate;m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(A),m.state.buffers.depth.setMask(!0),m.autoClear===!1&&m.clear(),m.render(v,w),m.xr.enabled=O,m.shadowMap.autoUpdate=F,m.setRenderTarget(N);const H=T.viewport;H!==void 0&&m.state.viewport(H),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(m){let v=this._reflectionCameras.get(m);return v===void 0&&(v=m.clone(),this._reflectionCameras.set(m,v)),v}}}wl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function J6(){const e=new Uint8Array(262144);for(let n=0;n<256*256;n++){const s=n%256*Math.PI*2/256,r=Math.floor(n/256)*Math.PI*2/256;let a=0,o=0;for(let l=1;l<=19;l++){const c=Math.round(6*Math.cos(l*7.7)),u=Math.round(10*Math.sin(l*5.19)),h=Math.sin(s*c+r*u+l*7.53+Math.sin(s*2+r*3+l));a+=c*h,o+=u*h}e[4*n]=128+Math.min(125,Math.max(-125,a*5)),e[4*n+1]=128+Math.min(125,Math.max(-125,o*4)),e[4*n+3]=255}const t=new Ka(e,256,256);return t.wrapS=t.wrapT=is,t.generateMipmaps=!0,t.minFilter=Pi,t.magFilter=Qt,t.needsUpdate=!0,t}const Z6=`
uniform mat4 textureMatrix;
varying vec4 reflection;
varying vec3 world;
varying vec2 edge;
void main(){
 world=(modelMatrix*vec4(position,1.)).xyz;
 reflection=textureMatrix*vec4(position,1.);
 edge=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,$6=`
uniform sampler2D tDiffuse,ripples;
uniform float seconds,light,propulsion;
uniform vec3 deep,haze,glint;
uniform vec4 craft[3];
varying vec4 reflection;
varying vec3 world;
varying vec2 edge;
void main(){
 vec2 p=world.xz;
 vec2 a=texture2D(ripples,p*vec2(.13,.19)+seconds*vec2(.009,.037)).rg-.5;
 vec2 b=texture2D(ripples,p.yx*vec2(.38,.24)+seconds*vec2(.052,-.022)).gr-.5;
 vec2 c=texture2D(ripples,p*.83+seconds*vec2(.02,.12)).rg-.5;
 vec2 slope=a*.13+b*.078+c*.042;
 vec3 view=normalize(cameraPosition-world);
 float depth=min(edge.x,edge.y);
 float shallow=1.-smoothstep(.0,5.,depth+a.x*.6);
 float wake=0.,shade=0.;
 for(int i=0;i<3;i++){
 vec2 delta=p-craft[i].xy;
 vec2 axis=craft[i].zw;
 float aft=-dot(delta,axis);
 float side=abs(dot(delta,vec2(axis.y,-axis.x)));
 shade+=1.-smoothstep(.45,1.35,length(vec2(side,aft*.26)));
 float trail=abs(side-.92-.24*aft+b.x*.4);
 wake+=(i==2?propulsion:1.)*exp(-trail*6.)*smoothstep(-2.,1.,aft)*(1.-smoothstep(1.,10.,aft));
 }
 slope+=wake*.14*c;
 vec3 N=normalize(vec3(slope.x,1.,slope.y));
 float fresnel=pow(1.-clamp(dot(view,N),0.,1.),4.);
 vec2 st=reflection.xy/reflection.w+slope*vec2(.095,.29);
 vec3 mirror=texture2D(tDiffuse,clamp(st,.001,.999)).rgb;
 vec3 bed=mix(deep,vec3(.17,.255,.166)*light,shallow);
 vec3 col=mix(bed,mirror, .27+.64*fresnel);
 float sparkle=pow(max(0.,dot(reflect(-view,N),normalize(vec3(-.95,.18,-.28)))),430.);
 col+=glint*sparkle*1.9;
 col*=1.-.68*min(1.,shade);
 col+=light*vec3(.56,.74,.72)*(.37*wake+(.16+a.x*.22)*(1.-smoothstep(0.,.45,depth+.2*b.y)));
 col=mix(col,haze,1.-exp(-.000042*dot(cameraPosition-world,cameraPosition-world)));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function j6(i,e,t){const n=J6(),s=qa.map(r=>{const a=[],o=[],l=[],c=[],u=[],h=[],f=[];for(let x=0;x<=224;x++){const S=r+x-112,{near:y,far:A}=at(S);for(let m=0;m<=1;m++){const v=m?y+1:A-1;a.push(v,S-r,0),o.push(y-v,v-A)}const b=x*2;x&&l.push(b-2,b-1,b,b,b-1,b+1);for(let m=0;m<=20;m++){const v=y-2+Math.min(12,ue(S)-10.98-y+2)*m/20;c.push(v,Cn(v,S)-.109+.11*Math.max(0,(m-18)/2),-S),u.push(v/3.7,S/3.7);const T=.44+.48*Math.min(1,Math.max(0,(v-y)/3));h.push(T,T*.95,T*.83);const w=x*21+m;x&&m&&f.push(w-22,w-21,w,w,w-1,w-22)}}const d=new Pt;d.setAttribute("position",new je(c,3)),d.setAttribute("uv",new je(u,2)),d.setAttribute("color",new je(h,3)),d.setIndex(f),d.computeVertexNormals();const _=new Oe(d,e);_.receiveShadow=!0,i.add(_);const M=new Pt;M.setAttribute("position",new je(a,3)),M.setAttribute("uv",new je(o,2)),M.setIndex(l);const p=new wl(M,{textureWidth:t?256:640,textureHeight:t?144:360,multisample:0,shader:{vertexShader:Z6,fragmentShader:$6,uniforms:{color:{value:new Fe},textureMatrix:{value:null},tDiffuse:{value:null},seconds:{value:0},light:{value:1},propulsion:{value:0},ripples:{value:null},deep:{value:new Fe},haze:{value:new Fe},glint:{value:new Fe},craft:{value:[new mt,new mt,new mt]}}}});p.getRenderTarget().texture.type=An;const g=p.material.uniforms;return g.ripples.value=n,p.rotation.x=-Math.PI/2,p.position.set(0,at(r).level,-r),i.add(p),{origin:r,water:p,bank:_,u:g}});return(r,a,o,l,c)=>{var u;for(const{origin:h,water:f,u:d,bank:_}of s){if(f.visible=_.visible=Math.abs(r-h)<220,!f.visible)continue;const M=dl(a),p=M<.22,g=M<.85;d.seconds.value=o,d.propulsion.value=c.mode==="boat"?Math.min(1,Math.abs(c.boatSpeed)/3):0,d.light.value=.065+M*.935,d.haze.value.copy(l),d.deep.value.set(((u=Di.find(x=>x.d===h))==null?void 0:u.water)??(h===0?2316629:1337705)).multiplyScalar(d.light.value),d.glint.value.set(p?6455459:g?16755804:16772550);for(let x=0;x<3;x++){const{x:S,d:y,angle:A}=Na(c,h,x,o),b=x===2&&c.boatSpeed<0?-1:1;d.craft.value[x].set(S,-y,b*Math.sin(A),b*Math.cos(A))}}}}function Q6(i,e,t,n,s,r,a,o,l){i.add(e);function c(D,X,B=0,ae=0){return new Gn({color:D,roughness:X,metalness:B,clearcoat:ae,clearcoatRoughness:.13,envMap:a,envMapIntensity:1.35})}const u=c(15886616,.26,.48,1),h=c(1516843,.13,.43,.88),f=c(16772304,.32,.22,.55),d=c(12107194,.29,.86),_=c(1317147,.44,.51),M=c(3356730,.59,.18),p=c(1119254,.92),g=c(2303011,.86),x=c(7627582,.91),S=c(12339224,.76),y=new It({color:16729138}),A=new It({color:16773839}),b=new It({color:16750882}),m=new Map;function v(D,X,B,ae,oe,q=0,j=0,z=0){D.index&&(D=D.toNonIndexed()),D.rotateX(q),D.rotateY(j),D.rotateZ(z),D.translate(B,ae,oe),m.has(X)||m.set(X,[]),m.get(X).push(D)}function T(D,X,B,ae,oe,q,j,z=0,_e=0,Q=0,Ne=0){v(z?new As(oe,q,j,z>.06?3:1,z):new kt(oe,q,j),D,X,B,ae,_e,Q,Ne)}function w(D,X,B,ae,oe,q){v(new Rt(oe,oe,q,48),D,X,B,ae,Math.PI/2)}function R(D,X,B,ae,oe,q){v(new Zn(oe,q,8,48),D,X,B,ae)}function P(D){for(const[X,B]of m){const ae=new Oe(tr(B),X);ae.castShadow=ae.receiveShadow=!0,D.add(ae),B.forEach(oe=>oe.dispose())}m.clear()}h.onBeforeCompile=D=>{D.uniforms.dawn={value:o},D.uniforms.leaves={value:l},D.fragmentShader=`uniform sampler2D dawn,leaves;
`+D.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 float az=atan(ray.x,ray.z);
 ray.y+=.364;
 float v=clamp(.13+ray.y*.61,.02,.96);
 vec4 trees=texture2D(leaves,vec2(fract(.42+az*.56),clamp(.06+ray.y*1.29,.012,.995)));
 vec3 reflected=texture2D(dawn,vec2(.36+az*.25,v)).rgb;
 float edge=smoothstep(-.14,.29,ray.y);
 outgoingLight=outgoingLight*.19+mix(vec3(.006,.014,.017),reflected*.29,edge)*(1.-trees.a*.92);
 #include <opaque_fragment>
 `)};const N=new _t;w(p,0,0,0,.46,.32);for(const D of[-1,1]){R(p,0,0,D*.133,.363,.077),R(g,0,0,D*.197,.399,.006),w(_,0,0,D*.18,.288,.05),R(d,0,0,D*.209,.269,.012),w(M,0,0,D*.21,.094,.04),w(d,0,0,D*.231,.056,.01);for(let X=0;X<40;X++){const B=X*Math.PI/20,ae=Math.cos(B),oe=Math.sin(B);T(g,.455*ae,.455*oe,D*.094,.055,.056,.18,0,.14*D,0,B),X%5===0&&(T(M,.16*ae,.16*oe,D*.207,.18,.045,.024,0,0,0,B),w(d,.078*ae,.078*oe,D*.231,.012,.014)),X%2===0&&w(d,.249*ae,.249*oe,D*.209,.007,.013)}}P(N);for(const D of[-1,1])for(const X of[-1.44,1.44]){const B=new _t,ae=N.clone();ae.rotation.y=D*Math.PI/2,B.add(ae),i.add(B),B.position.set(D*.993,.48,X),t.push(B)}T(_,0,.56,0,1.84,.36,4.46,.09),T(u,0,1.016,0,2.08,.873,4.53,.14),T(u,0,1.407,-1.64,2.01,.17,1.23,.085),T(u,0,1.483,-1.672,1.18,.094,.947,.045);for(const D of[-1,1]){T(M,D*.85,1.496,-1.586,.212,.018,.361,.009);for(let X=0;X<8;X++)T(_,D*.85,1.509,-1.735+X*.04,.173,.014,.016)}T(_,0,1.785,.474,1.99,.873,3.464,.124),T(h,0,1.79,.5,2.003,.798,3.453,.095),T(u,0,1.794,2.183,2.036,.92,.174,.085),T(_,0,1.803,2.263,1.86,.746,.06,.025),T(h,0,1.807,2.295,1.785,.677,.031,.014,-.035);for(let D=0;D<10;D++)T(M,0,1.52+D*.06,2.324-D*.0021,1.71,.003,.003);T(_,.38,1.583,2.34,.73,.034,.034,.009,0,0,.13),w(_,.724,1.633,2.34,.055,.062),T(_,-.893,2.52,1.839,.015,.635,.015,0,0,0,.11);for(let D=0;D<5;D++)T(M,-.307,2.45+D*.064,1.695,.68,.007,.006);for(const D of[-.68,-.51,.197])T(d,D,1.434,2.275,.027,.034,.023,.008);T(f,0,2.25,.487,2.083,.151,3.68,.072),T(_,0,2.18,.5,2.084,.033,3.66,.015),T(_,0,2.165,2.335,.59,.079,.09,.027),T(y,0,2.163,2.385,.48,.037,.012);for(const D of[-1,1]){for(const oe of[-1.44,1.44])v(new Zn(.57,.091,8,28,Math.PI),M,D*1.078,.54,oe,0,D*Math.PI/2),T(_,D*1.012,.31,oe+.51,.36,.45,.052,.018);T(M,D*1.041,.56,0,.166,.256,1.76,.05),T(d,D*1.051,.418,0,.23,.054,1.75,.02);for(const oe of[-1.146,-.122,.997,2.11])T(u,D*.99,1.774,oe,.088,.9,.111,.035);for(const oe of[-.14,.95])T(_,D*1.048,1.281,oe-.16,.065,.054,.24,.022),T(M,D*1.04,1.036,oe,.006,.607,.014);T(_,D*1.137,1.64,-.946,.307,.202,.161,.052),T(h,D*1.15,1.64,-.859,.245,.157,.018,.008),T(_,D*1.04,1.166,0,.024,.061,4.23),T(f,D*1.045,1.22,0,.013,.018,4.21),T(M,D*1.036,.721,0,.056,.083,2.03,.019);for(const oe of[-.33,.96])T(_,D*1.006,1.785,oe,.041,.8,.04);T(_,D*.699,1.198,2.293,.089,.285,.066,.016),T(_,D*.871,1.014,2.248,.263,.65,.103,.045);const X=new Oe(new As(.19,.44,.055,2,.025),c(10817547,.17,.24,.9));X.position.set(D*.871,1.059,2.307),n.push(X),e.add(X);for(const oe of[-.098,.103])T(y,D*.871,1.059+oe,2.34,.149,.024,.016),T(y,D*.871,1.139+oe,2.34,.149,.021,.016),T(y,D*.934,1.1+oe,2.34,.021,.093,.016);T(A,D*.87,.8,2.318,.152,.045,.038),T(b,D*.87,.729,2.318,.152,.036,.038),T(_,D*.681,.541,2.357,.25,.1,.044,.017),T(y,D*.681,.546,2.383,.171,.026,.016),R(S,D*.565,.383,2.304,.059,.022),T(_,D*.799,1.182,-2.247,.459,.32,.085,.04),w(h,D*.794,1.18,-2.305,.138,.06),R(A,D*.794,1.18,-2.342,.109,.014);const B=new Nd(16769716,0,65,.46,.59,1.52);B.position.set(D*.74,1.24,-2.4),B.target.position.set(D*2,.12,-19),e.add(B,B.target),s.push(B);const ae=new Oe(new kt(.7,.024,.018),_);ae.position.set(D*.425,1.598,-1.272),e.add(ae),r.push(ae),T(_,D*.892,2.51,.45,.047,.049,3.08,.015);for(let oe=0;oe<7;oe++)T(_,D*.893,2.42,oe*.49-1,.039,.21,.039)}for(const D of[-2.247,2.247])T(M,0,.556,D,2.189,.259,.222,.066),T(_,0,.448,D,1.91,.104,.255,.045),T(d,0,.465,D*1.06,.931,.082,.075,.021);T(_,0,1.151,-2.261,1.149,.394,.075,.031);for(let D=0;D<6;D++)T(M,0,1.01+D*.057,-2.305,1.056,.024,.028);for(let D=0;D<=8;D++)T(_,0,2.353,-1+D*.378,1.846,.059,.086,.023);for(const D of[-1.039,1.989])for(let X=0;X<3;X++)T(_,0,2.39+X*.061,D,1.81,.036,.035,.01);T(x,-.308,2.633,.815,1.04,.543,1.758,.171);for(const D of[-.62,-.059])T(_,D,2.631,.815,.074,.569,1.786,.031),T(d,D,2.692,1.721,.101,.073,.026,.01),T(_,D,2.692,1.736,.056,.034,.01);for(const D of[.298,1.13]){T(S,.523,2.638,D,.542,.516,.752,.062),T(_,.523,2.783,D,.555,.034,.77,.012);for(let X=0;X<4;X++)T(M,.358+X*.11,2.594,D+.375,.043,.236,.028,.013)}T(M,0,2.524,-.606,1.583,.32,.688,.09);for(const D of[.522,.798])T(_,D,1.72,2.41,.037,1.625,.054,.015);for(let D=0;D<7;D++)T(_,.66,1.052+D*.241,2.411,.279,.033,.061,.014);T(_,.47,.827,2.303,.656,.214,.073,.031),T(_,0,.697,2.259,1.36,.034,.029),P(e);const O=N.clone();O.position.set(-.137,1.287,2.518),e.add(O);const F=document.createElement("canvas");F.width=F.height=128;const H=F.getContext("2d"),k=H.createRadialGradient(64,64,1,64,64,64);k.addColorStop(0,"#000"),k.addColorStop(.61,"#000d"),k.addColorStop(1,"#0000"),H.fillStyle=k,H.fillRect(0,0,128,128);const K=new Oe(new jt(3.94,7),new It({map:new Ja(F),transparent:!0,depthWrite:!1}));K.rotation.x=-Math.PI/2,K.position.y=.098,K.name="contactShadow",e.add(K)}const Gs=document.createElement("canvas");function e8(i,e,t,n,s,r=!1){var m;const a=innerWidth,o=innerHeight;(Gs.width!==a||Gs.height!==o)&&(Gs.width=a,Gs.height=o);const l=Gs.getContext("2d"),c=i.mode==="drive",u=c?i.x:i.px,h=c?i.d:i.pd,f=(r?1.65:1)*Math.min(a/32,o/29)*(c?[1,1.38,.7][t]:1.32),d=(c?i.a:i.pa)+n,_=Math.ceil(Math.hypot(a,o)/f)+8,M=an(i);function p(v,T,w,R,P){l.fillStyle=v,l.fillRect(T,w,R,P)}function g(v,T,w,R,P=R){l.fillStyle=v,l.beginPath(),l.ellipse(T,w,R,P,0,0,Math.PI*2),l.fill()}p("#6e9149",0,0,a,o),l.save(),l.translate(a/2,o*.56),l.scale(f,f),l.rotate(-d),l.translate(-u,h);const x=Math.floor(h)-_,S=x+2*_;for(const v of qa)if(!(Math.abs(v-h)>_+110)){for(let T=-110;T<110;T++){const{near:w,far:R}=at(T+v);p("#b89f70",R,-v-T,w-R+3,1.1),p("#478d83",R,-v-T,w-R,1.1),p("#23615e",R+2,-v-T,w-R-5,1.1)}if(v===3350)for(const T of ws)g("#1e332d99",T.x,-T.d,3.9),g("#477643",T.x,-T.d,2.7),g("#8daf4d",T.x-.5,-T.d-.6,1.8),g("#53371f",T.x,-T.d,.72);for(let T=0;T<3;T++){const w=Na(i,v,T,performance.now()/1e3);l.save(),l.translate(w.x,-w.d),l.rotate(w.angle),g("#523620",0,0,.85,3.5),p(T===2?"#3e9be5":"#c6a366",-.74,T===2?-2:-1,1.48,T===2?4:2.5),T===2&&g("#ffe2a1",0,2.62,.37),l.restore()}}function y(v,T,w,R,P=!1,N=!1){l.strokeStyle=w,l.lineWidth=R,l.setLineDash(N?[3,5]:[]),l.beginPath();for(let O=Math.max(x,ns);O<=Math.min(S,Ht);O++)!P||hl(O)?l.lineTo(v(O)+T,-O):l.moveTo(v(O)+T,-O);l.stroke()}y(Ct,0,M?"#754c32":"#ad8556",8,!0);for(const v of[-1,1])y(Ct,v,"#5a453555",.58,!0);for(const v of Ss)if(Math.abs(h-v.d)<_+44)for(let T=v.d-44;T<=v.d+44;T++)g(fl(T,M)>0?"#638c89":"#b68457",Tn(T),-T,2.6,.81);for(const v of Pn)Math.abs(v.d-h)<_&&g("#ffbc34",v.x,-v.d,.42);y(ue,0,"#c9a574",10.8),y(ue,0,M?"#344750":"#464e4e",9.2);for(const v of[-1,1])y(ue,v*4.15,"#ece2b9",.14);y(ue,0,"#e9be63",.15,!1,!0);for(let v=x;v<S;v+=1){const T=Math.sin(v*235.19)*12345,w=T-Math.floor(T);for(const R of[-1,1]){const P=(R<0?Ct(v):ue(v))+R*(6+w*12);if(P<(((m=at(v))==null?void 0:m.near)??-1/0)+2||e.some(O=>Math.abs(O.d-v)<6&&Math.abs(O.x-P)<9))continue;const N=.45+w*1.86;g("#1a37294f",P+.45,-v+.55,N),g(v%3?"#335f39":"#386d47",P,-v,N),g(v%3?"#53883c":"#659947",P-.23,-v-.3,N*.76),g("#92ae54",P-.42,-v-.61,N*.43)}}function A(v,T,w){l.save(),l.translate(T,-w),l.rotate(d),l.scale(1/f,1/f),l.font="bold 13px sans-serif",l.textAlign="center";const R=l.measureText(v).width+16;p("#102e2a",-R/2,-32,R,22),l.fillStyle="#fff4d5",l.fillText(v,0,-17),l.restore()}if(!c&&i.mode!=="boat"){const v=js(i);Math.abs(h-v.d)<_&&A("Boat",v.x,v.d)}e.forEach((v,T)=>{if(Math.abs(v.d-h)>_)return;const w=Math.sign(v.x-ue(v.d));if(T>=9){if(v.d>=2500)for(let R=0;R<30;R++){const P=v.x-10-R*7%13,N=-v.d+R*11%31-15;v.d===2500&&Math.abs(N+2506)>2&&g("#faf4e0",at(-N).near+.4,N,.35+R%4*.15),v.d===4300&&p("#4b7523",v.x-3-R%6*2,-v.d+Math.floor(R/6)*4-10,1.4,3.9),v.d===5250&&R%10===0&&g(["#d29435","#963d26","#259a82"][R/10],P-4,N,1,3),v.d===6350&&R%5===0&&p("#d5c595",P,N,.21,4)}g("#ffcf65",v.x,-v.d,.36),A(v.label.split(" · ")[0],v.x,v.d);return}if([3,7,8].includes(T))p("#744127",v.x-.38,-v.d-1.2,.76,2.4),T===8&&i.tent&&(p("#ea9536",v.x-4,-v.d-6,4,4),p("#fbd079",v.x-4,-v.d-6,2,4));else{const R=v.x+w*5;p("#422f21",R-2.55,-v.d-3.7,5.1,7.4),p("#be5837",R-2.45,-v.d-3.6,4.9,7.2),p("#e18450",R-2.45,-v.d-3.6,2.45,7.2);for(let P=0;P<10;P++)p(P%2?"#ffdb94":"#af3b28",v.x+w*1.75-.79,-v.d-3+P*.6,1.58,.6);g("#ffc066",v.x,-v.d,.46),g("#452d25",v.x,-v.d,.29)}A(v.label.split(" · ")[0],v.x,v.d)}),l.save();for(const v of zf(i,h))g(v.role==="pick"?"#dd7146":"#ffd466",v.x,-v.d,.41),g("#492c19",v.x,-v.d,.18);if(M)for(const v of Iu)g("#60858f",ue(v)-2,-v,1.66,4.7);Ur(i)&&p("#614128",Ct(770)-4.5,-770,9,.94),g("#f4edcf",xn.x,-2543,4),Pn[i.winch]&&(l.beginPath(),l.moveTo(i.x,-i.d),l.lineTo(Pn[i.winch].x,-Pn[i.winch].d),l.strokeStyle="#ffc860",l.lineWidth=.12,l.stroke()),i.camp&&g("#ee8e35",ue(i.camp)+10,-i.camp,2);for(let v=0;v<10;v++){const T=v%2?1:-1,w=T*i.riverClock*10+v*76+46,R=w+Math.round((h-w)/760)*760;if(R<ns||R>Ht||Math.abs(R-h)>_)continue;const P=ue(R)-T*2.15;if(Math.hypot(P-i.x,R-i.d)<4)continue;const N=v===7?7:v===8?1.7:4;p(si[(v+1)%si.length][2],P-.81,-R-N/2,1.62,N),p("#172623",P-.737,-R-T*N*.32,1.474,.44)}l.translate(i.x,-i.d),l.rotate(i.a),p("#222727",-1.12,-2.22,2.24,4.44);for(const v of[-1,1]){for(const T of[-1.81,.95])p("#151f20",v*1.06-.24,T,.48,.92);p(s?"#ff2613":"#b33927",v*.77-.19,2.08,.38,.24),p("#fff3ad",v*.75-.19,-2.3,.38,.23)}const b=be.vehicle===1?be.paint:si[be.vehicle][2];if(p(b,-1,-2.04,2,4.06),p("#233c42",-.91,-1.15,1.82,2.96),be.vehicle?(p(be.vehicle===2?"#272a2e":b,-.9,-.52,1.8,1.69),be.vehicle<=2&&g("#1c1f20",0,2.15,.48,.22),be.vehicle===6&&p("#e4dfc8",-.91,-.24,1.82,2.15)):(p("#ffe6ac",-.92,-.55,1.84,2),p("#343834",-.79,-.45,1.58,1.76),p("#8c814d",-.65,-.3,1.3,1.47),p("#363726",-.05,-.3,.1,1.47),g("#20201e",0,2,.57,.3)),l.restore(),c||(l.save(),l.translate(u,-h),l.rotate(-d),g("#18222185",.07,.17,.59,.4),g(i.flags.includes("blazer")?"#353941":"#79cbb6",0,0,.48,.23),g("#a1724b",0,0,.21),g("#181919",0,.03,.195),l.restore()),l.restore(),p("rgba(19,32,71,"+.45*(1-dl(i.time))+")",0,0,a,o),M)for(let v=0;v<100;v++)p("#cee2ed99",v*179%a,(performance.now()*.43+v*301)%o,1,8)}function t8(i){const e=new Map,t=new Map,n=i.clone();return s1(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function s1(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)s1(i.children[n],e.children[n],t)}class n8 extends Xr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new o8(t)}),this.register(function(t){return new l8(t)}),this.register(function(t){return new c8(t)}),this.register(function(t){return new v8(t)}),this.register(function(t){return new x8(t)}),this.register(function(t){return new M8(t)}),this.register(function(t){return new h8(t)}),this.register(function(t){return new f8(t)}),this.register(function(t){return new d8(t)}),this.register(function(t){return new p8(t)}),this.register(function(t){return new a8(t)}),this.register(function(t){return new m8(t)}),this.register(function(t){return new u8(t)}),this.register(function(t){return new _8(t)}),this.register(function(t){return new g8(t)}),this.register(function(t){return new s8(t)}),this.register(function(t){return new pf(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new pf(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new y8(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ea.extractUrlBase(e);a=Ea.resolveURL(c,this.path)}else a=Ea.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Cd(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===r1){try{a[ut.KHR_BINARY_GLTF]=new S8(e)}catch(h){s&&s(h);return}r=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new U8(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case ut.KHR_MATERIALS_UNLIT:a[h]=new r8;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[h]=new b8(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[h]=new w8;break;case ut.KHR_MESH_QUANTIZATION:a[h]=new E8;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function i8(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Vt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class s8{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],zn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ih(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new th(u),c.distance=h;break;case"spot":c=new Nd(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class r8{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,n){const s=[];e.color=new Fe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],zn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}}class a8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class o8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(r,r)}return Promise.all(s)}}class l8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class c8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class u8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class h8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],zn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class f8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class d8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(r[0],r[1],r[2],zn),Promise.all(s)}}class p8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class m8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(r[0],r[1],r[2],zn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(s)}}class g8{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class _8{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Gn:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class v8{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class x8{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class M8{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class pf{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class y8{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const _ of h){const M=new it,p=new G,g=new Jn,x=new G(1,1,1),S=new Ga(_.geometry,_.material,f);for(let A=0;A<f;A++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,A),l.SCALE&&x.fromBufferAttribute(l.SCALE,A),S.setMatrixAt(A,M.compose(p,g,x));let y=null;for(const A in l)if(A==="_COLOR_0"){const b=l[A];S.instanceColor=new Qo(b.array,b.itemSize,b.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(y===null){const m=S.geometry;y=new Pt,y.name=m.name;for(const v in m.attributes)y.setAttribute(v,m.attributes[v]);for(const v in m.morphAttributes)y.morphAttributes[v]=m.morphAttributes[v];m.index!==null&&y.setIndex(m.index),y.morphTargetsRelative=m.morphTargetsRelative;for(const v of m.groups)y.addGroup(v.start,v.count,v.materialIndex);m.boundingBox!==null&&(y.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(y.boundingSphere=m.boundingSphere.clone()),y.drawRange.start=m.drawRange.start,y.drawRange.count=m.drawRange.count,y.userData=Object.assign({},m.userData),S.geometry=y}const b=l[A];y.setAttribute(A,new Qo(b.array,b.itemSize,b.normalized))}Gt.prototype.copy.call(S,_),this.parser.assignFinalMaterial(S),d.push(S)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const r1="glTF",ca=12,mf={JSON:1313821514,BIN:5130562};class S8{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==r1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-ca,r=new DataView(e,ca);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===mf.JSON){const c=new Uint8Array(e,ca+a,o);this.content=n.decode(c)}else if(l===mf.BIN){const c=ca+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class b8{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=du[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=du[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],d=Ar[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const _ in d.attributes){const M=d.attributes[_],p=l[_];p!==void 0&&(M.normalized=p)}h(d)},o,c,zn,f)})})}}class w8{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class E8{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}}class a1 extends Hr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,_=e*c,M=_-c,p=-2*d+3*f,g=d-f,x=1-p,S=g-f+h;for(let y=0;y!==o;y++){const A=a[M+y+o],b=a[M+y+l]*u,m=a[_+y+o],v=a[_+y]*u;r[y]=x*A+S*b+p*m+g*v}return r}}const T8=new Jn;class A8 extends a1{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return T8.fromArray(r).normalize().toArray(r),r}}const Wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},gf={9728:zt,9729:Qt,9984:Bo,9985:$f,9986:Cc,9987:Pi},_f={33071:Ti,33648:Yo,10497:is},fc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},du={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},R8={CUBICSPLINE:void 0,LINEAR:Oa,STEP:Fa},dc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function C8(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Es})),i.DefaultMaterial}function Bs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function P8(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function L8(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function I8(i){let e;const t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pc(t.attributes):e=i.indices+":"+pc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pc(i.targets[n]);return e}function pc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function N8(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const D8=new it;class U8{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new i8,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Pd(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new f3(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cd(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Bs(r,o,s),yi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Ea.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=fc[s.type],o=Ar[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new yn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=fc[s.type],c=Ar[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0;let M,p;if(d&&d!==h){const g=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let S=t.cache.get(x);S||(M=new c(o,g*d,s.count*d/u),S=new fm(M,d/u),t.cache.add(x,S)),p=new qu(S,l,f%d/u,_)}else o===null?M=new c(s.count*l):M=new c(o,f,s.count*l),p=new yn(M,l,_);if(s.sparse!==void 0){const g=fc.SCALAR,x=Ar[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,A=new x(a[1],S,s.sparse.count*g),b=new c(a[2],y,s.sparse.count*l);o!==null&&(p=new yn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let m=0,v=A.length;m<v;m++){const T=A[m];if(p.setX(T,b[m*l]),l>=2&&p.setY(T,b[m*l+1]),l>=3&&p.setZ(T,b[m*l+2]),l>=4&&p.setW(T,b[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=_}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=gf[f.magFilter]||Qt,u.minFilter=gf[f.minFilter]||Pi,u.wrapS=_f[f.wrapS]||is,u.wrapT=_f[f.wrapT]||is,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==zt&&u.minFilter!==Qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,_){t.parse(f,d,_)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,_){let M=d;t.isImageBitmapLoader===!0&&(M=function(p){const g=new en(p);g.needsUpdate=!0,d(g)}),t.load(Ea.resolveURL(f,r.path),M,void 0,_)})})}const h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),yi(f,a),f.userData.mimeType=a.mimeType||N8(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Zu,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new vd,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Et}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){const h=s[ut.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],zn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Xt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=vn);const u=r.alphaMode||dc.OPAQUE;if(u===dc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===dc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==It&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==It&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==It){const h=r.emissiveFactor;o.emissive=new Fe().setRGB(h[0],h[1],h[2],zn)}return r.emissiveTexture!==void 0&&a!==It&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),yi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Bs(s,h,r),h})}createUniqueName(e){const t=At.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return vf(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=I8(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=vf(new Pt,c,t),c.mode===Wn.TRIANGLE_STRIP?f=f.then(d=>hf(d,sd)):c.mode===Wn.TRIANGLE_FAN&&(f=f.then(d=>hf(d,au))),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?C8(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,_=u.length;d<_;d++){const M=u[d],p=a[d];let g;const x=c[d];if(p.mode===Wn.TRIANGLES||p.mode===Wn.TRIANGLE_STRIP||p.mode===Wn.TRIANGLE_FAN||p.mode===void 0){const S=r.isSkinnedMesh===!0,y=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");S&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&y?new vm(M,x):new Oe(M,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===Wn.LINES)g=new Sm(M,x);else if(p.mode===Wn.LINE_STRIP)g=new Ju(M,x);else if(p.mode===Wn.LINE_LOOP)g=new bm(M,x);else if(p.mode===Wn.POINTS)g=new xd(M,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&L8(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),yi(g,r),p.extensions&&Bs(s,g,p),t.assignFinalMaterial(g),h.push(g)}for(let d=0,_=h.length;d<_;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Bs(s,h[0],r),h[0];const f=new _t;r.extensions&&Bs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,_=h.length;d<_;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new fn(ud.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new nh(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const f=new it;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Yu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],_=s.samplers[d.sampler],M=d.target,p=M.node,g=s.parameters!==void 0?s.parameters[_.input]:_.input,x=s.parameters!==void 0?s.parameters[_.output]:_.output;M.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(_),u.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],_=h[2],M=h[3],p=h[4],g=[];for(let S=0,y=f.length;S<y;S++){const A=f[S],b=d[S],m=_[S],v=M[S],T=p[S];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const w=n._createAnimationTracks(A,b,m,v,T);if(w)for(let R=0;R<w.length;R++)g.push(w[R])}const x=new n3(r,void 0,g);return yi(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,D8)});for(let d=0,_=h.length;d<_;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){const d=u.userData.pivot,_=h[0];u.pivot=new G().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new _d:c.length>1?u=new _t:c.length===1?u=c[0]:u=new Gt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),yi(u,r),r.extensions&&Bs(n,u,r),r.matrix!==void 0){const h=new it;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new _t;n.name&&(r.name=s.createUniqueName(n.name)),yi(r,n),n.extensions&&Bs(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const f=l[u];f.parent!==null?r.add(t8(f)):r.add(f)}const c=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof Yn||f instanceof en)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ps[r.path]===ps.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ps[r.path]){case ps.weights:u=Va;break;case ps.rotation:u=Wa;break;case ps.translation:case ps.scale:u=nl;break;default:switch(n.itemSize){case 1:u=Va;break;case 2:case 3:default:u=nl;break}break}const h=s.interpolation!==void 0?R8[s.interpolation]:Oa,f=this._getArrayFromAccessor(n);for(let d=0,_=l.length;d<_;d++){const M=new u(l[d]+"."+ps[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=pu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Wa?A8:a1;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function F8(i,e,t){const n=e.attributes,s=new hi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),o.normalized){const u=pu(Ar[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new G,l=new G;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){const M=pu(Ar[f.componentType]);l.multiplyScalar(M)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Fi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function vf(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=du[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return dt.workingColorSpace!==zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),yi(i,e),F8(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?P8(i,e.targets,t):i})}function El(){const i=new _t,e=new _t,t=[],n=[];return i.add(e),{root:i,body:e,wheels:t,brakes:n}}function fh(i,e,t,n){const s=new _t;return s.position.set(e,t,n),s.userData.radius=t,i.wheels.push(s),i.root.add(s),s}function Tl(i,e){const t=(d,_=.35,M=.32)=>new Et({color:d,envMap:e,metalness:_,roughness:M}),n=t(1119770,.25,.5),s=t(14476261,.87,.19),r=t(1517619,.56,.13),a=new It({color:16774607}),o=new Map;function l(d,_,M,p,g){o.has(d)||o.set(d,[]),o.get(d).push((_.index?_.toNonIndexed():_).translate(M,p,g))}function c(d,_,M,p,g,x,S,y=0){l(d,new As(g,x,S,1,.035).rotateX(y),_,M,p)}function u(d,_,M,p,g,x){l(d,new Zn(g,x,6,48),_,M,p)}function h(d,_,M,p,g){const x=new Oe(new As(p,g,.028,2,.012),t(11276561,.22,.18));x.position.set(d,_,M),i.brakes.push(x),i.body.add(x)}function f(){for(const[d,_]of o){const M=new Oe(tr(_),d);i.body.add(M)}return i.root.traverse(d=>{d instanceof Oe&&(d.castShadow=d.receiveShadow=!0)}),i}return{add:l,box:c,ring:u,finish:t,black:n,chrome:s,glass:r,white:a,brake:h,bake:f}}function mu(i,e,t,n,s){const r=new Et({color:1448218,roughness:.86}),a=new Et({color:12306644,envMap:e,metalness:.86,roughness:.21}),o=new Et({color:2369579,envMap:e,metalness:.66}),l=new _t,c=(h,f,d,_)=>{const M=new Oe(new Rt(f,f,d,40),h);M.rotation.z=Math.PI/2,M.position.x=_,l.add(M)};c(r,s,.287,0),c(o,s*.71,.295,0);const u=[];for(const h of[-1,1]){c(a,s*.137,.028,h*.16);const f=new Oe(new Zn(s*.662,.014,6,42).rotateY(Math.PI/2),a);f.position.x=.15*h,l.add(f);for(let d=0;d<10;d++)for(const _ of[-1,1])u.push(new kt(.018,s*.56,.013).rotateX(_*.141).translate(h*.157,s*.36,0).rotateX(d*Math.PI/5))}l.add(new Oe(tr(u),a));for(const h of[-t,t])for(const f of[-n,n])fh(i,h,s,f).add(l.clone())}function O8(i){const e=El(),{box:t,ring:n,black:s,white:r,chrome:a,glass:o,brake:l,bake:c,add:u}=Tl(e,i),h=new Gn({color:4213070,envMap:i,metalness:.65,roughness:.22,clearcoat:1,clearcoatRoughness:.15});h.name="graphite",t(s,0,.51,0,1.61,.28,4.32),t(h,0,.953,.039,1.783,.727,4.356),t(h,0,1.307,-1.502,1.687,.13,1.402),t(h,0,1.366,-1.46,1.212,.06,1.27),t(h,0,1.997,.776,1.827,.124,2.87),t(s,0,1.926,.76,1.836,.045,2.883),t(o,0,1.626,-.766,1.716,.643,.087,-.425),t(o,0,1.624,2.154,1.715,.626,.089),t(h,0,1.226,2.194,1.797,.09,.103),t(s,0,.567,2.224,1.93,.206,.138),t(s,0,.578,-2.2,1.902,.22,.186),t(s,0,.797,-2.17,1.874,.239,.13);for(const p of[-1,1]){t(h,p*.865,1.644,-.754,.095,.685,.108,-.425),t(h,p*.856,1.616,2.146,.103,.704,.132),t(h,p*.827,1.263,-1.475,.203,.156,1.32),t(r,p*.802,1.38,-1.946,.121,.065,.222),t(s,p*.897,1.009,.038,.052,.079,4.327),t(a,p*.926,1.016,.038,.012,.013,4.32),t(s,p*.91,.593,.012,.068,.11,1.99),t(s,p*.952,1.364,-.724,.252,.068,.083),t(h,p*1.025,1.45,-.711,.218,.162,.105),t(a,p*1.025,1.454,-.655,.186,.134,.017);for(let g=0;g<3;g++){const x=-.319+g*.975;if(t(o,p*.867,1.592,x,.041,.633,.991),t(h,p*.875,1.619,x+.463,.065,.641,.073),t(s,p*.896,.918,x+.462,.015,.694,.017),g<2){t(s,p*.916,1.18,x+.284,.079,.063,.202);for(const S of[.717,1.156])t(h,p*.926,S,x-.458,.053,.065,.103)}}for(const g of[-1.46,1.46]){t(h,p*.902,.983,g,.229,.166,1.09);for(const x of[-1,1])t(h,p*.915,.777,g+.527*x,.214,.134,.49,1.29*x)}}for(const[p,g,x,S]of[[.414,.344,2.396,a],[.398,.052,2.583,h],[.342,.018,2.614,s]])u(S,new Rt(p,p,g,60).rotateX(Math.PI/2),0,1.21,x);mu(e,i,.871,1.46,.445);const f=new _t;f.name="rack",e.body.add(f);for(let p=0;p<7;p++){const g=new Oe(new kt(1.67,.055,.072),s);g.position.set(0,2.117,-.38+p*.371),f.add(g)}for(const p of[-1,1]){const g=new Oe(new kt(.075,.105,2.38),a);g.position.set(p*.79,2.158,.725),f.add(g)}const d=new Oe(new As(1.39,.334,1.68,3,.134),s);d.position.set(0,2.333,.774),d.name="carrier",f.add(d),f.visible=!1;function _(p,g,x,S,y,A,b=!1){const m=document.createElement("canvas");m.width=512,m.height=112;const v=m.getContext("2d");b&&(v.fillStyle="#10191c",v.fillRect(0,0,512,112)),v.textAlign="center",v.font="italic bold 86px sans-serif",v.fillStyle="#f0f2ea",v.fillText(p,256,86,470);const T=new Ja(m);T.colorSpace=Xt;const w=new Oe(new jt(y,A),new It({map:T,alphaTest:.42}));w.position.set(g,x,S),S<0&&(w.rotation.y=Math.PI),e.body.add(w)}_("G 63",.583,1.232,2.282,.233,.048),_("AMG",-.583,1.232,2.282,.24,.047),_("SYL  0063",0,.592,2.303,.461,.119,!0),_("SYL  0063",0,.772,-2.364,.461,.119,!0),t(s,0,1.009,-2.257,1.047,.412,.189);for(let p=-6;p<=6;p++)t(a,p*.077,1.01,-2.363,.019,.346,.02);for(const[p,g,x]of[[-2.401,1.01,.131],[2.65,1.21,.123]]){const S=new Oe(new Rt(x,x,.043,40),s);S.rotation.x=Math.PI/2,S.position.set(0,g,p-Math.sign(p)*.027),e.body.add(S),n(a,0,g,p,x,.011);for(let y=0;y<3;y++){const A=y*2*Math.PI/3,b=new Oe(new rs(x*.13,x,5),a);b.position.set(-Math.sin(A)*x/2,g+Math.cos(A)*x/2,p),b.rotation.z=A,e.body.add(b)}}const M=new Oe(new Zn(.35,.012,8,56),a);M.rotation.x=-.086,M.position.set(0,1.21,2.599),e.body.add(M);for(const p of[-1,1]){t(s,p*.686,1.006,-2.225,.341,.338,.189),n(a,p*.686,1.006,-2.323,.143,.009),n(r,p*.686,1.006,-2.335,.12,.012),t(r,p*.686,1.006,-2.332,.178,.022,.016),t(s,p*.6,.69,-2.27,.354,.127,.068),t(a,p*.6,.69,-2.308,.324,.015,.019),t(s,p*.741,.565,2.345,.301,.122,.035),l(p*.741,.572,2.369,.261,.056),t(a,p*.939,.427,0,.144,.046,1.98);for(const g of[.64,.805]){const x=new Oe(new Rt(.063,.063,.22,22,1,!0),a);x.rotation.z=Math.PI/2,x.position.set(p*.91,.322,g),e.body.add(x),t(s,p*.962,.322,g,.018,.103,.103)}}return l(0,1.97,2.132,.39,.032),c()}function B8(i){const e=El(),{add:t,box:n,ring:s,black:r,chrome:a,glass:o,white:l,brake:c,bake:u,finish:h}=Tl(e,i),f=h(14889497,.46,.21),d=h(1579804,.03,.82),_=h(2435372,.16,.64);n(r,0,.57,0,1.65,.4,4.34),n(f,0,.951,.55,1.81,.71,3.29),n(f,0,1.06,-1.58,1.43,.55,1.1),n(f,0,1.302,-1.57,1.49,.11,1.13),n(_,0,1.581,.79,1.8,.66,2.83),n(_,0,1.942,.74,1.87,.12,2.98),n(o,0,1.61,-.886,1.67,.626,.079,-.49),n(o,0,1.596,2.216,1.65,.53,.048),n(f,0,1.047,-2.15,1.67,.612,.12);for(let x=-3;x<=3;x++)n(r,x*.143,1.05,-2.217,.093,.456,.046);for(const x of[-1,1]){t(r,new Rt(.207,.207,.09,32).rotateX(Math.PI/2),x*.637,1.09,-2.22),s(l,x*.637,1.09,-2.276,.152,.021),n(f,x*.861,1.59,-.878,.09,.71,.107,-.49),n(r,x*1.002,1.439,-.91,.212,.219,.141),n(r,x*.936,.505,.08,.226,.103,2.26),n(r,x*.747,1.038,2.225,.257,.31,.113),c(x*.747,1.038,2.29,.202,.265);for(let S=0;S<3;S++){const y=S*.906-.126;if(n(o,x*.904,1.59,y,.033,.531,.832),S!==2){n(r,x*.91,.965,y-.441,.014,.656,.016),n(r,x*.923,1.199,y+.245,.044,.053,.207);for(const A of[.76,1.105])n(f,x*.929,A,y-.44,.053,.079,.117)}}for(const S of[-1.49,1.49]){n(r,x*.927,.994,S,.383,.155,.888);for(const y of[-1,1])n(r,x*.927,.814,S+y*.516,.38,.134,.459,y*.99)}n(r,0,.61,x*2.231,2.07,.263,.214),s(a,x*.735,.606,-2.344,.074,.015),n(a,x*.868,1.008,-1.49,.307,.051,.91),n(l,x*.747,1.038,2.311,.129,.047,.017);for(let S=0;S<4;S++)n(r,x*.728,1.167,-1.283-S*.058,.026,.11,.031)}const M=new Map;function p(x,S){M.has(x)||M.set(x,[]),M.get(x).push(S.index?S.toNonIndexed():S)}p(d,new Rt(.441,.441,.307,48).rotateX(Math.PI/2));for(let x=0;x<36;x++)p(_,new kt(.057,.045,.326).translate(0,.441,0).rotateZ(x*Math.PI/18));for(const x of[-1,1]){p(a,new Rt(.065,.065,.021,16).rotateX(Math.PI/2).translate(0,0,x*.19)),p(a,new Zn(.274,.019,7,36).translate(0,0,x*.153));for(let S=0;S<5;S++)p(r,new kt(.089,.265,.034).translate(0,.13,.164*x).rotateZ(S*2*Math.PI/5))}const g=new _t;for(const[x,S]of M)g.add(new Oe(tr(S),x));for(const x of[-.928,.928])for(const S of[-1.49,1.49]){const y=g.clone();y.rotation.y=Math.PI/2,fh(e,x,.464,S).add(y)}return g.position.set(0,1.19,2.408),e.body.add(g),u()}function gr(i,e){const t=El(),{box:n,black:s,glass:r,white:a,finish:o,chrome:l,brake:c,bake:u}=Tl(t,e),h=i==="bus",f=i==="bike",d=i==="cng",_=i==="classic",M=o(h?15243560:d?556360:_?7453107:10890530);if(f){mu(t,e,0,.69,.307),t.wheels.splice(2).forEach(p=>t.root.remove(p)),n(s,0,.52,0,.251,.317,1.479),n(M,0,.764,-.18,.438,.317,.612),n(s,0,.743,.359,.321,.19,.68),n(a,0,.9,-.72,.194,.173,.097),n(s,0,.949,-.638,.811,.044,.058),n(o(1724486),0,1.142,.144,.468,.657,.348,-.19),n(s,0,1.635,.058,.314,.36,.348);for(const p of[-1,1])n(s,p*.19,.587,.041,.143,.679,.187),n(M,p*.203,1.144,-.229,.139,.131,.759,-.51);c(0,.706,.739,.162,.062)}else{const p=h?2.227:d?1.36:1.818,g=h?7.58:d?2.845:4.5,x=h?3.156:d?1.907:1.465;if(mu(t,e,p/2-.144,g*.31,h?.46:d?.26:.337),d){t.root.remove(t.wheels.splice(2,1)[0]),t.wheels[0].position.x=0;for(let y=0;y<5;y++)n(s,0,.684+y*.059,g/2+.012,.584,.024,.027);for(const y of[-1,1])n(s,y*.63,.889,0,.15,.682,1.294),n(l,y*.697,.873,0,.039,.049,1.399),n(s,y*.754,1.26,-1.307,.149,.242,.06)}n(M,0,x*.397,0,p,x*.424,g);const S=_?2.424:g-.114;if(n(r,0,x*.747,.091,p-.093,x*.347,S),n(d?s:M,0,x*.943,.091,p,.128,S),_)for(const y of[-1,1])n(r,0,1.113,.091+y*1.39,1.643,.721,.083,y*.688);for(const y of[-1,1]){n(l,0,x*.281,y*g/2,p,.132,.116);for(let A=0;A<=(h?8:2);A++)n(M,y*(p/2-.041),x*.751,.091+S*(A/(h?8:2)-.5),.094,x*.366,.062);if(n(a,y*p*.35,x*.442,-g/2-.017,p*.161,.123,.049),c(y*p*.354,x*.444,g/2+.026,p*.176,.102),h)for(const A of[0,1,2])n(A===1?M:o(1336426),y*p*.5,1.06+A*.098,0,.014,.119,g-.017)}}return u()}async function mc(i,e){const t=El(),{scene:n}=await new n8().loadAsync(i);n.rotation.y=Math.PI,n.position.z=-new hi().setFromObject(n,!0).getCenter(new G).z,t.body.add(n),n.updateMatrixWorld(!0);const s=[];n.traverse(r=>{if(/wheel_[fr]/i.test(r.name)&&s.push(r),!(r instanceof Oe))return;r.castShadow=r.receiveShadow=!0;const a=r.material;/Lamp_Red|LED_Red/.test(a.name)&&(r.material=a.clone(),r.material.emissiveIntensity=1,t.brakes.push(r)),/paint|glass|body|window/i.test(a.name)&&(a.envMap=e,a.envMapIntensity=.82,/glass|window/i.test(a.name)&&(a.color.set(2109497),a.opacity=.9,a.roughness=.15))});for(const r of s){const a=new hi().setFromObject(r,!0).getCenter(new G);fh(t,a.x,a.y,a.z).attach(r)}if(!t.brakes.length){const{brake:r}=Tl(t,e);for(const a of[-1,1])r(.55*a,.711,2.277,.243,.062),t.brakes.at(-1).rotation.y=.17*a}return t}async function k8(i,e,t,n){const s=await Promise.all([e,O8(n),B8(n),mc("./sport-sedan.glb",n),mc("./executive-sedan.glb",n),gr("classic",n),mc("./kei-truck-with-canopy.glb",n),gr("cng",n),gr("bus",n),gr("bike",n)]),r=e.body.getObjectByName("contactShadow");for(const p of s.slice(1))p.body.add(r.clone()),i.add(p.root),p.root.visible=!1;for(const p of t)e.root.add(p,p.target);const a=[...s.slice(1),gr("cng",n)].slice(0,10).map(({root:p,wheels:g,brakes:x},S)=>{const y=p.clone();i.add(y);const A=g.map(H=>y.children[p.children.indexOf(H)]),b=x.map(H=>H.material);y.traverse(H=>{H instanceof Oe&&b.includes(H.material)&&(H.material=H.material.clone(),H.material.emissive.set(9766912))});const m=new _t,v=S===7,T=S===8,w=[4213070,12925220,7501696,2114152,8111554,5538988,556360,15243560,3743005,556360][S],R=v?3.13:T?1.49:S<2?1.99:1.54,P=v?2.23:T?.51:1.72,N=v?7.58:T?1.66:S===6||S===9?2.85:4.48,O=new Oe(tr([new kt(P,R*.52,N).translate(0,R*.39,0),new kt(P*.95,R*.41,N*(v?.94:.72)).translate(0,R*.78,0)]),new Wm({color:w}));m.add(O);const F=new gm;return F.addLevel(y,0),F.addLevel(m,74),i.add(F),{other:F,tires:A}}),o=gr("classic",n);i.add(o.root);const l=s[1],c=[];l.body.traverse(p=>{p instanceof Oe&&p.material.name==="graphite"&&(p.material=p.material.clone(),c.push(p.material))});const u=l.wheels.map(p=>{const g=new Oe(new Zn(.283,.024,6,40),new Et({color:12948306,metalness:.76,roughness:.24,envMap:n}));return g.rotation.y=Math.PI/2,g.position.x=Math.sign(p.position.x)*.174,p.add(g),g}),h=new WeakSet,f={value:0},d={value:0},_={value:0};function M(p){if(h.has(p))return;h.add(p);const g=new Map;p.root.traverse(x=>{if(!(x instanceof Oe)||Array.isArray(x.material)||!(x.material instanceof Et)||x.material.transparent||p.brakes.includes(x))return;const S=x.material;let y=g.get(S);y||(y=c.includes(S)?S:S.clone(),g.set(S,y),y.onBeforeCompile=A=>{Object.assign(A.uniforms,{soil:f,ground:d,wear:_}),A.vertexShader=`varying vec3 localDirt;varying float fromGround;uniform float ground;
`+A.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
       localDirt=position;fromGround=(modelMatrix*vec4(transformed,1.)).y-ground;`),A.fragmentShader=`varying vec3 localDirt;varying float fromGround;uniform float soil,wear;
`+A.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
       float spots=fract(sin(dot(floor(localDirt*64.),vec3(71.7,91.2,15.8)))*1273.3);
       float mud=soil*(1.-smoothstep(.15,1.05+spots*.48,fromGround))*(.25+.75*spots);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.143,.076,.037),mud);
       roughnessFactor=mix(roughnessFactor,.97,mud);
       diffuseColor.rgb+=vec3(.026)*wear*(1.-smoothstep(.2,.48,fromGround));`)}),x.material=y})}return(p,g,x,S,y,A={paint:"#40494e",gold:!1,rack:!1,carrier:!1})=>{if(p===1){for(const v of c)v.color.set(A.paint).lerp(new Fe(6705465),g.mudLevel*.42);for(const v of u)v.visible=A.gold;l.body.getObjectByName("rack").visible=A.rack||A.carrier,l.body.getObjectByName("carrier").visible=A.carrier}const b=g.job===3?713:2430;o.root.visible=(g.job===3||g.job===4)&&Math.abs(x-b)<100,o.root.visible&&(o.root.position.set((g.job===3?Ct:ue)(b)+5.3,Ye(b)+(g.stage?.21:g.job===3?-.16:.03),-b),o.root.rotation.z=g.stage?.105:-.047,o.wheels[0].scale.y=g.job===4?.58:1);const m=s[p]||e;M(m),f.value=g.mudLevel,_.value=g.wear/100,d.value=Ye(g.d);for(const v of s)v.root.visible=v===m;for(const v of t)v.parent!==m.root&&m.root.add(v,v.target);return a.forEach(({other:v,tires:T},w)=>{const R=w%2?1:-1,P=R*S*10+w*76+46,N=P+Math.round((x-P)/760)*760;if(v.visible=N>-16&&N<Ht&&Math.abs(x-N)<(y?85:165),!v.visible)return;const O=-R*2.15;let F=O;for(const[H,k]of[[g.x,g.d],...g.mode==="walk"?[[g.px,g.pd]]:[]]){const K=H-ue(k)-O;if(Math.abs(K)<2.55){const D=wt((28-Math.abs(N-k))/21,0,1);F+=(K>0?-1:1)*(2.55-Math.abs(K))*D*D*(3-2*D)}}v.position.set(ue(N)+F,Ye(N)+.06,-N),v.rotation.set(R*Math.atan(Ye(N+.5)-Ye(N-.5)),(R<0?Math.PI:0)-Math.atan(ue(N+.5)-ue(N-.5)),0,"YXZ");for(const H of T)H.rotation.x=-S*10/H.userData.radius}),m}}let o1,Wi,gc=-1,l1,c1,vi=0,u1,h1;const z8=new T6;let _c="",f1,gu,Ut,Zs=!1;const Bn=[["Pial · Guesthouse",-7,2],["Nazma Parvin · Fuel & supplies",7,8],["Anila · Tea house",-7,389],["Viewpoint bench",-9,398],["Najmush Sakib · Post runner",7,395],["Rana Shanto · Jaintapur Bazar",-7,1120],["Afran Sheikh Sujan · Workshop",7,1126],["Jaflong bench",-9,1470],["Bichanakandi Camp",-7,1770]].map(([i,e,t])=>({label:String(i),x:ue(+t)+Number(e),d:+t}));Bn.push(...ch);const dh=[],ks=new fn(33,2,.08,570),Ft=new pd,Dt=new fn(61,1,.06,570),Dn=new ih(16769184,2.25),Xo=new Ld(16774883,8491117,1.45),Ra=new Xu(13098964,.008),vc=new _t,Do=new _t,xi=new _t,xf=[],Mf=[],_u=[],d1=[];let Un,Ca,Pa,vu="",yf=4221;const Nn=()=>(yf=yf*16807%2147483647)/2147483647,ii=7750952,p1=1976360,xu=16770222,G8=13912867,H8=15296544,_s=new kt,Mu=new $u(1);new Rt(1,1,1,12);const V8=new rs(1,1,8),xc=new Map;function al(i,e,t,n,s,r,a,o,l){xc.has(t)||xc.set(t,new Et({color:t,roughness:.8}));const c=new Oe(e,xc.get(t));return c.position.set(n,s,r),c.scale.set(a,o,l),i.add(c),c.castShadow=c.receiveShadow=!0,c}function Yt(i,e,t,n,s,r,a,o){return al(i,_s,e,t,n,s,r,a,o)}function xr(i,e,t,n,s,r,a,o="#194339"){const l=document.createElement("canvas");l.width=512,l.height=128;const c=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,512,128),c.strokeStyle=c.fillStyle="#fff1c6",c.lineWidth=5,c.strokeRect(6,6,500,116),c.textAlign="center",c.font="bold 52px sans-serif",c.fillText(e,256,83,477);const u=new Ja(l);u.colorSpace=Xt;const h=new Oe(new jt(r,a),new It({map:u,side:vn}));return h.position.set(t,n,s),i.add(h),h}let m1;async function W8(){Ft.add(vc),Q6(vc,Do,xf,Mf,_u,d1,Ut.env,gu,Ut.canopy.map),xr(Do,"MM   042",.47,.827,2.344,.59,.158,"#c98017"),xr(Do,"T A M A R",-.087,2.021,2.32,.67,.113,"#142124"),m1=await k8(Ft,{root:vc,body:Do,wheels:xf,brakes:Mf},_u,Ut.env)}function ua(i,e,t,n,s,r,a,o=!1){const l=[],c=[],u=[],h=[],f=a===5264469,d=a===15392185,_=o?qa.some(g=>g>=i-122&&g<=e+122)?320:70:f?20:1;for(let g=i;g<=e;g+=2)for(let x=0;x<=_;x++){const S=t(g)+n+(s-n)*x/_;c.push(S,(o?Cn(S,g):Ye(g))+r,-g);const y=n+(s-n)*x/_,A=o?6:f||d?4.6:3.4;l.push(y/A,g/A);const b=Math.pow(Math.sin(y*1.37),6),m=new Fe(o||f?16777215:d?16774351:a===7488813?9136471:13680550);if(m.multiplyScalar(f?.89-.18*b+.045*Math.sin(g*.68)+.056*Nn():o?.7+Nn()*.48:.91+Nn()*.09),h.push(m.r,m.g,m.b),g===i||!x)continue;const v=c.length/3-1;u.push(v-_-2,v-_-1,v,v,v-1,v-_-2)}const M=new Pt;M.setAttribute("position",new je(c,3)),M.setAttribute("color",new je(h,3)),M.setAttribute("uv",new je(l,2)),M.setIndex(u),M.computeVertexNormals();const p=new Oe(M,o?Ut.grass:f?Ut.asphalt:d?Ut.stripe:t===Ct?Ut.earth:Ut.verge);Ft.add(p),p.receiveShadow=!0,dh.push({start:i,end:e,parts:[p]})}function X8(){for(let e=-200;e<Ht+200;e+=200){if(ua(e,e+200,()=>45,-210,210,-.15,7574594,!0),e>Ht)continue;const t=Math.max(ns-4,e),n=Math.min(Ht+4,e+200);ua(t,n,ue,-5.35,5.35,.01,12098675),ua(t,n,ue,-4.6,4.6,.04,5264469);for(const s of[-4.2,4.2])ua(t,n,ue,s,s+.1,.06,15392185)}o1=q6(Ft,Ut);for(const e of Ot.filter(t=>t!==660))ua(e-14,e+18,ue,-11,11,0,12821369);c1=j6(Ft,Ut.verge,be.quality==="Low");for(let e=-100;e<Ht+100;e+=100){let t=function(a,o,l,c,u,h,f,d,_=0,M=0){if(!s.has(a)){const g=new Ga(a,a===Mu?Ut.stone:new Et,e>=3600&&e<4e3?650:350);g.count=0,g.castShadow=g.receiveShadow=!0,Ft.add(g),s.set(a,g)}const p=s.get(a);r.position.set(l,c,-u),r.scale.set(h,f,d),r.rotation.set(0,_,M),r.updateMatrix(),p.setMatrixAt(p.count,r.matrix),p.setColorAt(p.count++,new Fe(o))};const n=Ft.children.length,s=new Map,r=new Gt;if(P6(Ft,e,Ut,Nn),e>=3600&&e<4e3)for(let a=e;a<e+100;a+=2)for(let o=0;o<4;o++){const l=ue(a)-12-o*8;t(_s,[11843145,9940791,13415244,9282617][(o+Math.floor(a/36))%4],l,Ye(a)-.09,a,8.2,.65,2.05),t(_s,7365159,l+3.91,Ye(a),a,.31,.74,2.12)}for(let a=e;a<e+100;a+=4){if(ci(a)||!(a>16&&a<87||a>245&&a<366||a>1380&&a<1450))continue;const o=ue(a)-5.74,l=Ye(a);t(_s,6244665,o,l+.49,a,.122,1.13,.13);const c=ue(a+4)-ue(a),u=Ye(a+4)-l;for(const h of[.45,.89])t(_s,9005131,o+c*.5,l+u*.5+h,a+2,.082,.139,Math.hypot(c,4)+.1,-Math.atan2(c,4))}for(let a=e;a<e+100;a+=2){const o=ue(a),l=Ye(a),c=Math.atan(ue(a+1)-o);a>=ns&&a<=Ht&&a%10===0&&t(_s,16767875,o,l+.075,a,.13,.02,3,-c);for(const u of[-1,1])if(!(u<0&&ci(a))&&(a%14===0&&(!hl(a)||u===1)&&Ot.every(h=>Math.abs(a-h)>18)&&(t(_s,xu,o+u*5.2,l+.4,a,.17,1,.17),t(_s,p1,o+u*5.2,l+.72,a,.18,.22,.18)),Nn()<.61&&Ot.every(h=>Math.abs(h-a)>15))){const h=o+u*(6.2+Nn()*4);t(Mu,16777215,h,l-.21,a,.6+Nn(),.32+Nn()*.66,.69+Nn(),Nn()*3)}}dh.push({start:e,end:e+100,parts:Ft.children.slice(n)})}const i=new er(1,22,15);for(let e=0;e<(Ht+200)/33;e++){const t=(e%2?1:-1)*(125+Nn()*75);e*33>6100&&t<0||al(Ft,i,3763810,Math.sign(t)*(Math.abs(t)+50),-58,-e*33,75,80+Nn()*28,112)}}function q8(){for(const[i,{x:e,d:t,label:n}]of Bn.slice(0,9).entries()){const s=Ye(t),r=Math.sign(e-ue(t)),a=new _t;if(a.position.set(e,s,-t),Ft.add(a),i===3||i===7||i===8){for(const o of[-.9,.9])Yt(a,ii,0,.24,o,.47,.55,.14);for(const o of[-.24,0,.24])Yt(a,10774578,o,.57,0,.21,.1,2.38);if(Yt(a,ii,.32,.92,0,.08,.48,2.38),En.push([e,t,.38,1.2]),i===8){Ft.add(xi),xi.position.set(e-2,s,-t-4);for(const l of[-.24,.24])Yt(xi,ii,2.6,.25,l,.62,.54,.08);Yt(xi,10705705,2.6,.55,0,.72,.11,.7),Yt(xi,10705705,2.9,.89,0,.11,.72,.7),al(xi,V8,16750133,0,1,0,2.3,2.3,2.3),Yt(xi,p1,0,.54,1.42,.83,1,.28);const o=new th(16750390,12,7);o.position.set(1,1,2),xi.add(o),Yt(xi,16764534,1,.53,2,.3,.6,.3)}}else{const o=[14653786,10832940,6395787,0,10768946,15316834,6855064][i],l=Yt(a,o,r*5,1.63,0,4,3.7,7);l.material=new Et({map:Ut.planks,color:16766631});for(const c of[-1,1]){Yt(a,ii,r*5,1.8,c*3.52,3.98,.19,.09),Yt(a,ii,r*5,.35,c*3.52,3.98,.19,.09);for(const u of[-1,1])Yt(a,ii,r*5+u*1.9,1.65,c*3.52,.14,3.42,.13)}En.push([e+r*5,t,2,3.5]);for(const c of[-1,1]){Yt(a,3231050,r*2.97,1.74,c*2,.12,1.5,1.56);for(const h of[-.7,0,.7])Yt(a,xu,r*2.89,1.74,2*c+h,.1,1.6,.07);Yt(a,ii,r*1.6,1.6,c*3,.16,3.7,.16);const u=Yt(a,i%2?10700071:3429201,r*4,3.82,c*2,6.5,.18,4.65);u.material=u.material.clone(),u.material.map=Ut.iron,u.material.metalness=.3,u.rotation.x=c*.34}Yt(a,ii,r*2.91,1.14,0,.2,2.45,1.35),Yt(a,ii,r*1.24,.49,0,.8,.92,4),En.push([e+r*1.24,t,.42,2]);for(let c=0;c<11;c++)Yt(a,c%2?xu:G8,r*.88,2.94,c*.58-2.9,1.64,.13,.59).rotation.z=r*.24;xr(a,n.split(" · ")[1],r*.91,2.38,0,4,.92).rotation.y=-r*Math.PI/2;for(let c=0;c<15;c++)al(a,Mu,c%3?H8:9546296,r*1.22,1,c*.25-1.7,.145,.16,.15);En.push([e,t,.34,.32])}xr(a,n.split(" · ")[0],0,2.11,.6,n.split(" · ")[0].length>9?2.1:1.15,.29,"#133b32")}for(const[i,e]of Ot.entries()){const t=ue(e-21)+5.8;Yt(Ft,ii,t,Ye(e-21)+1,21-e,.13,2.7,.13),xr(Ft,li[i],t,Ye(e-21)+2.27,21-e,4,.89)}xr(Ft,"↖ RIDGE  •  MUD     |     PAVED ↗",ue(526)+.5,Ye(526)+4,-526,9,1.4);for(const i of[-1,1])Yt(Ft,ii,ue(526)+i*5,Ye(526)+2,-526,.17,4.8,.17)}const Sf=new G,Uo=new G;async function Y8(){if(Un||Zs)return ff();const i=document.createElement("canvas"),e=location.search.includes("lite")?null:i.getContext("webgl2",{antialias:be.quality!=="Low",preserveDrawingBuffer:!0}),t=e==null?void 0:e.getExtension("WEBGL_debug_renderer_info"),n=t&&/swiftshader|llvmpipe/i.test(e==null?void 0:e.getParameter(t.UNMASKED_RENDERER_WEBGL));if(!e||n&&!location.search.includes("3d")){Zs=!0,document.querySelector("#world").replaceChildren(Gs),Bn.slice(0,9).forEach(({x:r,d:a},o)=>{const l=Math.sign(r-ue(a));[3,7,8].includes(o)?En.push([r,a,.38,1.2]):En.push([r+l*5,a,2,3.5],[r+l*1.24,a,.42,2],[r,a,.34,.32])});return}Un=new M6({canvas:i,context:e,antialias:be.quality!=="Low",preserveDrawingBuffer:!0}),document.querySelector("#world").append(Un.domElement),await document.fonts.load("700 20px Sylhet","সিলেট").catch(()=>{}),Ut=R6(),f1=L6(Ft,Dt),gu=_n("./dawn.webp"),Un.shadowMap.type=va,Ft.add(Dn,Dn.target,Xo),Ft.fog=Ra,Dn.castShadow=!0,Dn.shadow.mapSize.setScalar(be.quality==="High"?2048:1536),Dn.shadow.bias=-24e-5,Dn.shadow.radius=2,Dn.shadow.normalBias=.04,Object.assign(Dn.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:.5,far:145}),Ca=new Oe(new er(470,48,24),new Ni({side:Mn,uniforms:{horizon:{value:Ra.color},upper:{value:new Fe(16777215)},skyMap:{value:gu}},vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D skyMap;uniform vec3 horizon,upper;void main(){

 vec3 n=normalize(p);
 float u=atan(n.x,-n.z)/3.14159265+.567;
 vec2 st=vec2(1.-abs(mod(u,2.)-1.),clamp(.119+asin(n.y)*.83,.008,.99));
 vec3 c=texture2D(skyMap,st).rgb*upper;
 c=mix(horizon,c,smoothstep(-.06,.112,n.y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})),Ft.add(Ca);const s=Array.from({length:3600},()=>Nn()*36-18);Pa=new xd(new Pt().setAttribute("position",new je(s,3)),new Zu({color:14939391,size:.075,transparent:!0,opacity:.7})),Ft.add(Pa),X8(),q8(),l1=K6(Ft),h1=O6(Ft,Bn),u1=S6(Ft,Ut.stone.map),await Promise.all([W8(),ff()])}const bf=new Fe;let wf="",Ef=0,g1=1;function Tf(i){g1=i,vu=""}function _1(i,e,t,n,s,r=!1,a=1/60,o=!1,l=""){if(Zs)return e8(i,Bn,e,t,s,o);vi+=a,h1(i,a,vi);const c=i.mode==="drive"?i.d:i.pd;l1(i,c,vi),u1(c,i.time,vi,i);const u=be.quality==="Low"?145:be.quality==="Medium"?260:405;for(const{start:q,end:j,parts:z}of dh)for(const _e of z){const Q=_e instanceof Oe&&_e.material===Ut.understory?be.quality==="Low"?55:120:u;_e.visible=q<c+Q&&j>c-Q}const h=be.quality,f=[innerWidth,innerHeight,h].join();vu!==f&&(vu=f,Dt.aspect=innerWidth/innerHeight,Dt.fov=Dt.aspect<1?62:54,Dt.updateProjectionMatrix(),Un.setPixelRatio(g1*Math.min(devicePixelRatio,h==="High"?1.7:h==="Low"?.7:1)),Un.setSize(innerWidth,innerHeight),Un.shadowMap.enabled=h!=="Low");const d=i.mode==="drive"&&e===2,_=d?Dt.aspect<1?90:72:o?23:Dt.aspect<1?62:54;Dt.fov!==_&&(Dt.fov=_,Dt.updateProjectionMatrix());const M=an(i),p=dl(i.time),g=p<.45;o1(i,c,M,vi,a),Ut.earth.envMapIntensity=M?.67:.29,Ut.stone.roughness=M?.61:.86,Ut.stone.envMapIntensity=M?.38:.16,Ut.stone.color.set(M?11840416:15656148);const x=h+M+Math.floor(i.time*2);if(wf!==x){wf=x;const q=Math.min(1,4*p*(1-p)),j=(z,_e,Q,Ne)=>{z.set(_e).lerp(bf.set(Q),p),M||z.lerp(bf.set(Ne),q*.73)};j(Ra.color,M?2503753:3688035,M?8492697:16768945,16756081),j(Ut.canopy.color,3951978,M?11781057:16777215,16760202),Ut.understory.color.copy(Ut.canopy.color),Ra.density=(M?.017:h==="Low"?.013:.007)+Bf(i)*.022,j(Ca.material.uniforms.upper.value,1385275,M?6654112:16775666,16745550),Ut.asphalt.roughness=M?.37:.76,Ut.asphalt.envMapIntensity=M?.91:.37,j(Dn.color,10008051,16765338,16748870),Dn.intensity=.12+p*(M?.37:3.24),Xo.color.set(13229822),Xo.groundColor.set(7956563),Xo.intensity=.46+p*.97}c1(c,i.time,vi,Ra.color,i),Pa.visible=M,xi.visible=i.tent,Dn.target.position.set(i.mode==="drive"?i.x:i.px,Ye(c),-c),Dn.position.copy(Dn.target.position).add(Sf.set(42*Math.cos((i.time-360)*Math.PI/720),17+p*21,-45));const S=i.a,y=Math.sin(S),A=Math.cos(S),b=Ye(i.d)+.07,{root:m,body:v,wheels:T,brakes:w}=m1(be.vehicle,i,c,vi,be.quality==="Low",be);m.position.set(i.x,b,-i.d),m.rotation.y=-S;const R=Math.atan((Ye(i.d+1)-Ye(i.d-1))/2);let P=0,N=0,O=0,F=0,H=0;const k=r||be.motion?1:-Math.expm1(-a*(be.vehicle===1?7:10));T.forEach(q=>{const{x:j,z}=q.position,_e=i.d-y*j-A*z,Q=qo(i.x+A*j-y*z,_e,i.ruts)-Ye(i.d);P+=Q,N-=Q*z,O+=Q*j,F+=z*z,H+=j*j;const Ne=q.userData.radius??.457,st=Ne+.06+Q+Ye(i.d)-b-(32-i.psi)*.0011;q.position.y+=(st-q.position.y)*(r||be.motion?1:-Math.expm1(-a*45)),q.rotation.order="YXZ",q.rotation.y=z>0?0:-i.steer*.42,q.rotation.x-=(i.v+(Math.sign(i.v)||1)*i.slip*5)*a/Ne});const K=wt(P/Math.max(1,T.length),-.22,.58);v.position.y+=(K-v.position.y)*k,v.rotation.x+=(wt(N/Math.max(.1,F),-.38,.38)+(s&&i.v>1?-.035:0)-v.rotation.x)*k,v.rotation.z+=(wt(O/Math.max(.1,H),-.3,.3)+i.steer*i.v*.001-v.rotation.z)*k,w.forEach(q=>q.material.emissive.set(s?16721920:10356736)),_u.forEach(q=>{q.intensity=i.lights||g?188:M?66:0,q.angle=M?.53:.45,q.target.position.y=-.52+v.rotation.x*10}),d1.forEach(q=>(q.visible=e!==1,q.rotation.z=M?.85+.8*Math.sin(Ef*.13):0));const D=i.mode==="drive",X=(D?i.a:i.pa)+t+(D&&e===0&&!be.motion?.285*Math.max(0,1-i.distance/26)**2:0),B=Math.sin(X),ae=-Math.cos(X);v.visible=!D||e===0||e>=3||e===1&&Math.abs(t)<.65,T.forEach(q=>q.visible=v.visible);const oe=i.mode+(D?e:"");if(D&&e>=3){const q=e===3?-1:1;Dt.position.set(q*1.62,.78+v.position.y,.81).applyQuaternion(m.quaternion).add(m.position),Uo.set(q*1.08,.39+v.position.y,-1.62).applyQuaternion(m.quaternion).add(m.position)}else if(!D||e===0){const q=i.mode==="sit"?[Bn[3],Bn[7],Bn[8]].find(_e=>Math.hypot(_e.x-i.px,_e.d-i.pd)<4):void 0,j=q?{...i,px:q.x,pd:q.d}:i,z=z8.update(j,X,n,i.mode==="boat"?9.4:D?8.3+Math.max(0,1-Dt.aspect)*5:4.1,a,r||_c!==oe||be.motion);Dt.position.set(z.x,z.y,-z.d),i.mode==="boat"&&Math.abs(i.pd-3350)<80&&(Dt.position.y=Math.min(Dt.position.y,7.94)),i.mode==="boat"&&Math.abs(z.d-22)<4&&(Dt.position.y=Math.min(Dt.position.y,2.6)),Uo.set(D?i.x:j.px,z.aimY+(D?.88:0),D?-i.d:-j.pd)}else{const q=e===1?1.31:.36;Dt.position.set(i.x+y*q,b+(e===1?1.798+R*A*q:1.89),-i.d-A*q),Uo.copy(Dt.position).add(Sf.set(B,n-.06+R*A,ae))}if(d){(Wi==null?void 0:Wi.id)!==be.vehicle&&(Wi==null||Wi.dispose(),Wi=Y6(be.vehicle),gc=-1);const{eye:q,mirror:j,seatX:z,seatY:_e}=Wi;q.fov=_,q.aspect=Dt.aspect,q.updateProjectionMatrix(),q.rotation.set(n-.19,-t,0,"YXZ");const Q=(1-Math.cos(t))*.5;q.position.set(-Math.min(.29,z)*Q,0,-.065*Q),Dt.position.set(z,_e+v.position.y,-.14).add(q.position).applyQuaternion(m.quaternion).add(m.position),Dt.quaternion.copy(m.quaternion).multiply(be.motion?new Jn().setFromAxisAngle(new G(1,0,0),R*A):v.quaternion).multiply(q.quaternion),(r||oe!==_c||vi-gc>.09)&&(gc=vi,ks.position.copy(m.position),ks.position.y+=_e,ks.rotation.set(0,Math.PI-i.a,0),ks.aspect=j.width/j.height,ks.updateProjectionMatrix(),Ca.position.copy(ks.position),Un.setRenderTarget(j),Un.render(Ft,ks),Un.setRenderTarget(null))}else Dt.lookAt(Uo);_c=oe,Ca.position.copy(Dt.position),Pa.position.copy(Dt.position),Pa.position.y-=Ef++*.36%12,f1(M,g),Un.render(Ft,Dt),d&&Wi.draw(Un,i,p,M,vi,be.paint,l)}const yu=()=>Zs?Gs:Un.domElement,v1=new Promise((i,e)=>{const t=indexedDB.open("mile-monsoon",1);t.onupgradeneeded=()=>t.result.createObjectStore("trips"),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)});async function Su(i=!1){const e=await v1;for(const t of i?["backup"]:["current","backup"]){const n=await new Promise((s,r)=>{const a=e.transaction("trips").objectStore("trips").get(t);a.onsuccess=()=>s(a.result),a.onerror=r});if(n)try{return Ru(n)}catch{}}}async function La(i){const e=JSON.stringify(i),t=await v1;return new Promise((n,s)=>{const r=t.transaction("trips","readwrite"),a=r.objectStore("trips");if(r.oncomplete=()=>n(),r.onabort=()=>s(r.error),!i){a.clear();return}const o=a.get("current");o.onsuccess=()=>{if(o.result)try{Ru(o.result),a.put(o.result,"backup")}catch{}a.put(e,"current")}})}const Ws=()=>si[be.vehicle][1];let Yi=!1,bu,Rr=0,Cr=0,Pr=!1,E,Lr=!1,Si=!1,Kn=0,Zt=0,dn=0,ga=0,Mr=0,Af=0,Zi=!1,K8=0;const kn=new Set,vt=i=>E.flags.includes(i),x1=[["plan","Check the map with Pial"],["stock","Buy water from Nazma Parvin"],["tea","Sip tea at the viewpoint"],["parcel","Carry Najmush Sakib’s parcel to Rana Shanto"],["ridge","Park and get out at Jaintapur Bazar"],["charge","Charge at Afran Sheikh Sujan’s workshop"],["river","Sit for tea at Jaflong"],["bridge","Visit Keane Bridge by the Surma"],["leaves","Pick fresh tea at Malnicherra"],["piyain","Watch the boats at Jaflong"],["seven","Sip seven-layer tea"],["satkora","Taste satkora curry at the bazar"],["sleep","Pitch camp and sleep"],...Di.map(i=>[i.flag,i.name+" · "+i.action])],J8=["Pial","Nazma Parvin","Anila","Viewpoint bench","Najmush Sakib","Rana Shanto","Afran Sheikh Sujan","Jaflong bench","Bichanakandi Camp",...ch.map(i=>i.label.split(" · ")[0])],Fn=(i,e)=>Math.hypot(E.px-i,E.pd-e),ph=()=>String(Math.floor(E.time/60)).padStart(2,"0")+":"+String(Math.floor(E.time%60)).padStart(2,"0"),Xn=()=>E.mode==="drive"?E.d:E.pd,bs=()=>Ot.reduce((i,e,t)=>Math.abs(Xn()-e)<Math.abs(Xn()-Ot[i])?t:i,0);function mh(){La(E).catch(()=>qe("Local save failed · export before leaving"))}function Mt(i){if(!vt(i)){E.flags.push(i);const e=x1.find(t=>t[0]===i);e&&qe("Diary stamp · "+e[1])}}function gh(){let i=3.8,e=-1;return Bn.forEach((t,n)=>{const s=Fn(t.x,t.d);s<i&&(i=s,e=n)}),Fn(E.x,E.d)<Math.min(i,3.2)?-2:e}function yr(i,e){const t=Math.atan2(i-E.px,e-E.pd)-E.pa-Zt;return"↑↗→↘↓↙←↖"[(Math.round(t*4/Math.PI)%8+8)%8]+" "+Math.ceil(Fn(i,e))+" m"}function Z8(){if(E.mode==="drive"){const e=Pn[E.winch],t=qs(E.x,E.d,an(E)),n=ci(E.d);if(e)return"Winching · "+Math.ceil(Math.hypot(E.x-e.x,E.d-e.d))+" m · Brake to release";if(t>Ya[be.vehicle])return"Engine flooded · X / Explore → Winch";if(t>.07)return"Ford · "+Math.round(t*100)+" cm · Slow & steady";if(n&&Rs(E.x,E.d))return n.name+" · "+ji(E.x,E.d,an(E));const s=Ss.find(r=>{const a=(r.d-E.d)*Math.sign(Math.cos(E.a));return a>22&&a<71});if(s)return(Math.cos(E.a)>0?"Left":"Right")+" fork · "+s.name;if(E.slip>.35)return"Slipping · Use low range or lock differential"}if(E.mode==="boat"){if(vt("birdHunt")&&!vt("kingfisher")&&Math.abs(E.pd-3350)<80)return"Kingfisher "+yr(Ki.x,Ki.d);if(vt("islandHunt")&&!vt("islet")&&Math.abs(E.pd-2500)<80)return"White island "+yr(xn.x,xn.d)}if(Ur(E)&&Math.hypot(E.x-Ct(770),E.d-770)<42)return"Fallen tree · Explore to clear";if(E.gps>=0&&E.mode==="drive")return xh();if(E.mode==="drive"&&Math.abs(E.d-Ot[bs()])<25&&bs()>5)return"Explore · "+li[bs()];if(E.mode==="boat"){const e={0:"Surma",1470:"Piyain",2500:"Dhalai",3350:"Ratargul",5250:"Lalakhal",6350:"Hakaluki"}[Ci(E.pd)];if(ml(E))return e+(Math.abs(E.boatSpeed)>.85?" · Stop to go ashore":" · At the bank");const t=V1(E);return e+" · Road bank "+yr(t.x,t.d)}if(E.mode==="walk"&&at(E.pd)){const e=js(E);if(Lu(E))return"Blue boat · Board here";const t=gh();if(Fn(e.shore,e.d)<35&&(t<0||Bn[t].d===2500||Bn[t].d===3350))return"Blue boat "+yr(e.shore,e.d)}if(E.mode==="sit"&&E.camp&&Math.abs(E.pd-E.camp)<5&&E.px>ue(E.camp))return"At camp · E to stand up";if(E.mode==="drive"&&!E.fuel)return"Out of fuel · Pause → Recover";if(Cu(E))return"Road ends · Stop to turn around";if(E.mode==="drive"&&(E.d>=1785||Math.cos(E.a)<0)){const e=Math.cos(E.a)>0,t=e?Ot.findIndex(s=>s>=E.d-14):Ot.reduce((s,r,a)=>r<=E.d+14?a:s,-1);if(t<0)return"Turning point ahead";const n=Math.abs(E.d-Ot[t]);return li[t]+" · "+(n<=14?e?"Park left":"Park right":Math.round(n)+" m")}if(E.condition<40)return"Condition low · Visit Afran Sheikh Sujan";if(E.free&&E.mode==="drive")return E.d>1745?"Next · Bholaganj Sada Pathor":"Free Drive · Explore Sylhet";if(E.mode==="walk"){const e=Bn.reduce((t,n)=>Fn(t.x,t.d)<Fn(n.x,n.d)?t:n);return Fn(e.x,e.d)<24?e.label+" · "+Math.round(Fn(e.x,e.d))+" m":Ws()+" · "+Math.round(Fn(E.x,E.d))+" m"}if(E.mode==="sit")return"Enjoy the view";if(E.d<30&&!vt("plan"))return"Park & exit · Visit Pial on the left";if(E.d>25&&E.d<365&&!vt("leaves"))return"Malnicherra Tea · "+Math.round(390-E.d)+" m";if(E.d>475&&E.d<665)return"Left · Hill track   /   Right · Paved";if(E.d>660&&E.d<1e3)return"Jaintapur Bazar ahead · L for low range";if(E.d>1750)return vt("sleep")?"Next · Bholaganj Sada Pathor":"Camp on the left · Exit to set up";const i=[1,3,4,5].find(e=>Ot[e]+14>=E.d)??5;return li[i]+" · "+(Ot[i]>E.d+12?Math.round(Ot[i]-E.d)+" m":i===3&&E.parcel==="active"?"Deliver to Rana Shanto":"Park & explore")}function _h(i){const e=document.createElement("div");return e.className="portrait",e.style.backgroundPosition=i%4*100/3+"% "+Math.floor(i/4)*100+"%",e}function ol(){Ri.innerHTML='<div class="nav"></div><div class="cluster" id="buttons"></div><div class="meters"></div><div class="touch" id="left" style="left:2vw"></div><div class="touch" id="right" style="right:2vw"></div>',E.mode!=="drive"&&Ri.querySelector(".meters").before(_h(vt("blazer")?7:6));const i=(t,n,s)=>{const r=le(Ei(t),s,"round",gt("buttons"));r.title=n,r.setAttribute("aria-label",n)};i("Compass","Explore",Cs),i("Map","Map",Kr),i("BookOpen","Diary",Xa),i("Backpack","Inventory",Nr),E.mode==="drive"?i("Camera","Camera",b1):i("Camera","Take photo",zr),i("Pause","Pause",Ir);const e=le("",S1,"prompt",Ri);if(e.id="prompt",E.mode==="walk"){const t=le("<span></span>",()=>{},"stick",gt("left"));t.setAttribute("aria-label","Walk");const n=r=>{if(!t.hasPointerCapture(r.pointerId))return;const a=t.getBoundingClientRect(),o=(r.clientX-a.x-a.width/2)/(a.width*.34),l=(r.clientY-a.y-a.height/2)/(a.height*.34),c=Math.max(1,Math.hypot(o,l));Rr=o/c,Cr=-l/c,t.firstChild.style.transform="translate("+Rr*a.width*.34+"px,"+-Cr*a.height*.34+"px)"};t.onpointerdown=r=>{t.setPointerCapture(r.pointerId),n(r)},t.onpointermove=n,t.onlostpointercapture=()=>{Rr=Cr=0,t.firstChild.style.transform=""};const s=le("Run",()=>{Pr=!Pr,s.classList.toggle("held",Pr)},"",gt("right"));le("↻",()=>{E.pa+=Math.PI},"",gt("right")).title="Turn view around"}if(E.mode==="drive"||E.mode==="boat")for(const[t,n]of[["left","ChevronLeft"],["right","ChevronRight"],["back","ArrowDown"],["forward","ArrowUp"]]){const s=le(Ei(n),()=>{},"",gt(t==="left"||t==="right"?"left":"right"));s.setAttribute("aria-label",t),s.onpointerdown=r=>{s.setPointerCapture(r.pointerId),kn.add(t),s.classList.add("held")},s.onlostpointercapture=()=>{kn.delete(t),s.classList.remove("held")}}if(E.mode==="drive"||E.mode==="boat"){const t=le(E.mode==="boat"?"Stop":"P",()=>{},"",gt("right"));t.title="Hold to brake",t.onpointerdown=n=>{Zi=!1,t.setPointerCapture(n.pointerId),kn.add("brake")},t.onlostpointercapture=()=>kn.delete("brake"),E.mode==="drive"&&le(E.crawl?"Crawl":E.low?"4L":"4H",()=>{Au(E),ol()},"",gt("left")),be.auto&&E.mode==="drive"&&le(Zi?"Stop":"Auto",()=>{Zi=!Zi,ol()},"",gt("right"))}vh()}function vh(){const i=E.mode==="drive",e=Math.round((((i?E.a:E.pa)+Zt)*180/Math.PI+3600)%360),t=["N","NE","E","SE","S","SW","W","NW","N"][Math.round(e/45)],n=Math.round(Math.abs(E.v)*3.6),s=(E.crawl?"Crawl":i1(E.v,E.low))+(E.locked?" · Lock":"");Ri.querySelector(".nav").innerHTML="<small>Day "+E.day+" · "+ph()+" &nbsp; "+t+" "+e+"° · "+(an(E)?"Rain":Bf(E)>.35?"Fog":li[bs()])+"</small><br>"+Z8(),Ri.querySelector(".meters").innerHTML=E.mode==="boat"?"<b>"+Math.round(Math.abs(E.boatSpeed)*3.6)+"</b><small>km/h · Boat<br>"+Ws()+" · "+Math.round(Fn(E.x,E.d))+" m</small>":i?"<b>"+n+"</b><small>km/h · "+s+"<br>"+ji(E.x,E.d,an(E))+" · Fuel "+Math.ceil(E.fuel)+"%</small>":"<small>Cash "+E.money+" · "+Math.ceil(E.phone)+"% ☏</small>";const r=gh(),a=gt("prompt");a.hidden=!1,a.style.display="flex";const o=E.mode==="boat"?ml(E)?Math.abs(E.boatSpeed)>.85?"Slow down":"Go ashore":"":Lu(E)?"Board boat":i?Math.abs(E.v)<.65?Cu(E)?"Turn around":"Exit "+Ws():"":E.mode==="sit"?"At the bench":r===-2?"Enter "+Ws():r>=0?J8[r]:"";E.mode==="sit"&&E.camp&&Math.abs(E.pd-E.camp)<5&&E.px>ue(E.camp)?a.textContent=be.keys.interact.toUpperCase()+" · Stand up":o?a.textContent=be.keys.interact.toUpperCase()+"  ·  "+o:a.style.display="none",Ri.classList.toggle("inside",ys())}function $8(){Si=!0,kn.clear(),Rr=Cr=0,Pr=!1,Zi=!1,Jr(),mh()}function He(){if(be.vehicle===7&&!E.free&&!vt("cng")){on("Buy a CNG?",E.money+" credits · Own the Sylhet CNG for this journey. All other vehicles are included. Free Drive includes every vehicle.",()=>{be.vehicle=0,$i(),He()}),le("Buy CNG · 1,200",()=>{if(!On(E,1200))return qe("Not enough credits");Mt("cng"),He()},"primary"),le("Use Tamar 4×4",()=>{be.vehicle=0,$i(),He()});return}br.innerHTML="",(Math.abs(Xn()-6350)>80||E.mode==="drive")&&(Yi=!1),Ri.classList.toggle("binocular",Yi),Si=!1,ga=performance.now(),bu=qd(E),Mr=0,kn.clear(),Rr=Cr=0,Pr=!1,ol(),mh()}function on(i,e="",t=He,n="River to Ridge"){$8(),$s(i,t,e,n)}function Ir(){on("Paused","Ziaul Hasan Saikot · "+li[bs()]+" · Day "+E.day+" · "+ph());const i=document.createElement("div");i.className="row outfit",i.append(_h(vt("blazer")?7:6)),gt("choices").append(i),le(vt("blazer")?"Wear mint T-shirt":"Wear pinstripe blazer",()=>{vt("blazer")?E.flags=E.flags.filter(e=>e!=="blazer"):Mt("blazer"),Ir()},"",i),le("Resume",He,"primary"),le("Explore & local requests",Cs),le("Map & route",Kr),le("Journey diary",Xa),le("Backpack & vehicle",Nr),le("Recover "+Ws()+" · "+(E.free||!E.fuel?"Free":Math.min(50,E.money)),()=>{k1(E),Zt=dn=0,He()}),le("Settings",()=>cl(Ir)),le("Save & return to title",async()=>{Lr=!1,await La(E).catch(()=>qe("Save failed")),Xs()})}function Kr(){on(E.phone?"Route map":"Paper map",`Sylhet, Bangladesh · Fictional route
7.6 km · Surma Ghat to Lawachara · Estimated range `+(E.fuel/26).toFixed(1)+` km
Jaintapur Ridge splits at 510 m. The paved road bends east. The shorter western track turns muddy in rain. Dirt forks at 1.92, 2.78 and 5.58 km. Amber side tracks lead to six optional trails. Tap a stop to navigate.`);const i=document.createElement("div");i.className="sylhet",i.textContent=lh.join("  •  "),gt("choices").append(i);const e=document.createElement("canvas");e.id="map",e.width=760,e.height=820,gt("choices").append(e);const t=e.getContext("2d"),n=l=>133+l*1.45,s=l=>778-l*(740/Ht);for(const l of[Ct,ue]){t.beginPath();for(let c=0;c<=Ht;c+=5)t.lineTo(n(l(c)),s(c));t.lineWidth=8,t.strokeStyle=l===ue?"#305448":"#b0773d",t.stroke()}if(E.gps>=0){t.beginPath();for(let l=Math.min(Xn(),E.gps);l<=Math.max(Xn(),E.gps);l++)t.lineTo(n(E.job===3&&l>510&&l<1020?Ct(l):ue(l)),s(l));t.strokeStyle="#eb8424",t.lineWidth=9,t.stroke()}for(const[l,c]of Gr){t.beginPath();for(let u=l;u<=c;u+=2)t.lineTo(n(Ct(u)),s(u));t.strokeStyle="#ad7438",t.lineWidth=5,t.stroke()}for(const l of Ss){t.beginPath();for(let c=l.d-44;c<=l.d+44;c+=2)t.lineTo(n(Tn(c)),s(c));t.strokeStyle="#ffb02f",t.lineWidth=4,t.stroke()}Ot.forEach((l,c)=>{t.fillStyle="#203c34",t.beginPath(),t.arc(n(ue(l)),s(l),10,0,7),t.fill(),t.font="bold 22px sans-serif",t.fillText((vt("visit"+c)?"✓ ":"")+li[c]+"   "+l+" m",318,s(l)+7,423)}),t.fillStyle="#e45111",t.beginPath(),t.arc(n(E.mode==="drive"?E.x:E.px),s(Xn()),14,0,7),t.fill();const r=l=>l.reduce((c,u)=>Math.abs(c-Xn())<Math.abs(u-Xn())?c:u),a=r(Of),o=r([1770,6350]);for(const[l,c,u]of[["F",a,"#006e62"],["C",o,"#a1551a"],["!",E.job<0?-1:E.stage?Qi[E.job].to:Qi[E.job].from,"#bc3225"],["◎",E.gps,"#b83228"]])c<0||(t.fillStyle=u,t.font="bold 28px sans-serif",t.fillText(l,l==="F"?15:l==="C"?44:l==="!"?75:n(ue(c))-12,s(c)+9));e.onclick=l=>{const c=(778-(l.clientY-e.getBoundingClientRect().top)*820/e.clientHeight)*Ht/740;Hs(Ot.reduce((u,h)=>Math.abs(u-c)<Math.abs(h-c)?u:h))},le("F · Nearest fuel · "+a+" m",()=>Hs(a)),le("C · Nearest camp · "+o+" m",()=>Hs(o)),le("! · Local requests",ll),E.gps>=0&&le("Clear GPS",()=>Hs(-1)),le("Back to the valley",He,"primary")}function Hs(i){E.gps=i,He(),qe(i<0?"GPS off":"Route set · "+i+" m")}function xh(){const i=E.gps-Xn();return E.gps<0?"":Math.abs(i)<15?"At marker · Explore":(i>0?"N ↑ ":"S ↓ ")+Math.round(Math.abs(i))+" m · "+(li[Ot.indexOf(E.gps)]||"Waypoint")}function ll(){if(on("Local requests","Day "+E.day+" · "+E.money+` credits
Optional jobs refresh at midnight. Your accepted job travels with you.`,Cs),E.job>=0){const i=Qi[E.job],e=E.stage?i.to:i.from,t=document.createElement("p");t.textContent=i.name+" · +"+i.reward+`
`+(E.job===3?"Western mud track":E.job===5?"Take the western fork at 1,920 m":li[Ot.indexOf(e)]||"Main road")+" · "+e+" m",gt("choices").append(t),le(E.stage?i.finish:i.action,()=>{const n=K1(E);He(),qe(n)},"primary"),le("Navigate to "+e+" m",()=>Hs(e)),le("Release job",()=>{E.job=-1,E.stage=0,E.gps=-1,ll()})}else for(const i of kf(E)){const e=Qi[i],t=vt("paid"+E.day+"-"+i);le((t?"✓ ":"")+e.name+" · "+e.from+" m · +"+e.reward,()=>{Y1(E,i)&&ll()}).disabled=t}le("Back to the valley",He)}function j8(){He(),Ri.hidden=!0;const i=()=>{Ri.hidden=!1,window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",i,!0)};window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",i,!0)}function _a(i){const e=Math.hypot(E.x-ue(i),E.d-i)<24;if(on(i===1770?"Bichanakandi camp":"Hakaluki camp",e?"The clearing is 10 m east of the road. Unpack the boot, set out a chair and cook on the stove.":"Bring your vehicle within 24 m of camp.",Cs),!!e){if(E.mode==="drive"&&Math.abs(E.v)>.65){le("Stop before opening the boot",He);return}if(i===6350&&!vt("haorPermit")){le("Unlock lakeside camp · 250",()=>{if(!On(E,E.free?0:250))return qe("Not enough credits");Mt("haorPermit"),_a(i)});return}if(!E.camp){le("Open boot",()=>{E.camp=i,_a(i)},"primary");return}if(E.camp!==i){le("Locate your camp",()=>Hs(E.camp));return}for(const[t,n]of[["pitched","Pitch tent"],["chair","Unfold chair"],["stove","Set out stove"]])vt(t)||le(n+(t==="stove"&&!vt("boughtStove")&&!E.free?" · Buy for 120":""),()=>{if(t==="stove"&&!vt("boughtStove")){if(!On(E,E.free?0:120))return qe("Not enough credits");Mt("boughtStove")}Mt(t),_a(i)});vt("stove")&&!vt("fire")&&le("Light stove",()=>{Mt("fire"),_a(i)}),vt("fire")&&(le("Boil tea",()=>{E.water=100,Mt("brew"),He(),qe("Tea ready · Water restored")}),le("Cook khichuri · 35",()=>{if(!On(E,35))return qe("Not enough credits");E.food=100,Mt("khichuri"),He()})),vt("chair")&&E.mode!=="sit"&&le("Sit by the stove",()=>{E.px=ue(i)+9.76,E.pd=i-2.68,E.mode="sit",E.pa=-Math.PI/2,Zt=0,He()}),vt("pitched")&&le("Sleep until dawn",()=>{const t=an(E),n=()=>{E.time>=325&&E.day++,E.time=325,E.water=E.food=100,E.mode="walk",E.px=ue(i)+7,E.pd=i,Mt("sleep"),He()};if(!t||!be.sound)return n();let s=!1;function r(){s||(s=!0,n())}on("Rain on canvas","Resting until 05:25…",r),Jr(void 0,1/60,!0,!1,.55),le("Wake now",r),window.setTimeout(()=>{var a,o;((o=(a=gt("choices"))==null?void 0:a.querySelector("h2"))==null?void 0:o.textContent)==="Rain on canvas"&&r()},4800)}),le("Pack boot",()=>{E.camp=0,E.flags=E.flags.filter(t=>!["chair","pitched","stove","fire"].includes(t)),E.mode==="sit"&&(E.mode="walk"),He()}),le("Return to camp",He,"primary")}}function M1(){if(E.winch>=0){E.winch=-1,qe("Winch released");return}if(Math.abs(E.v)>.6)return qe("Stop before attaching");const i=Lf(E);if(i<0)return qe("Move within 24 m of a yellow-banded tree");Zi=!1,E.winch=i,qe("Cable attached · Brake to release")}function y1(i){if(Zs)return qe("Tyre cameras need 3D");Kn=Kn===i?0:i,Zt=dn=0,qe(Kn===0?"Chase camera":(i===3?"Left":"Right")+" tyre · C to return")}function Vs(){const i=Lf(E);if(on("Trail controls",Ws()+" · "+ji(E.x,E.d,an(E))+" · "+Math.round(qs(E.x,E.d,an(E))*100)+" cm water / "+Math.round(Ya[be.vehicle]*100)+` cm limit
`+E.psi+" PSI · "+Math.round(E.wear)+"% tyre wear · "+Math.round(E.mudLevel*100)+`% dirt
Low pressure helps on soft ground. Lock improves uneven traction and widens turns. Use a yellow-banded tree for recovery.`,He,"Off road"),le("Range · "+(E.crawl?"Crawl":E.low?"4L":"4H"),()=>{Au(E),Vs()}),le("Differential · "+(E.locked?"Locked":"Open"),()=>{E.locked=!E.locked,Vs()}),le("Pressure · "+E.psi+" PSI",()=>{if(Math.abs(E.v)>.6)return qe("Park before changing pressure");E.psi=E.psi===32?24:E.psi===24?18:32,Vs()}),le(E.winch>=0?"Release winch":i<0?"Winch · No tree nearby":"Winch · Pull to tree "+Math.ceil(Math.hypot(Pn[i].x-E.x,Pn[i].d-E.d))+" m",()=>{He(),M1()}),!Zs)for(const e of[3,4])le(e===3?"Left tyre view":"Right tyre view",()=>{He(),y1(e)});E.wear>0&&le("Replace tyres · "+(E.free?"Free":"180"),()=>{if(Math.abs(E.v)>.6)return qe("Park to replace tyres");if(!On(E,E.free?0:180))return qe("Not enough credits");E.wear=0,E.psi=32,Vs()}),le("Back to driving",He,"primary")}function Sr(){on("Glovebox",Ws()+" · "+Math.round(E.fuel)+"% fuel · "+Math.round(E.phone)+`% phone
`+E.money+" credits · "+(E.charging?"USB connected":"USB idle"),Cs),le("Trail controls",Vs),le("GPS & stops",Kr),le(E.charging?"Disconnect phone":"Plug phone into car",()=>{E.charging=!E.charging,Sr()}),le("Headlights · "+(E.lights?"On":"Auto"),()=>{E.lights=!E.lights,Sr()}),Of.some(i=>Math.hypot(ue(i)-E.x,i-E.d)<19)&&le("Fill tank · "+(E.free?"Free":"220"),()=>{if(E.fuel===100)return qe("Tank full");On(E,E.free?0:220)?(E.fuel=100,Sr()):qe("Not enough credits")}),E.mudLevel>0&&le("Wash vehicle · "+(E.free?"Free":"30"),()=>{On(E,E.free?0:30)?(E.mudLevel=0,Sr()):qe("Not enough credits")}),le("Backpack & supplies",Nr),le("Close glovebox",He,"primary")}function Cs(){const i=Xn(),e=Ot[bs()],t=Math.abs(e-i)<33,n=E.mode==="boat";if(on("Explore",li[bs()]+" · "+Math.round(i)+" m · "+ph()+`
`+(xh()||"Choose your own pace."),He,"Sylhet  /  Day "+E.day),le(E.job>=0?Qi[E.job].name+" · "+(E.stage?Qi[E.job].finish:Qi[E.job].action):"Local requests · 3 today",ll,"primary"),E.mode==="drive"&&(le("Trail controls",Vs),le("Glovebox & fuel",Sr)),t){const r=document.createElement("p");r.textContent={2500:"Walk onto the beach for a picnic, or row north to the stone island.",3350:"Board the blue boat and follow the bird call into the trees.",4300:"Walk into the estate to gather, roll and steep tea.",5250:"Visit the café 11 m east of the sign or row from 17:15 to 19:00.",6350:"Look west through binoculars on foot. Photograph sunrise between 05:00 and 06:30."}[e]||"",r.textContent&&gt("choices").append(r)}E.mode==="sit"&&le("Stand up",()=>{E.mode="walk",He()}),!n&&t&&(e===1770||e===6350)&&le("Boot & camping",()=>_a(e)),!n&&Ur(E)&&Math.hypot(E.x-Ct(770),E.d-770)<26&&le("Move fallen branch",()=>{Mt("clear"+E.day),He()});const s=(r,a,o=()=>{})=>{vt(r)||le(a,()=>{o(),Mt(r),E.notes.push("Day "+E.day+" · "+a),He(),qe("Journal updated")})};if(n&&Math.abs(i-3350)<80&&(Fn(Ki.x,Ki.d)<8?s("kingfisher","Spot the kingfisher"):le("Find the hidden bird · "+yr(Ki.x,Ki.d),()=>{Mt("birdHunt"),He()})),n&&Math.abs(i-2500)<80&&(Fn(xn.x,xn.d)<13?s("islet","Reach the white stone island"):le("Rocky island · "+yr(xn.x,xn.d),()=>{Mt("islandHunt"),He()})),!n&&t&&e===2500&&E.mode==="walk"&&E.px<ue(i)-8&&s("picnic","Picnic by the Dhalai",()=>{E.food=100}),t&&e===4300&&E.mode==="walk"&&(vt("harvest")?vt("rolled")?s("ownTea","Steep your own tea",()=>{E.water=100}):s("rolled","Roll and dry leaves"):s("harvest","Gather tea leaves")),Math.abs(i-5250)<80&&(n&&E.time>=1035&&E.time<=1140&&s("sunset","Sunset cruise on the Sari"),!n&&E.mode==="walk"&&Math.hypot(E.px-ue(5250)-11,i-5250)<6&&le("River café · Lemon tea · 45",()=>{if(!On(E,45))return qe("Not enough credits");Mt("lemon"),E.water=100,He()})),Math.abs(i-6350)<80&&E.mode!=="drive"&&(le(Yi?"Lower binoculars":"Raise binoculars",()=>{Yi=!Yi,He()}),Yi&&E.time>300&&E.time<1120&&le("Identify the white birds",()=>{on("Field guide","Look for long necks and white plumage above the nets.",Cs),le("Little egret",()=>{Mt("egret"),Yi=!1,He(),qe("Little egret · Added to passport")}),le("Kingfisher",()=>qe("Look for a larger white wader"))}),E.time>=300&&E.time<=390&&le("Photograph sunrise",zr)),E.mode==="walk")for(const r of[570,2210,3870,7040])Fn(ue(r)+12,r)<5&&s("lookout"+r,"Discover viewpoint · "+r+" m");le("Map & GPS",Kr),le("Travel journal",Xa),le("Hide HUD · tap or press a key to restore",j8),le("Back to the valley",He)}function Xa(){on("Travel journal","Day "+E.day+"   /   "+(E.distance/1e3).toFixed(2)+" km   /   "+E.flags.filter(r=>r.startsWith("visit")).length+" of "+Ot.length+" stamps",He,"Ziaul Hasan Saikot");const i=document.createElement("div");i.className="passport";for(const[r,a]of li.entries()){const o=le("",()=>Hs(Ot[r]),"stamp",i);o.innerHTML="<small>"+(vt("visit"+r)?"✓ VISITED":"○ "+(Ot[r]/1e3).toFixed(2)+" KM")+"</small><strong>"+a+'</strong><span class="sylhet">'+lh[r]+"</span>",o.classList.toggle("visited",vt("visit"+r)),o.style.backgroundPosition="center,"+r*19%100+"% "+(15+r*7%80)+"%"}gt("choices").append(i);const e=document.createElement("p"),t=[["seven","Seven-layer tea"],["satkora","Satkora curry"],["khichuri","Khichuri"],["lemon","Lemon tea"],["ownTea","Estate tea"]];e.textContent="Tastes of Sylhet · "+(t.filter(([r])=>vt(r)).map(([,r])=>r).join(" • ")||"Try the local tea")+`
`+E.flags.filter(r=>r.startsWith("paid")).length+" requests · "+E.flags.filter(r=>r.startsWith("track")).length+" tracks · "+E.flags.filter(r=>r.startsWith("lookout")).length+" viewpoints"+(vt("egret")?" · Little egret":"")+(vt("sunrise")?" · Dawn at the haor":""),gt("choices").append(e);const n=document.createElement("div");n.className="album";for(const r of E.photos){const a=document.createElement("img");a.src=r,a.alt="Trip photo",n.append(a)}gt("choices").append(n);const s=document.createElement("p");if(s.textContent=E.notes.slice(-16).reverse().join(`
`),gt("choices").append(s),le("Optional stamps & past entries",()=>on("Field notes",x1.map(([r,a])=>(vt(r)?"✓ ":"○ ")+a).join(`
`)+`
`+E.notes.join(`
`),Xa)),E.phone>=1){const r=document.createElement("textarea");r.placeholder="Write a memory…",r.maxLength=250,gt("choices").append(r),le("Add entry",()=>{r.value.trim()&&(E.notes.push("Day "+E.day+" · "+r.value.trim()),E.phone--,Xa())},"primary")}le("Take a photo",zr)}function zr(){if(E.phone<2)return qe("Charge your phone first");E.phone-=2,Mt("photo"),Math.abs(Xn()-6350)<80&&E.time>=300&&E.time<=390&&Mt("sunrise");const i=document.createElement("canvas");i.width=320,i.height=180,i.getContext("2d").drawImage(yu(),0,0,320,180),E.photos=[i.toDataURL("image/jpeg",.76),...E.photos].slice(0,12),R1(yu().toDataURL("image/jpeg",.92),"valley-"+Date.now()+".jpg"),He(),qe("Photo captured")}function Nr(){on("Backpack",E.bag.length+"/8 slots · "+E.money+` credits
Food `+Math.ceil(E.food)+"% · Water "+Math.ceil(E.water)+"% · Phone "+Math.ceil(E.phone)+`%
Fuel `+Math.ceil(E.fuel)+"% · Condition "+E.condition+"%"),E.bag.forEach((i,e)=>le(i==="Fresh leaves"?"Fresh leaves · for Anila":i==="Parcel"?"Parcel · for Rana Shanto":"Use "+i,()=>{i==="Parcel"||i==="Fresh leaves"||(i==="Seven-layer tea"&&Mt("seven"),i==="Satkora curry"&&Mt("satkora"),E.bag.splice(e,1),i==="Snack"||i==="Meal"||i==="Satkora curry"?E.food=Math.min(100,E.food+48):E.water=Math.min(100,E.water+44),Nr())})),E.mode==="drive"&&(le(E.charging?"Disconnect phone":"Plug phone into car",()=>{E.charging=!E.charging,Nr()}),le("Headlights · "+(E.lights?"On":"Off"),()=>{E.lights=!E.lights,Nr()})),le("Done",He,"primary")}function wu(i){if(i>=9){const r=ch[i-9];on(r.label.split(" · ")[0],r.story,He,"Sylhet · Bangladesh");const a=document.createElement("div");a.className="sylhet",a.textContent=r.label.split(" · ")[1],gt("choices").querySelector("h2").after(a),r.d>1770&&(Mt("visit"+Ot.indexOf(r.d)),E.free||le("Fuel · 220",()=>{if(E.fuel>=100)return qe("Tank full");if(!On(E,220))return qe("Not enough credits");E.fuel=100,He(),qe("Tank full")})),vt(r.flag)||le(r.action,()=>{if(r.flag==="leaves"&&!On(E,0,"Fresh leaves"))return qe("Free one slot first");E.notes.push(r.label+" — "+r.story.split(".")[0]+"."),Mt(r.flag),He()},"primary"),le("Local activities",Cs),le("Take photo",zr),le("Leave",He);return}const e=[0,0,1,1,1,3,3,4,5][i];Mt("visit"+e),e===3&&Mt("ridge");const t=["Welcome to Sylhet! Follow the Surma north past my shop to see Keane Bridge and Ali Amjad’s clock. Malnicherra is the first tea stop.","Water for the climb? Take a snack too. My brother runs the workshop up at the market.","Try seven-layer tea, a specialty of the Sylhet region. You can also pick a bud and two leaves near the garden sign past the bench. Bring them to me for a free brew.","Sit for a moment and watch the mist roll through the tea.",E.parcel==="delivered"?"Rana Shanto sent his thanks!":E.parcel==="active"?"Rana Shanto has a yellow stall on the left at Jaintapur Bazar.":"Would you take this packet of tea to Rana Shanto at Jaintapur Bazar? He’ll pay you 350.",E.parcel==="delivered"?"The tea smells like home. Stay for lunch?":"Try the local beef curry with satkora. The citrus rind gives it a sharp, fragrant bite.","Leave your phone at the outlet. I’ll take a look at the suspension.","Welcome to Jaflong. Follow the stones south to the Piyain sign, or brew tea and watch the boats from here.",E.tent?"The lantern is lit. Rest as long as you like.":"A level clearing above the river. Your kit includes a tent and a chair."];on(Bn[i].label,(E.time>1e3&&![3,7,8].includes(i)?"Evening, traveller! ":"")+t[i],He,E.money+" credits · "+E.bag.length+"/8 slots"),uu[i]>=0&&gt("choices").querySelector("h2").before(_h(uu[i]));const n=(r,a)=>le(r,a,"primary");function s(r,a){le(r+" · "+a,()=>{if(r==="Fuel"&&E.fuel>=100)return qe("Tank full");if(!On(E,a,r==="Fuel"?void 0:r))return qe("Check your balance and free slots");r==="Fuel"&&(E.fuel=100),r==="Water"&&Mt("stock"),He(),qe(r+" purchased · "+E.money+" left")})}if(i===0&&n("Plan the route",()=>{Mt("plan"),Kr()}),(i===1||i===5)&&(i===5&&s("Satkora curry",145),s("Water",30),s(i===1?"Snack":"Meal",i===1?55:115),s("Fuel",220)),i===2&&(E.bag.includes("Fresh leaves")&&n("Brew fresh leaves · Free",()=>{E.bag[E.bag.indexOf("Fresh leaves")]="Tea",He(),qe("Tea brewed · Find the viewpoint bench")}),s("Seven-layer tea",80),s("Tea",40),s("Coffee",65),le("Ask about the ridge",()=>on("Anila","The old bridge is closed. Keep right at the split for pavement, or follow the gravel straight ahead. Low range helps on wet clay.",()=>wu(2)))),i===4&&E.parcel==="open"&&(n("Accept parcel",()=>{if(!On(E,0,"Parcel"))return qe("Free one slot first");E.parcel="active",He()}),le("Decline",()=>{E.parcel="declined",He()})),i===5&&E.parcel==="active"&&n("Deliver parcel · +350",()=>{O1(E)&&Mt("parcel"),wu(5)}),i===6&&(n("Charge phone · Free",()=>{E.phone=100,Mt("charge"),He()}),le("Repair · 160",()=>{if(E.condition===100)return qe("Already in good condition");if(!On(E,160))return qe("Not enough credits");E.condition=100,He()})),[3,7,8].includes(i)&&(i===8&&(E.free||s("Fuel",220),n(E.tent?"Pack up":"Set up camp",()=>{E.tent=!E.tent,He()}),E.tent&&n("Sleep until morning",()=>{E.time>=405&&E.day++,E.time=405,E.food=E.water=100,E.mode="walk",Mt("sleep"),He(),qe("Day "+E.day+" · Saved at Bichanakandi Camp")})),i!==8||E.tent))if(E.mode!=="sit")le("Sit down",()=>{E.mode="sit",E.pa=-Math.PI/2,Zt=0,He()});else{const r=E.bag.findIndex(a=>["Tea","Coffee","Seven-layer tea"].includes(a));(r>=0||i!==3)&&n(r>=0?"Sip "+E.bag[r]:"Brew & sip camp tea",()=>{r>=0&&(E.bag[r]==="Seven-layer tea"&&Mt("seven"),E.bag.splice(r,1)),E.water=100,Mt(i===3?"tea":i===7?"river":"brew"),He()}),le("Take photo",zr),le("Stand up",()=>{E.mode="walk",He()})}le("Leave",He)}function S1(){if(E.mode==="sit"&&E.camp&&Math.abs(E.pd-E.camp)<5&&E.px>ue(E.camp)){E.mode="walk",He();return}if(E.mode==="boat"){if(!W1(E))return qe(ml(E)?"Stop first":"Approach the bank beside the road");Zt=dn=0,He(),qe("Moored · Walk uphill to the road");return}if(H1(E)){Zi=!1,Kn=Zt=dn=0,He(),qe(matchMedia("(pointer: coarse)").matches?"Arrows to steer · Stop near the bank":"W/S move · A/D turn · Space to stop · E to land");return}if(E.mode==="drive"){if(Math.abs(E.v)>.65)return qe("Brake to a stop first");if(B1(E)){Zi=!1,Zt=dn=0,He(),qe(E.d>0?"Return via Hakaluki Haor":"North to Bichanakandi");return}for(const e of[-1,1,0]){const t=E.x+(e?e*1.92*Math.cos(E.a):-2.7*Math.sin(E.a)),n=E.d-(e?e*1.92*Math.sin(E.a):2.7*Math.cos(E.a));if(!Mc(t,n,.3))continue;E.px=t,E.pd=n,E.pa=E.a,E.mode="walk",E.winch=-1,E.slip=0,df(be.fx),E.v=0,Zt=dn=0;const s=bs();Math.abs(E.d-Ot[s])<22&&(Mt("visit"+s),s===3&&Mt("ridge")),He(),qe(matchMedia("(pointer: coarse)").matches?"Joystick to walk · Drag to look · ↻ to turn":"Drag to orbit · V to face camera · Shift to run");return}return qe("Move to an open spot")}const i=gh();i===-2?(df(be.fx),E.mode="drive",Zt=dn=0,He()):i>=0?wu(i):qe("Walk closer to interact")}function ys(){return!Zs&&E.mode==="drive"&&Kn===2}function b1(){Kn=Kn>=3?0:(Kn+1)%3,ys()&&qe("Drag to look · V or double tap to centre"),Zt=dn=0,vh()}function Q8(){const i=o=>({ArrowLeft:"left",ArrowRight:"right",ArrowUp:"forward",ArrowDown:"back"})[o.key]||Object.keys(be.keys).find(l=>be.keys[l]===o.key.toLowerCase())||"";window.onkeydown=o=>{var c;if(!Lr)return;if(o.key==="Escape"){o.repeat||(Si?(c=gt("close"))==null||c.click():Ir());return}if(Si||o.repeat)return;if(E.mode==="drive"&&!i(o)){if(o.key==="["||o.key==="]")return y1(o.key==="["?3:4);if(o.key.toLowerCase()==="x")return M1();if(o.key.toLowerCase()==="t")return Vs();if(o.key.toLowerCase()==="b"){E.locked=!E.locked,qe(E.locked?"Differential locked":"Differential open");return}}if(ys()&&o.key.toLowerCase()==="v"){Zt=dn=0;return}if(o.key.toLowerCase()==="j")return Cs();if(o.key.toLowerCase()==="g"&&E.mode==="drive")return Sr();if(o.key==="Shift"){kn.add("sprint");return}if(E.mode==="boat"&&o.key.toLowerCase()==="v"){Zt=Zt===0?Math.PI:0;return}if(E.mode!=="drive"&&o.key.toLowerCase()==="v"){E.pa+=Math.PI;return}const l=i(o);l&&(o.preventDefault(),kn.add(l),l==="interact"&&S1(),l==="camera"&&(E.mode==="drive"?b1():zr()),l==="map"&&Kr(),l==="low"&&E.mode==="drive"&&(Au(E),qe(E.crawl?"Crawl · 8 km/h":E.low?"4L · Low range":"4H · Road range"),ol()),l==="lights"&&E.mode!=="boat"&&(E.lights=!E.lights,qe(E.lights?"Lights on":"Lights off")))},window.onkeyup=o=>kn.delete(o.key==="Shift"?"sprint":i(o)),window.onblur=window.onorientationchange=()=>{Lr&&!Si&&Ir()},document.onvisibilitychange=()=>{document.hidden&&Lr&&!Si&&Ir()};const e=yu();let t=0,n=0,s=-500,r=0,a=0;e.onpointerdown=o=>{!Si&&ys()&&o.timeStamp-s<320&&Math.hypot(o.clientX-r,o.clientY-a)<24&&(Zt=dn=0),s=o.timeStamp,r=o.clientX,a=o.clientY,t=o.clientX,n=o.clientY,Si||e.setPointerCapture(o.pointerId)},e.onpointermove=o=>{if(Si||!e.hasPointerCapture(o.pointerId))return;const l=(o.clientX-t)*65e-6*be.sensitivity;E.mode==="drive"||E.mode==="boat"?Zt+=l:E.pa+=l,dn=ys()?wt(dn-(o.clientY-n)*.005,-1.32,1.7):wt(dn-(o.clientY-n)*.003,-.52,.48),t=o.clientX,n=o.clientY},e.onlostpointercapture=()=>{ys()||(E.mode==="drive"||E.mode==="boat")&&(Zt=dn=0)},e.addEventListener("webglcontextlost",o=>{o.preventDefault(),on("Graphics interrupted","Your progress was saved. Reload to restore the renderer.",()=>location.reload()),le("Reload",()=>location.reload())},{once:!0})}function w1(){const i=n=>Number(kn.has(n)),e=(Zi&&!kn.has("back")?1:i("forward"))-i("back"),t=i("right")-i("left");return{throttle:e,turn:t,brake:kn.has("brake")}}function e_(){const{throttle:i,turn:e,brake:t}=w1();z1(E,i,e,t,1/60,be.vehicle),E.mode==="walk"&&E6(E,e+Rr,i+Cr,Pr||kn.has("sprint"))}let ha=[];function E1(i){if(!Lr||(requestAnimationFrame(E1),Si))return;if(i>ga&&ha.push(i-ga),ha.length===60){ha.sort((o,l)=>o-l);const a=ha[56];a>55?Tf(.72):a<24&&Tf(1),ha=[]}const e=Math.max(0,(i-ga)/1e3),t=Math.min(e,.15);for(Nf(E,e-t),Mr+=t,ga=i;Mr>=1/60;)Mr-=1/60,bu=qd(E),e_();const{throttle:n,brake:s}=w1();_1(w6(E,bu,Mr*60),Kn,Zt,dn,s||n*E.v<0,!1,t,Yi,ys()?xh():"");const r=at(Xn());Jr(E.mode==="drive"?{v:E.v,slip:E.slip,pedal:n,brake:s,vehicle:be.vehicle,cabin:ys(),low:E.low,fuel:E.fuel>0&&qs(E.x,E.d,an(E))<=Ya[be.vehicle]}:void 0,t,an(E),!["Asphalt","Wet road"].includes(ji(E.x,E.d,an(E))),E.mode==="boat"?1:r?wt(1-((E.mode==="drive"?E.x:E.px)-r.near)/13,0,1):0),(K8++%3===0||Kn===2)&&vh(),i-Af>8e3&&(Af=i,mh())}async function t_(i){await Y8(),Yi=!1,E=i,Kn=Zt=dn=Mr=0,Lr=!0,Q8(),He(),_1(E,Kn,0,0,!1,!0),requestAnimationFrame(E1),qe(matchMedia("(pointer: coarse)").matches?"Hold arrows to move · P to brake · Drag to look":"WASD to move · Space to brake · E to interact · Drag to look")}/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T1=([i,e,t])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(s=>{e[s]!=null&&n.setAttribute(s,String(e[s]))}),t!=null&&t.length&&t.forEach(s=>{const r=T1(s);n.appendChild(r)}),n},i_=(i,e={})=>{const n={...n_,...e};return T1(["svg",n,i])};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s_=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],w_={Play:x_,Settings:M_,VolumeX:S_,Volume2:y_,Maximize:g_,Minimize:__,ArrowRight:r_,Disc3:d_,X:b_,Map:m_,Pause:v_,Camera:c_,Backpack:o_,BookOpen:l_,ChevronLeft:u_,ChevronRight:h_,ArrowUp:a_,ArrowDown:s_,LoaderCircle:p_,Compass:f_},Ei=i=>i_(w_[i]).outerHTML,br=document.querySelector("#menu"),Ri=document.querySelector("#hud"),gt=i=>document.getElementById(i),be={vehicle:0,paint:"#40494e",gold:!1,rack:!1,carrier:!1,quality:"Medium",sound:!1,engine:45,fx:55,nature:55,motion:!1,scale:100,sensitivity:100,auto:!1,keys:{forward:"w",back:"s",left:"a",right:"d",interact:"e",camera:"c",map:"m",low:"l",lights:"h",brake:" "}};try{Object.assign(be,JSON.parse(localStorage.options||"{}"))}catch{}(!Number.isInteger(be.vehicle)||!si[be.vehicle])&&(be.vehicle=0);function Jr(i,e=0,t=!1,n=!1,s=0){W6(be.engine,be.nature,be.fx,i,e,t,n,s)}function $i(){try{localStorage.options=JSON.stringify(be)}catch{}document.documentElement.style.fontSize=be.scale+"%",t1(be.sound)}Jr();document.addEventListener("pointerdown",()=>{be.sound&&t1(!0)});$i();let Rf;function qe(i){gt("toast").textContent=i,clearTimeout(Rf),Rf=window.setTimeout(()=>gt("toast").textContent="",2600)}function le(i,e,t="",n=gt("choices")){const s=document.createElement("button");return s.innerHTML=i,s.className=t,s.onclick=e,n.append(s),s}function $s(i,e,t="",n="Mile & Monsoon"){var s;if(br.querySelector(".home")||(br.innerHTML=""),(s=br.querySelector(".shade"))==null||s.remove(),br.insertAdjacentHTML("beforeend",'<div class="shade"><section class="panel" id="choices"><div class="row"><small>'+n+'</small><button id="close" aria-label="Close" class="round">'+Ei("X")+"</button></div><h2>"+i+"</h2></section></div>"),gt("close").onclick=e,t){const r=document.createElement("p");r.textContent=t,gt("choices").append(r)}}function cl(i){$s("Settings",i);const e=document.createElement("label");e.textContent="Vehicle";const t=document.createElement("select");t.id="vehicle",si.forEach(([u],h)=>t.add(new Option(u,String(h)))),t.value=String(be.vehicle);const n=["./car0.webp","./car1.webp","./car2.webp","./car3.webp","./car4.webp","./car5.webp","./car6.webp","./car7.webp"],s=document.createElement("div");s.className="garage";const r=document.createElement("img"),a=()=>{r.src=n[be.vehicle],r.alt=si[be.vehicle][0]},o=document.createElement("div");o.className="trim";function l(){if(o.hidden=be.vehicle!==1,o.replaceChildren(),!o.hidden){for(const[u,h]of[["#40494e","Graphite"],["#d9d1c5","Ivory"],["#163c32","Forest"],["#75261e","Garnet"]]){const f=le(be.paint===u?"✓":"",()=>{be.paint=u,$i(),l()},"paint",o);f.style.background=u,f.setAttribute("aria-label",h),f.title=h}for(const[u,h]of[["gold","Bronze rims"],["rack","Roof rack"],["carrier","Camp box"]])le((be[u]?"✓ ":"")+h,()=>{be[u]=!be[u],u==="rack"&&!be.rack&&(be.carrier=!1),be.carrier&&(be.rack=!0),$i(),l()},"",o)}}l(),t.onchange=()=>{be.vehicle=+t.value,l(),$i(),a()};for(const u of[-1,1])le(Ei(u<0?"ChevronLeft":"ChevronRight"),()=>{t.selectedIndex=(be.vehicle+u+si.length)%si.length,t.dispatchEvent(new Event("change"))},"",s).setAttribute("aria-label",u<0?"Previous vehicle":"Next vehicle"),u<0&&s.append(r);a(),e.append(t),gt("choices").append(e,s,o);const c={sound:"Sound",engine:"Engine",fx:"Tires, doors & footsteps",nature:"Ambience",quality:"Graphics",motion:"Reduced motion",scale:"Text size",sensitivity:"Camera sensitivity",auto:"Auto throttle"};for(const u in c){const h=be[u],f=document.createElement("label");f.innerHTML=c[u]+(u==="quality"?"<select><option>Low</option><option>Medium</option><option>High</option></select>":typeof h=="boolean"?'<input type="checkbox">':'<input type="range" min="'+(["scale","sensitivity"].includes(u)?70:0)+'" max="'+(["scale","sensitivity"].includes(u)?150:100)+'">');const d=f.lastChild;d.checked=!!h,d.value=h,d.oninput=()=>{be[u]=typeof h=="number"?+d.value:typeof h=="boolean"?d.checked:d.value,$i(),Jr()},gt("choices").append(f)}le("Controls",()=>A1(()=>cl(i))),le("Save management",()=>E_(()=>cl(i))),le("Done",i,"primary")}function A1(i){$s("Controls",i,"Tap a binding and press a new key. Arrow keys also work. Esc pauses. Drag to look around.");for(const[e,t]of Object.entries(be.keys)){const n=le(e.toUpperCase()+" · "+(t===" "?"Space":t),()=>{n.textContent="Press a key…",n.onkeydown=s=>{s.preventDefault(),s.stopPropagation();const r=s.key.toLowerCase();r.length===1&&!Object.values(be.keys).includes(r)&&(be.keys[e]=r,$i()),A1(i)}})}}function R1(i,e){const t=document.createElement("a");t.href=i,t.download=e,t.click()}async function E_(i){$s("Local saves",i,"Importing, restoring or resetting ends your current session.");const e=await Su().catch(()=>{});e&&le("Export journey",()=>R1("data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(e)),"journey.json")),le("Import journey",()=>{const t=document.createElement("input");t.type="file",t.accept=".json",t.onchange=async()=>{try{const n=Ru(await t.files[0].text());confirm("Replace current journey?")&&(await La(n),location.reload())}catch{qe("Cannot load this save")}},t.click()}),le("Restore previous save",async()=>{const t=await Su(!0);if(!t)return qe("No backup yet");confirm("Restore previous save?")&&(await La(t),location.reload())}),le("Reset journey",async()=>{confirm("Delete journey and backup?")&&(await La(),location.reload())})}async function Xs(){Ri.innerHTML="",Jr();const i=await Su().catch(()=>{});br.innerHTML=`<main class="home"><div class="hero">
 <svg class="badge" viewBox="0 0 120 44" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.6"><path d="M1 39h16L44 9l13 14L76 4l29 35h14M34 21l10-3 6 5 5-2M40 40L63 18l7 4 6-7 8 6 6 1M22 42h78M64 39l11-12 11 12"/><circle cx="32" cy="10" r="6" fill="currentColor" stroke="none"/></svg>
 <h1><div>Mile <span>&amp;</span></div><div>Monsoon</div></h1>
 <div class="sub">THE OVERLAND DIARIES</div><div class="actions" id="actions"></div></div>
 <div class="tools" id="tools"></div><div class="foot">V 1.0 <i></i> SYLHET &nbsp; / &nbsp; BANGLADESH</div>
 <div class="location"><div><strong>Sylhet · সুরমা নদী</strong>24°53′ N &nbsp; 91°52′ E</div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor"><circle cx="30" cy="32" r="21" stroke-dasharray="1 3"/><circle cx="30" cy="32" r="18"/><path d="M30 9l4 20 18 3-18 3-4 20-4-20-18-3 18-3Z"/><path fill="currentColor" d="M30 9l4 20-4 3-4-3Z"/><text x="30" y="7" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">N</text></svg></div></main>`;const e=(r,a,o,l=!1)=>le(Ei(r)+a+(l?Ei("ArrowRight"):""),o,l?"primary":"",gt("actions"));i&&e("Play","Continue",()=>Cf(i),!0);function t(r){const a=()=>Cf(Fo(r));if(!i)return a();$s("Start fresh?",Xs,"Your current save will be replaced."),le("Start trip",a,"primary")}e(i?"BookOpen":"Play","New Journey",()=>t(!1),!i),e("Disc3","Free Drive",()=>t(!0)),e("Settings","Settings",()=>cl(Xs));const n=le(Ei(be.sound?"Volume2":"VolumeX"),()=>{be.sound=!be.sound,$i(),n.innerHTML=Ei(be.sound?"Volume2":"VolumeX"),n.title=be.sound?"Mute":"Enable sound"},"",gt("tools"));n.title=be.sound?"Mute":"Enable sound";const s=le(Ei(document.fullscreenElement?"Minimize":"Maximize"),async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{qe("Fullscreen unavailable")}},"",gt("tools"));s.title="Toggle fullscreen"}document.onfullscreenchange=()=>{gt("tools")&&(gt("tools").lastElementChild.innerHTML=Ei(document.fullscreenElement?"Minimize":"Maximize"))};async function Cf(i){$s("Loading valley…",Xs);try{await t_(i)}catch(e){console.error(e),$s("Unable to start",Xs,String(e)),le("Back",Xs)}}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(()=>qe("Offline cache unavailable"));Xs();
