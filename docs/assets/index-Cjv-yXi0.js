var dp=Object.defineProperty;var pp=(i,e,t)=>e in i?dp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var rs=(i,e,t)=>pp(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Si=[["Tamar 4×4","4×4","#e76d27"],["Mercedes-AMG G 63","G 63","#42454a"],["Jeep Wrangler","Wrangler","#c53924"],["Sport Sedan","Sport","#727780"],["Executive Sedan","Executive","#204268"],["1990s Sedan","Sedan","#7bc5c2"],["Kei Canopy Truck","Kei","#5484ac"],["Sylhet CNG","CNG","#087d48"]],Yt=(i,e,t)=>Math.min(t,Math.max(e,i)),Pi=[{d:2500,name:"Bholaganj Sada Pathor",bn:"ভোলাগঞ্জ সাদা পাথর",flag:"stones",action:"Sketch the white stones",story:"Pale boulders line the Dhalai at Bholaganj. Follow the shore north to the blue boat. Paddle between the white limestone bars and look across to the hills.",water:1481109},{d:3350,name:"Ratargul Swamp Forest",bn:"রাতারগুল জলাবন",flag:"swamp",action:"Log the flooded forest",story:"During the monsoon, water rises among the trunks of the freshwater swamp forest at Ratargul. The blue boat is south of the lookout. Paddle between the trees and turn in the clearings.",water:2575927},{d:4300,name:"Lakkatura Tea Estate",bn:"লাক্কাতুরা চা বাগান",flag:"estate",action:"Draw the tea terraces",story:"Rows of low tea bushes follow the rolling slopes of Lakkatura. Walk around the tea pavilion to see the rows on both sides of the road.",water:0},{d:5250,name:"Lalakhal",bn:"লালাখাল",flag:"khal",action:"Record the colours of the river",story:"The Sari River changes colour with the light and sediment. Watch the painted boats beside the blue water at Lalakhal.",water:556446},{d:6350,name:"Hakaluki Haor",bn:"হাকালুকি হাওর",flag:"haor",action:"Add a birdwatching note",story:"Hakaluki Haor stretches across Sylhet and Moulvibazar. Look over the fishing nets for a flock of birds, then follow the forest road to Lawachara.",water:3565929},{d:7e3,name:"Sreemangal Tea Hills",bn:"শ্রীমঙ্গল",flag:"hills",action:"Sketch the shade trees",story:"Pause beneath the shade trees above the tea rows. A footpath on the right leads to a quiet overlook.",water:0},{d:7550,name:"Lawachara Forest Gate",bn:"লাউয়াছড়া",flag:"forest",action:"Record the forest sounds",story:"At the edge of Lawachara, turn off the engine and listen for the calls in the canopy.",water:0}],oi=["Surma Ghat","Malnicherra Tea","Jaintapur Ridge","Jaintapur Bazar","Jaflong","Bichanakandi Camp",...Pi.map(i=>i.name)],At=[0,390,660,1120,1470,1770,...Pi.map(i=>i.d)],Na=[[510,1020,107],[1920,2180,32],[2780,3070,34],[5580,5890,38]],Zo=i=>Na.some(([e,t])=>i>e&&i<t);function dt(i){const e=14*Math.sin(i/76)**2-22*Math.sin(i/125)**2;if(i<=1830)return e;const t=i-1830;return e+Math.min(1,t/260)**2*(24*Math.sin(t/139)+9*Math.sin(t/53))}function he(i){const e=Na.find(([t,n])=>i>t&&i<n);return dt(i)+(e?e[2]*Math.sin(Math.PI*(i-e[0])/(e[1]-e[0]))**2:0)}const pl=i=>17-17*Math.cos(i/234)+4*Math.sin(i/73)**2;function Ze(i){if(i<2200)return pl(i);const e=Pi.find(s=>Math.abs(s.d-i)<(s.d>=7e3?270:300));if(!e)return pl(i);const t=Yt((Math.abs(i-e.d)-117)/(e.d>=7e3?153:183),0,1),n=e.water?6:25;return n+(pl(i)-n)*t*t*(3-2*t)}const mu=i=>i>235&&i<510||Math.abs(i-4300)<250||Math.abs(i-7e3)<205,Da=[0,1470,...Pi.filter(i=>i.water).map(i=>i.d)],ta=Da;function Qe(i){const e=Da.find(o=>Math.abs(o-i)<122);if(e===void 0)return;const t=Math.abs(i-e),n=Math.max(0,t-48),s=he(i)-17.8-1.35*Math.sin(i*.13)-.65*Math.sin(i*.33)-.014*n*n,r=s-(e===6350?104:e===3350?72:e===5250?55:39)-3*Math.sin(i*.092);return{near:s,far:r,level:e===0?-.98:e===1470?.55:5.1,offset:t}}function wn(i,e){const t=he(e)-i,n=e>=3600&&e<=4e3&&t>0?Math.min(1,(4e3-e)/30,(e-3600)/30):0,s=Ze(e)+Math.min(20,Math.max(0,Math.min(Math.abs(t),Math.abs(i-dt(e)))-17)*.55)*(1+.45*Math.sin(e*.046+i*.057))*(1-n*Yt((49-t)/8,0,1))*(1-Yt((155-Math.abs(e-6350))/50,0,1)*Yt((t-18)/25,0,1)*.94),r=Qe(e);if(!r||t<=11.25)return s;const{near:a,far:o,level:l,offset:c}=r;let h;if(i>a)h=Ze(e)+(l+.15-Ze(e))*((t-11.25)/(he(e)-a-11.25));else if(i>=o)h=l+.15-Math.min(2.6,(a-i)*.68,(i-o)*.62);else{const f=Yt((o-i)/32,0,1);h=l+.15+(s-l-.15)*f*(1.45-.45*f)}const u=Yt((i-a-7)/16,0,1);return h+(s-h)*Math.max(u,Yt((c-102)/10,0,1))}function fd(i,e,t){const n=t*(.047+e*.006)+e*2.1,s=i+Math.sin(n)*15,r=Qe(s),a=r.near-(i===3350?50:16)-e*9-2.4*Math.cos(n),o=(Qe(s+.1).near-Qe(s-.1).near)*5;return{x:a,d:s,y:r.level+.025+.031*Math.sin(t*1.7+e),angle:Math.atan2(o*15*Math.cos(n)+2.4*Math.sin(n),-15*Math.cos(n))}}const oh=(i,e,t)=>Math.abs(i-he(e))<4.6?t?"Wet road":"Asphalt":Zo(e)&&Math.abs(i-dt(e))<4?t&&e>660&&e<895?"Mud":"Gravel":"Grass",dd={job:-1,stage:0,jobDay:0,gps:-1,camp:0,mudLevel:0,photos:[],surmaDock:9,piyainDock:1466,dhalaiDock:2506,ratargulDock:3344,lalaDock:5256,haorDock:6356,boatSpeed:0,riverClock:0,stroke:0},bo=(i=!1)=>({...dd,version:2,free:i,seed:Math.floor(Math.random()*1e4),x:0,d:0,a:0,v:0,steer:0,px:0,pd:0,pa:0,mode:"drive",low:!1,lights:!1,day:1,time:470,money:2500,fuel:81,condition:100,food:91,water:86,phone:76,charging:!1,bag:["Water","Snack"],flags:[],notes:[],distance:0,parcel:"open",tent:!1});function lh(i){const e={...dd,...JSON.parse(i)};if(![1,2].includes(e==null?void 0:e.version)||e.version===2&&Object.keys(bo()).some(s=>!(s in e)))throw Error();const t={...bo(),...e,version:2};if(!["open","active","declined","delivered"].includes(t.parcel)||t.bag.some(s=>!["Snack","Water","Tea","Coffee","Meal","Parcel","Fresh leaves","Seven-layer tea","Satkora curry"].includes(s))||t.day<1||t.time<0||t.time>=1440||Math.abs(t.v)>25||t.pd<-20||t.pd>Ft||Math.abs(t.px)>160)throw Error();for(const[s,r]of Object.entries(bo())){const a=t[s];if(typeof r=="number"&&!Number.isFinite(a)||typeof r!=typeof a||Array.isArray(r)&&(!Array.isArray(a)||a.some(o=>typeof o!="string")))throw Error()}if(t.mode==="boat"&&Math.hypot(t.px-gn.x,t.pd-gn.d)<8.4&&_i(t.dhalaiDock,2500)&&(t.pd=t.dhalaiDock,t.px=Bs(t.pd).right,t.boatSpeed=0),t.mode==="boat"&&Math.abs(t.pd-3350)<=76&&jo(t.px,t.pd,hh)&&Number.isFinite(t.ratargulDock)&&_i(t.ratargulDock,3350)&&(t.pd=t.ratargulDock,t.px=Bs(t.pd).right,t.boatSpeed=0),t.mudLevel<0||t.mudLevel>1||!Number.isSafeInteger(t.jobDay)||t.jobDay<0||t.jobDay>t.day||!Number.isInteger(t.job)||t.job<-1||t.job>5||![0,1].includes(t.stage)||![0,1770,6350].includes(t.camp)||t.gps<-1||t.gps>7600||t.photos.length>12||t.photos.some(s=>!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s)||s.length>14e4)||!Number.isSafeInteger(t.day)||!Number.isSafeInteger(t.money)||t.money<0||Math.abs(t.x-he(t.d))>140||t.d<-20||t.d>Ft||!["drive","walk","sit","boat"].includes(t.mode)||!_i(t.surmaDock,0)||!_i(t.piyainDock,1470)||!_i(t.dhalaiDock,2500)||!_i(t.ratargulDock,3350)||!_i(t.lalaDock,5250)||!_i(t.haorDock,6350)||Math.abs(t.boatSpeed)>6||t.mode==="boat"&&!_d(t.px,t.pd)||t.bag.length>8||["food","water","phone","fuel","condition"].some(s=>t[s]<0||t[s]>100))throw Error();const n=Qe(t.pd);return t.mode==="walk"&&n&&t.px<n.near+1&&(t.px=he(t.pd)-6),t}function Xn(i,e,t){return i.money<e||!Number.isSafeInteger(e)||e<0||t&&i.bag.length>=8?!1:(i.money-=e,t&&i.bag.push(t),!0)}function mp(i){return i.parcel!=="active"||!i.bag.includes("Parcel")?!1:(i.bag.splice(i.bag.indexOf("Parcel"),1),i.money+=350,i.parcel="delivered",!0)}function pd(i,e){const t=i.time+e*.4,n=Math.floor((t+1e-8)/1440);i.time=Math.max(0,t-n*1440),i.day+=n}function $o(i){const e=Yt(Math.min(i-300,1155-i)/90,0,1);return e*e*(3-2*e)}function Nn(i){const e=i.mode==="drive"?i.d:i.pd;if(e>510&&e<1040&&(i.day===1||(i.seed+i.day)%3!==0))return!0;const t=(i.seed+37*i.day)%105;return i.time>=535+t&&i.time<595+t||i.time>=944+t&&i.time<1034+t}const ji=-18,Ft=7600;function ch(i){return i.mode==="drive"&&(Math.cos(i.a)>0?i.d>Ft-24:i.d<ji+14)}function gp(i){return!ch(i)||Math.abs(i.v)>.65?!1:(i.a=Math.atan(he(i.d+1)-he(i.d))+(i.d>Ft-24?Math.PI:0),i.v=i.steer=0,!0)}const yn=[];function md(i,e,t){return e>=ji&&e<=Ft&&Math.min(Math.abs(i-he(e)),Math.abs(i-dt(e)))<=15&&!(Qe(e)&&i<he(e)-11.25-(t<1?2:0))&&!yn.some(([n,s,r,a])=>Math.abs(i-n)<r+t&&Math.abs(e-s)<a+t)}function _p(i){!i.free&&i.fuel>0&&(i.money-=Math.min(50,i.money)),i.fuel=Math.max(i.fuel,20),i.mode="drive",i.v=i.steer=0;const e=Math.abs(i.x-he(i.d))<Math.abs(i.x-dt(i.d))?he:dt;i.x=e(i.d),i.a=Math.atan(e(i.d+1)-i.x)}function vp(i,e,t,n,s=1/60,r=0){const a=i.free,o=i.mode==="drive",l=Nn(i);pd(i,s),i.phone=Yt(i.phone+s*(i.charging&&o?1:a?0:-.043),0,100),a||(i.food=Math.max(0,i.food-s*.084),i.water=Math.max(0,i.water-s*.11));const c=i.riverClock+s;if((i.mode!=="boat"||vd(i.px,i.pd,c))&&(i.riverClock=c),i.mode==="boat"&&bp(i,e,t,n,s),!o)return;const h=oh(i.x,i.d,l),u=h==="Mud",f=h==="Grass"||u,[d,_,M,p,g]=gu[r]||gu[0],y=(l&&wp(i.x,i.d)?.66:1)*(f||h==="Gravel"?M:1)*(u?.48:h==="Wet road"?.81:h==="Asphalt"?1:.72),b=Math.min(i.low?9:f?13:24,u?i.low?9:5:26)*(.65+i.condition*.0035),T=e*i.v<0?10:i.fuel?(i.low?8:5)*y*d:0,E=(Ze(i.d+1)-Ze(i.d-1))*.5*Math.cos(i.a);i.v+=s*(e*T-E*8-i.v*Math.abs(i.v)*.006),i.v=Math.sign(i.v)*Math.max(0,Math.abs(i.v)-s*(n?17*p:!e&&Math.abs(i.v)<.5?2:f?1.4:.48)),i.v=Yt(i.v,-7,Math.max(b,Math.abs(i.v)-s*5)),i.v>b&&(i.v=Math.max(b,i.v-s*7)),i.steer+=(t-i.steer)*s*6,i.a+=s*i.steer*y*_*Math.sign(i.v)*Math.min(1.25,Math.abs(i.v)*.34);const m=i.v*s,v=i.x+m*Math.sin(i.a),S=i.d+m*Math.cos(i.a);if(S>Ft&&S>i.d||S<ji&&S<i.d){i.v=0;return}if(Ua(i)&&Math.abs(S-770)<5&&Math.abs(v-dt(S))<4.5&&Math.abs(S-770)<Math.abs(i.d-770)){i.v=0;return}if(md(v,S,2.05))i.x=v,i.d=S;else{!a&&Math.abs(i.v)>6&&(i.condition=Math.max(0,i.condition-4)),i.v=0;return}i.distance+=Math.abs(m),i.mudLevel=Yt(i.mudLevel+Math.abs(m)*(u?.012:f?.002:l?-.001:0),0,1),i.job===5&&i.stage&&Math.abs(S-2050)<25&&Math.abs(v-dt(S))<3&&sc(i,"survey"),Zo(S)&&Math.abs(v-dt(S))<3&&Math.abs(v-he(S))>16&&sc(i,"track"+Na.findIndex(([w,R])=>S>w&&S<R)),a||(i.fuel=Math.max(0,i.fuel-g*Math.abs(m)*(u?.069:i.low?.044:.026)))}const Ei=i=>ta.reduce((e,t)=>Math.abs(i-t)<Math.abs(i-e)?t:e),xp={0:"surmaDock",1470:"piyainDock",2500:"dhalaiDock",3350:"ratargulDock",5250:"lalaDock",6350:"haorDock"},gd=i=>xp[i],Ms=Array.from({length:30},(i,e)=>{const t=Math.floor(e/10),s=3344+(e%10-4.5)*14+Math.sin(e*4.72)*1.55;return{x:Qe(s).near-14-t*12.6-1.34*Math.cos(e*7.22),d:s,h:10+3.2*Math.cos(e*2.1)**2}});for(const[i,e]of[...Ms].entries())for(const t of[-1,1]){const n=e.d+t*(2.1+1.55*Math.sin(i*23)**2);if(Math.abs(n-3344)<5.6||Math.abs(n-3359)<5.4)continue;const s=e.x+1.22*Math.sin(i*5.13+t);Qe(n).near-s<11||Qe(n).near-s>41||Ms.push({x:s,d:n,h:7.6+2.8*Math.cos(i+t)**2})}for(let i=0;i<65;i++){const e=3254+i*3+Math.sin(i*12.1),{far:t,near:n}=Qe(e);Ms.push({x:t+1.6+2.1*Math.sin(i*2.1)**2,d:e,h:11+3*Math.sin(i)}),(Math.abs(e-3350)>79||Math.abs(e-3350)>27&&Math.abs(e-3350)<70)&&Ms.push({x:n-13-21*Math.cos(i)**2,d:e,h:9+3*Math.cos(i)})}function jo(i,e,t){if(!(Math.abs(e-3350)>82))return Ms.find(n=>(n.x-i)**2+(n.d-e)**2<t*t)}const hh=4.72;function _i(i,e){return Math.abs(i-e)<=64&&i<=Ft-1&&i>=-16&&(e!==0||Math.abs(i-22)>8)}function Bs(i){let e=-1/0,t=1/0;for(let n=-4;n<=4;n++){const s=Qe(i+n),r=Math.sqrt(17-n*n)+.35;e=Math.max(e,s.far+r),t=Math.min(t,s.near-r)}return{left:e,right:t}}function _d(i,e){if(e<-17||e>Ft||Math.abs(e-Ei(e))>76)return!1;const{left:t,right:n}=Bs(e);return Math.abs(e-gn.d)<10&&Math.hypot(i-gn.x,e-gn.d)<8.4||i<t||i>n||jo(i,e,hh)?!1:Math.abs(e-22)>7.1||[-12.7,-27.7,-42.7].every(s=>Math.abs(s-i)>4.65)}function vd(i,e,t){for(let n=0;n<2;n++){const s=fd(Ei(e),n,t),r=i-s.x,a=s.d-e,o=Math.sin(s.angle),l=Math.cos(s.angle),c=Yt(r*o+a*l,-3.15,3.15);if(Math.hypot(r-c*o,a-c*l)<4.75)return!1}return!0}function Hs(i,e=Ei(i.pd)){const t=i[gd(e)];return{d:t,x:Bs(t).right,shore:Qe(t).near+2.1}}function ya(i,e,t,n){if(t!==2)return fd(e,t,i.riverClock);const s=i.mode==="boat"&&Ei(i.pd)===e,{x:r,d:a}=s?{x:i.px,d:i.pd}:Hs(i,e);return{x:r,d:a,angle:s?Math.PI-i.pa:-Math.PI/2,y:Qe(a).level+.025+.026*Math.sin(1.7*n+t)}}function uh(i){if(i.mode!=="walk")return!1;const e=Hs(i);return Math.hypot(i.px-e.shore,i.pd-e.d)<3.2}function Mp(i){if(!uh(i))return!1;const e=Hs(i);return i.px=e.x,i.pd=e.d,i.pa=-Math.PI/2,i.boatSpeed=0,i.mode="boat",!0}function yp(i){const e=Ei(i.pd);let t=Yt(i.pd,Math.max(-16,e-64),Math.min(Ft-1,e+64));return _i(t,e)||(t=t<22?13:31),{d:t,x:Bs(t).right}}function Qo(i){return i.mode!=="boat"||!_i(i.pd,Ei(i.pd))?!1:i.px>=Bs(i.pd).right-1.9}function Sp(i){return!Qo(i)||Math.abs(i.boatSpeed)>.85?!1:(i[gd(Ei(i.pd))]=i.pd,i.mode="walk",i.boatSpeed=0,i.px=Hs(i).shore,i.pa=Math.PI/2,!0)}function bp(i,e,t,n,s){i.pa+=t*s*1.31;const r=n?0:e*(e>0?5.4:3.1);i.boatSpeed+=(r-i.boatSpeed)*-Math.expm1(-s*(n?6:e?1.65:1.04)),Math.abs(i.boatSpeed)<.02&&(i.boatSpeed=0);const a=Math.sin(i.pa)*i.boatSpeed*s,o=Math.cos(i.pa)*i.boatSpeed*s,l=(d,_)=>_d(d,_)&&vd(d,_,i.riverClock),{left:c,right:h}=Bs(i.pd+o),u=Yt(i.px+a,c,h),f=jo(u,i.pd+o,hh);if(f){const d=i.px-f.x,_=i.pd-f.d,M=(a*d+o*_)/(d*d+_*_),p=a-d*M,g=o-_*M;l(i.px+p,i.pd+g)&&(i.px+=p,i.pd+=g),i.boatSpeed*=Math.exp(-s*6);return}(u===i.px+a||Math.abs(o)>Math.abs(a)*.25)&&l(u,i.pd+o)?(i.px=u,i.pd+=o):Math.abs(o)>Math.abs(a)*.25&&l(i.px,i.pd+o)?i.pd+=o:Math.abs(a)>Math.abs(o)*.25&&l(i.px+a,i.pd)?i.px+=a:i.boatSpeed=0,i.stroke+=s*i.boatSpeed*1.01}const gu=[[1,1,1,1,1],[1.42,.95,1.17,1.13,1.19],[1.09,1.12,1.27,1,.99],[1.56,1.21,.67,1.24,1.08],[1.18,.96,.77,1.08,.91],[.94,1.08,.81,.93,.81],[.85,1.18,.96,.92,.71],[.78,1.07,1.1,.9,.95]],gn={x:Qe(2543).near-19,d:2543},Xi={x:Qe(3344).near-31,d:3344},xd=[8,1126,1770,...Pi.map(i=>i.d)],fh=[570,890,1378,2130,3212,5740],wp=(i,e)=>fh.some(t=>Math.abs(t-e)<5&&Math.abs(i-he(e)+2)<1.9),Ua=i=>i.day%2===0&&Nn(i)&&!i.flags.includes("clear"+i.day),Md=i=>Yt(1-Math.abs(i.time-357)/85,0,1);function sc(i,e){i.flags.includes(e)||i.flags.push(e)}const Ji=[{name:"Fresh tea parcel",from:390,to:1120,action:"Collect the tea",finish:"Deliver at the bazar",reward:330},{name:"Shop supplies",from:8,to:1770,action:"Load groceries",finish:"Drop supplies at camp",reward:440},{name:"A lift to Jaflong",from:1120,to:1470,action:"Welcome the traveller",finish:"Drop off at Jaflong",reward:240},{name:"Mud rescue",from:713,to:713,action:"Hook up the tow rope",finish:"Pull in low range",reward:410},{name:"Roadside tyre change",from:2430,to:2430,action:"Jack up the car",finish:"Fit the spare wheel",reward:290},{name:"Scout a detour",from:1880,to:2210,action:"Start the survey",finish:"Report on the dirt road",reward:380}],yd=i=>[[0,2,4],[1,3,5],[2,3,0],[5,1,4],[3,4,2],[1,5,0]][(i.day-1)%6];function Ep(i,e){return i.job!==-1||!yd(i).includes(e)||i.flags.includes("paid"+i.day+"-"+e)?!1:(i.job=e,i.stage=0,i.jobDay=i.day,i.gps=Ji[e].from,i.flags=i.flags.filter(t=>t!=="survey"),!0)}function Tp(i){const e=Ji[i.job];if(!e)return"Choose a job first";const t=i.stage?e.to:e.from;if(i.mode!=="drive"||Math.abs(i.v)>.65||Math.hypot(i.x-(i.job===3?dt:he)(t),i.d-t)>15)return"Park within 15 m of the marker";if(!i.stage)return i.stage=1,i.gps=e.to,e.action+" ✓";if(i.job===3&&!i.low)return"Select low range with L or 4H";if(i.job===5&&!i.flags.includes("survey"))return"Drive the gravel shortcut at 2050 m";const n="paid"+i.jobDay+"-"+i.job;return i.flags.includes(n)?"Already paid":(sc(i,n),i.money+=e.reward,i.job=-1,i.stage=0,i.gps=-1,"Earned "+e.reward+" credits")}function Sd(i,e){const t=[],n=i.time/60;for(const s of[390,1120,4300,5250,7e3]){if(Math.abs(e-s)>70)continue;const r=s===1120,a=s===5250;if(n<(r?7:6)||n>(r?21:a?20:17.5))continue;const o=n>=12&&n<14;for(let l=0;l<(o?2:r?5:4);l++){const c=i.riverClock*.19+l*1.79,h=s+(r?-7-l*3:a?-10-l*1.95:3*l-6)+(r?1:a?.51:2.3)*Math.sin(c),u=he(h)+(r?-7.26-.61*Math.cos(c):a?10+l*.71:12+l*1.52);t.push({x:u,d:h,phase:c,role:r?"shop":a||o?"rest":"pick",facing:r?-1.57:Math.cos(c)>0?Math.PI:0})}}return t}const ds=document.createElement("canvas");ds.className="cabin";const ft=ds.getContext("2d"),zn=Math.PI;function Ap(i,e,t,n,s){ds.parentElement!==i&&i.replaceChildren(ds);const r=innerWidth,a=innerHeight,o=Math.min(r/980,a/530),l=Math.min(1.5,devicePixelRatio);(ds.width!==Math.floor(r*l)||ds.height!==Math.floor(a*l))&&(ds.width=r*l,ds.height=a*l),ft.setTransform(l,0,0,l,0,0),ft.clearRect(0,0,r,a);function c(p,g,x,y,b,T){ft.fillStyle=T,ft.beginPath(),ft.roundRect(p,g,x,y,b),ft.fill()}function h(p,g,x,y,b,T){ft.strokeStyle=T,ft.lineWidth=b,ft.beginPath(),ft.moveTo(p,g),ft.lineTo(x,y),ft.stroke()}function u(p,g,x,y,b,T,E){ft.strokeStyle=E,ft.lineWidth=T,ft.beginPath(),ft.arc(p,g,x,y,b),ft.stroke()}function f(p,g,x,y,b="#fff8e6",T=230){ft.font="bold "+y+"px sans-serif",ft.textAlign="center",ft.fillStyle=b,ft.fillText(p,g,x,T)}const d=a*.681;if(Nn(e))for(let p=0;p<2;p++){const g=.24+(.5-.5*Math.cos(e.riverClock*5.7))*1.86,x=r*(.36+p*.46),y=d+8,b=-Math.cos(g),T=-Math.sin(g),E=Math.min(r*.32,a*.56);h(x,y,x+b*E*.62,y+T*E*.62,6*o,"#24262a"),h(x+b*E*.24,y+T*E*.24,x+b*E,y+T*E,8*o,"#0d1214")}for(const p of[-1,1]){const g=p===1?r:0;h(g-p*r*.13,0,g+p*9,d,37*o,"#14191c"),h(g-p*r*.15,0,g-p*8,d,5*o,"#776f63")}const _=ft.createLinearGradient(0,d-10,0,a);for(const[p,g]of["#616263","#202429","#0b0e11","#292626","#100e0d"].entries())_.addColorStop(p/4,g);c(-10,d,r+20,a*.39,16,_),c(0,d+64*o,r,3*o,1,"#bd8c5d"),c(0,d+69*o,r,2*o,1,"#77d1d3"),ft.save(),ft.translate(r*.55,d),ft.scale(o,o);const M=ft.createLinearGradient(0,-40,0,146);M.addColorStop(0,"#535456"),M.addColorStop(.34,"#e5e4e0"),M.addColorStop(.67,"#55565b"),M.addColorStop(1,"#948980"),c(-352,-41,572,112,12,M),c(-349,-38,566,106,10,"#091015"),c(-339,-29,287,86,7,"#172a2b"),f(s||"SYLHET    /    BANGLADESH",-194,2,15,"#ffd294",265),f("FUEL  "+Math.ceil(e.fuel)+"%     •     "+(e.charging?"⚡ ":"")+"PHONE  "+Math.round(e.phone)+"%",-194,31,13);for(let p=0;p<4;p++){const g=-291+p*65;u(g,106,25,0,zn*2,5,M);for(let x=-1;x<=1;x++)h(g-18,106+x*8,g+18,106+x*8,3,"#656768")}for(const p of[18,150]){const g=p===18?Math.abs(e.v)*3.6:e.fuel;u(p,16,41,zn*.77,zn*2.23,3,"#72deed");for(let y=0;y<21;y++){const b=zn*(.77+1.46*y/20),T=y%5?36:32;h(p+Math.cos(b)*39,16+Math.sin(b)*39,p+Math.cos(b)*T,16+Math.sin(b)*T,1.5,"#e8e6d6")}const x=zn*(.77+1.46*g/100);h(p+Math.cos(x)*24,16+Math.sin(x)*24,p+Math.cos(x)*40,16+Math.sin(x)*40,3,"#ff7041"),f(String(Math.round(g)),p,19,23),f(p===18?"km/h":"fuel %",p,34,10)}f(n,84,21,19,"#ffcb76"),ft.translate(85,139),ft.scale(.76,.76),ft.rotate(e.steer*1.3),u(0,0,119,0,2*zn,23,"#0b0c0e"),u(0,0,124,0,2*zn,3,M),u(0,0,108,0,2*zn,1,"#ab7352"),c(-10,-129,20,21,2,"#a95531");for(const p of[0,zn,zn*.5]){ft.save(),ft.rotate(p),c(31,-11,81,27,6,M),c(43,-8,58,18,4,"#141b20");for(let g=0;g<3;g++)c(51+g*16,-5,8,4,2,"#dad1b9");ft.restore()}if(c(-44,-41,88,84,34,"#1b1e20"),u(0,0,22,0,zn*2,2,M),t===1)for(let p=0;p<3;p++){const g=p*zn*2/3;h(0,0,21*Math.sin(g),-21*Math.cos(g),3,"#eaeaea")}else f(Si[t][1],0,4,12,"#fff",40);ft.restore()}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dh="188",Rp=0,_u=1,Cp=2,oa=1,Pp=2,na=3,ys=0,_n=1,mn=2,mr=0,la=1,vu=2,xu=3,Mu=4,Lp=5,lr=100,Ip=101,Np=102,Dp=103,Up=104,Fp=200,Op=201,Bp=202,kp=203,bd=204,wd=205,zp=206,Gp=207,Hp=208,Vp=209,Wp=210,Xp=211,qp=212,Yp=213,Kp=214,rc=0,ac=1,oc=2,Sa=3,lc=4,cc=5,hc=6,uc=7,el=0,Jp=1,Zp=2,Zi=0,Ed=1,Td=2,Ad=3,Rd=4,Cd=5,Pd=6,Ld=7,yu="attached",$p="detached",Id=300,Ss=301,ks=302,ca=303,wo=304,Qi=1e3,bi=1001,No=1002,Nt=1003,Eo=1004,fc=1005,jt=1006,Nd=1007,Ti=1008,Sn=1009,Dd=1010,Ud=1011,ba=1012,ph=1013,Ai=1014,bn=1015,li=1016,mh=1017,gh=1018,Tr=1020,Fd=35902,Od=35899,Bd=1021,kd=1022,ii=1023,es=1026,Vi=1027,_h=1028,vh=1029,zs=1030,xh=1031,Mh=1033,To=33776,Ao=33777,Ro=33778,Co=33779,dc=35840,pc=35841,mc=35842,gc=35843,_c=36196,vc=37492,xc=37496,Mc=37488,yc=37489,Do=37490,Sc=37491,bc=37808,wc=37809,Ec=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Lc=37816,Ic=37817,Nc=37818,Dc=37819,Uc=37820,Fc=37821,Oc=36492,Bc=36494,kc=36495,zc=36283,Gc=36284,Uo=36285,Hc=36286,wa=2300,Ea=2301,ml=2302,Su=2303,bu=2400,wu=2401,Eu=2402,jp=2500,Qp=0,zd=1,Vc=2,e1=3200,Ta=0,t1=1,gs="",Gt="srgb",Un="srgb-linear",Fo="linear",vt="srgb",gl=7680,n1=519,i1=512,s1=513,r1=514,Gd=515,a1=516,o1=517,Hd=518,Vd=519,Wd=35044,Tu="300 es",si=2e3,Aa=2001;function l1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function c1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h1(){const i=Ra("canvas");return i.style.display="block",i}const Au={};function Oo(...i){const e="THREE."+i.shift();console.log(e,...i)}function Xd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=Xd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Xd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){const e=i.join(" ");e in Au||(Au[e]=!0,Ue(...i))}function u1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const f1={[rc]:rc,[oc]:hc,[lc]:lc,[Sa]:cc,[ac]:ac,[hc]:oc,[uc]:uc,[cc]:Sa};class Vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ru=1234567;const ha=Math.PI/180,Ar=180/Math.PI;function Li(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function yh(i,e){return(i%e+e)%e}function d1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function p1(i,e,t){return i!==e?(t-i)/(e-i):0}function ua(i,e,t){return(1-t)*i+t*e}function m1(i,e,t,n){return ua(i,e,1-Math.exp(-t*n))}function g1(i,e=1){return e-Math.abs(yh(i,e*2)-e)}function _1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function v1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function x1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function M1(i,e){return i+Math.random()*(e-i)}function y1(i){return i*(.5-Math.random())}function S1(i){i!==void 0&&(Ru=i);let e=Ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b1(i){return i*ha}function w1(i){return i*Ar}function E1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function T1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Bo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function A1(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*d,o*h,o*c);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=tl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const qd={DEG2RAD:ha,RAD2DEG:Ar,generateUUID:Li,clamp:et,euclideanModulo:yh,mapLinear:d1,inverseLerp:p1,lerp:ua,damp:m1,pingpong:g1,smoothstep:_1,smootherstep:v1,randInt:x1,randFloat:M1,randFloatSpread:y1,seededRandom:S1,degToRad:b1,radToDeg:w1,isPowerOfTwo:E1,ceilPowerOfTwo:T1,floorPowerOfTwo:Bo,setQuaternionFromProperEuler:A1,normalize:bh,denormalize:Sh},eu=class eu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eu.prototype.isVector2=!0;let Te=eu;class ci{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],M=r[a+3];if(u!==M||l!==f||c!==d||h!==_){let p=l*f+c*d+h*_+u*M;p<0&&(f=-f,d=-d,_=-_,M=-M,p=-p);let g=1-o;if(p<.9995){const x=Math.acos(p),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+f*o,c=c*g+d*o,h=h*g+_*o,u=u*g+M*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+_*o,u=u*g+M*o;const x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*d-c*f,e[t+1]=l*_+h*f+c*u-o*d,e[t+2]=c*_+h*d+o*f-l*u,e[t+3]=h*_-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const tu=class tu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tu.prototype.isVector3=!0;let F=tu;const _l=new F,Cu=new ci,nu=class nu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],M=s[0],p=s[3],g=s[6],x=s[1],y=s[4],b=s[7],T=s[2],E=s[5],m=s[8];return r[0]=a*M+o*x+l*T,r[3]=a*p+o*y+l*E,r[6]=a*g+o*b+l*m,r[1]=c*M+h*x+u*T,r[4]=c*p+h*y+u*E,r[7]=c*g+h*b+u*m,r[2]=f*M+d*x+_*T,r[5]=f*p+d*y+_*E,r[8]=f*g+d*b+_*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,_=t*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vl.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nu.prototype.isMatrix3=!0;let Je=nu;const vl=new Je,Pu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R1(){const i={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Un]:{primaries:e,whitePoint:n,transfer:Fo,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}const ot=R1();function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let qs;class C1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qs===void 0&&(qs=Ra("canvas")),qs.width=e.width,qs.height=e.height;const s=qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ra("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let P1=0;class wh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?C1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let L1=0;const Ml=new F;class Qt extends Vs{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=bi,s=bi,r=jt,a=Ti,o=ii,l=Sn,c=Qt.DEFAULT_ANISOTROPY,h=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Li(),this.name="",this.source=new wh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Id;Qt.DEFAULT_ANISOTROPY=1;const iu=class iu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=et(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],M=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,b=(d+1)/2,T=(g+1)/2,E=(h+f)/4,m=(u+M)/4,v=(_+p)/4;return y>b&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=m/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-_)*(p-_)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(u-M)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};iu.prototype.isVector4=!0;let ct=iu;class I1 extends Vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new wh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends I1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Yd extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class N1 extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Jo=class Jo{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,_,M,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,_,M,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=_,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,_=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+_*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,_=c*h,M=c*u;t[0]=f+M*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,_=c*h,M=c*u;t[0]=f-M*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,_=o*h,M=o*u;t[0]=l*h,t[4]=_*c-d,t[8]=f*c+M,t[1]=l*u,t[5]=M*c+f,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=M-f*u,t[8]=_*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+_,t[10]=f-M*u}else if(e.order==="XZY"){const f=a*l,d=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+M,t[5]=a*h,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*h,t[10]=M*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D1,e,U1)}lookAt(e,t,n){const s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),as.crossVectors(n,An),as.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),as.crossVectors(n,An)),as.normalize(),Ga.crossVectors(An,as),s[0]=as.x,s[4]=Ga.x,s[8]=An.x,s[1]=as.y,s[5]=Ga.y,s[9]=An.y,s[2]=as.z,s[6]=Ga.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],M=n[6],p=n[10],g=n[14],x=n[3],y=n[7],b=n[11],T=n[15],E=s[0],m=s[4],v=s[8],S=s[12],w=s[1],R=s[5],P=s[9],N=s[13],I=s[2],k=s[6],H=s[10],z=s[14],$=s[3],D=s[7],W=s[11],te=s[15];return r[0]=a*E+o*w+l*I+c*$,r[4]=a*m+o*R+l*k+c*D,r[8]=a*v+o*P+l*H+c*W,r[12]=a*S+o*N+l*z+c*te,r[1]=h*E+u*w+f*I+d*$,r[5]=h*m+u*R+f*k+d*D,r[9]=h*v+u*P+f*H+d*W,r[13]=h*S+u*N+f*z+d*te,r[2]=_*E+M*w+p*I+g*$,r[6]=_*m+M*R+p*k+g*D,r[10]=_*v+M*P+p*H+g*W,r[14]=_*S+M*N+p*z+g*te,r[3]=x*E+y*w+b*I+T*$,r[7]=x*m+y*R+b*k+T*D,r[11]=x*v+y*P+b*H+T*W,r[15]=x*S+y*N+b*z+T*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],_=e[3],M=e[7],p=e[11],g=e[15],x=l*d-c*f,y=o*d-c*u,b=o*f-l*u,T=a*d-c*h,E=a*f-l*h,m=a*u-o*h;return t*(M*x-p*y+g*b)-n*(_*x-p*T+g*E)+s*(_*y-M*T+g*m)-r*(_*b-M*E+p*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],_=e[12],M=e[13],p=e[14],g=e[15],x=t*o-n*a,y=t*l-s*a,b=t*c-r*a,T=n*l-s*o,E=n*c-r*o,m=s*c-r*l,v=h*M-u*_,S=h*p-f*_,w=h*g-d*_,R=u*p-f*M,P=u*g-d*M,N=f*g-d*p,I=x*N-y*P+b*R+T*w-E*S+m*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/I;return e[0]=(o*N-l*P+c*R)*k,e[1]=(s*P-n*N-r*R)*k,e[2]=(M*m-p*E+g*T)*k,e[3]=(f*E-u*m-d*T)*k,e[4]=(l*w-a*N-c*S)*k,e[5]=(t*N-s*w+r*S)*k,e[6]=(p*b-_*m-g*y)*k,e[7]=(h*m-f*b+d*y)*k,e[8]=(a*P-o*w+c*v)*k,e[9]=(n*w-t*P-r*v)*k,e[10]=(_*E-M*b+g*x)*k,e[11]=(u*b-h*E-d*x)*k,e[12]=(o*S-a*R-l*v)*k,e[13]=(t*R-n*S+s*v)*k,e[14]=(M*y-_*T-p*x)*k,e[15]=(h*T-u*y+f*x)*k,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,_=r*u,M=a*h,p=a*u,g=o*u,x=l*c,y=l*h,b=l*u,T=n.x,E=n.y,m=n.z;return s[0]=(1-(M+g))*T,s[1]=(d+b)*T,s[2]=(_-y)*T,s[3]=0,s[4]=(d-b)*E,s[5]=(1-(f+g))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(_+y)*m,s[9]=(p-x)*m,s[10]=(1-(f+M))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length();const o=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);const c=1/a,h=1/o,u=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=si,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let _,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===si)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Aa)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=si,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let _,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===si)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Aa)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Jo.prototype.isMatrix4=!0;let $e=Jo;const Ys=new F,jn=new $e,D1=new F(0,0,0),U1=new F(1,1,1),as=new F,Ga=new F,An=new F,Iu=new $e,Nu=new ci;class Ri{constructor(e=0,t=0,n=0,s=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Kd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let F1=0;const Du=new F,Ks=new ci,Ni=new $e,Ha=new F,Gr=new F,O1=new F,B1=new ci,Uu=new F(1,0,0),Fu=new F(0,1,0),Ou=new F(0,0,1),Bu={type:"added"},k1={type:"removed"},Js={type:"childadded",child:null},yl={type:"childremoved",child:null};let Sl=!0,bl=!0;class Ot extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new F,t=new Ri,n=new ci,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Je}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new Kd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Uu,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Ou,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uu,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ha.copy(e):Ha.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Gr,Ha,this.up):Ni.lookAt(Ha,Gr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Ni),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bu),Js.child=e,this.dispatchEvent(Js),Js.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k1),yl.child=e,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bu),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,O1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,B1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=e}}Ot.DEFAULT_UP=new F(0,1,0);class mt extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z1={type:"move"};class wl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const p=t.getJointPose(M,n),g=this._getHandJoint(c,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=yh(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=El(a,r,e+1/3),this.g=El(a,r,e),this.b=El(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=Jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return ot.workingToColorSpace(ln.copy(this),e),Math.round(et(ln.r*255,0,255))*65536+Math.round(et(ln.g*255,0,255))*256+Math.round(et(ln.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(ln.copy(this),t);const n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Gt){ot.workingToColorSpace(ln.copy(this),e);const t=ln.r,n=ln.g,s=ln.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Rs),Qn.s===0&&(Qn.h=Rs.h),Rs.s===0&&(Rs.h=Qn.h);const n=ua(Qn.h,Rs.h,t),s=ua(Qn.s,Rs.s,t),r=ua(Qn.l,Rs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Re;Re.NAMES=Jd;class Eh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new Eh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zd extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ei=new F,Di=new F,Tl=new F,Ui=new F,Zs=new F,$s=new F,ku=new F,Al=new F,Rl=new F,Cl=new F,Pl=new ct,Ll=new ct,Il=new ct;class _s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Di.subVectors(n,t),Tl.subVectors(e,t);const a=ei.dot(ei),o=ei.dot(Di),l=ei.dot(Tl),c=Di.dot(Di),h=Di.dot(Tl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pl.setScalar(0),Ll.setScalar(0),Il.setScalar(0),Pl.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,n),Il.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pl,r.x),a.addScaledVector(Ll,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Di.subVectors(e,t),ei.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ei.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return _s.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return _s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Zs.subVectors(s,n),$s.subVectors(r,n),Al.subVectors(e,n);const l=Zs.dot(Al),c=$s.dot(Al);if(l<=0&&c<=0)return t.copy(n);Rl.subVectors(e,s);const h=Zs.dot(Rl),u=$s.dot(Rl);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Zs,a);Cl.subVectors(e,r);const d=Zs.dot(Cl),_=$s.dot(Cl);if(_>=0&&d<=_)return t.copy(r);const M=d*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector($s,o);const p=h*_-d*u;if(p<=0&&u-h>=0&&d-_>=0)return ku.subVectors(r,s),o=(u-h)/(u-h+(d-_)),t.copy(s).addScaledVector(ku,o);const g=1/(p+M+f);return a=M*g,o=f*g,t.copy(n).addScaledVector(Zs,a).addScaledVector($s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class hi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hr),Wa.subVectors(this.max,Hr),js.subVectors(e.a,Hr),Qs.subVectors(e.b,Hr),er.subVectors(e.c,Hr),!Nl(G1,js,Qs,er,Wa)))return!1;os.subVectors(Qs,js),ls.subVectors(er,Qs),Cs.subVectors(js,er);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Cs.z,Cs.y,os.z,0,-os.x,ls.z,0,-ls.x,Cs.z,0,-Cs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Cs.y,Cs.x,0];return Nl(t,js,Qs,er,Wa)?(Xa.crossVectors(os,ls),t=[Xa.x,Xa.y,Xa.z],Nl(t,js,Qs,er,Wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fi=[new F,new F,new F,new F,new F,new F,new F,new F],ti=new F,Va=new hi,js=new F,Qs=new F,er=new F,os=new F,ls=new F,Cs=new F,Hr=new F,Wa=new F,Xa=new F,Ps=new F,G1=[1,0,0,0,1,0,0,0,1];function Nl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);const o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const qt=new F,qa=new Te;let H1=0;class Dn extends Vs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wd,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):bh(e,this.array)}}class $d extends Dn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class jd extends Dn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class We extends Dn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const V1=new hi,Vr=new F,Dl=new F;class Ii{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):V1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);const t=Vr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Dl)),this.expandByPoint(Vr.copy(e.center).sub(Dl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let W1=0;const Gn=new $e,Ul=new Ot,tr=new F,Rn=new hi,Wr=new hi,di=new F,Ya=new F,Ka=new F;class Mt extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(l1(e)?jd:$d)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ya.addVectors(this.boundingBox.min,Rn.min),Ka.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Ya),this.boundingBox.expandByPoint(Ka)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ya.addVectors(Rn.min,Wr.min),Ka.addVectors(Rn.max,Wr.max),Rn.expandByPoint(Ya),Rn.expandByPoint(Ka)):(Rn.expandByPoint(Wr.min),Rn.expandByPoint(Wr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)di.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(di));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)di.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(e,c),di.add(tr)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let S=0;S<n.count;S++)o[S]=new F,l[S]=new F;const h=new F,u=new F,f=new F,d=new Te,_=new Te,M=new Te,p=new F,g=new F;function x(S,w,R){c[S]=c[w]=c[R]=1,h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,S),_.fromBufferAttribute(r,w),M.fromBufferAttribute(r,R),u.sub(h),f.sub(h),_.sub(d),M.sub(d);const P=1/(_.x*M.y-M.x*_.y);isFinite(P)&&(p.copy(u).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(P),g.copy(f).multiplyScalar(_.x).addScaledVector(u,-M.x).multiplyScalar(P),o[S].add(p),o[w].add(p),o[R].add(p),l[S].add(g),l[w].add(g),l[R].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let S=0,w=y.length;S<w;++S){const R=y[S],P=R.start,N=R.count;for(let I=P,k=Math.min(e.count,P+N);I<k;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const b=new F,T=new F,E=new F,m=new F;function v(S){E.fromBufferAttribute(s,S),m.copy(E);const w=o[S];b.copy(w),b.sub(E.multiplyScalar(E.dot(w))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),T.crossVectors(m,w);const P=T.dot(l[S])<0?-1:1;a.setXYZW(S,b.x,b.y,b.z,P)}for(let S=0,w=n.count;S<w;++S)c[S]&&v(S);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){const _=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,_=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let g=0;g<h;g++)f[_++]=c[d++]}return new Dn(f,h,u)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class X1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wd,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=zu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=zu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function zu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const fn=new F;class Th{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?tl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Th(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):bh(e,this.data.array)}}const Fl=new F,q1=new F,Y1=new Je;class Hi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Fl.subVectors(n,t).cross(q1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Y1.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let K1=0;class Kn extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=la,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bd,this.blendDst=wd,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ja=new F,Gu=new F;class J1 extends Ot{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,s=t.length;n<s;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);const s=this.levels;let r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Ja.setFromMatrixPosition(this.matrixWorld);const s=e.ray.origin.distanceTo(Ja);this.getObjectForDistance(s).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){Ja.setFromMatrixPosition(e.matrixWorld),Gu.setFromMatrixPosition(this.matrixWorld);const n=Ja.distanceTo(Gu)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){const a=t[s].distance,o=a*(1-Math.min(t[s].hysteresis,1));n>o&&(t[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){const t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}}const Oi=new F,Ol=new F,Za=new F,$a=new F;class nl{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ol.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),$a.copy(this.origin).sub(Ol);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Za),o=$a.dot(this.direction),l=-$a.dot(Za),c=$a.lengthSq(),h=Math.abs(1-a*a);let u,f,d,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){const M=1/h;u*=M,f*=M,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ol).addScaledVector(Za,f),d}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);const n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,_=t.x-a.x,M=t.y-a.y,p=t.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,b=Math.abs(l),T=Math.abs(c),E=Math.abs(h);let m,v,S,w,R,P,N,I,k,H,z,$;if(b>=T&&b>=E?(S=l,P=u,k=_,$=g,l>=0?(m=c,v=h,w=f,R=d,N=M,I=p,H=x,z=y):(m=h,v=c,w=d,R=f,N=p,I=M,H=y,z=x)):T>=E?(S=c,P=f,k=M,$=x,c>=0?(m=h,v=l,w=d,R=u,N=p,I=_,H=y,z=g):(m=l,v=h,w=u,R=d,N=_,I=p,H=g,z=y)):(S=h,P=d,k=p,$=y,h>=0?(m=l,v=c,w=u,R=f,N=_,I=M,H=g,z=x):(m=c,v=l,w=f,R=u,N=M,I=_,H=x,z=g)),S===0)return null;const D=m/S,W=v/S,te=1/S,ne=w-D*P,fe=R-W*P,Z=N-D*k,G=I-W*k,K=H-D*$,ae=z-W*$,re=K*G-ae*Z,Ae=ne*ae-fe*K,Ie=Z*fe-G*ne;if(s){if(re<0||Ae<0||Ie<0)return null}else if((re<0||Ae<0||Ie<0)&&(re>0||Ae>0||Ie>0))return null;const xe=re+Ae+Ie;if(xe===0)return null;const Be=te*(re*P+Ae*k+Ie*$);return(xe>0?Be<0:Be>0)?null:this.at(Be/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hu=new $e,Ls=new nl,ja=new Ii,Vu=new F,Qa=new F,eo=new F,to=new F,Wu=new F,Xu=new F,qu=new F,no=new Te,io=new Te,so=new Te,Bl=new ct,ro=new ct,Yu=new F,ao=new F;class Oe extends Ot{constructor(e=new Mt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){ro.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(Bl.fromBufferAttribute(a[c],t),o?ro.addScaledVector(Bl,u):ro.addScaledVector(Bl.sub(n),u))}n.add(ro)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(ja.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(ja,Vu)===null||Ls.origin.distanceToSquared(Vu)>(e.far-e.near)**2))&&(Hu.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],g=a[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=x,T=y;b<T;b+=3){const E=o.getX(b),m=o.getX(b+1),v=o.getX(b+2);s=oo(this,g,e,n,c,h,u,E,m,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let p=_,g=M;p<g;p+=3){const x=o.getX(p),y=o.getX(p+1),b=o.getX(p+2);s=oo(this,a,e,n,c,h,u,x,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],g=a[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let b=x,T=y;b<T;b+=3){const E=b,m=b+1,v=b+2;s=oo(this,g,e,n,c,h,u,E,m,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=_,g=M;p<g;p+=3){const x=p,y=p+1,b=p+2;s=oo(this,a,e,n,c,h,u,x,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Z1(i,e,t,n,s,r,a,o){let l;if(e.side===_n?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ys,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ao);return c<t.near||c>t.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qa),i.getVertexAttribute("position",l,eo),i.getVertexAttribute("position",c,to);const h=Z1(i,e,t,n,Qa,eo,to,Yu);if(h){const u=new F;_s.getBarycoord(Yu,Qa,eo,to,u),s&&(i.getVertexAttribute("uv",o,no),i.getVertexAttribute("uv",l,io),i.getVertexAttribute("uv",c,so),h.uv=new Te().addScaledVector(no,u.x).addScaledVector(io,u.y).addScaledVector(so,u.z)),r&&(i.getVertexAttribute("uv1",o,no),i.getVertexAttribute("uv1",l,io),i.getVertexAttribute("uv1",c,so),h.uv1=new Te().addScaledVector(no,u.x).addScaledVector(io,u.y).addScaledVector(so,u.z)),a&&(i.getVertexAttribute("normal",o,Wu),i.getVertexAttribute("normal",l,Xu),i.getVertexAttribute("normal",c,qu),h.normal=new F().addScaledVector(Wu,u.x).addScaledVector(Xu,u.y).addScaledVector(qu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};_s.getNormal(Qa,eo,to,f.normal),h.face=f,h.barycoord=u}return h}const Xr=new ct,Ku=new ct,Ju=new ct,Zu=new ct,qr=new ct,lo=new F,kl=new Ii,$u=new $e,zl=new nl;class $1 extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(s),e.ray.intersectsSphere(kl)!==!1&&($u.copy(s).invert(),zl.copy(e.ray).applyMatrix4($u),!(this.boundingBox!==null&&zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(qr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,qr),n.x=qr.x,n.y=qr.y,n.z=qr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$p?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ue("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Ku.fromBufferAttribute(s.attributes.skinIndex,e),Ju.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Xr.copy(t),t.set(0,0,0,0)):(Xr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Xr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Ju.getComponent(r);if(a!==0){const o=Ku.getComponent(r);Zu.copy(Xr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Zu,a)}}return t.isVector4&&(t.w=Xr.w),t.applyMatrix4(this.bindMatrixInverse)}}class Qd extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fa extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Nt,h=Nt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ju=new $e,j1=new $e;class Ah{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ue("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:j1;ju.multiplyMatrices(o,t[r]),ju.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ah(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fa(t,e,e,ii,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ue("Skeleton: No bone found with UUID:",r),a=new Qd),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ko extends Dn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const nr=new $e,Qu=new $e,co=[],ef=new hi,Q1=new $e,Yr=new Oe,Kr=new Ii;class Rh extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),ef.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(ef)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Kr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Qu.multiplyMatrices(n,nr),Yr.matrixWorld=Qu,Yr.raycast(e,co);for(let a=0,o=co.length;a<o;a++){const l=co[a];l.instanceId=r,l.object=this,t.push(l)}co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(s*this.count),s,this.count,_h,bn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Is=new Ii,em=new Te(.5,.5),ho=new F;class Ca{constructor(e=new Hi,t=new Hi,n=new Hi,s=new Hi,r=new Hi,a=new Hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],M=r[9],p=r[10],g=r[11],x=r[12],y=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,g-_,T-x).normalize(),s[1].setComponents(c+a,d+h,g+_,T+x).normalize(),s[2].setComponents(c+o,d+u,g+M,T+y).normalize(),s[3].setComponents(c-o,d-u,g-M,T-y).normalize(),n)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,d-f,g-p,T-b).normalize();else if(s[4].setComponents(c-l,d-f,g-p,T-b).normalize(),t===si)s[5].setComponents(c+l,d+f,g+p,T+b).normalize();else if(t===Aa)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);const t=em.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ho.x=s.normal.x>0?e.max.x:e.min.x,ho.y=s.normal.y>0?e.max.y:e.min.y,ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tf=new $e;class Ch{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ca),n[s].setFromProjectionMatrix(tf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ca),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Ch().copy(this)}}class e0 extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const zo=new F,Go=new F,nf=new $e,Jr=new nl,uo=new Ii,Gl=new F,sf=new F;class Ph extends Ot{constructor(e=new Mt,t=new e0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)zo.fromBufferAttribute(t,s-1),Go.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=zo.distanceTo(Go);e.setAttribute("lineDistance",new We(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;nf.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(nf);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=d,p=_-1;M<p;M+=c){const g=h.getX(M),x=h.getX(M+1),y=fo(this,e,Jr,l,g,x,M);y&&t.push(y)}if(this.isLineLoop){const M=h.getX(_-1),p=h.getX(d),g=fo(this,e,Jr,l,M,p,_-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let M=d,p=_-1;M<p;M+=c){const g=fo(this,e,Jr,l,M,M+1,M);g&&t.push(g)}if(this.isLineLoop){const M=fo(this,e,Jr,l,_-1,d,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fo(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(zo.fromBufferAttribute(o,s),Go.fromBufferAttribute(o,r),t.distanceSqToSegment(zo,Go,Gl,sf)>n)return;Gl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Gl);if(!(c<e.near||c>e.far))return{distance:c,point:sf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const rf=new F,af=new F;class tm extends Ph{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rf.fromBufferAttribute(t,s),af.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rf.distanceTo(af);e.setAttribute("lineDistance",new We(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nm extends Ph{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Lh extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const of=new $e,Wc=new nl,po=new Ii,mo=new F;class t0 extends Ot{constructor(e=new Mt,t=new Lh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;of.copy(s).invert(),Wc.copy(e.ray).applyMatrix4(of);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,M=d;_<M;_++){const p=c.getX(_);mo.fromBufferAttribute(u,p),lf(mo,p,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=f,M=d;_<M;_++)mo.fromBufferAttribute(u,_),lf(mo,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function lf(i,e,t,n,s,r,a){const o=Wc.distanceSqToPoint(i);if(o<t){const l=new F;Wc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class n0 extends Qt{constructor(e=[],t=Ss,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Oa extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rr extends Qt{constructor(e,t,n=Ai,s,r,a,o=Nt,l=Nt,c,h=es,u=1){if(h!==es&&h!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class i0 extends Rr{constructor(e,t=Ai,n=Ss,s,r,a=Nt,o=Nt,l,c=es){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class s0 extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pt extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function _(M,p,g,x,y,b,T,E,m,v,S){const w=b/m,R=T/v,P=b/2,N=T/2,I=E/2,k=m+1,H=v+1;let z=0,$=0;const D=new F;for(let W=0;W<H;W++){const te=W*R-N;for(let ne=0;ne<k;ne++){const fe=ne*w-P;D[M]=fe*x,D[p]=te*y,D[g]=I,c.push(D.x,D.y,D.z),D[M]=0,D[p]=0,D[g]=E>0?1:-1,h.push(D.x,D.y,D.z),u.push(ne/m),u.push(1-W/v),z+=1}}for(let W=0;W<v;W++)for(let te=0;te<m;te++){const ne=f+te+k*W,fe=f+te+k*(W+1),Z=f+(te+1)+k*(W+1),G=f+(te+1)+k*W;l.push(ne,fe,G),l.push(fe,Z,G),$+=6}o.addGroup(d,$,S),d+=$,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _r extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,h=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ct extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let _=0;const M=[],p=n/2;let g=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function x(){const b=new F,T=new F;let E=0;const m=(t-e)/n;for(let v=0;v<=r;v++){const S=[],w=v/r,R=w*(t-e)+e;for(let P=0;P<=s;P++){const N=P/s,I=N*l+o,k=Math.sin(I),H=Math.cos(I);T.x=R*k,T.y=-w*n+p,T.z=R*H,u.push(T.x,T.y,T.z),b.set(k,m,H).normalize(),f.push(b.x,b.y,b.z),d.push(N,1-w),S.push(_++)}M.push(S)}for(let v=0;v<s;v++)for(let S=0;S<r;S++){const w=M[S][v],R=M[S+1][v],P=M[S+1][v+1],N=M[S][v+1];(e>0||S!==0)&&(h.push(w,R,N),E+=3),(t>0||S!==r-1)&&(h.push(R,P,N),E+=3)}c.addGroup(g,E,0),g+=E}function y(b){const T=_,E=new Te,m=new F;let v=0;const S=b===!0?e:t,w=b===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),_++;const R=_;for(let P=0;P<=s;P++){const I=P/s*l+o,k=Math.cos(I),H=Math.sin(I);m.x=S*H,m.y=p*w,m.z=S*k,u.push(m.x,m.y,m.z),f.push(0,w,0),E.x=k*.5+.5,E.y=H*.5*w+.5,d.push(E.x,E.y),_++}for(let P=0;P<s;P++){const N=T+P,I=R+P;b===!0?h.push(I,I+1,N):h.push(I+1,I,N),v+=3}c.addGroup(g,v,b===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ts extends Ct{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ts(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class il extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new F,b=new F,T=new F;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],b),d(t[E+2],T),l(y,b,T,x)}function l(x,y,b,T){const E=T+1,m=[];for(let v=0;v<=E;v++){m[v]=[];const S=x.clone().lerp(b,v/E),w=y.clone().lerp(b,v/E),R=E-v;for(let P=0;P<=R;P++)P===0&&v===E?m[v][P]=S:m[v][P]=S.clone().lerp(w,P/R)}for(let v=0;v<E;v++)for(let S=0;S<2*(E-v)-1;S++){const w=Math.floor(S/2);S%2===0?(f(m[v][w+1]),f(m[v+1][w]),f(m[v][w])):(f(m[v][w+1]),f(m[v+1][w+1]),f(m[v+1][w]))}}function c(x){const y=new F;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(x),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){const x=new F;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const b=p(x)/2/Math.PI+.5,T=g(x)/Math.PI+.5;a.push(b,1-T)}_(),u()}function u(){for(let x=0;x<a.length;x+=6){const y=a[x+0],b=a[x+2],T=a[x+4],E=Math.max(y,b,T),m=Math.min(y,b,T);E>.9&&m<.1&&(y<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){const b=x*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function _(){const x=new F,y=new F,b=new F,T=new F,E=new Te,m=new Te,v=new Te;for(let S=0,w=0;S<r.length;S+=9,w+=6){x.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),E.set(a[w+0],a[w+1]),m.set(a[w+2],a[w+3]),v.set(a[w+4],a[w+5]),T.copy(x).add(y).add(b).divideScalar(3);const R=p(T);M(E,w+0,x,R),M(m,w+2,y,R),M(v,w+4,b,R)}}function M(x,y,b,T){T<0&&x.x===1&&(a[y]=x.x-1),b.x===0&&b.z===0&&(a[y]=T/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.vertices,e.indices,e.radius,e.detail)}}class Ih extends il{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ih(e.radius,e.detail)}}class is{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new $e;for(let d=0;d<=e;d++){const _=d/e;s[d]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class r0 extends is{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class im extends r0{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Nh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const cf=new F,hf=new F,Hl=new Nh,Vl=new Nh,Wl=new Nh;class sl extends is{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(hf.subVectors(s[0],s[1]).add(s[0]),c=hf);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(cf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cf),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),d),M=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);M<1e-4&&(M=1),_<1e-4&&(_=M),p<1e-4&&(p=M),Hl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,M,p),Vl.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,M,p),Wl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,M,p)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vl.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Hl.calc(l),Vl.calc(l),Wl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function uf(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function sm(i,e){const t=1-i;return t*t*e}function rm(i,e){return 2*(1-i)*i*e}function am(i,e){return i*i*e}function fa(i,e,t,n){return sm(i,e)+rm(i,t)+am(i,n)}function om(i,e){const t=1-i;return t*t*t*e}function lm(i,e){const t=1-i;return 3*t*t*i*e}function cm(i,e){return 3*(1-i)*i*i*e}function hm(i,e){return i*i*i*e}function da(i,e,t,n,s){return om(i,e)+lm(i,t)+cm(i,n)+hm(i,s)}class um extends is{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(e,s.x,r.x,a.x,o.x),da(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fm extends is{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(da(e,s.x,r.x,a.x,o.x),da(e,s.y,r.y,a.y,o.y),da(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dm extends is{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pm extends is{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mm extends is{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fa(e,s.x,r.x,a.x),fa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class a0 extends is{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(fa(e,s.x,r.x,a.x),fa(e,s.y,r.y,a.y),fa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gm extends is{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(uf(o,l.x,c.x,h.x,u.x),uf(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Te().fromArray(s))}return this}}var _m=Object.freeze({__proto__:null,ArcCurve:im,CatmullRomCurve3:sl,CubicBezierCurve:um,CubicBezierCurve3:fm,EllipseCurve:r0,LineCurve:dm,LineCurve3:pm,QuadraticBezierCurve:mm,QuadraticBezierCurve3:a0,SplineCurve:gm});class ps extends il{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ps(e.radius,e.detail)}}class Dh extends Mt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,f=new Te,d=new F,_=new F,M=new F;let p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(_)}for(let x=0;x<=t;x++){const y=n+x*h*s,b=Math.sin(y),T=Math.cos(y);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*b,u.y=e[E].y,u.z=e[E].x*T,a.push(u.x,u.y,u.z),f.x=x/t,f.y=E/(e.length-1),o.push(f.x,f.y);const m=l[3*E+0]*b,v=l[3*E+1],S=l[3*E+0]*T;c.push(m,v,S)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){const b=y+x*e.length,T=b,E=b+e.length,m=b+e.length+1,v=b+1;r.push(T,E,v),r.push(m,v,E)}this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dh(e.points,e.segments,e.phiStart,e.phiLength)}}class En extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],_=[],M=[],p=[];for(let g=0;g<h;g++){const x=g*f-a;for(let y=0;y<c;y++){const b=y*u-r;_.push(b,-x,0),M.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,b=x+c*(g+1),T=x+1+c*(g+1),E=x+1+c*g;d.push(y,b,E),d.push(b,T,E)}this.setIndex(d),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ws extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,f=new F,d=[],_=[],M=[],p=[];for(let g=0;g<=n;g++){const x=[],y=g/n,b=a+y*o,T=e*Math.cos(b),E=Math.sqrt(e*e-T*T);let m=0;g===0&&a===0?m=.5/t:g===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){const S=v/t,w=s+S*r;u.x=-E*Math.cos(w),u.y=T,u.z=E*Math.sin(w),_.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),p.push(S+m,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const y=h[g][x+1],b=h[g][x],T=h[g+1][x],E=h[g+1][x+1];(g!==0||a>0)&&d.push(y,b,E),(g!==n-1||l<Math.PI)&&d.push(b,T,E)}this.setIndex(d),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jn extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],f=new F,d=new F,_=new F;for(let M=0;M<=n;M++){const p=a+M/n*o;for(let g=0;g<=s;g++){const x=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),u.push(g/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){const g=(s+1)*M+p-1,x=(s+1)*(M-1)+p-1,y=(s+1)*(M-1)+p,b=(s+1)*M+p;l.push(g,x,b),l.push(x,y,b)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Ba extends Mt{constructor(e=new a0(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new Te;let h=new F;const u=[],f=[],d=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function M(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),x(),g()}function p(y){h=e.getPointAt(y/t,h);const b=a.normals[y],T=a.binormals[y];for(let E=0;E<=s;E++){const m=E/s*Math.PI*2,v=Math.sin(m),S=-Math.cos(m);l.x=S*b.x+v*T.x,l.y=S*b.y+v*T.y,l.z=S*b.z+v*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let b=1;b<=s;b++){const T=(s+1)*(y-1)+(b-1),E=(s+1)*y+(b-1),m=(s+1)*y+b,v=(s+1)*(y-1)+b;_.push(T,E,v),_.push(E,m,v)}}function x(){for(let y=0;y<=t;y++)for(let b=0;b<=s;b++)c.x=y/t,c.y=b/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ba(new _m[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Cr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(ff(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ff(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){const e={};for(let t=0;t<i.length;t++){const n=Cr(i[t]);for(const s in n)e[s]=n[s]}return e}function ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function o0(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const l0={clone:Cr,merge:dn};var xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ym extends Ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class St extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fn extends St{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ri('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Sm extends Kn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Re(16777215),this.specular=new Re(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bm extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=el,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wm extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=e1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Em extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Tm(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function df(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Am(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Ir{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Rm extends Ir{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wu:r=e,o=2*t-n;break;case Eu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wu:a=e,l=2*n-t;break;case Eu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),M=_*_,p=M*_,g=-f*p+2*f*M-f*_,x=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*_+1,y=(-1-d)*p+(1.5+d)*M+.5*_,b=d*p-d*M;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+x*a[c+T]+y*a[l+T]+b*a[u+T];return r}}class Cm extends Ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class Pm extends Ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Lm extends Ir{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const _=(n-t)/(s-t),M=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*_;return r}const f=o*2,d=e-1;for(let _=0;_!==o;++_){const M=a[c+_],p=a[l+_],g=d*f+_*2,x=u[g],y=u[g+1],b=e*f+_*2,T=h[b],E=h[b+1],m=Nm(n,t,x,T,s);r[_]=c0(m,M,y,E,p)}return r}}function c0(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Im(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Nm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=c0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=Im(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ui{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ms(t,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ms(e.times,Array),values:ms(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ia(e.settings)&&(n.settings={inTangents:ms(e.settings.inTangents,Array),outTangents:ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Lm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break;case Su:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ia(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ia(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&c1(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){const M=t[u+_];if(M!==t[f+_]||M!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function pf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Ea;class Nr extends ui{constructor(e,t,n){super(e,t,n)}}Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=wa;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class h0 extends ui{constructor(e,t,n,s){super(e,t,n,s)}}h0.prototype.ValueTypeName="color";class Pa extends ui{constructor(e,t,n,s){super(e,t,n,s)}}Pa.prototype.ValueTypeName="number";class Dm extends Ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}}class La extends ui{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dm(this.times,this.values,this.getValueSize(),e)}}La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;class Dr extends ui{constructor(e,t,n){super(e,t,n)}}Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=wa;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ho extends ui{constructor(e,t,n,s){super(e,t,n,s)}}Ho.prototype.ValueTypeName="vector";class Um{constructor(e="",t=-1,n=[],s=jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Om(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ui.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Tm(l);l=df(l,1,h),c=df(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Pa(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Fm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pa;case"vector":case"vector2":case"vector3":case"vector4":return Ho;case"color":return h0;case"quaternion":return La;case"bool":case"boolean":return Nr;case"string":return Dr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Om(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Fm(i.type);if(i.times===void 0){const n=[],s=[];Am(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ia(i.settings)&&(t.settings={inTangents:ms(i.settings.inTangents,Float32Array),outTangents:ms(i.settings.outTangents,Float32Array)}),t}const qi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(gf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!gf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gf(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Bm{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const km=new Bm;class Ur{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bi={};class zm extends Error{constructor(e,t){super(e),this.response=t}}class u0 extends Ur{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=qi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Bi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0;let M=0;const p=new ReadableStream({start(g){x();function x(){u.read().then(({done:y,value:b})=>{if(y)g.close();else{M+=b.byteLength;const T=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:d});for(let E=0,m=h.length;E<m;E++){const v=h[E];v.onProgress&&v.onProgress(T)}g.enqueue(b),x()}},y=>{g.error(y)})}}});return new Response(p)}else throw new zm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(_=>d.decode(_))}}}).then(c=>{qi.add(`file:${e}`,c);const h=Bi[e];delete Bi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=Bi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Bi[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ir=new WeakMap;class Gm extends Ur{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=qi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ir.get(a);u===void 0&&(u=[],ir.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Ra("img");function l(){h(),t&&t(this);const u=ir.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}ir.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),qi.remove(`image:${e}`);const f=ir.get(this)||[];for(let d=0;d<f.length;d++){const _=f[d];_.onError&&_.onError(u)}ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class f0 extends Ur{constructor(e){super(e)}load(e,t,n,s){const r=new Qt,a=new Gm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class rl extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class d0 extends rl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Xl=new $e,_f=new F,vf=new F;class Uh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Aa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const go=new F,_o=new ci,pi=new F;let p0=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(go,_o,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(go,_o,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}};const cs=new F,xf=new Te,Mf=new Te;class cn extends p0{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,xf,Mf),t.subVectors(Mf,xf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Hm extends Uh{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class m0 extends rl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Vm extends Uh{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class Fh extends rl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Vm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Oh extends p0{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Wm extends Uh{constructor(){super(new Oh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bh extends rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Wm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class pa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const ql=new WeakMap;class Xm extends Ur{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ue("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ue("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=qi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{ql.has(a)===!0?(s&&s(ql.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return qi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ql.set(l,c),qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});qi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const sr=-90,rr=1;class kh extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(sr,rr,e,t);s.layers=this.layers,this.add(s);const r=new cn(sr,rr,e,t);r.layers=this.layers,this.add(r);const a=new cn(sr,rr,e,t);a.layers=this.layers,this.add(a);const o=new cn(sr,rr,e,t);o.layers=this.layers,this.add(o);const l=new cn(sr,rr,e,t);l.layers=this.layers,this.add(l);const c=new cn(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class qm extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const zh="\\[\\]\\.:\\/",Ym=new RegExp("["+zh+"]","g"),Gh="[^"+zh+"]",Km="[^"+zh.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Zm=/(WCOD+)?/.source.replace("WCOD",Km),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Qm=new RegExp("^"+Jm+Zm+$m+jm+"$"),e3=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"];class t3{constructor(e,t,n){const s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class xt{constructor(e,t,n){this.path=t,this.parsedPath=n||xt.parseTrackName(t),this.node=xt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new xt.Composite(e,t,n):new xt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){const t=Qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);e3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=xt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(t.objectIndex)||vo.includes(s)||vo.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}xt.Composite=t3;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function yf(i,e,t,n){const s=n3(n);switch(t){case Bd:return i*e;case _h:return i*e/s.components*s.byteLength;case vh:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case xh:return i*e*2/s.components*s.byteLength;case kd:return i*e*3/s.components*s.byteLength;case ii:return i*e*4/s.components*s.byteLength;case Mh:return i*e*4/s.components*s.byteLength;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:case gc:return Math.max(i,16)*Math.max(e,8)/4;case dc:case mc:return Math.max(i,8)*Math.max(e,8)/2;case _c:case vc:case Mc:case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xc:case Do:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oc:case Bc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uo:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n3(i){switch(i){case Sn:case Dd:return{byteLength:1,components:1};case ba:case Ud:case li:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case Ai:case ph:case bn:return{byteLength:4,components:1};case Fd:case Od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dh}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function g0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function i3(i){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){const u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let _=1;_<f.length;_++){const M=f[d],p=f[_];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++d,f[d]=p)}f.length=d+1;for(let _=0,M=f.length;_<M;_++){const p=f[_];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var s3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r3=`#ifdef USE_ALPHAHASH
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
#endif`,a3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h3=`#ifdef USE_AOMAP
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
#endif`,u3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f3=`#ifdef USE_BATCHING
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
#endif`,d3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_3=`#ifdef USE_IRIDESCENCE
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
#endif`,v3=`#ifdef USE_BUMPMAP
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
#endif`,x3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A3=`#define PI 3.141592653589793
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
} // validated`,R3=`vec3 transformedNormal = objectNormal;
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
#endif`,C3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N3="gl_FragColor = linearToOutputTexel( gl_FragColor );",D3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U3=`#ifdef USE_ENVMAP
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
#endif`,F3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O3=`#ifdef USE_ENVMAP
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
#endif`,B3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k3=`#ifdef USE_ENVMAP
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
#endif`,z3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W3=`#ifdef USE_GRADIENTMAP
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
}`,X3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J3=`#ifdef USE_ANISOTROPY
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
#endif`,Z3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e2=`PhysicalMaterial material;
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
#endif`,t2=`uniform sampler2D dfgLUT;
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
}`,n2=`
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
#endif`,i2=`#if defined( RE_IndirectDiffuse )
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
#endif`,s2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,a2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d2=`#if defined( USE_POINTS_UV )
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
#endif`,p2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_2=`#if defined( USE_MORPHCOLORS )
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
#endif`,v2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x2=`#ifdef USE_MORPHTARGETS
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
#endif`,M2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T2=`#ifdef USE_NORMALMAP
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
#endif`,A2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H2=`float getShadowMask() {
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
}`,V2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W2=`#ifdef USE_SKINNING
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
#endif`,X2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q2=`#ifdef USE_SKINNING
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
#endif`,Y2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$2=`#ifdef USE_TRANSMISSION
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
#endif`,j2=`#ifdef USE_TRANSMISSION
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
#endif`,Q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform float backgroundBlurriness;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:s3,alphahash_pars_fragment:r3,alphamap_fragment:a3,alphamap_pars_fragment:o3,alphatest_fragment:l3,alphatest_pars_fragment:c3,aomap_fragment:h3,aomap_pars_fragment:u3,batching_pars_vertex:f3,batching_vertex:d3,begin_vertex:p3,beginnormal_vertex:m3,bsdfs:g3,iridescence_fragment:_3,bumpmap_pars_fragment:v3,clipping_planes_fragment:x3,clipping_planes_pars_fragment:M3,clipping_planes_pars_vertex:y3,clipping_planes_vertex:S3,color_fragment:b3,color_pars_fragment:w3,color_pars_vertex:E3,color_vertex:T3,common:A3,defaultnormal_vertex:R3,displacementmap_pars_vertex:C3,displacementmap_vertex:P3,emissivemap_fragment:L3,emissivemap_pars_fragment:I3,colorspace_fragment:N3,colorspace_pars_fragment:D3,envmap_fragment:U3,envmap_common_pars_fragment:F3,envmap_pars_fragment:O3,envmap_pars_vertex:B3,envmap_physical_pars_fragment:J3,envmap_vertex:k3,fog_vertex:z3,fog_pars_vertex:G3,fog_fragment:H3,fog_pars_fragment:V3,gradientmap_pars_fragment:W3,lightmap_pars_fragment:X3,lights_lambert_fragment:q3,lights_lambert_pars_fragment:Y3,lights_pars_begin:K3,lights_toon_fragment:Z3,lights_toon_pars_fragment:$3,lights_phong_fragment:j3,lights_phong_pars_fragment:Q3,lights_physical_fragment:e2,lights_physical_pars_fragment:t2,lights_fragment_begin:n2,lights_fragment_maps:i2,lights_fragment_end:s2,lightprobes_pars_fragment:r2,logdepthbuf_fragment:a2,logdepthbuf_pars_fragment:o2,logdepthbuf_pars_vertex:l2,logdepthbuf_vertex:c2,map_fragment:h2,map_pars_fragment:u2,map_particle_fragment:f2,map_particle_pars_fragment:d2,metalnessmap_fragment:p2,metalnessmap_pars_fragment:m2,morphinstance_vertex:g2,morphcolor_vertex:_2,morphnormal_vertex:v2,morphtarget_pars_vertex:x2,morphtarget_vertex:M2,normal_fragment_begin:y2,normal_fragment_maps:S2,normal_pars_fragment:b2,normal_pars_vertex:w2,normal_vertex:E2,normalmap_pars_fragment:T2,clearcoat_normal_fragment_begin:A2,clearcoat_normal_fragment_maps:R2,clearcoat_pars_fragment:C2,iridescence_pars_fragment:P2,opaque_fragment:L2,packing:I2,premultiplied_alpha_fragment:N2,project_vertex:D2,dithering_fragment:U2,dithering_pars_fragment:F2,roughnessmap_fragment:O2,roughnessmap_pars_fragment:B2,shadowmap_pars_fragment:k2,shadowmap_pars_vertex:z2,shadowmap_vertex:G2,shadowmask_pars_fragment:H2,skinbase_vertex:V2,skinning_pars_vertex:W2,skinning_vertex:X2,skinnormal_vertex:q2,specularmap_fragment:Y2,specularmap_pars_fragment:K2,tonemapping_fragment:J2,tonemapping_pars_fragment:Z2,transmission_fragment:$2,transmission_pars_fragment:j2,uv_pars_fragment:Q2,uv_pars_vertex:eg,uv_vertex:tg,worldpos_vertex:ng,background_vert:ig,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:ag,cube_vert:og,cube_frag:lg,depth_vert:cg,depth_frag:hg,distance_vert:ug,distance_frag:fg,equirect_vert:dg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:_g,meshbasic_frag:vg,meshlambert_vert:xg,meshlambert_frag:Mg,meshmatcap_vert:yg,meshmatcap_frag:Sg,meshnormal_vert:bg,meshnormal_frag:wg,meshphong_vert:Eg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Pg,points_vert:Lg,points_frag:Ig,shadow_vert:Ng,shadow_frag:Dg,sprite_vert:Ug,sprite_frag:Fg};class Hh extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new n0(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pt(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:mr});r.uniforms.tEquirect.value=t;const a=new Oe(s,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=jt),new kh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class _0{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new kh(1,10,null),this._boxMesh=new Oe(new Pt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ss||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Vo(i,e,t){return new Hh(i,{minFilter:Ti,generateMipmaps:e,type:li,colorSpace:Un,depthBuffer:t})}function Fr(i,e,t){return new Ci({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:_n,blending:mr,depthTest:!1,depthWrite:!1})}function Sf(i){return Fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(i){return Fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Og=256,wf=256,Bg=512;class kg{constructor(e){this._cubeMapGenerator=new _0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bo(6/r),16),Og),o=Math.min(2*a,wf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=jt);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=zg());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Ss||e.mapping===ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Bo(s),wf),Bg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function zg(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const we={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Mi={basic:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:dn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:dn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:dn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Re(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:dn([we.points,we.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:dn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:dn([we.common,we.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:dn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:dn([we.sprite,we.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:dn([we.common,we.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:dn([we.lights,we.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Mi.physical={uniforms:dn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const xo={r:0,b:0,g:0},Gg=new $e,v0=new Je;v0.set(-1,0,0,0,1,0,0,0,1);function Hg(i,e,t,n,s,r){const a=new Re(0);let o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,_=null;function M(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){const m=E.mapping;(m===Ss||m===ks||m===ca||m===wo)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(T):E=e.get(E)}return E}function p(T){const E=T.background;let m=d.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(T,m));const v=T.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==v){const S=E.image;if(!(S&&(E.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;_===null&&(_=new kg(i)),m.renderTarget=_.fromTexture(E,v,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function g(T){let E=!1;const m=M(T);m===null?y(a,o):m&&m.isColor&&(y(m,1),E=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,E){const m=M(E);m&&m.isCubeTexture?(c===void 0&&(c=new Oe(new Pt(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Cr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(v0),c.material.toneMapped=ot.getTransfer(m.colorSpace)!==vt,(h!==m||u!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Oe(new En(2,2),new Ci({name:"BackgroundMaterial",uniforms:Cr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ot.getTransfer(m.colorSpace)!==vt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,E){T.getRGB(xo,o0(i)),t.buffers.color.setClear(xo.r,xo.g,xo.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:g,addToRenderList:x,dispose:b}}function Vg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(R,P,N,I,k){let H=!1;const z=u(R,I,N,P);r!==z&&(r=z,c(r.object)),H=d(R,I,N,k),H&&_(R,I,N,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(R,P,N,I),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,P,N,I){const k=I.wireframe===!0;let H=n[P.id];H===void 0&&(H={},n[P.id]=H);const z=R.isInstancedMesh===!0?R.id:0;let $=H[z];$===void 0&&($={},H[z]=$);let D=$[N.id];D===void 0&&(D={},$[N.id]=D);let W=D[k];return W===void 0&&(W=f(l()),D[k]=W),W}function f(R){const P=[],N=[],I=[];for(let k=0;k<t;k++)P[k]=0,N[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:I,object:R,attributes:{},index:null}}function d(R,P,N,I){const k=r.attributes,H=P.attributes;let z=0;const $=N.getAttributes();for(const D in $)if($[D].location>=0){const te=k[D];let ne=H[D];if(ne===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(ne=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(ne=R.instanceColor)),te===void 0||te.attribute!==ne||ne&&te.data!==ne.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function _(R,P,N,I){const k={},H=P.attributes;let z=0;const $=N.getAttributes();for(const D in $)if($[D].location>=0){let te=H[D];te===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));const ne={};ne.attribute=te,te&&te.data&&(ne.data=te.data),k[D]=ne,z++}r.attributes=k,r.attributesNum=z,r.index=I}function M(){const R=r.newAttributes;for(let P=0,N=R.length;P<N;P++)R[P]=0}function p(R){g(R,0)}function g(R,P){const N=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;N[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),k[R]!==P&&(i.vertexAttribDivisor(R,P),k[R]=P)}function x(){const R=r.newAttributes,P=r.enabledAttributes;for(let N=0,I=P.length;N<I;N++)P[N]!==R[N]&&(i.disableVertexAttribArray(N),P[N]=0)}function y(R,P,N,I,k,H,z){z===!0?i.vertexAttribIPointer(R,P,N,k,H):i.vertexAttribPointer(R,P,N,I,k,H)}function b(R,P,N,I){M();const k=I.attributes,H=N.getAttributes(),z=P.defaultAttributeValues;for(const $ in H){const D=H[$];if(D.location>=0){let W=k[$];if(W===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){const te=W.normalized,ne=W.itemSize,fe=e.get(W);if(fe===void 0)continue;const Z=fe.buffer,G=fe.type,K=fe.bytesPerElement,ae=G===i.INT||G===i.UNSIGNED_INT||W.gpuType===ph;if(W.isInterleavedBufferAttribute){const re=W.data,Ae=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Ie=W.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let xe=0;xe<D.locationSize;xe++)g(D.location+xe,re.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let xe=0;xe<D.locationSize;xe++)p(D.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let xe=0;xe<D.locationSize;xe++)y(D.location+xe,ne/D.locationSize,G,te,Ae*K,(Ie+ne/D.locationSize*xe)*K,ae)}else{if(W.isInstancedBufferAttribute){for(let re=0;re<D.locationSize;re++)g(D.location+re,W.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let re=0;re<D.locationSize;re++)p(D.location+re);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let re=0;re<D.locationSize;re++)y(D.location+re,ne/D.locationSize,G,te,ne*K,ne/D.locationSize*re*K,ae)}}else if(z!==void 0){const te=z[$];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(D.location,te);break;case 3:i.vertexAttrib3fv(D.location,te);break;case 4:i.vertexAttrib4fv(D.location,te);break;default:i.vertexAttrib1fv(D.location,te)}}}}x()}function T(){S();for(const R in n){const P=n[R];for(const N in P){const I=P[N];for(const k in I){const H=I[k];for(const z in H)h(H[z].object),delete H[z];delete I[k]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;const P=n[R.id];for(const N in P){const I=P[N];for(const k in I){const H=I[k];for(const z in H)h(H[z].object),delete H[z];delete I[k]}}delete n[R.id]}function m(R){for(const P in n){const N=n[P];for(const I in N){const k=N[I];if(k[R.id]===void 0)continue;const H=k[R.id];for(const z in H)h(H[z].object),delete H[z];delete k[R.id]}}}function v(R){for(const P in n){const N=n[P],I=R.isInstancedMesh===!0?R.id:0,k=N[I];if(k!==void 0){for(const H in k){const z=k[H];for(const $ in z)h(z[$].object),delete z[$];delete k[H]}delete N[I],Object.keys(N).length===0&&delete n[P]}}}function S(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:p,disableUnusedAttributes:x}}function Wg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==ii&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const v=m===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Sn&&m!==bn&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,maxSamples:T,samples:E}}function qg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Hi,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const _=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{const x=r?0:n,y=x*4;let b=g.clippingState||null;l.value=b,b=h(_,f,y,d);for(let T=0;T!==y;++T)b[T]=t[T];g.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,_){const M=u!==null?u.length:0;let p=null;if(M!==0){if(p=l.value,_!==!0||p===null){const g=d+M*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,b=d;y!==M;++y,b+=4)a.copy(u[y]).applyMatrix4(x,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}const Ef=256,Yg=3,Kg=20,x0=256,M0=16,Jg=3,Zg=new F,$g=new Re;class Wo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Zg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor($g));const p=new kh(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,Bo(e))}_fromTexture(e,t){e.mapping===Ss||e.mapping===ks?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Vo(e,!1,!1),n=Math.log2(e)-Yg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jg(),this._integrationMaterial=Qg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/M0);for(let a=0;a<=n;a++){const o=Wo.lodToRoughness(a,n);if(a>n-Jg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(x0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=e4());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function jg(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x0}u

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
	`)}function Qg(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M0}},`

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
	`)}function e4(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kg}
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
	`)}function t4(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===ca||d===wo)if(e.has(f)){const _=e.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new Hh(_.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,_=d===ca||d===wo,M=d===Ss||d===ks;if(_||M){let p=t.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Wo(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const x=f.image;return _&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new Wo(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===ca?f.mapping=Ss:d===wo&&(f.mapping=ks),f}function l(f){let d=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&d++;return d===_}function c(f){const d=f.target;d.removeEventListener("dispose",c);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function n4(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function i4(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(_){const M=_.attributes;for(const p in M)e.update(M[p],i.ARRAY_BUFFER)}function u(_){const M=_.index,p=_.attributes.position;let g=0;if(p===void 0)return;const x=M!==null?M.count:p.count-1,y=p.count>=65535?jd:$d,b=new y(Math.ceil(x/3)*6,1),T=b.array;if(M!==null){const m=M.array;g=M.version;for(let v=0,S=0;v<x;v+=3){const w=m[v+0],R=m[v+1],P=m[v+2];T[S++]=w,T[S++]=R,T[S++]=R,T[S++]=P,T[S++]=P,T[S++]=w}}else{g=p.version;for(let m=0,v=0;m<x;m+=3){const S=m+0,w=m+1,R=m+2;T[v++]=S,T[v++]=w,T[v++]=w,T[v++]=R,T[v++]=R,T[v++]=S}}b.version=g;const E=r.get(_);E&&e.remove(E),r.set(_,b)}function f(_){const M=r.get(_);if(M){const p=_.index;p!==null&&M.version<p.version&&u(_)}else u(_);return r.get(_)}function d(){for(const _ in s){const M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function s4(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let M=0;for(let p=0;p<d;p++)M+=f[p];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function r4(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function a4(i,e,t){const n=new WeakMap,s=new ct;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let b=0;_===!0&&(b=1),M===!0&&(b=2),p===!0&&(b=3);let T=o.attributes.position.count*b,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const m=new Float32Array(T*E*4*u),v=new Yd(m,T,E,u);v.type=bn,v.needsUpdate=!0;const S=b*4;for(let R=0;R<u;R++){const P=g[R],N=x[R],I=y[R],k=T*E*4*R;for(let H=0;H<P.count;H++){const z=H*S;_===!0&&(s.fromBufferAttribute(P,H),m[k+z+0]=s.x,m[k+z+1]=s.y,m[k+z+2]=s.z,m[k+z+3]=0),M===!0&&(s.fromBufferAttribute(N,H),m[k+z+4]=s.x,m[k+z+5]=s.y,m[k+z+6]=s.z,m[k+z+7]=0),p===!0&&(s.fromBufferAttribute(I,H),m[k+z+8]=s.x,m[k+z+9]=s.y,m[k+z+10]=s.z,m[k+z+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Te(T,E)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function o4(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const l4={[Ed]:"LINEAR_TONE_MAPPING",[Td]:"REINHARD_TONE_MAPPING",[Ad]:"CINEON_TONE_MAPPING",[Rd]:"ACES_FILMIC_TONE_MAPPING",[Pd]:"AGX_TONE_MAPPING",[Ld]:"NEUTRAL_TONE_MAPPING",[Cd]:"CUSTOM_TONE_MAPPING"};function c4(i,e,t,n,s,r){const a=new Yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Mt;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));const u=new ym({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Oe(h,u),d=new Oh(-1,1,1,-1,0,1);let _=null,M=null,p=!1,g,x=null,y=[],b=!1,T=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let v=0;v<y.length;v++){const S=y[v];S.setSize&&S.setSize(E,m)}},this.setEffects=function(E){y=E,b=y.length>0&&y[0].isRenderPass===!0;const m=a.width,v=a.height;y.length>0&&o===null&&(o=new Yn(m,v,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(m,v,{type:li,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(w=>w.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Rr(m,v),r===!0&&(c.format=Vi,c.type=Tr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let w=0;w<y.length;w++){const R=y[w];R.setSize&&R.setSize(m,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,m){if(p||E.toneMapping===Zi&&y.length===0)return!1;if(x=m,m!==null){const v=m.width,S=m.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Zi,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=g,p=!0;const m=performance.now(),v=(m-T)/1e3;T=m;let S=a,w=o;for(let R=0;R<y.length;R++){const P=y[R];P.enabled!==!1&&(P.render(E,w,S,v),P.needsSwap!==!1&&(S=w,w=w===o?l:o))}if(_!==E.outputColorSpace||M!==E.toneMapping){_=E.outputColorSpace,M=E.toneMapping,u.defines={},ot.getTransfer(_)===vt&&(u.defines.SRGB_TRANSFER="");const R=l4[M];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=S.texture,E.setRenderTarget(x),E.render(f,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const y0=new Qt,S0=new Rr(1,1),b0=new i0(1),w0=new Yd,E0=new N1,T0=new n0,Tf=[],Af=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function Or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function al(i,e){let t=Af[e];t===void 0&&(t=new Int32Array(e),Af[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function h4(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function u4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function f4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function d4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function p4(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Pf.set(n),i.uniformMatrix2fv(this.addr,!1,Pf),tn(t,n)}}function m4(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),tn(t,n)}}function g4(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Rf.set(n),i.uniformMatrix4fv(this.addr,!1,Rf),tn(t,n)}}function _4(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function x4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function M4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function y4(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function b4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function w4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function ol(i){return i.version===0&&(i.compareFunction=Vd,i.needsUpdate=!0),i}function E4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ol(S0):r=y0,t.setTexture2D(e||r,s)}function T4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||E0,s)}function A4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ol(b0):r=T0,t.setTextureCube(e||r,s)}function R4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||w0,s)}function C4(i){switch(i){case 5126:return h4;case 35664:return u4;case 35665:return f4;case 35666:return d4;case 35674:return p4;case 35675:return m4;case 35676:return g4;case 5124:case 35670:return _4;case 35667:case 35671:return v4;case 35668:case 35672:return x4;case 35669:case 35673:return M4;case 5125:return y4;case 36294:return S4;case 36295:return b4;case 36296:return w4;case 35678:case 36198:case 36298:case 36306:case 35682:return E4;case 35679:case 36299:case 36307:return T4;case 35680:case 36300:case 36308:case 36293:return A4;case 36289:case 36303:case 36311:case 36292:return R4}}function P4(i,e){i.uniform1fv(this.addr,e)}function L4(i,e){const t=Or(e,this.size,2);i.uniform2fv(this.addr,t)}function I4(i,e){const t=Or(e,this.size,3);i.uniform3fv(this.addr,t)}function N4(i,e){const t=Or(e,this.size,4);i.uniform4fv(this.addr,t)}function D4(i,e){const t=Or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function U4(i,e){const t=Or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F4(i,e){const t=Or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function O4(i,e){i.uniform1iv(this.addr,e)}function B4(i,e){i.uniform2iv(this.addr,e)}function k4(i,e){i.uniform3iv(this.addr,e)}function z4(i,e){i.uniform4iv(this.addr,e)}function G4(i,e){i.uniform1uiv(this.addr,e)}function H4(i,e){i.uniform2uiv(this.addr,e)}function V4(i,e){i.uniform3uiv(this.addr,e)}function W4(i,e){i.uniform4uiv(this.addr,e)}function X4(i,e,t){const n=this.cache,s=e.length,r=al(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ol(S0):a=y0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function q4(i,e,t){const n=this.cache,s=e.length,r=al(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||E0,r[a])}function Y4(i,e,t){const n=this.cache,s=e.length,r=al(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ol(b0):a=T0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function K4(i,e,t){const n=this.cache,s=e.length,r=al(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||w0,r[a])}function J4(i){switch(i){case 5126:return P4;case 35664:return L4;case 35665:return I4;case 35666:return N4;case 35674:return D4;case 35675:return U4;case 35676:return F4;case 5124:case 35670:return O4;case 35667:case 35671:return B4;case 35668:case 35672:return k4;case 35669:case 35673:return z4;case 5125:return G4;case 36294:return H4;case 36295:return V4;case 36296:return W4;case 35678:case 36198:case 36298:case 36306:case 35682:return X4;case 35679:case 36299:case 36307:return q4;case 35680:case 36300:case 36308:case 36293:return Y4;case 36289:case 36303:case 36311:case 36292:return K4}}class Z4{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C4(t.type)}}class $4{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J4(t.type)}}class j4{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Yl=/(\w+)(\])?(\[|\.)?/g;function Lf(i,e){i.seq.push(e),i.map[e.id]=e}function Q4(i,e,t){const n=i.name,s=n.length;for(Yl.lastIndex=0;;){const r=Yl.exec(n),a=Yl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lf(t,c===void 0?new Z4(o,i,e):new $4(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new j4(o),Lf(t,u)),t=u}}}class Po{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Q4(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function If(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const e5=37297;let t5=0;function n5(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Nf=new Je;function i5(i){ot._getMatrix(Nf,ot.workingColorSpace,i);const e=`mat3( ${Nf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Fo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Df(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n5(i.getShaderSource(e),o)}else return r}function s5(i,e){const t=i5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const r5={[Ed]:"Linear",[Td]:"Reinhard",[Ad]:"Cineon",[Rd]:"ACESFilmic",[Pd]:"AgX",[Ld]:"Neutral",[Cd]:"Custom"};function a5(i,e){const t=r5[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Mo=new F;function o5(){ot.getLuminanceCoefficients(Mo);const i=Mo.x.toFixed(4),e=Mo.y.toFixed(4),t=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function c5(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function h5(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sa(i){return i!==""}function Uf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ff(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u5=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(u5,f5)}function f5(i,e){const t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}const d5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(i){return i.replace(d5,p5)}function p5(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const m5={[oa]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function g5(i){return m5[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _5={[ks]:"ENVMAP_MODE_REFRACTION"};function v5(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_5[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const x5={[el]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function M5(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x5[i.combine]||"ENVMAP_BLENDING_NONE"}function y5(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=g5(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v5(t),u=M5(t),f=l5(t),d=c5(r),_=s.createProgram();let M,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sa).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(M=[Bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?a5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,s5("linearToOutputTexel",t.outputColorSpace),o5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),a=Xc(a),a=Uf(a,t),a=Ff(a,t),o=Xc(o),o=Uf(o,t),o=Ff(o,t),a=Of(a),o=Of(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+M+a,y=g+p+o,b=If(s,s.VERTEX_SHADER,x),T=If(s,s.FRAGMENT_SHADER,y);s.attachShader(_,b),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(w){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(T)||"",I=R.trim(),k=P.trim(),H=N.trim();let z=!0,$=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,T);else{const D=Df(s,b,"vertex"),W=Df(s,T,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+D+`
`+W)}else I!==""?Ue("WebGLProgram: Program Info Log:",I):(k===""||H==="")&&($=!1);$&&(w.diagnostics={runnable:z,programLog:I,vertexShader:{log:k,prefix:M},fragmentShader:{log:H,prefix:p}})}s.deleteShader(b),s.deleteShader(T),m=new Po(s,_),v=h5(s,_)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,e5)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t5++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}let S5=0;class b5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new w5(e),t.set(e,n)),n}}class w5{constructor(e){this.id=S5++,this.code=e,this.usedTimes=0}}function E5(i){return i===zs||i===Do||i===Uo}function T5(i,e,t,n,s,r){const a=new Kd,o=new b5,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,v,S,w,R,P){const N=w.fog,I=R.geometry,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||k,H),$=f[m.type];let D=n.precision;m.precision!==null&&(D=n.getMaxPrecision(m.precision),D!==m.precision&&Ue("WebGLProgram.getParameters:",m.precision,"not supported, using",D,"instead."));const W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,te=W!==void 0?W.length:0;let ne=0;I.morphAttributes.position!==void 0&&(ne=1),I.morphAttributes.normal!==void 0&&(ne=2),I.morphAttributes.color!==void 0&&(ne=3);let fe,Z,G,K;if($){const be=Mi[$];fe=be.vertexShader,Z=be.fragmentShader}else{fe=m.vertexShader,Z=m.fragmentShader;const be=o.getVertexShaderStage(m),tt=o.getFragmentShaderStage(m);o.update(m,be,tt),G=be.id,K=tt.id}const ae=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Ae=R.isInstancedMesh===!0,Ie=R.isBatchedMesh===!0,xe=!!m.map,Be=!!m.matcap,Xe=!!z,qe=Xe&&z.isPMREMTexture===!0,bt=!!m.aoMap,gt=!!m.lightMap,Ut=!!m.bumpMap&&m.wireframe===!1,at=!!m.normalMap,kt=!!m.displacementMap,Ht=!!m.emissiveMap,Tn=!!m.metalnessMap,On=!!m.roughnessMap,Bn=m.anisotropy>0,V=m.clearcoat>0,kn=m.diffuseRoughness>0,Lt=m.dispersion>0,It=m.retroreflectivity>0,me=m.iridescence>0,Kt=m.sheen>0,ze=m.transmission>0,Ke=Bn&&!!m.anisotropyMap,U=V&&!!m.clearcoatMap,C=V&&!!m.clearcoatNormalMap,X=V&&!!m.clearcoatRoughnessMap,oe=kn&&!!m.diffuseRoughnessMap,ie=me&&!!m.iridescenceMap,de=me&&!!m.iridescenceThicknessMap,ge=Kt&&!!m.sheenColorMap,Q=Kt&&!!m.sheenRoughnessMap,ee=!!m.specularMap,pe=!!m.specularColorMap,Ce=!!m.specularIntensityMap,O=ze&&!!m.transmissionMap,j=ze&&!!m.thicknessMap,le=!!m.gradientMap,ue=!!m.alphaMap,Me=m.alphaTest>0,Se=!!m.alphaHash,Ge=!!m.extensions;let ce=Zi;m.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ce=i.toneMapping);const je=qe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,De={shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:fe,fragmentShader:Z,defines:m.defines,customVertexShaderID:G,customFragmentShaderID:K,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:D,batching:Ie,batchingColor:Ie&&R._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&R.instanceColor!==null,instancingMorph:Ae&&R.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:xe,matcap:Be,envMap:Xe,envMapMode:Xe&&z.mapping,envMapPMREM:qe,envMapMaxLod:qe?je.length-1:null,envMapSize:qe?je[0].width:null,aoMap:bt,lightMap:gt,bumpMap:Ut,normalMap:at,displacementMap:kt,emissiveMap:Ht,normalMapObjectSpace:at&&m.normalMapType===t1,normalMapTangentSpace:at&&m.normalMapType===Ta,packedNormalMap:at&&m.normalMapType===Ta&&E5(m.normalMap.format),metalnessMap:Tn,roughnessMap:On,anisotropy:Bn,anisotropyMap:Ke,clearcoat:V,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:X,diffuseRoughness:kn,diffuseRoughnessMap:oe,dispersion:Lt,retroreflection:It,iridescence:me,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:Kt,sheenColorMap:ge,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:pe,specularIntensityMap:Ce,transmission:ze,transmissionMap:O,thicknessMap:j,gradientMap:le,opaque:m.transparent===!1&&m.blending===la&&m.alphaToCoverage===!1,alphaMap:ue,alphaTest:Me,alphaHash:Se,combine:m.combine,mapUv:xe&&d(m.map.channel),aoMapUv:bt&&d(m.aoMap.channel),lightMapUv:gt&&d(m.lightMap.channel),bumpMapUv:Ut&&d(m.bumpMap.channel),normalMapUv:at&&d(m.normalMap.channel),displacementMapUv:kt&&d(m.displacementMap.channel),emissiveMapUv:Ht&&d(m.emissiveMap.channel),metalnessMapUv:Tn&&d(m.metalnessMap.channel),roughnessMapUv:On&&d(m.roughnessMap.channel),anisotropyMapUv:Ke&&d(m.anisotropyMap.channel),clearcoatMapUv:U&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(m.sheenRoughnessMap.channel),specularMapUv:ee&&d(m.specularMap.channel),specularColorMapUv:pe&&d(m.specularColorMap.channel),specularIntensityMapUv:Ce&&d(m.specularIntensityMap.channel),transmissionMapUv:O&&d(m.transmissionMap.channel),thicknessMapUv:j&&d(m.thicknessMap.channel),alphaMapUv:ue&&d(m.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(at||Bn),vertexNormals:!!I.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(xe||ue),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||I.attributes.normal===void 0&&at===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ne,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:xe&&m.map.isVideoTexture===!0&&ot.getTransfer(m.map.colorSpace)===vt,decodeVideoTextureEmissive:Ht&&m.emissiveMap.isVideoTexture===!0&&ot.getTransfer(m.emissiveMap.colorSpace)===vt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===mn,flipSided:m.side===_n,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ge&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&m.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function M(m){const v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(const S in m.defines)v.push(S),v.push(m.defines[S]);return m.isRawShaderMaterial===!1&&(p(v,m),g(v,m)),v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function g(m,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function x(m){const v=f[m.type];let S;if(v){const w=Mi[v];S=l0.clone(w.uniforms)}else S=m.uniforms;return S}function y(m,v){let S=h.get(v);return S!==void 0?++S.usedTimes:(S=new y5(i,v,m,s),c.push(S),h.set(v,S)),S}function b(m){if(--m.usedTimes===0){const v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:E}}function A5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function R5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,M,p,g){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:g},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=_,x.materialVariant=a(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=p,x.group=g),e++,x}function l(f,d,_,M,p,g,x){x.reversedDepth===!0&&(p=-p);const y=o(f,d,_,M,p,g);_.transmission>0?n.push(y):_.transparent===!0?s.push(y):t.push(y)}function c(f,d,_,M,p,g){const x=o(f,d,_,M,p,g);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function h(f,d){t.length>1&&t.sort(f||R5),n.length>1&&n.sort(d||kf),s.length>1&&s.sort(d||kf)}function u(){for(let f=e,d=i.length;f<d;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function C5(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new zf,i.set(n,[a])):s>=r.length?(a=new zf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function P5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Re};break;case"SpotLight":t={position:new F,direction:new F,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function L5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let I5=0;function N5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D5(i){const e=new P5,t=L5(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new $e,a=new $e;function o(c){let h=0,u=0,f=0,d=0,_=0,M=0,p=0,g=0,x=0,y=0,b=0,T=0,E=0,m=0,v=0,S=0;c.sort(N5);for(let R=0,P=c.length;R<P;R++){const N=c[R],I=N.color,k=N.intensity,H=N.distance;let z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===zs?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=I.r*k,u+=I.g*k,f+=I.b*k;else if(N.isSunLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const D=N.shadow,W=t.get(N);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[_]=W,n.sunShadowMap[_]=z;const te=D.getViewportCount();for(let ne=0;ne<te;ne++)n.sunShadowMatrix[M+ne]=D.getMatrix(ne),n.sunShadowCascade[M+ne]=D._cascadeData[ne];M+=te,_++}n.sun[d]=$,d++}else if(N.isDirectionalLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const D=N.shadow,W=t.get(N);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize=D.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=N.shadow.matrix,T++}n.directional[p]=$,p++}else if(N.isSpotLight){const $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(I).multiplyScalar(k),$.distance=H,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[x]=$;const D=N.shadow;if(N.map&&(n.spotLightMap[v]=N.map,v++,D.updateMatrices(N),N.castShadow&&S++),n.spotLightMatrix[x]=D.matrix,N.castShadow){const W=t.get(N);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize=D.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=z,m++}x++}else if(N.isRectAreaLight){const $=e.get(N);$.color.copy(I).multiplyScalar(k),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=$,y++}else if(N.isPointLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){const D=N.shadow,W=t.get(N);W.shadowIntensity=D.intensity,W.shadowBias=D.bias,W.shadowNormalBias=D.normalBias,W.shadowRadius=D.radius,W.shadowMapSize=D.mapSize,W.shadowCameraNear=D.camera.near,W.shadowCameraFar=D.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=N.shadow.matrix,E++}n.point[g]=$,g++}else if(N.isHemisphereLight){const $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(k),$.groundColor.copy(N.groundColor).multiplyScalar(k),n.hemi[b]=$,b++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const w=n.hash;(w.sunLength!==d||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==y||w.hemiLength!==b||w.numSunShadows!==_||w.numDirectionalShadows!==T||w.numPointShadows!==E||w.numSpotShadows!==m||w.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-S,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=S,w.sunLength=d,w.directionalLength=p,w.pointLength=g,w.spotLength=x,w.rectAreaLength=y,w.hemiLength=b,w.numSunShadows=_,w.numDirectionalShadows=T,w.numPointShadows=E,w.numSpotShadows=m,w.numSpotMaps=v,n.version=I5++)}function l(c,h){let u=0,f=0,d=0,_=0,M=0,p=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const b=c[x];if(b.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),u++}else if(b.isDirectionalLight){const T=n.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(b.isSpotLight){const T=n.spot[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),_++}else if(b.isRectAreaLight){const T=n.rectArea[M];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){const T=n.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){const T=n.hemi[p];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Gf(i){const e=new D5(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U5(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Gf(i),e.set(s,[o])):r>=a.length?(o=new Gf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const F5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O5=`uniform sampler2D shadow_pass;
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
}`,B5=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],k5=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Hf=new $e,Zr=new F,Kl=new F;function z5(i,e,t){let n=new Ca;const s=new Te,r=new Te,a=new ct,o=new wm,l=new Em,c={},h=t.maxTextureSize,u={[ys]:_n,[_n]:ys,[mn]:mn},f=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:F5,fragmentShader:O5}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new Mt;_.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Oe(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let g=this.type;this.render=function(E,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Pp&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);const S=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(mr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=g!==this.type;N&&m.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=E.length;I<k;I++){const H=E[I],z=H.shadow;if(z===void 0){Ue("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));const D=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=D,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===na){if(H.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Yn(s.x,s.y,{format:zs,type:li,minFilter:jt,magFilter:jt,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new Rr(s.x,s.y,bn),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=es,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nt,z.map.depthTexture.magFilter=Nt}else H.isPointLight?(z.map=new Hh(s.x),z.map.depthTexture=new i0(s.x,Ai)):(z.map=new Yn(s.x,s.y),z.map.depthTexture=new Rr(s.x,s.y,Ai)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=es,this.type===oa?(z.map.depthTexture.compareFunction=D?Hd:Gd,z.map.depthTexture.minFilter=jt,z.map.depthTexture.magFilter=jt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nt,z.map.depthTexture.magFilter=Nt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const W=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,v);const te=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let ne=0;ne<W;ne++){const fe=z.getCamera(ne);if(H.isPointLight){const Z=z.camera,G=z.matrix,K=H.distance||Z.far;K!==Z.far&&(Z.far=K,Z.updateProjectionMatrix()),Zr.setFromMatrixPosition(H.matrixWorld),Z.position.copy(Zr),Kl.copy(Z.position),Kl.add(B5[ne]),Z.up.copy(k5[ne]),Z.lookAt(Kl),Z.updateMatrixWorld(),G.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Hf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Hf,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(z.map),i.clear());const Z=z.getViewport(ne);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),P.viewport(a)}n=z.getFrustum(ne),b(m,v,fe,H,te,this.type)}z.isPointLightShadow!==!0&&this.type===na&&x(z,v),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(S,w,R)};function x(E,m){const v=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Yn(s.x,s.y,{format:zs,type:li}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(m,null,v,f,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(m,null,v,d,M,null)}function y(E,m,v,S){let w=null;const R=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)w=R;else if(w=v.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const P=w.uuid,N=m.uuid;let I=c[P];I===void 0&&(I={},c[P]=I);let k=I[N];k===void 0&&(k=w.clone(),I[N]=k,m.addEventListener("dispose",T)),w=k}if(w.visible=m.visible,w.wireframe=m.wireframe,S===na?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:u[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const P=i.properties.get(w);P.light=v}return w}function b(E,m,v,S,w,R){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===na)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);const I=e.update(E),k=E.material;if(Array.isArray(k)){const H=I.groups;for(let z=0,$=H.length;z<$;z++){const D=H[z],W=k[D.materialIndex];if(W&&W.visible){const te=y(E,W,S,R);E.onBeforeShadow(i,E,m,v,I,te,D),i.renderBufferDirect(v,null,I,te,E,D),E.onAfterShadow(i,E,m,v,I,te,D)}}}else if(k.visible){const H=y(E,k,S,R);E.onBeforeShadow(i,E,m,v,I,H,null),i.renderBufferDirect(v,null,I,H,E,null),E.onAfterShadow(i,E,m,v,I,H,null)}}const N=E.children;for(let I=0,k=N.length;I<k;I++)b(N[I],m,v,S,w,R)}function T(E){E.target.removeEventListener("dispose",T);for(const v in c){const S=c[v],w=E.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}function G5(i,e){function t(){let O=!1;const j=new ct;let le=null;const ue=new ct(0,0,0,0);return{setMask:function(Me){le!==Me&&!O&&(i.colorMask(Me,Me,Me,Me),le=Me)},setLocked:function(Me){O=Me},setClear:function(Me,Se,Ge,ce,je){je===!0&&(Me*=ce,Se*=ce,Ge*=ce),j.set(Me,Se,Ge,ce),ue.equals(j)===!1&&(i.clearColor(Me,Se,Ge,ce),ue.copy(j))},reset:function(){O=!1,le=null,ue.set(-1,0,0,0)}}}function n(){let O=!1,j=!1,le=null,ue=null,Me=null;return{setReversed:function(Se){if(j!==Se){const Ge=e.get("EXT_clip_control");Se?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),j=Se;const ce=Me;Me=null,this.setClear(ce)}},getReversed:function(){return j},setTest:function(Se){Se?re(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(Se){le!==Se&&!O&&(i.depthMask(Se),le=Se)},setFunc:function(Se){if(j&&(Se=f1[Se]),ue!==Se){switch(Se){case rc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case Sa:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case cc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Se}},setLocked:function(Se){O=Se},setClear:function(Se){Me!==Se&&(Me=Se,j&&(Se=1-Se),i.clearDepth(Se))},reset:function(){O=!1,le=null,ue=null,Me=null,j=!1}}}function s(){let O=!1,j=null,le=null,ue=null,Me=null,Se=null,Ge=null,ce=null,je=null;return{setTest:function(De){O||(De?re(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(De){j!==De&&!O&&(i.stencilMask(De),j=De)},setFunc:function(De,be,tt){(le!==De||ue!==be||Me!==tt)&&(i.stencilFunc(De,be,tt),le=De,ue=be,Me=tt)},setOp:function(De,be,tt){(Se!==De||Ge!==be||ce!==tt)&&(i.stencilOp(De,be,tt),Se=De,Ge=be,ce=tt)},setLocked:function(De){O=De},setClear:function(De){je!==De&&(i.clearStencil(De),je=De)},reset:function(){O=!1,j=null,le=null,ue=null,Me=null,Se=null,Ge=null,ce=null,je=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,_=[],M=null,p=!1,g=null,x=null,y=null,b=null,T=null,E=null,m=null,v=new Re(0,0,0),S=0,w=!1,R=null,P=null,N=null,I=null,k=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,$=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(D)[1]),z=$>=1):D.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),z=$>=2);let W=null,te={};const ne=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Z=new ct().fromArray(ne),G=new ct().fromArray(fe);function K(O,j,le,ue){const Me=new Uint8Array(4),Se=i.createTexture();i.bindTexture(O,Se),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<le;Ge++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(j+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Se}const ae={};ae[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Sa),at(!1),kt(_u),re(i.CULL_FACE),gt(mr);function re(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ae(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ie(O,j){return O===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[O]===j?!1:(i.bindFramebuffer(O,j),f[O]=j,!0)}function xe(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),f[O]||null}function Be(O,j){let le=_,ue=!1;if(O){le=d.get(j),le===void 0&&(le=[],d.set(j,le));const Me=O.textures;if(le.length!==Me.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Ge=Me.length;Se<Ge;Se++)le[Se]=i.COLOR_ATTACHMENT0+Se;le.length=Me.length,ue=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,ue=!0);ue&&i.drawBuffers(le)}function Xe(O){return M!==O?(i.useProgram(O),M=O,!0):!1}const qe={[lr]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Np]:i.FUNC_REVERSE_SUBTRACT};qe[Dp]=i.MIN,qe[Up]=i.MAX;const bt={[Fp]:i.ZERO,[Op]:i.ONE,[Bp]:i.SRC_COLOR,[bd]:i.SRC_ALPHA,[Wp]:i.SRC_ALPHA_SATURATE,[Hp]:i.DST_COLOR,[zp]:i.DST_ALPHA,[kp]:i.ONE_MINUS_SRC_COLOR,[wd]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[Gp]:i.ONE_MINUS_DST_ALPHA,[Xp]:i.CONSTANT_COLOR,[qp]:i.ONE_MINUS_CONSTANT_COLOR,[Yp]:i.CONSTANT_ALPHA,[Kp]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(O,j,le,ue,Me,Se,Ge,ce,je,De){if(O===mr){p===!0&&(Ae(i.BLEND),p=!1);return}if(p===!1&&(re(i.BLEND),p=!0),O!==Lp){if(O!==g||De!==w){if((x!==lr||T!==lr)&&(i.blendEquation(i.FUNC_ADD),x=lr,T=lr),De)switch(O){case la:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFunc(i.ONE,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",O);break}else switch(O){case la:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",O);break}y=null,b=null,E=null,m=null,v.set(0,0,0),S=0,g=O,w=De}return}Me=Me||j,Se=Se||le,Ge=Ge||ue,(j!==x||Me!==T)&&(i.blendEquationSeparate(qe[j],qe[Me]),x=j,T=Me),(le!==y||ue!==b||Se!==E||Ge!==m)&&(i.blendFuncSeparate(bt[le],bt[ue],bt[Se],bt[Ge]),y=le,b=ue,E=Se,m=Ge),(ce.equals(v)===!1||je!==S)&&(i.blendColor(ce.r,ce.g,ce.b,je),v.copy(ce),S=je),g=O,w=!1}function Ut(O,j){O.side===mn?Ae(i.CULL_FACE):re(i.CULL_FACE);let le=O.side===_n;j&&(le=!le),at(le),O.blending===la&&O.transparent===!1?gt(mr):gt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const ue=O.stencilWrite;o.setTest(ue),ue&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Tn(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(O){R!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),R=O)}function kt(O){O!==Rp?(re(i.CULL_FACE),O!==P&&(O===_u?i.cullFace(i.BACK):O===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),P=O}function Ht(O){O!==N&&(z&&i.lineWidth(O),N=O)}function Tn(O,j,le){O?(re(i.POLYGON_OFFSET_FILL),(I!==j||k!==le)&&(I=j,k=le,a.getReversed()&&(j=-j,le=-le),i.polygonOffset(j,le))):Ae(i.POLYGON_OFFSET_FILL)}function On(O){O?re(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Bn(O){O===void 0&&(O=i.TEXTURE0+H-1),W!==O&&(i.activeTexture(O),W=O)}function V(O,j,le){le===void 0&&(W===null?le=i.TEXTURE0+H-1:le=W);let ue=te[le];ue===void 0&&(ue={type:void 0,texture:void 0},te[le]=ue),(ue.type!==O||ue.texture!==j)&&(W!==le&&(i.activeTexture(le),W=le),i.bindTexture(O,j||ae[O]),ue.type=O,ue.texture=j)}function kn(){const O=te[W];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function me(){try{i.texSubImage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function Kt(){try{i.texSubImage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function ze(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function U(){try{i.texStorage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function C(){try{i.texStorage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function X(){try{i.texImage2D(...arguments)}catch(O){Ve("WebGLState:",O)}}function oe(){try{i.texImage3D(...arguments)}catch(O){Ve("WebGLState:",O)}}function ie(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function de(O,j){u[O]!==j&&(i.pixelStorei(O,j),u[O]=j)}function ge(O){Z.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function Q(O){G.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),G.copy(O))}function ee(O,j){let le=c.get(j);le===void 0&&(le=new WeakMap,c.set(j,le));let ue=le.get(O);ue===void 0&&(ue=i.getUniformBlockIndex(j,O.name),i.uniformBlockBinding(j,ue,ue),le.set(O,ue))}function pe(O,j,le){const Me=c.get(j).get(O);l[Me]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,le),l[Me]=le)}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,te={},f={},l={},d=new WeakMap,_=[],M=null,p=!1,g=null,x=null,y=null,b=null,T=null,E=null,m=null,v=new Re(0,0,0),S=0,w=!1,R=null,P=null,N=null,I=null,k=null,Z.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Ae,bindFramebuffer:Ie,getBoundFramebuffer:xe,drawBuffers:Be,useProgram:Xe,setBlending:gt,setMaterial:Ut,setFlipSided:at,setCullFace:kt,setLineWidth:Ht,setPolygonOffset:Tn,setScissorTest:On,activeTexture:Bn,bindTexture:V,unbindTexture:kn,compressedTexImage2D:Lt,compressedTexImage3D:It,texImage2D:X,texImage3D:oe,pixelStorei:de,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:pe,texStorage2D:U,texStorage3D:C,texSubImage2D:me,texSubImage3D:Kt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Ke,scissor:ge,viewport:Q,reset:Ce}}function H5(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u=new Set;let f;const d=new WeakMap,_=new Set,M=new FinalizationRegistry(U=>_.delete(U));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,C){return p?new OffscreenCanvas(U,C):Ra("canvas")}function x(U,C,X){let oe=1;const ie=Ke(U);if((ie.width>X||ie.height>X)&&(oe=X/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const de=Math.floor(oe*ie.width),ge=Math.floor(oe*ie.height);f===void 0&&(f=g(de,ge));const Q=C?g(de,ge):f;return Q.width=de,Q.height=ge,Q.getContext("2d").drawImage(U,0,0,de,ge),Ue("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+ge+")."),Q}else return"data"in U&&Ue("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),U;return U}function y(U){return U.type===bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function b(U){i.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(U,C,X,oe,ie,de=!1){if(U!==null){if(i[U]!==void 0)return i[U];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ge;oe&&(ge=e.get("EXT_texture_norm16"),ge||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=C;if(C===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&ge&&(Q=ge.R16_EXT),X===i.SHORT&&ge&&(Q=ge.R16_SNORM_EXT)),C===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),C===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&ge&&(Q=ge.RG16_EXT),X===i.SHORT&&ge&&(Q=ge.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),C===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),C===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),C===i.RGB&&(X===i.UNSIGNED_SHORT&&ge&&(Q=ge.RGB16_EXT),X===i.SHORT&&ge&&(Q=ge.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),C===i.RGBA){const ee=de?Fo:ot.getTransfer(ie);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=ee===vt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ge&&(Q=ge.RGBA16_EXT),X===i.SHORT&&ge&&(Q=ge.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function m(U,C){let X;return U?C===null||C===Ai||C===Tr?X=i.DEPTH24_STENCIL8:C===bn?X=i.DEPTH32F_STENCIL8:C===ba&&(X=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ai||C===Tr?X=i.DEPTH_COMPONENT24:C===bn?X=i.DEPTH_COMPONENT32F:C===ba&&(X=i.DEPTH_COMPONENT16),X}function v(U,C){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==Nt&&U.minFilter!==jt?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function S(U){const C=new WeakRef(U);n.get(U).__ref=C,_.add(C),M.register(U,C,C)}function w(U){const C=n.get(U).__ref;C!==void 0&&(_.delete(C),M.unregister(C))}function R(U){N(U.target)}function P(U){I(U.target)}function N(U){U.removeEventListener("dispose",R),w(U),H(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function I(U){U.removeEventListener("dispose",P),w(U),$(U)}function k(){for(const U of _){const C=U.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):N(C))}_.clear(),u.clear()}function H(U){const C=n.get(U);if(C.__webglInit===void 0)return;const X=U.source,oe=d.get(X);if(oe){const ie=oe[C.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(U),Object.keys(oe).length===0&&d.delete(X)}n.remove(U)}function z(U){const C=n.get(U);i.deleteTexture(C.__webglTexture);const X=U.source,oe=d.get(X);delete oe[C.__cacheKey],a.memory.textures--}function $(U){const C=n.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();const X=U.depthTexture;if(X&&X.renderTarget===U&&N(X),U.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(C.__webglFramebuffer[ie]))for(let de=0;de<C.__webglFramebuffer[ie].length;de++)i.deleteFramebuffer(C.__webglFramebuffer[ie][de]);else i.deleteFramebuffer(C.__webglFramebuffer[ie]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ie])}else{if(Array.isArray(C.__webglFramebuffer))for(let ie=0;ie<C.__webglFramebuffer.length;ie++)i.deleteFramebuffer(C.__webglFramebuffer[ie]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ie=0;ie<C.__webglColorRenderbuffer.length;ie++)C.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ie]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const oe=U.textures;for(let ie=0,de=oe.length;ie<de;ie++){const ge=n.get(oe[ie]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(oe[ie])}n.remove(U)}let D=0;function W(){D=0}function te(){return D}function ne(U){D=U}function fe(){const U=D;return U>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,U}function Z(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function G(U,C){const X=n.get(U);if(U.isVideoTexture&&Kt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&X.__version!==U.version){const oe=U.image;if(oe===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(X,U,C);return}}else U.isExternalTexture&&(X.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+C)}function K(U,C){const X=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){gt(X,U,C);return}else U.isExternalTexture&&(X.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+C)}function ae(U,C){const X=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){gt(X,U,C);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+C)}function re(U,C){const X=n.get(U);if(U.version>0&&X.__version!==U.version){Ut(X,U,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+C)}const Ae={[Qi]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},Ie={[Nt]:i.NEAREST,[Eo]:i.NEAREST_MIPMAP_NEAREST,[fc]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Nd]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},xe={[i1]:i.NEVER,[Vd]:i.ALWAYS,[s1]:i.LESS,[Gd]:i.LEQUAL,[r1]:i.EQUAL,[Hd]:i.GEQUAL,[a1]:i.GREATER,[o1]:i.NOTEQUAL};function Be(U,C){let X=C.magFilter,oe=C.minFilter;if(C.type===bn&&C.format!==es&&C.format!==Vi&&e.has("OES_texture_float_linear")===!1&&((X!==Nt||oe!==Nt&&oe!==Eo)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Nt,oe=oe!==Nt&&oe!==jt&&C.mipmaps.length>0?Eo:Nt),i.texParameteri(U,i.TEXTURE_WRAP_S,Ae[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Ae[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Ae[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Ie[X]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Ie[oe]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,xe[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Nt||C.minFilter!==fc&&C.minFilter!==Ti||C.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Xe(U,C){let X=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",R),S(C));const oe=C.source;let ie=d.get(oe);ie===void 0&&(ie={},d.set(oe,ie));const de=Z(C);if(de!==U.__cacheKey){ie[de]===void 0&&(ie[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ie[de].usedTimes++;const ge=ie[U.__cacheKey];ge!==void 0&&(ie[U.__cacheKey].usedTimes--,ge.usedTimes===0&&z(C)),U.__cacheKey=de,U.__webglTexture=ie[de].texture}return X}function qe(U,C,X){return Math.floor(Math.floor(U/X)/C)}function bt(U,C,X,oe){const de=U.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,X,oe,C.data);else{de.sort((Ce,O)=>Ce.start-O.start);let ge=0;for(let Ce=1;Ce<de.length;Ce++){const O=de[ge],j=de[Ce],le=O.start+O.count,ue=qe(j.start,C.width,4),Me=qe(O.start,C.width,4);j.start<=le+1&&ue===Me&&qe(j.start+j.count-1,C.width,4)===ue?O.count=Math.max(O.count,j.start+j.count-O.start):(++ge,de[ge]=j)}de.length=ge+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Ce=0,O=de.length;Ce<O;Ce++){const j=de[Ce],le=Math.floor(j.start/4),ue=Math.ceil(j.count/4),Me=le%C.width,Se=Math.floor(le/C.width),Ge=ue,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,Me,Se,Ge,ce,X,oe,C.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function gt(U,C,X){let oe=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(oe=i.TEXTURE_3D);const ie=Xe(U,C),de=C.source;t.bindTexture(oe,U.__webglTexture,i.TEXTURE0+X);const ge=n.get(de);if(de.version!==ge.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const ce=ot.getPrimaries(ot.workingColorSpace),je=C.colorSpace===gs?null:ot.getPrimaries(C.colorSpace),De=C.colorSpace===gs||ce===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let ee=x(C.image,!1,s.maxTextureSize);ee=ze(C,ee);const pe=r.convert(C.format,C.colorSpace),Ce=r.convert(C.type);let O=E(C.internalFormat,pe,Ce,C.normalized,C.colorSpace,C.isVideoTexture);Be(oe,C);let j;const le=C.mipmaps,ue=C.isVideoTexture!==!0,Me=ge.__version===void 0||ie===!0,Se=de.dataReady,Ge=v(C,ee);if(C.isDepthTexture)O=m(C.format===Vi,C.type),Me&&(ue?t.texStorage2D(i.TEXTURE_2D,1,O,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,O,ee.width,ee.height,0,pe,Ce,null));else if(C.isDataTexture)if(le.length>0){ue&&Me&&t.texStorage2D(i.TEXTURE_2D,Ge,O,le[0].width,le[0].height);for(let ce=0,je=le.length;ce<je;ce++)j=le[ce],ue?Se&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,j.width,j.height,pe,Ce,j.data):t.texImage2D(i.TEXTURE_2D,ce,O,j.width,j.height,0,pe,Ce,j.data);C.generateMipmaps=!1}else ue?(Me&&t.texStorage2D(i.TEXTURE_2D,Ge,O,ee.width,ee.height),Se&&bt(C,ee,pe,Ce)):t.texImage2D(i.TEXTURE_2D,0,O,ee.width,ee.height,0,pe,Ce,ee.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ue&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,O,le[0].width,le[0].height,ee.depth);for(let ce=0,je=le.length;ce<je;ce++)if(j=le[ce],C.format!==ii)if(pe!==null)if(ue){if(Se)if(C.layerUpdates.size>0){const De=yf(j.width,j.height,C.format,C.type);for(const be of C.layerUpdates){const tt=j.data.subarray(be*De/j.data.BYTES_PER_ELEMENT,(be+1)*De/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,be,j.width,j.height,1,pe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,j.width,j.height,ee.depth,pe,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,O,j.width,j.height,ee.depth,0,j.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,j.width,j.height,ee.depth,pe,Ce,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,O,j.width,j.height,ee.depth,0,pe,Ce,j.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ue&&Me&&t.texStorage2D(i.TEXTURE_2D,Ge,O,le[0].width,le[0].height);for(let ce=0,je=le.length;ce<je;ce++)j=le[ce],C.format!==ii?pe!==null?ue?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,j.width,j.height,pe,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,O,j.width,j.height,0,j.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Se&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,j.width,j.height,pe,Ce,j.data):t.texImage2D(i.TEXTURE_2D,ce,O,j.width,j.height,0,pe,Ce,j.data)}else if(C.isDataArrayTexture)if(ue){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,O,ee.width,ee.height,ee.depth),Se)if(C.layerUpdates.size>0){const ce=yf(ee.width,ee.height,C.format,C.type);for(const je of C.layerUpdates){const De=ee.data.subarray(je*ce/ee.data.BYTES_PER_ELEMENT,(je+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,ee.width,ee.height,1,pe,Ce,De)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ce,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ee.width,ee.height,ee.depth,0,pe,Ce,ee.data);else if(C.isData3DTexture)ue?(Me&&t.texStorage3D(i.TEXTURE_3D,Ge,O,ee.width,ee.height,ee.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ce,ee.data)):t.texImage3D(i.TEXTURE_3D,0,O,ee.width,ee.height,ee.depth,0,pe,Ce,ee.data);else if(C.isFramebufferTexture){if(Me)if(ue)t.texStorage2D(i.TEXTURE_2D,Ge,O,ee.width,ee.height);else{let ce=ee.width,je=ee.height;for(let De=0;De<Ge;De++)t.texImage2D(i.TEXTURE_2D,De,O,ce,je,0,pe,Ce,null),ce>>=1,je>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ce){ce.appendChild(ee),u.add(C),ce.onpaint=tt=>{const Xt=tt.changedElements;for(const Zn of u)Xt.includes(Zn.image)&&(Zn.needsUpdate=!0)},ce.requestPaint();return}let je;try{je=ce.getElementImageDefaultSize(ee)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;ce.requestPaint();return}const De=Math.ceil(je.width),be=Math.ceil(je.height);if(De===0||be===0)return;(Me||U.__width!==De||U.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,be,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=De,U.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:De,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(ue&&Me){const ce=Ke(le[0]);t.texStorage2D(i.TEXTURE_2D,Ge,O,ce.width,ce.height)}for(let ce=0,je=le.length;ce<je;ce++)j=le[ce],ue?Se&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,pe,Ce,j):t.texImage2D(i.TEXTURE_2D,ce,O,pe,Ce,j);C.generateMipmaps=!1}else if(ue){if(Me){const ce=Ke(ee);t.texStorage2D(i.TEXTURE_2D,Ge,O,ce.width,ce.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ce,ee)}else t.texImage2D(i.TEXTURE_2D,0,O,pe,Ce,ee);y(C)&&C.mipmapsAutoUpdate===!0&&b(oe),ge.__version=de.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Ut(U,C,X){if(C.image.length!==6)return;const oe=Xe(U,C),ie=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+X);const de=n.get(ie);if(ie.version!==de.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);const ge=ot.getPrimaries(ot.workingColorSpace),Q=C.colorSpace===gs?null:ot.getPrimaries(C.colorSpace),ee=C.colorSpace===gs||ge===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const pe=C.isCompressedTexture||C.image[0].isCompressedTexture,Ce=C.image[0]&&C.image[0].isDataTexture,O=[];for(let be=0;be<6;be++)!pe&&!Ce?O[be]=x(C.image[be],!0,s.maxCubemapSize):O[be]=Ce?C.image[be].image:C.image[be],O[be]=ze(C,O[be]);const j=O[0],le=r.convert(C.format,C.colorSpace),ue=r.convert(C.type);let Me=E(C.internalFormat,le,ue,C.normalized,C.colorSpace);const Se=C.isVideoTexture!==!0,Ge=de.__version===void 0||oe===!0,ce=ie.dataReady;let je=v(C,j);Be(i.TEXTURE_CUBE_MAP,C);let De;if(C.isDepthTexture){if(Me=m(C.format===Vi,C.type),Ge)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,j.width,j.height,0,le,ue,null)}else if(pe){Se&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Me,j.width,j.height);for(let be=0;be<6;be++){De=O[be].mipmaps;for(let tt=0;tt<De.length;tt++){const Xt=De[tt];C.format!==ii?le!==null?Se?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,Xt.width,Xt.height,le,Xt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,Me,Xt.width,Xt.height,0,Xt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,Xt.width,Xt.height,le,ue,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,Me,Xt.width,Xt.height,0,le,ue,Xt.data)}}}else{if(De=C.mipmaps,Se&&Ge){De.length>0&&je++;const be=Ke(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Me,be.width,be.height)}for(let be=0;be<6;be++)if(Ce){Se?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,O[be].width,O[be].height,le,ue,O[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,O[be].width,O[be].height,0,le,ue,O[be].data);for(let tt=0;tt<De.length;tt++){const Zn=De[tt].image[be].image;Se?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,Zn.width,Zn.height,le,ue,Zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,Me,Zn.width,Zn.height,0,le,ue,Zn.data)}}else{Se?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,le,ue,O[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Me,le,ue,O[be]);for(let tt=0;tt<De.length;tt++){const Xt=De[tt];Se?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,le,ue,Xt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,Me,le,ue,Xt.image[be])}}}y(C)&&C.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),de.__version=ie.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function at(U,C,X,oe,ie,de){const ge=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ee=E(X.internalFormat,ge,Q,X.normalized,X.colorSpace),pe=n.get(C),Ce=n.get(X);if(Ce.__renderTarget=C,!pe.__hasExternalTextures){const O=Math.max(1,C.width>>de),j=Math.max(1,C.height>>de);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,ee,O,j,C.depth,0,ge,Q,null):t.texImage2D(ie,de,ee,O,j,0,ge,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),me(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ie,Ce.__webglTexture,0,It(C)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ie,Ce.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(U,C,X){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){const oe=C.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,de=m(C.stencilBuffer,ie),ge=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(C),de,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(C),de,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,de,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,U)}else{const oe=C.textures;for(let ie=0;ie<oe.length;ie++){const de=oe[ie],ge=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),ee=E(de.internalFormat,ge,Q,de.normalized,de.colorSpace);me(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(C),ee,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(C),ee,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ee,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(U,C,X){const oe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(C.depthTexture);ie.__renderTarget=C;const de=oe?C.depthTexture.image[0]:C.depthTexture.image;(!ie.__webglTexture||de.width!==C.width||de.height!==C.height)&&(de.width=C.width,de.height=C.height,C.depthTexture.needsUpdate=!0),oe?re(C.depthTexture,0):G(C.depthTexture,0);const ge=ie.__webglTexture,Q=It(C),ee=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,pe=C.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===es)me(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,ge,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,ge,0);else if(C.depthTexture.format===Vi)me(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,ge,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(U){const C=n.get(U),X=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const oe=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),oe){const ie=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),C.__depthDisposeCallback=ie}C.__boundDepthTexture=oe}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(X)for(let oe=0;oe<6;oe++)Ht(C.__webglFramebuffer[oe],U,oe);else U.texture.mipmaps.length>0?Ht(C.__webglFramebuffer[0],U,0):Ht(C.__webglFramebuffer,U,0);else if(X){C.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[oe]),C.__webglDepthbuffer[oe]===void 0)C.__webglDepthbuffer[oe]=i.createRenderbuffer(),kt(C.__webglDepthbuffer[oe],U,!1);else{const ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=C.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,de)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),kt(C.__webglDepthbuffer,U,!1);else{const ie=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function On(U,C,X){const oe=n.get(U);C!==void 0&&at(oe.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Tn(U)}function Bn(U){const C=U.texture,X=n.get(U),oe=n.get(C);U.addEventListener("dispose",P),S(U);const ie=U.textures,de=U.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=C.version,a.memory.textures++),de){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ee=0;ee<C.mipmaps.length;ee++)X.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(C.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<C.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ge)for(let Q=0,ee=ie.length;Q<ee;Q++){const pe=n.get(ie[Q]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&me(U)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){const ee=ie[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const pe=r.convert(ee.format,ee.colorSpace),Ce=r.convert(ee.type),O=E(ee.internalFormat,pe,Ce,ee.normalized,ee.colorSpace,U.isXRRenderTarget===!0),j=It(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,O,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(X.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Be(i.TEXTURE_CUBE_MAP,C);for(let Q=0;Q<6;Q++)if(C.mipmaps.length>0)for(let ee=0;ee<C.mipmaps.length;ee++)at(X.__webglFramebuffer[Q][ee],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else at(X.__webglFramebuffer[Q],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(C)?b(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Q=0,ee=ie.length;Q<ee;Q++){const pe=ie[Q],Ce=n.get(pe);let O=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(O=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ce.__webglTexture),Be(O,pe),at(X.__webglFramebuffer,U,pe,i.COLOR_ATTACHMENT0+Q,O,0),y(pe)&&b(O)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Q=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),Be(Q,C),C.mipmaps.length>0)for(let ee=0;ee<C.mipmaps.length;ee++)at(X.__webglFramebuffer[ee],U,C,i.COLOR_ATTACHMENT0,Q,ee);else at(X.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,Q,0);y(C)?b(Q):C.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Tn(U)}function V(U){const C=U.textures;for(let X=0,oe=C.length;X<oe;X++){const ie=C[X];if(y(ie)&&ie.mipmapsAutoUpdate===!0){const de=T(U),ge=n.get(ie).__webglTexture;t.bindTexture(de,ge),b(de),t.unbindTexture()}}}const kn=[];function Lt(U){if(U.samples>0){if(me(U)===!1){const C=U.textures,X=U.width,oe=U.height;let ie=i.COLOR_BUFFER_BIT;const de=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(U),Q=C.length>1;if(Q)for(let pe=0;pe<C.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<C.length;pe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);const Ce=n.get(C[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ce,0)}i.blitFramebuffer(0,0,X,oe,0,0,X,oe,ie,i.NEAREST),l===!0&&(kn.length=0,kn.push(i.COLOR_ATTACHMENT0+pe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&kn.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let pe=0;pe<C.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);const Ce=n.get(C[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function It(U){return Math.min(s.maxSamples,U.samples)}function me(U){const C=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Kt(U){const C=a.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function ze(U,C){const X=U.colorSpace,oe=U.format,ie=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||X!==Un&&X!==gs&&(ot.getTransfer(X)===vt?(oe!==ii||ie!==Sn)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",X)),C}function Ke(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=W,this.getTextureUnits=te,this.setTextureUnits=ne,this.setTexture2D=G,this.setTexture2DArray=K,this.setTexture3D=ae,this.setTextureCube=re,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=at,this.useMultisampledRTT=me,this.dispose=k}function V5(i,e){function t(n,s=gs){let r;const a=ot.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===mh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Od)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dd)return i.BYTE;if(n===Ud)return i.SHORT;if(n===ba)return i.UNSIGNED_SHORT;if(n===ph)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Bd)return i.ALPHA;if(n===kd)return i.RGB;if(n===ii)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===_h)return i.RED;if(n===vh)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===xh)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===To||n===Ao||n===Ro||n===Co)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===vc||n===xc||n===Mc||n===yc||n===Do||n===Sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===vc)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return r.COMPRESSED_R11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic||n===Nc||n===Dc||n===Uc||n===Fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oc||n===Bc||n===kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oc)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zc||n===Gc||n===Uo||n===Hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const W5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X5=`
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

}`;class q5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new s0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ci({vertexShader:W5,fragmentShader:X5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Y5 extends Vs{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null;const M=typeof XRWebGLBinding<"u",p=new q5,g={},x=t.getContextAttributes();let y=null,b=null;const T=[],E=[],m=new Te;let v=null,S=null;const w=new cn;w.viewport=new ct;const R=new cn;R.viewport=new ct;const P=[w,R],N=new qm;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let G=T[Z];return G===void 0&&(G=new wl,T[Z]=G),G.getTargetRaySpace()},this.getControllerGrip=function(Z){let G=T[Z];return G===void 0&&(G=new wl,T[Z]=G),G.getGripSpace()},this.getHand=function(Z){let G=T[Z];return G===void 0&&(G=new wl,T[Z]=G),G.getHandSpace()};function H(Z){const G=E.indexOf(Z.inputSource);if(G===-1)return;const K=T[G];K!==void 0&&(K.update(Z.inputSource,Z.frame,c||a),K.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<T.length;Z++){const G=E[Z];G!==null&&(E[Z]=null,T[Z].disconnect(G))}I=null,k=null,p.reset();for(const Z in g)delete g[Z];if(e.setRenderTarget(y),d=null,f=null,u=null,s=null,b=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),S!==null){const Z=S.camera;Z.fov=S.fov,Z.zoom=S.zoom,Z.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ae=null,re=null;x.depth&&(re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=x.stencil?Vi:es,ae=x.stencil?Tr:Ai);const Ae={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Yn(f.textureWidth,f.textureHeight,{format:ii,type:Sn,depthTexture:new Rr(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const K={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Yn(d.framebufferWidth,d.framebufferHeight,{format:ii,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Z){for(let G=0;G<Z.removed.length;G++){const K=Z.removed[G],ae=E.indexOf(K);ae>=0&&(E[ae]=null,T[ae].disconnect(K))}for(let G=0;G<Z.added.length;G++){const K=Z.added[G];let ae=E.indexOf(K);if(ae===-1){for(let Ae=0;Ae<T.length;Ae++)if(Ae>=E.length){E.push(K),ae=Ae;break}else if(E[Ae]===null){E[Ae]=K,ae=Ae;break}if(ae===-1)break}const re=T[ae];re&&re.connect(K)}}function D(Z,G){G===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(G.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let G=Z.near,K=Z.far;p.texture!==null&&(p.depthNear>0&&(G=p.depthNear),p.depthFar>0&&(K=p.depthFar)),N.near=R.near=w.near=G,N.far=R.far=w.far=K,(I!==N.near||k!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,k=N.far),N.layers.mask=Z.layers.mask|6,w.layers.mask=N.layers.mask&-5,R.layers.mask=N.layers.mask&-3;const ae=Z.parent,re=N.cameras;D(N,ae);for(let Ae=0;Ae<re.length;Ae++)D(re[Ae],ae);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),S===null&&Z.isPerspectiveCamera&&(S={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,N,ae)};function W(Z,G,K){K===null?Z.matrix.copy(G.matrixWorld):(Z.matrix.copy(K.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(G.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(G.projectionMatrix),Z.projectionMatrixInverse.copy(G.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ar*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let te=null;function ne(Z,G){if(h=G.getViewerPose(c||a),_=G,h!==null){const K=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ae=!1;K.length!==N.cameras.length&&(N.cameras.length=0,ae=!0);for(let xe=0;xe<K.length;xe++){const Be=K[xe];let Xe=null;if(d!==null)Xe=d.getViewport(Be);else{const bt=u.getViewSubImage(f,Be);Xe=bt.viewport,xe===0&&(e.setRenderTargetTextures(b,bt.colorTexture,bt.depthStencilTexture),e.setRenderTarget(b))}let qe=P[xe];qe===void 0&&(qe=new cn,qe.layers.enable(xe),qe.viewport=new ct,P[xe]=qe),qe.matrix.fromArray(Be.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Be.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),xe===0&&(N.matrix.copy(qe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ae===!0&&N.cameras.push(qe)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();const xe=u.getDepthInformation(K[0]);xe&&xe.isValid&&xe.texture&&p.init(xe,s.renderState)}if(re&&re.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let xe=0;xe<K.length;xe++){const Be=K[xe].camera;if(Be){let Xe=g[Be];Xe||(Xe=new s0,g[Be]=Xe);const qe=u.getCameraImage(Be);Xe.sourceTexture=qe}}}}for(let K=0;K<T.length;K++){const ae=E[K],re=T[K];ae!==null&&re!==void 0&&re.update(ae,G,c||a)}te&&te(Z,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),_=null}const fe=new g0;fe.setAnimationLoop(ne),this.setAnimationLoop=function(Z){te=Z},this.dispose=function(){}}}const K5=new $e,A0=new Je;A0.set(-1,0,0,0,1,0,0,0,1);function J5(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,o0(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,y,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),M(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===_n&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===_n&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=e.get(g),y=x.envMap,b=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(K5.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(A0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){const x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z5(i,e,t,n){let s={},r={};function a(x,y){const b=y.program;n.uniformBlockBinding(x,b,s[x.id])}function o(x,y){let b=s[x.id];b===void 0&&(_(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",p));const T=y.program;n.updateUBOMapping(x,T);const E=e.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){const y=i.createBuffer(),b=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],b=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,m=b.length;E<m;E++){const v=b[E];if(Array.isArray(v))for(let S=0,w=v.length;S<w;S++)h(v[S],E,S,T);else h(v,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,b,T){if(f(x,y,b,T)===!0){const E=x.__offset,m=x.value;if(Array.isArray(m)){let v=0;for(let S=0;S<m.length;S++){const w=m[S],R=M(w,!0);u(w,x.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function u(x,y,b){typeof x=="number"||typeof x=="boolean"?y[b]=x:x.isMatrix3?(y[b]=x.elements[0],y[b+1]=x.elements[1],y[b+2]=x.elements[2],y[b+3]=0,y[b+4]=x.elements[3],y[b+5]=x.elements[4],y[b+6]=x.elements[5],y[b+7]=0,y[b+8]=x.elements[6],y[b+9]=x.elements[7],y[b+10]=x.elements[8],y[b+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-b),b):x.toArray(y,b)}function f(x,y,b,T){const E=x.value,m=y+"_"+b;if(Array.isArray(E)){T[m]===void 0&&(T[m]=[]);const v=T[m];let S=!1;for(let w=0;w<E.length;w++)d(E[w],v,w)===!0&&(S=!0);return S}return d(E,T,m)}function d(x,y,b){if(y[b]===void 0)return typeof x=="number"||typeof x=="boolean"?y[b]=x:ArrayBuffer.isView(x)?y[b]=x.slice():y[b]=x.clone(),!0;{const T=y[b];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return y[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function _(x){const y=x.uniforms;let b=0;const T=16;for(let m=0,v=y.length;m<v;m++){const S=Array.isArray(y[m])?y[m]:[y[m]];for(let w=0,R=S.length;w<R;w++){const P=S[w],N=Array.isArray(P.value)?P.value:[P.value],I=Array.isArray(y[m])||Array.isArray(P.value);let k=b;for(let z=0,$=N.length;z<$;z++){const D=N[z],W=M(D,I),te=b%T,ne=te%W.boundary,fe=te+ne;b+=ne,fe!==0&&T-fe<W.storage&&(b+=T-fe),z===0&&(k=b),b+=W.storage}const H=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new H((b-k)/Float32Array.BYTES_PER_ELEMENT),P.__offset=k}}const E=b%T;return E>0&&(b+=T-E),x.__size=b,x.__cache={},this}function M(x,y){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(x){const y=x.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const $5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function j5(){return mi===null&&(mi=new Fa($5,16,16,zs,li),mi.name="DFG_LUT",mi.minFilter=jt,mi.magFilter=jt,mi.wrapS=bi,mi.wrapT=bi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class Q5{constructor(e={}){const{canvas:t=h1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Sn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=d,p=new Set([Mh,xh,vh]),g=new Set([Sn,Ai,ba,Tr,mh,gh]),x=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,E=null;const m=[],v=[];let S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let R=!1,P=null,N=null,I=null,k=null;this._outputColorSpace=Gt;let H=0,z=0,$=null,D=-1,W=null;const te=new ct,ne=new ct;let fe=null;const Z=new Re(0);let G=0,K=t.width,ae=t.height,re=1,Ae=null,Ie=null;const xe=new ct(0,0,K,ae),Be=new ct(0,0,K,ae);let Xe=!1;const qe=new Ca,bt=new Ch;let gt=!1,Ut=!1;const at=new $e,kt=new F,Ht=new ct,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let On=!1;function Bn(){return $===null?re:1}let V=n;function kn(L,B){return t.getContext(L,B)}let Lt,It,me,Kt,ze,Ke,U,C,X,oe,ie,de,ge,Q,ee,pe,Ce,O,j,le,ue,Me,Se;try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dh}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",be,!1),V===null){const B="webgl2";if(V=kn(B,L),V===null)throw kn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(L){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ve("WebGLRenderer: "+L.message),L}function Ge(){Lt=new n4(V),Lt.init(),ue=new V5(V,Lt),It=new Xg(V,Lt,e,ue),me=new G5(V,Lt),It.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),N=V.createFramebuffer(),I=V.createFramebuffer(),k=V.createFramebuffer(),Kt=new r4(V),ze=new A5,Ke=new H5(V,Lt,me,ze,It,ue,Kt),U=new t4(w),C=new i3(V),Me=new Vg(V,C),X=new i4(V,C,Kt,Me),oe=new o4(V,X,C,Me,Kt),O=new a4(V,It,Ke),ee=new qg(ze),ie=new T5(w,U,Lt,It,Me,ee),de=new J5(w,ze),ge=new C5,Q=new U5(Lt),Ce=new Hg(w,U,me,oe,_,l),pe=new z5(w,oe,It),Se=new Z5(V,Kt,It,me),j=new Wg(V,Lt,Kt),le=new s4(V,Lt,Kt),Kt.programs=ie.programs,w.capabilities=It,w.extensions=Lt,w.properties=ze,w.renderLists=ge,w.shadowMap=pe,w.state=me,w.info=Kt}M!==Sn&&(S=new c4(M,t.width,t.height,o,s,r));const ce=new Y5(w,V);this.xr=ce,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const L=Lt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Lt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(L){L===void 0||L===re||(re=L,this.setSize(K,ae,!1))},this.getSize=function(L){return L.set(K,ae)},this.setSize=function(L,B,J=!0){if(ce.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}K=L,ae=B,t.width=Math.floor(L*re),t.height=Math.floor(B*re),J===!0&&(t.style.width=L+"px",t.style.height=B+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,L,B)},this.getDrawingBufferSize=function(L){return L.set(K*re,ae*re).floor()},this.setDrawingBufferSize=function(L,B,J){K=L,ae=B,re=J,t.width=Math.floor(L*J),t.height=Math.floor(B*J),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,L,B)},this.setEffects=function(L){if(M===Sn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let B=0;B<L.length;B++)if(L[B].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(te)},this.getViewport=function(L){return L.copy(xe)},this.setViewport=function(L,B,J,q){L.isVector4?xe.set(L.x,L.y,L.z,L.w):xe.set(L,B,J,q),me.viewport(te.copy(xe).multiplyScalar(Bn()).round())},this.getScissor=function(L){return L.copy(Be)},this.setScissor=function(L,B,J,q){L.isVector4?Be.set(L.x,L.y,L.z,L.w):Be.set(L,B,J,q),me.scissor(ne.copy(Be).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(L){me.setScissorTest(Xe=L)},this.setOpaqueSort=function(L){Ae=L},this.setTransparentSort=function(L){Ie=L},this.getClearColor=function(L){return L.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(L=!0,B=!0,J=!0){let q=0;if(L){let Y=!1;if($!==null){const _e=$.texture.format;Y=p.has(_e)}if(Y){const _e=$.texture.type,Pe=g.has(_e),ve=Ce.getClearColor(),Ee=Ce.getClearAlpha(),ke=ve.r,He=ve.g,lt=ve.b;Pe?(x[0]=ke,x[1]=He,x[2]=lt,x[3]=Ee,V.clearBufferuiv(V.COLOR,0,x)):(y[0]=ke,y[1]=He,y[2]=lt,y[3]=Ee,V.clearBufferiv(V.COLOR,0,y))}else q|=V.COLOR_BUFFER_BIT}B&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),P=L},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),S!==null&&S.dispose(),Ce.dispose(),ge.dispose(),Q.dispose(),Ke.dispose(),ze.dispose(),U.dispose(),oe.dispose(),X.dispose(),Me.dispose(),Se.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ru),ce.removeEventListener("sessionend",au),Es.stop()};function je(L){L.preventDefault(),Oo("WebGLRenderer: Context Lost."),R=!0}function De(){Oo("WebGLRenderer: Context Restored."),R=!1;const L=Kt.autoReset,B=pe.enabled,J=pe.autoUpdate,q=pe.needsUpdate,Y=pe.type;Ge(),Kt.autoReset=L,pe.enabled=B,pe.autoUpdate=J,pe.needsUpdate=q,pe.type=Y}function be(L){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function tt(L){const B=L.target;B.removeEventListener("dispose",tt),Xt(B)}function Xt(L){Zn(L),ze.remove(L)}function Zn(L){const B=ze.get(L).programs;B!==void 0&&(B.forEach(function(J){ie.releaseProgram(J)}),(L.isShaderMaterial||L.isNodeMaterial)&&ie.releaseShaderCache(L))}this.renderBufferDirect=function(L,B,J,q,Y,_e){B===null&&(B=Tn);const Pe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ve=hp(L,B,J,q,Y);me.setMaterial(q,Pe);let Ee=J.index,ke=1;if(q.wireframe===!0){if(Ee=X.getWireframeAttribute(J),Ee===void 0)return;ke=2}const He=J.drawRange,lt=J.attributes.position;let Ne=He.start*ke,rt=(He.start+He.count)*ke;_e!==null&&(Ne=Math.max(Ne,_e.start*ke),rt=Math.min(rt,(_e.start+_e.count)*ke)),Ee!==null?(Ne=Math.max(Ne,0),rt=Math.min(rt,Ee.count)):lt!=null&&(Ne=Math.max(Ne,0),rt=Math.min(rt,lt.count));const zt=rt-Ne;if(zt<0||zt===1/0)return;Me.setup(Y,q,ve,J,Ee);let wt,yt=j;if(Ee!==null&&(wt=C.get(Ee),yt=le,yt.setIndex(wt)),Y.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*Bn()),yt.setMode(V.LINES)):yt.setMode(V.TRIANGLES);else if(Y.isLine){let rn=q.linewidth;rn===void 0&&(rn=1),me.setLineWidth(rn*Bn()),Y.isLineSegments?yt.setMode(V.LINES):Y.isLineLoop?yt.setMode(V.LINE_LOOP):yt.setMode(V.LINE_STRIP)}else Y.isPoints?yt.setMode(V.POINTS):Y.isSprite&&yt.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Lt.get("WEBGL_multi_draw"))yt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const rn=Y._multiDrawStarts,Le=Y._multiDrawCounts,un=Y._multiDrawCount,_t=Ee?C.get(Ee).bytesPerElement:1,Ts=ze.get(q).currentProgram.getUniforms();for(let an=0;an<un;an++)Ts.setValue(V,"_gl_DrawID",an),yt.render(rn[an]/_t,Le[an])}else if(Y.isInstancedMesh)yt.renderInstances(Ne,zt,Y.count);else if(J.isInstancedBufferGeometry){const rn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Le=Math.min(J.instanceCount,rn);yt.renderInstances(Ne,zt,Le)}else yt.render(Ne,zt)};function su(L,B,J,q){P!==null&&L.isNodeMaterial&&P.setObject(q,L),gt===!0&&ee.setState(L,J,!1),L.transparent===!0&&L.side===mn&&L.forceSinglePass===!1?(L.side=_n,L.needsUpdate=!0,zr(L,B,q),L.side=ys,L.needsUpdate=!0,zr(L,B,q),L.side=mn):zr(L,B,q)}this.compile=function(L,B,J=null){J===null&&(J=L),P!==null&&P.renderStart(L,B,J),E=Q.get(J),E.init(B),v.push(E),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),L!==J&&L.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),Ut=this.localClippingEnabled,gt=ee.init(this.clippingPlanes,Ut),gt===!0&&ee.setGlobalState(this.clippingPlanes,B),P!==null&&pe.render(E.state.shadowsArray,J,B);const q=new Set;return L.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const _e=Y.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){const ve=_e[Pe];su(ve,J,B,Y),q.add(ve)}else su(_e,J,B,Y),q.add(_e)}),E=v.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(L,B,J=null){const q=this.compile(L,B,J);return new Promise(Y=>{function _e(){if(q.forEach(function(Pe){const Ee=ze.get(Pe).currentProgram;(Ee===void 0||Ee.isReady())&&q.delete(Pe)}),q.size===0){Y(L);return}setTimeout(_e,10)}Lt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let fl=null;function lp(L){fl&&fl(L)}function ru(){Es.stop()}function au(){Es.start()}const Es=new g0;Es.setAnimationLoop(lp),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(L){fl=L,ce.setAnimationLoop(L),L===null?Es.stop():Es.start()},ce.addEventListener("sessionstart",ru),ce.addEventListener("sessionend",au),this.render=function(L,B){if(B!==void 0&&B.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(L,B);const J=ce.enabled===!0&&ce.isPresenting===!0,q=S!==null&&($===null||J)&&S.begin(w,$);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(B),B=ce.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,B,$),E=Q.get(L,v.length),E.init(B),E.state.textureUnits=Ke.getTextureUnits(),v.push(E),at.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?bt.setFromArrayCamera(B):qe.setFromProjectionMatrix(at,si,B.reversedDepth),Ut=this.localClippingEnabled,gt=ee.init(this.clippingPlanes,Ut),T=ge.get(L,m.length),T.init(),m.push(T),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Pe=w.xr.getDepthSensingMesh();Pe!==null&&dl(Pe,B,-1/0,w.sortObjects)}dl(L,B,0,w.sortObjects),T.finish(),P!==null&&P.updateLights(E.state.lightsArray),w.sortObjects===!0&&T.sort(Ae,Ie),On=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,On&&Ce.addToRenderList(T,L),this.info.autoReset===!0&&this.info.reset(),gt===!0&&ee.beginShadows();const Y=E.state.shadowsArray;if(pe.render(Y,L,B),gt===!0&&ee.endShadows(),(q&&S.hasRenderPass())===!1){const Pe=T.opaque,ve=T.transmissive;if(E.setupLights(),B.isArrayCamera){const Ee=B.cameras;if(ve.length>0)for(let ke=0,He=Ee.length;ke<He;ke++){const lt=Ee[ke];lu(Pe,ve,L,lt)}On&&Ce.render(L);for(let ke=0,He=Ee.length;ke<He;ke++){const lt=Ee[ke];ou(T,L,lt,lt.viewport)}}else ve.length>0&&lu(Pe,ve,L,B),On&&Ce.render(L),ou(T,L,B)}$!==null&&z===0&&(Ke.updateMultisampleRenderTarget($),Ke.updateRenderTargetMipmap($)),q&&S.end(w),L.isScene===!0&&L.onAfterRender(w,L,B),Me.resetDefaultState(),D=-1,W=null,v.pop(),v.length>0?(E=v[v.length-1],Ke.setTextureUnits(E.state.textureUnits),gt===!0&&ee.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,P!==null&&P.renderEnd()};function dl(L,B,J,q){if(L.visible===!1)return;if(L.layers.test(B.layers)){if(L.isGroup)J=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(B);else if(L.isLight)E.pushLight(L),L.castShadow&&E.pushShadow(L);else if(L.isSprite){const Pe=B.isArrayCamera?bt:qe;if(!L.frustumCulled||L.intersectsFrustum(Pe)){q&&Ht.setFromMatrixPosition(L.matrixWorld).applyMatrix4(at);const ve=oe.update(L),Ee=L.material;Ee.visible&&T.push(L,ve,Ee,J,Ht.z,null,B)}}else if(L.isMesh||L.isLine||L.isPoints){const Pe=B.isArrayCamera?bt:qe;if(!L.frustumCulled||L.intersectsFrustum(Pe)){const ve=oe.update(L),Ee=L.material;if(q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ht.copy(L.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ht.copy(ve.boundingSphere.center)),Ht.applyMatrix4(L.matrixWorld).applyMatrix4(at)),Array.isArray(Ee)){const ke=ve.groups;for(let He=0,lt=ke.length;He<lt;He++){const Ne=ke[He],rt=Ee[Ne.materialIndex];rt&&rt.visible&&T.push(L,ve,rt,J,Ht.z,Ne,B)}}else Ee.visible&&T.push(L,ve,Ee,J,Ht.z,null,B)}}}const _e=L.children;for(let Pe=0,ve=_e.length;Pe<ve;Pe++)dl(_e[Pe],B,J,q)}function ou(L,B,J,q){const{opaque:Y,transmissive:_e,transparent:Pe}=L;E.setupLightsView(J),gt===!0&&ee.setGlobalState(w.clippingPlanes,J),q&&me.viewport(te.copy(q)),Y.length>0&&ka(Y,B,J),_e.length>0&&ka(_e,B,J),Pe.length>0&&ka(Pe,B,J),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function lu(L,B,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){const Ne=Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new Yn(1,1,{generateMipmaps:!0,type:Ne?li:Sn,minFilter:Ti,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const _e=E.state.transmissionRenderTarget[q.id],Pe=q.viewport||te;_e.setSize(Pe.z*w.transmissionResolutionScale,Pe.w*w.transmissionResolutionScale);const ve=w.getRenderTarget(),Ee=w.getActiveCubeFace(),ke=w.getActiveMipmapLevel();w.setRenderTarget(_e),w.getClearColor(Z),G=w.getClearAlpha(),G<1&&w.setClearColor(16777215,.5),w.clear(),On&&Ce.render(J);const He=w.toneMapping;w.toneMapping=Zi;const lt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),gt===!0&&ee.setGlobalState(w.clippingPlanes,q),ka(L,J,q),Ke.updateMultisampleRenderTarget(_e),Ke.updateRenderTargetMipmap(_e),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let rt=0,zt=B.length;rt<zt;rt++){const wt=B[rt],{object:yt,geometry:rn,material:Le,group:un}=wt;if(Le.side===mn&&yt.layers.test(q.layers)){const _t=Le.side;Le.side=_n,Le.needsUpdate=!0,cu(yt,J,q,rn,Le,un),Le.side=_t,Le.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ke.updateMultisampleRenderTarget(_e),Ke.updateRenderTargetMipmap(_e))}w.setRenderTarget(ve,Ee,ke),w.setClearColor(Z,G),lt!==void 0&&(q.viewport=lt),w.toneMapping=He}function ka(L,B,J){const q=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,_e=L.length;Y<_e;Y++){const Pe=L[Y],{object:ve,geometry:Ee,group:ke}=Pe;let He=Pe.material;He.allowOverride===!0&&q!==null&&(He=q),ve.layers.test(J.layers)&&cu(ve,B,J,Ee,He,ke)}}function cu(L,B,J,q,Y,_e){P!==null&&Y.isNodeMaterial&&P.setObject(L,Y),L.onBeforeRender(w,B,J,q,Y,_e),L.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Y.onBeforeRender(w,B,J,q,L,_e),Y.transparent===!0&&Y.side===mn&&Y.forceSinglePass===!1?(Y.side=_n,Y.needsUpdate=!0,w.renderBufferDirect(J,B,q,Y,L,_e),Y.side=ys,Y.needsUpdate=!0,w.renderBufferDirect(J,B,q,Y,L,_e),Y.side=mn):w.renderBufferDirect(J,B,q,Y,L,_e),L.onAfterRender(w,B,J,q,Y,_e)}function hu(L){let B=0;for(const J of L)J.texture!==null&&B++;return B}function zr(L,B,J){B.isScene!==!0&&(B=Tn);const q=ze.get(L),Y=E.state.lights,_e=E.state.shadowsArray,Pe=Y.state.version,ve=ie.getParameters(L,Y.state,_e,B,J,E.state.lightProbeGridArray),Ee=ie.getProgramCacheKey(ve);let ke=q.programs;q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;const He=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;q.envMap=U.get(L.envMap||q.environment,He),q.envMapRotation=q.environment!==null&&L.envMap===null?B.environmentRotation:L.envMapRotation,ke===void 0&&(L.addEventListener("dispose",tt),ke=new Map,q.programs=ke,q.programVariants=new Map);let lt=ke.get(Ee);if(lt!==void 0){if(q.currentProgram===lt&&q.lightsStateVersion===Pe)return fu(L,ve),lt}else ve.uniforms=ie.getUniforms(L),P!==null&&L.isNodeMaterial&&P.build(L,J,ve),L.onBeforeCompile(ve,w),lt=ie.acquireProgram(ve,Ee),ke.set(Ee,lt),q.uniforms=ve.uniforms;const Ne=q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ne.clippingPlanes=ee.uniform),fu(L,ve),q.needsLights=fp(L),q.lightsStateVersion=Pe,q.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.sunLights.value=Y.state.sun,Ne.sunLightShadows.value=Y.state.sunShadow,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ne.sunShadowCascade.value=Y.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=hu(E.state.lightProbeGridArray),q.currentProgram=lt,q.uniformsList=null,lt}function cp(L,B,J,q,Y){const _e=ze.get(L),Pe=_e.currentProgram.id+","+q+","+Y;let ve=_e.programVariants.get(Pe);return ve===void 0?(ve=zr(L,B,J),_e.programVariants.set(Pe,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=q,_e.toneMapping=Y),ve}function uu(L){if(L.uniformsList===null){const B=L.currentProgram.getUniforms();L.uniformsList=Po.seqWithValue(B.seq,L.uniforms)}return L.uniformsList}function fu(L,B){const J=ze.get(L);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function hp(L,B,J,q,Y){B.isScene!==!0&&(B=Tn),Ke.resetTextureUnits();const _e=B.fog,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,ve=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ot.workingColorSpace,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,ke=U.get(q.envMap||Pe,Ee),He=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,lt=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!J.morphAttributes.position,rt=!!J.morphAttributes.normal,zt=!!J.morphAttributes.color;let wt=Zi;q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(wt=w.toneMapping);const yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,rn=yt!==void 0?yt.length:0,Le=ze.get(q),un=E.state.lights;if(gt===!0&&(Ut===!0||L!==W)){const Rt=L===W&&q.id===D;ee.setState(q,L,Rt)}let _t=!1,Ts=!1;q.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==un.state.version||Y.isBatchedMesh&&Le.batching===!1||!Y.isBatchedMesh&&Le.batching===!0||Y.isBatchedMesh&&Le.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Le.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Le.instancing===!1||!Y.isInstancedMesh&&Le.instancing===!0||Y.isSkinnedMesh&&Le.skinning===!1||!Y.isSkinnedMesh&&Le.skinning===!0||Y.isInstancedMesh&&Le.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Le.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Le.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Le.instancingMorph===!1&&Y.morphTexture!==null||Le.envMap!==ke||q.fog===!0&&Le.fog!==_e||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ee.numPlanes||Le.numIntersection!==ee.numIntersection)||Le.vertexAlphas!==He||Le.vertexTangents!==lt||Le.morphTargets!==Ne||Le.morphNormals!==rt||Le.morphColors!==zt||Le.morphTargetsCount!==rn||Le.numLightProbeGrids!==hu(E.state.lightProbeGridArray)?_t=!0:(Le.outputColorSpace!==ve||Le.toneMapping!==wt)&&(Ts=!0):(_t=!0,Le.__version=q.version);let an=Le.currentProgram;(_t===!0||Ts===!0)&&(an=Ts===!0?cp(q,B,Y,ve,wt):zr(q,B,Y),P&&q.isNodeMaterial&&P.onUpdateProgram(q,an,Le));let za=!1,ss=!1,As=!1;const ut=an.getUniforms(),nn=Le.uniforms;if(me.useProgram(an.program)&&(za=!0,ss=!0,As=!0),q.id!==D&&(D=q.id,ss=!0),za||W!==L){me.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ut.setValue(V,"projectionMatrix",L.projectionMatrix),ut.setValue(V,"viewMatrix",L.matrixWorldInverse);const Jt=ut.map.cameraPosition;Jt!==void 0&&Jt.setValue(V,kt.setFromMatrixPosition(L.matrixWorld)),It.logarithmicDepthBuffer&&ut.setValue(V,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ut.setValue(V,"isOrthographic",L.isOrthographicCamera===!0),W!==L&&(W=L,ss=!0,As=!0)}if(Le.needsLights&&(un.state.sunShadowMap.length>0&&ut.setValue(V,"sunShadowMap",un.state.sunShadowMap,Ke),un.state.directionalShadowMap.length>0&&ut.setValue(V,"directionalShadowMap",un.state.directionalShadowMap,Ke),un.state.spotShadowMap.length>0&&ut.setValue(V,"spotShadowMap",un.state.spotShadowMap,Ke),un.state.pointShadowMap.length>0&&ut.setValue(V,"pointShadowMap",un.state.pointShadowMap,Ke)),Y.isSkinnedMesh){ut.setOptional(V,Y,"bindMatrix"),ut.setOptional(V,Y,"bindMatrixInverse");const Rt=Y.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ut.setValue(V,"boneTexture",Rt.boneTexture,Ke))}Y.isBatchedMesh&&(ut.setOptional(V,Y,"batchingTexture"),ut.setValue(V,"batchingTexture",Y._matricesTexture,Ke),ut.setOptional(V,Y,"batchingIdTexture"),ut.setValue(V,"batchingIdTexture",Y._indirectTexture,Ke),ut.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ut.setValue(V,"batchingColorTexture",Y._colorsTexture,Ke));const $n=J.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&O.update(Y,J,an),(ss||Le.receiveShadow!==Y.receiveShadow)&&(Le.receiveShadow=Y.receiveShadow,ut.setValue(V,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(nn.envMapIntensity.value=B.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=j5()),ss){if(ut.setValue(V,"toneMappingExposure",w.toneMappingExposure),Le.needsLights&&up(nn,As),_e&&q.fog===!0&&de.refreshFogUniforms(nn,_e),de.refreshMaterialUniforms(nn,q,re,ae,E.state.transmissionRenderTarget[L.id]),Le.needsLights&&Le.numLightProbeGrids>0){const Rt=b;let Jt=0;for(const fi of E.state.lightProbeGridArray)fi.texture!==null&&(Rt.textures[Jt]=fi.texture,Rt.min[Jt]=fi.boundingBox.min,Rt.max[Jt]=fi.boundingBox.max,Rt.resolution[Jt]=fi.resolution,Rt.intensity[Jt]=fi.intensity,Jt++);for(const fi in Rt)Rt[fi].length=Jt;nn.probesSH.value=Rt.textures,nn.probesMin.value=Rt.min,nn.probesMax.value=Rt.max,nn.probesResolution.value=Rt.resolution,nn.probesIntensity.value=Rt.intensity}Po.upload(V,uu(Le),nn,Ke)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Po.upload(V,uu(Le),nn,Ke),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ut.setValue(V,"center",Y.center),ut.setValue(V,"modelViewMatrix",Y.modelViewMatrix),ut.setValue(V,"normalMatrix",Y.normalMatrix),ut.setValue(V,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const Rt=q.uniformsGroups;for(let Jt=0,fi=Rt.length;Jt<fi;Jt++){const pu=Rt[Jt];Se.update(pu,an),Se.bind(pu,an)}}return an}function up(L,B){L.ambientLightColor.needsUpdate=B,L.sunLights.needsUpdate=B,L.sunLightShadows.needsUpdate=B,L.directionalLights.needsUpdate=B,L.directionalLightShadows.needsUpdate=B,L.pointLights.needsUpdate=B,L.pointLightShadows.needsUpdate=B,L.spotLights.needsUpdate=B,L.spotLightShadows.needsUpdate=B,L.rectAreaLights.needsUpdate=B,L.hemisphereLights.needsUpdate=B}function fp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(L,B,J){const q=ze.get(L);q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ze.get(L.texture).__webglTexture=B,ze.get(L.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,B){const J=ze.get(L);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(L,B=0,J=0){$=L,H=B,z=J;let q=null,Y=!1,_e=!1;if(L){const ve=ze.get(L);if(ve.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(V.FRAMEBUFFER,ve.__webglFramebuffer),te.copy(L.viewport),ne.copy(L.scissor),fe=L.scissorTest,me.viewport(te),me.scissor(ne),me.setScissorTest(fe),D=-1;return}else if(ve.__webglFramebuffer===void 0)Ke.setupRenderTarget(L);else if(ve.__hasExternalTextures)Ke.rebindTextures(L,ze.get(L.texture).__webglTexture,ze.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const He=L.depthTexture;if(ve.__boundDepthTexture!==He){if(He!==null&&ze.has(He)&&(L.width!==He.image.width||L.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(L)}}const Ee=L.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);const ke=ze.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ke[B])?q=ke[B][J]:q=ke[B],Y=!0):L.samples>0&&Ke.useMultisampledRTT(L)===!1?q=ze.get(L).__webglMultisampledFramebuffer:Array.isArray(ke)?q=ke[J]:q=ke,te.copy(L.viewport),ne.copy(L.scissor),fe=L.scissorTest}else te.copy(xe).multiplyScalar(re).round(),ne.copy(Be).multiplyScalar(re).round(),fe=Xe;if(J!==0&&(q=N),me.bindFramebuffer(V.FRAMEBUFFER,q)&&me.drawBuffers(L,q),me.viewport(te),me.scissor(ne),me.setScissorTest(fe),Y){const ve=ze.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,J)}else if(_e){const ve=B;for(let Ee=0;Ee<L.textures.length;Ee++){const ke=ze.get(L.textures[Ee]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ee,ke.__webglTexture,J,ve)}}else if(L!==null&&J!==0){const ve=ze.get(L.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ve.__webglTexture,J)}D=-1};function du(L){const B=ze.get(L);return(B.__readFormat!==L.format||B.__readType!==L.type)&&(B.__readFormat=L.format,B.__readType=L.type,B.__formatReadable=It.textureFormatReadable(L.format),B.__typeReadable=It.textureTypeReadable(L.type)),B}this.readRenderTargetPixels=function(L,B,J,q,Y,_e,Pe,ve=0){if(!(L&&L.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ee=Ee[Pe]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){const ke=me.getBoundFramebuffer(V.READ_FRAMEBUFFER);me.bindFramebuffer(V.READ_FRAMEBUFFER,Ee);try{const He=L.textures[ve],lt=He.format,Ne=He.type;L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ve);const rt=du(He);if(rt.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=L.width-q&&J>=0&&J<=L.height-Y&&V.readPixels(B,J,q,Y,ue.convert(lt),ue.convert(Ne),_e)}finally{me.bindFramebuffer(V.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(L,B,J,q,Y,_e,Pe,ve=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ee=Ee[Pe]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(B>=0&&B<=L.width-q&&J>=0&&J<=L.height-Y){const ke=me.getBoundFramebuffer(V.READ_FRAMEBUFFER);me.bindFramebuffer(V.READ_FRAMEBUFFER,Ee);const He=L.textures[ve],lt=He.format,Ne=He.type;L.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ve);const rt=du(He);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const zt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,zt),V.bufferData(V.PIXEL_PACK_BUFFER,_e.byteLength,V.STREAM_READ),V.readPixels(B,J,q,Y,ue.convert(lt),ue.convert(Ne),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(V.READ_FRAMEBUFFER,ke);const wt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await u1(V,wt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,zt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,_e),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(zt),V.deleteSync(wt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,B=null,J=0){const q=Math.pow(2,-J),Y=Math.floor(L.image.width*q),_e=Math.floor(L.image.height*q),Pe=B!==null?B.x:0,ve=B!==null?B.y:0;Ke.setTexture2D(L,0),me.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Pe,ve,Y,_e),me.unbindTexture()},this.copyTextureToTexture=function(L,B,J=null,q=null,Y=0,_e=0){let Pe,ve,Ee,ke,He,lt,Ne,rt,zt;const wt=L.isCompressedTexture?L.mipmaps[_e]:L.image;if(J!==null)Pe=J.max.x-J.min.x,ve=J.max.y-J.min.y,Ee=J.isBox3?J.max.z-J.min.z:1,ke=J.min.x,He=J.min.y,lt=J.isBox3?J.min.z:0;else{const ut=Math.pow(2,-Y);Pe=Math.floor(L.width*ut),ve=Math.floor(L.height*ut),L.isDataArrayTexture?Ee=wt.depth:L.isData3DTexture?Ee=Math.floor(wt.depth*ut):Ee=1,ke=0,He=0,lt=0}q!==null?(Ne=q.x,rt=q.y,zt=q.z):(Ne=0,rt=0,zt=0);const yt=ue.convert(B.format),rn=ue.convert(B.type);let Le;B.isData3DTexture?(Ke.setTexture3D(B,0),Le=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ke.setTexture2DArray(B,0),Le=V.TEXTURE_2D_ARRAY):(Ke.setTexture2D(B,0),Le=V.TEXTURE_2D),me.activeTexture(V.TEXTURE0),me.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),me.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),me.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);const un=me.getParameter(V.UNPACK_ROW_LENGTH),_t=me.getParameter(V.UNPACK_IMAGE_HEIGHT),Ts=me.getParameter(V.UNPACK_SKIP_PIXELS),an=me.getParameter(V.UNPACK_SKIP_ROWS),za=me.getParameter(V.UNPACK_SKIP_IMAGES);me.pixelStorei(V.UNPACK_ROW_LENGTH,wt.width),me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,wt.height),me.pixelStorei(V.UNPACK_SKIP_PIXELS,ke),me.pixelStorei(V.UNPACK_SKIP_ROWS,He),me.pixelStorei(V.UNPACK_SKIP_IMAGES,lt);const ss=L.isDataArrayTexture||L.isData3DTexture,As=B.isDataArrayTexture||B.isData3DTexture;if(L.isDepthTexture){const ut=ze.get(L),nn=ze.get(B),$n=ze.get(ut.__renderTarget),Rt=ze.get(nn.__renderTarget);me.bindFramebuffer(V.READ_FRAMEBUFFER,$n.__webglFramebuffer),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Jt=0;Jt<Ee;Jt++)ss&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.get(L).__webglTexture,Y,lt+Jt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ze.get(B).__webglTexture,_e,zt+Jt)),V.blitFramebuffer(ke,He,ke+Pe,He+ve,Ne,rt,Ne+Pe,rt+ve,V.DEPTH_BUFFER_BIT,V.NEAREST);me.bindFramebuffer(V.READ_FRAMEBUFFER,null),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||L.isRenderTargetTexture||ze.has(L)){const ut=ze.get(L),nn=ze.get(B);me.bindFramebuffer(V.READ_FRAMEBUFFER,I),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let $n=0;$n<Ee;$n++)ss?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ut.__webglTexture,Y,lt+$n):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ut.__webglTexture,Y),As?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nn.__webglTexture,_e,zt+$n):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,nn.__webglTexture,_e),Y!==0?V.blitFramebuffer(ke,He,ke+Pe,He+ve,Ne,rt,Ne+Pe,rt+ve,V.COLOR_BUFFER_BIT,V.NEAREST):As?V.copyTexSubImage3D(Le,_e,Ne,rt,zt+$n,ke,He,Pe,ve):V.copyTexSubImage2D(Le,_e,Ne,rt,ke,He,Pe,ve);me.bindFramebuffer(V.READ_FRAMEBUFFER,null),me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else As?L.isDataTexture||L.isData3DTexture?V.texSubImage3D(Le,_e,Ne,rt,zt,Pe,ve,Ee,yt,rn,wt.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Le,_e,Ne,rt,zt,wt.width,wt.height,Ee,yt,wt.data):V.texSubImage3D(Le,_e,Ne,rt,zt,Pe,ve,Ee,yt,rn,wt):L.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,_e,Ne,rt,Pe,ve,yt,rn,wt.data):L.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,_e,Ne,rt,wt.width,wt.height,yt,wt.data):V.texSubImage2D(V.TEXTURE_2D,_e,Ne,rt,Pe,ve,yt,rn,wt);me.pixelStorei(V.UNPACK_ROW_LENGTH,un),me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_t),me.pixelStorei(V.UNPACK_SKIP_PIXELS,Ts),me.pixelStorei(V.UNPACK_SKIP_ROWS,an),me.pixelStorei(V.UNPACK_SKIP_IMAGES,za),_e===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Le),me.unbindTexture()},this.initRenderTarget=function(L){ze.get(L).__webglFramebuffer===void 0&&Ke.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ke.setTextureCube(L,0):L.isData3DTexture?Ke.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ke.setTexture2DArray(L,0):Ke.setTexture2D(L,0),me.unbindTexture()},this.resetState=function(){H=0,z=0,$=null,me.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function Xs(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Mt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in u.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(u.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in u.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(u.morphAttributes[_]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=u.index.count;else if(u.attributes.position!==void 0)_=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Vf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let M=0;M<a[h].length;++M)d.push(a[h][M][f]);const _=Vf(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function Vf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=h.isInterleavedBufferAttribute?bn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Dn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let _=0;_<t;_++){const M=h.getComponent(f,_);o.setComponent(f+u,_,M)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const e6=new Float64Array(1);new Int32Array(e6.buffer);function Wf(i,e){if(e===Qp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Vc||e===zd){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Vc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const Vh=["সুরমা নদী","মালনীছড়া চা বাগান","জৈন্তাপুর","জৈন্তাপুর বাজার","জাফলং","বিছানাকান্দি",...Pi.map(i=>i.bn)],Wh=[{label:"Keane Bridge · সুরমা",x:-10,d:12,story:"Red steel crosses the Surma at Keane Bridge. Beside it stands the riverside clock tower of Ali Amjad. Look up at the dial to check the time.",action:"Sketch the bridge",flag:"bridge"},{label:"Malnicherra · চা বাগান",x:he(402)-12,d:402,story:"Pick the tender tip with two young leaves. Anila will brew a cup of garden tea for you.",action:"Pick two leaves and a bud",flag:"leaves"},{label:"Jaflong · পিয়াইন নদী",x:he(1470)-11,d:1461,story:"The Piyain runs down from the Khasi Hills. Watch the boats drift past the smooth stones on its banks.",action:"Record a river memory",flag:"piyain"},...Pi.map(i=>({...i,label:i.name+" · "+i.bn,x:he(i.d)-9}))];function t6(i,e){const o=[];let l=new mt;const c=new Map;function h(m){l=new mt,l.position.set(he(m),Ze(m),-m),i.add(l),o.push({group:l,d:m})}function u(m,v,S,w,R,P=0,N=0,I=0){m.index&&(m=m.toNonIndexed()),m.rotateX(P),m.rotateY(N),m.rotateZ(I),m.translate(S,w,R),c.has(v)||c.set(v,[]),c.get(v).push(m)}function f(m,v,S,w,R,P,N,I=0){u(new Pt(R,P,N),m,v,S,w,0,0,I)}function d(){for(const[m,v]of c){const S=new Oe(Xs(v),new St({color:m,map:[9735296,5791064,12958631,7500910].includes(m)?e:null,bumpMap:[16052959,15262936,12371140,16775399].includes(m)?e:null,bumpScale:.035,roughness:.63}));S.castShadow=S.receiveShadow=!0,l.add(S)}c.clear()}function _(m,v,S,w,R,P,N=0){const I=document.createElement("canvas");I.width=768,I.height=176;const k=I.getContext("2d");k.fillStyle="#075548",k.fillRect(0,0,768,176),k.strokeStyle=k.fillStyle="#fff4cc",k.lineWidth=6,k.strokeRect(9,9,750,158),k.textAlign="center",k.font="700 78px Sylhet, sans-serif",k.fillText(m,384,115,700);const H=new Oa(I);H.colorSpace=Gt;const z=new Oe(new En(R,P),new Dt({map:H}));l.add(z),z.position.set(v,S,w),z.rotation.y=N}for(let m=0;m<At.length;m++)h(At[m]-21),_(Vh[m],5.8,3.12,0,4,.89);h(0),f(2041639,-35,3.36,-22,46,.53,5.7);for(let m=0;m<3;m++){const v=-19.5-m*15;f(8811617,v+6.8,-.8,-22,1.55,8.32,6);for(const S of[-24.55,-19.45]){f(12072481,v,3.74,S,15,.43,.31),f(12072481,v,8.46,S,9,.35,.32),f(12072481,v,4.7,S,15,.13,.15);for(const w of[-1,1])f(12072481,v+w*6,6.1,S,5.62,.32,.31,-w*1.01);for(let w=-1;w<=1;w++)f(12072481,v+3*w,6.1,S,5.4,.17,.2,w===0?1.01:-1.01),f(12072481,v+3*w+1.5,6.1,S,.18,4.7,.21)}for(let S=-4;S<=4;S+=2)f(12072481,v+S,8.49,-22,.24,.2,5.32)}const M=-10.4,p=-17;f(9518633,M,3.49,p,2.5,7,2.5);for(const m of[-1.18,1.18])for(const v of[-1.18,1.18])f(16769953,M+m,3.68,p+v,.16,7.35,.16);for(const m of[.28,.67,5.29,5.56,7.47,10.49,10.86])f(16769953,M,m,p,2.91,.22,2.91);f(9384480,M,8.64,p,2.55,3.79,2.55),u(new ts(2.17,2.64,4),4274996,M,12.23,p,0,Math.PI/4),f(16769953,M,13.7,p,.06,1.1,.06);for(let m=0;m<4;m++){const v=m*Math.PI/2;for(const S of[-.67,0,.67])f(2041639,M+1.26*Math.sin(v)+S*Math.cos(v),3.55,p+1.26*Math.cos(v)-S*Math.sin(v),m%2?.04:.37,2.56,m%2?.37:.04)}yn.push([M,-p,1.43,1.43]);const g=[];for(let m=0;m<4;m++){const v=new mt;v.rotation.y=m*Math.PI/2,v.position.set(M,9,p),l.add(v);const S=new Oe(new _r(1.1,48),new Dt({color:16769953}));S.position.z=1.295,v.add(S);for(let w=0;w<12;w++){const R=new Oe(new Pt(.056,.182,.013),new Dt({color:2041639}));R.rotation.z=-Math.PI*w/6,R.position.set(.91*Math.sin(-R.rotation.z),.91*Math.cos(R.rotation.z),1.32),v.add(R)}for(const w of[.54,.79]){const R=new mt,P=new Oe(new Pt(.066,w,.032),new Dt({color:2041639}));R.position.z=1.36,P.position.y=w/2,R.add(P),v.add(R),g.push(R)}}_("কীন ব্রিজ • সিলেট",-10,1.82,-12,3.3,.83,.6),f(7421218,-10,.78,-12,.12,1.65,.12),d();const x=[],y=[],b=[];for(const m of ta){if(h(m),m===1470){for(let v=0;v<260;v++){const S=m+Math.sin(v*31.44)*23,w=Qe(S).near+Math.sin(v*4.61)*1.63+.32,R=.13+.49*Math.sin(v*43.53)**4,P=Math.max(wn(w,S)-.21,Qe(S).level-R*.38);u(new ps(R,1).scale(1.28,.8,.91),[9735296,5791064,12958631,7500910][v%4],w-he(m),P-Ze(m),m-S,0,v,v*.16)}_("জাফলং • পিয়াইন",-11,1.84,9,3,.78,Math.PI/2),f(7421218,-11,.78,9,.12,1.65,.12)}d(),h(m),y.push(l);for(let v=0;v<10;v++)f(v%2?8803121:10249022,-.85+v*.23,.34,0,.216,.13,1.65);for(const v of[-.77,.77])f(7421218,-.82,-.23,v,.12,2.24,.12),f(16759875,-.82,.84,v,.15,.16,.15);f(7421218,.7,1.45,-.78,.09,2.26,.1),_("নৌকা • BOAT",.7,2.28,-.78,2.25,.56,1.31),d();for(let v=0;v<3;v++){h(m),x.push(l);const S=[12072481,362076,2315899][v];for(const w of[-1,1])for(let R=0;R<3;R++){const P=new En(1,1,32,1),N=P.attributes.position;for(let k=0;k<=32;k++){const H=(k-16)/16;for(let z=0;z<=1;z++){const $=R+z,D=[.54,.75,.85,.88][$]*(1-H*H),W=[-.28,.12,.38,.434][$]+.52*H**4;N.setXYZ(k+z*33,w*D,W,H*3.65)}}P.computeVertexNormals();const I=new Oe(P,new St({color:[7421218,S,13409113][R],side:mn}));I.castShadow=!0,l.add(I)}for(let w=-6;w<=6;w++)f(7421218,0,.155+.44*(w/8)**4,w*.42,1.5*(1-(w/8)**2),.1,.4);for(const w of[-1.69,1.94])f(11897169,0,.33,w,1.22,.09,.33);if(v!==2){for(const w of[-.98,-.26,.46,1.18,1.9])u(new Jn(.82,.029,6,20,Math.PI),7421218,0,.38,w);u(new Ct(.796,.796,2.84,24,1,!0,-Math.PI/2,Math.PI),v===0?11963224:3565689,0,.38,.46,-Math.PI/2)}if(v===2){f(12618571,0,.505,0,1.68,.105,.47);for(const w of[-1,1]){const R=new mt;R.position.set(w*.27,.73,.41),l.add(R),b.push(R);for(const[P,N,I,k,H]of[[1.02,2.25,.046,.046,13277018],[2.22,.72,.11,.21,7815458]]){const z=new Oe(new Pt(N,I,k),new St({color:H}));z.position.x=w*P,R.add(z)}}d();continue}f(2041639,0,.85,-1.76,.043,1.6,.05),f(362076,.399,1.42,-1.76,.76,.45,.036),u(new _r(.14,24),15019556,.385,1.42,-1.735),u(new _r(.14,24),15019556,.385,1.42,-1.79,0,Math.PI),d()}}const T=[];for(const m of Pi){const v=m.d;h(v);const S=l;T.push({board:S,x:he(v)-9,d:v}),_(m.bn,-9,1.91,0,3.4,.84,.92),_("PHOTO   •   FUEL",-9,1.23,0,2.5,.48,.92);for(const w of[-1,1])f(7421218,-9+w*.58,.79,-w*.78,.11,1.65,.11);if(d(),h(v),f(16769953,-9,.72,3,.72,1.44,.72),f(12072481,-9,.42,3,.76,.84,.76),f(2041639,-8.62,1.13,3,.06,.32,.55),f(12072481,-9,1.48,3,.83,.12,.83),_("FUEL",-8.57,1.15,3,.55,.24,Math.PI/2),yn.push([he(v)-9,v-3,.44,.44]),m.flag==="stones")for(let w=0;w<355;w++){const R=v+Math.sin(w*2.43)*39,P=Qe(R),I=w%3===0||Math.abs(R-2506)<2.4?P.far-.8+Math.cos(w*4.2)**2:P.near+.2+2.2*Math.sin(w*14.3)**2,k=.16+.78*Math.sin(w*4.17)**6,H=Math.max(wn(I,R)-.26,4.9-k*.22);u(new ps(k,1).scale(1.34,.77,1),[16052959,15262936,12371140,16775399][w%4],I-he(v),H-Ze(v),v-R,0,w,w*.14)}if(m.flag==="swamp")for(const[w,R]of Ms.entries()){const P=R.x-he(v),N=v-R.d,I=Qe(R.d).level-Ze(v),k=[4601894,5325614,5851701][w%3];u(new Ct(.24,.46,6.4,10),k,P,I+2.9,N);for(let H=0;H<6;H++){const z=w*1.6+H*Math.PI/3,$=(te,ne,fe,Z,G)=>{const K=new F(fe*Math.cos(z),Z,fe*Math.sin(z)),ae=new Ct(G*.4,G,K.length(),7);ae.applyQuaternion(new ci().setFromUnitVectors(new F(0,1,0),K.clone().normalize())),u(ae,k,P+te*Math.cos(z)+K.x/2,I+ne+Z/2,N+te*Math.sin(z)+K.z/2)};$(.16,1.1+H*.11,1.05,-2.1,.24);const D=3.4+1.55*Math.cos(H+w),W=1.85+H*.38+.4*Math.sin(w);$(.05,W,D,2.55,.23),$(D*.56,W+1.4,D*.13,2.3,.11),H%2===0&&$(D*.9,W+2.3,.36,-1.35-.54*Math.sin(w),.027)}}if(m.flag==="swamp"||m.flag==="estate"){const w=m.flag==="swamp",R=-14,P=-5,N=w?8:2.9,I=w?7421218:15784880;yn.push([he(v)+R,v-P,2.18,2.18]);for(const H of[-1,1])for(const z of[-1,1])if(f(I,R+1.86*H,N*.5-.31,P+1.86*z,.23,N+1,.23),w)for(let $=0;$<2;$++)f(7421218,R,1.65+$*2.85,P+1.86*z,4.65,.14,.15,H*.61);const k=N-2.38;f(7421218,R,k,P,4.74,.24,4.74);for(const H of[-1,1]){f(I,R+2.21*H,k+1,P,.1,.14,4.5),f(I,R,k+1,P+2.21*H,4.5,.14,.1);for(let z=-5;z<=5;z++)f(I,R+z*.4,k+.5,P+2.21*H,.056,1,.056),f(I,R+2.21*H,k+.5,P+z*.4,.056,1,.056)}for(let H=0;H<2;H++)u(new ts(4-H*.42,1.52,4),H?11749672:7614243,R,N+.55+H*.34,P,0,Math.PI/4);if(!w){for(let H=0;H<5;H++)f(11766113,R+2.5+H*.28,.32-H*.12,P,.4,.31,2);for(let H=0;H<7;H++)u(new Ct(.26,.18,.51,10),11959352,R+3.3,.29,P+3+H*.58)}}if(m.flag==="haor")for(const w of[-16,15,29]){const R=Qe(v-w).near-he(v)+.2;f(7421218,R,1.9,w,.11,6,.11),f(7421218,R-2,2.6,w,8,.11,.11,-.29);for(let P=-5;P<=5;P++){const N=P*.48,I=.29+N*N*.067;f(12363132,R-5.8,I,w+N,4.8,.026,.028),f(12363132,R-5.8+N,I,w,.026,.025,4.8)}for(const P of[-1,1])for(const N of[-1,1]){const I=new F(P*2.4,-2.96,N*2.4),k=new Ct(.034,.046,I.length(),6);k.applyQuaternion(new ci().setFromUnitVectors(new F(0,1,0),I.clone().normalize())),u(k,11174214,R-5.8+P*1.2,2.19,w+N*1.2)}}d()}h(6350);const E=l;for(let m=0;m<15;m++){const v=-35+Math.sin(m*7)*4,S=6+Math.sin(m*3)+m*.17,w=m*1.72-14,R=m%3?2828325:16774886;for(const P of[-1,1])u(new Pt(.19,.06,.52),R,v,S+.086,w+P*.233,-P*.39),u(new Pt(.12,.05,.4),R,v,S+.134,w+P*.652,P*.23);f(R,v,S,w,.42,.1,.095)}d();for(const m of[ji-3,Ft+3]){h(m);for(let v=-5;v<=5;v++)f(v%2?16769953:12072481,v,.72,0,1,.47,.21);for(const v of[-1,1])f(7421218,v*1.5,1,0,.16,2.4,.16);_("↶   TURN AROUND",0,2.12,0,4,.88,m<0?Math.PI:0),d()}h(402),_("মালনীছড়া চা বাগান",-12,1.92,0,3.65,.9,.66),f(7421218,-12,.86,0,.13,1.8,.13),d();for(const m of[0,390,660,1120,1470,1770,2500,4300,5250,6350]){h(m);const v=(w,R)=>he(m-R)-he(m)+w,S=(w,R)=>wn(he(m)+w,m-R)-Ze(m);if(m===0||m===5250){const w=m===0?8:17,R=Qe(m-w),P=R.near-he(m);for(let N=0;N<10;N++){const I=(R.level-Ze(m))*(1-N/10);f(m?10051875:11574917,P+.58*N,I-.15,w,.64,.35,5.1);for(const k of[-1,1])f(m?7620899:9735296,P+.58*N,I,w+2.42*k,.62,.46,.28)}for(const N of[-1,1]){f(7421218,P+.26,1.06,w+2.4*N,.13,4.8,.13);for(let I=0;I<5;I++)f(16769953,P+.26,.41+I*.083,w+2.4*N,.157,.048,.157)}_(m?"সারি নদী • লালাখাল":"সুরমা ঘাট",P+.26,2.72,w,4.86,.64,Math.PI/2)}if(m===390||m===4300)for(let w=0;w<8;w++){const R=(m===390?-8:8)+.72*(w%4),P=v(-11.7-Math.floor(w/4)*.82,R),N=S(P,R);u(new Ct(.343,.202,.77,14),11763009,P,N+.383,R);for(let I=0;I<6;I++)u(new Jn(.223+I*.023,.018,4,16),7423263,P,N+.107+I*.121,R,Math.PI/2);for(let I=0;I<6;I++)u(new ps(.159,0),[5803300,8760888,4352291][I%3],P+.16*Math.sin(I),N+.738+.046*Math.cos(w+I),R+.16*Math.cos(I))}if(m===660){for(let R=0;R<24;R++){const P=R>=18?10:3+Math.max(0,Math.floor((R-12)/3));for(let N=0;N<10;N++)N>=P&&N<10-P||R>20&&N%4<R-21||f([9917241,11563595,8406578,7819838][(N*7+R*R)%4],-11.9,.19*R-.15,(N-4.5)*.484+.1*(R%2),1.36-.02*R,.185,.477)}for(const R of[-1,1]){yn.push([he(m)+-11.9,m+R*1.7,.75,.79]);for(let P=0;P<14;P++)u(new ps(.31,0),4742443,-11.9+.32*Math.cos(P),3.65+.33*Math.sin(P),1.64*R+.51*Math.cos(5*P))}}if(m===1120)for(let w=0;w<4;w++){const R=7+w*4.1,P=v(-9.6,R),N=S(P,R);for(const I of[-1,1])f(7421218,P,N+1.06,R+I*1.65,.105,2.69,.105);for(let I=-5;I<=5;I++)f(I%2?16769953:[362076,12072481,14391591,1404307][w],P,N+2.38,R+I*.343,2.92,.085,.35,.13);f(7421218,P,N+.553,R,1.18,1.13,3.38),yn.push([he(m)+P,m-R,.61,1.75]);for(let I=0;I<40;I++)u(new ps(.14,0),[9218105,15309095,13058595,13087831][(w+Math.floor(I/20))%4],P+.31*Math.cos(I),N+1.23+.16*Math.sin(I)**2,R+1.46*Math.sin(7*I))}if(m===1770||m===1470||m===2500)for(let w=0;w<300;w++){const R=42*Math.sin(w*5.31),P=Qe(m-R),N=P?P.far-he(m)-4.6*Math.sin(w*2.2)**2:v(-13.7-4*Math.sin(w*2.12),R);if(!P&&Math.abs(R)<7)continue;const I=.15+.68*Math.sin(w*7.61)**6;u(new ps(I,0).scale(1.36,.72,1),m===2500?[12371140,16775399][w%2]:[9735296,5791064,7500910][w%3],N,S(N,R)-.08,R,0,w)}if(m===5250||m===6350)for(const w of m===6350?[-27,-17,12]:[-11]){const R=Qe(m-w).far-he(m)-2;for(const P of[-1,1]){for(const N of[-1,1])f(7421218,R+1.45*P,.54,w+1.92*N,.145,5.44,.145);f(5535867,R+.98*P,3.21,w,2.2,.099,5.06,-P*.38)}f(7421218,R,.99,w,3.6,.19,4.5);for(let P=0;P<32;P++)f(P%3?11237441:9003065,R-1.57,1.99,w+P*.122-1.89,.085,2.03,.116)}d()}for(const m of[0,1120]){h(m);const v=8,S=3;f(362076,v,.79,S,1.38,.79,2.29),f(362076,v,.7,S-.99,1.07,.62,.93),f(2041639,v,1.89,S,1.52,.19,2.39),f(2041639,v,1.55,S+.91,1.37,.65,.43),f(16769953,v,1.33,S+1.154,.62,.19,.019),f(3625555,v,1.51,S-1.08,1.32,.65,.056);for(const w of[-1,1]){for(const R of[-1.1,.82])f(2041639,v+w*.651,1.48,S+R,.06,.84,.071);f(16769953,v+w*.695,.968,S,.026,.047,2.3),f(12072481,v+w*.59,.87,S+1.15,.097,.31,.08)}for(const w of[-.71,0,.71]){const R=w===0?S-1.25:S+.664;for(const P of[.325,.17])u(new Ct(P,P,P>.2?.165:.19,20),P>.2?2041639:11252131,v+w,.337,R,0,0,Math.PI/2)}yn.push([he(m)+v,m-S,.78,1.52]),d()}return(m,v,S,w)=>{o.forEach(R=>R.group.visible=Math.abs(m-R.d)<150);for(const{board:R,x:P,d:N}of T){if(w.mode!=="walk"||Math.abs(w.pd-N)>6)continue;const I=P-w.px,k=N-w.pd,H=-I*Math.sin(w.pa)-k*Math.cos(w.pa);H>-.35&&H<5&&Math.abs(I*Math.cos(w.pa)-k*Math.sin(w.pa))<1.92&&(R.visible=!1)}E.position.z=-6350+31*Math.sin(S*.1),E.position.y=Ze(6350)+1.6*Math.cos(S*.41),g.forEach((R,P)=>R.rotation.z=-Math.PI*2*v/(P%2?60:720)),y.forEach((R,P)=>{const N=ta[P],I=Hs(w,N);R.visible=Math.abs(m-N)<150&&!(w.mode==="boat"&&Math.abs(w.pd-N)<100),R.position.set(Qe(I.d).near,Qe(I.d).level,-I.d)}),b.forEach((R,P)=>{const N=P%2?1:-1,I=w.mode==="boat"&&Math.abs(w.pd-ta[Math.floor(P/2)])<100;R.visible=I,R.rotation.z=N*(-.285+.116*Math.cos(w.stroke)),R.rotation.y=N*.42*Math.sin(w.stroke)}),x.forEach((R,P)=>{const N=ya(w,ta[Math.floor(P/3)],P%3,S);R.position.set(N.x,N.y,-N.d),R.rotation.y=N.angle,R.rotation.z=.018*Math.sin(S*1.2+P)})}}const n6=JSON.parse("[[[23,511,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[36,511,63,3,5,8,10,12,15,17,19,21,23,24,26,28,29,30,31,32,33,33,33,33,33,33,33,32,31,30,29,28,26,24,23,21,19,17,15,12,10,8,5,3],[49,511,108,3,7,11,15,19,23,27,30,33,37,40,42,45,47,49,51,52,53,54,55,55,55,54,53,52,51,49,47,45,42,40,37,33,30,27,23,19,15,11,7,3],[63,511,130,3,8,13,18,22,27,31,36,40,44,47,51,54,56,59,61,62,64,65,65,66,65,65,64,62,61,59,56,54,51,47,44,40,36,31,27,22,18,13,8,3],[76,511,147,3,9,14,19,25,30,35,40,45,49,53,57,60,63,66,68,70,72,73,73,74,73,73,72,70,68,66,63,60,57,53,49,45,40,35,30,25,19,14,9,3],[89,511,160,3,9,15,21,27,32,38,43,48,53,57,62,65,69,72,74,76,78,79,80,80,80,79,78,76,74,72,69,65,62,57,53,48,43,38,32,27,21,15,9,3],[102,511,171,3,9,16,22,28,34,40,46,51,56,61,65,69,73,76,79,81,83,84,85,85,85,84,83,81,79,76,73,69,65,61,56,51,46,40,34,28,22,16,9,3],[115,511,180,3,10,17,23,30,36,42,48,54,59,64,69,73,77,80,83,85,87,88,89,89,89,88,87,85,83,80,77,73,69,64,59,54,48,42,36,30,23,17,10,3],[129,511,188,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,92,93,94,93,92,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[142,511,196,3,10,18,25,32,39,46,52,58,64,70,75,79,83,87,90,93,95,96,97,97,97,96,95,93,90,87,83,79,75,70,64,58,52,46,39,32,25,18,10,3],[155,511,203,3,11,18,26,33,40,47,54,60,66,72,77,82,86,90,93,96,98,99,100,100,100,99,98,96,93,90,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[168,511,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[181,511,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,100,102,103,103,103,102,100,98,95,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[195,511,209,3,11,19,26,34,41,49,55,62,68,74,79,84,88,92,96,98,100,102,103,103,103,102,100,98,96,92,88,84,79,74,68,62,55,49,41,34,26,19,11,3],[208,511,209,3,11,19,26,34,42,49,56,62,68,74,80,84,89,93,96,99,101,102,103,104,103,102,101,99,96,93,89,84,80,74,68,62,56,49,42,34,26,19,11,3],[221,511,210,3,11,19,27,34,42,49,56,62,69,74,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,74,69,62,56,49,42,34,27,19,11,3],[234,511,210,3,11,19,27,34,42,49,56,62,69,75,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,75,69,62,56,49,42,34,27,19,11,3],[247,511,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,96,99,101,102,103,103,103,102,101,98,96,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[261,511,211,3,11,19,27,34,42,49,56,63,69,75,80,84,89,93,96,98,100,102,103,103,102,101,100,98,95,92,88,84,80,75,69,63,56,49,42,34,27,19,11,3],[274,511,211,3,11,19,27,34,42,49,56,63,69,75,80,84,89,93,96,98,100,102,102,103,102,101,100,98,95,91,87,82,78,74,69,63,56,49,42,34,27,19,11,3],[287,511,211,3,11,19,27,34,42,49,56,63,69,74,79,85,89,93,97,99,101,102,103,103,102,102,100,98,95,92,87,82,76,71,68,63,56,49,42,34,27,19,11,3],[300,511,211,3,11,19,27,34,42,49,56,62,68,74,80,86,91,95,98,100,102,103,103,103,103,102,101,99,96,93,88,83,76,69,64,62,56,49,42,34,27,19,11,3],[313,511,211,3,11,19,27,34,42,49,56,60,67,75,83,88,93,96,99,101,102,103,104,104,103,103,101,100,97,94,90,85,78,70,62,61,56,49,42,34,27,19,11,3],[327,511,211,3,11,19,27,34,42,49,55,60,68,78,85,90,93,96,98,100,101,103,104,104,103,102,101,99,97,94,91,87,81,72,62,57,55,49,42,34,27,19,11,3],[340,511,210,3,11,19,27,34,42,49,53,59,70,79,85,89,92,94,95,96,98,100,102,103,102,100,98,96,94,92,90,87,82,74,64,55,53,49,42,34,27,19,11,3],[353,511,210,3,11,19,27,34,42,47,51,59,70,78,83,86,88,90,91,91,93,96,100,101,99,95,92,91,90,89,87,84,80,74,64,54,49,48,42,34,27,19,11,3],[366,511,209,3,11,19,26,34,41,45,50,60,69,75,79,82,84,86,86,86,88,93,98,101,97,91,87,86,85,85,83,80,76,71,64,54,47,46,41,34,26,19,11,3],[379,511,208,3,11,19,26,34,41,45,51,59,67,71,75,78,81,83,84,84,86,92,100,103,99,90,84,83,83,82,79,76,72,68,62,54,46,43,41,34,26,19,11,3],[393,511,207,3,11,19,26,34,41,46,52,59,65,70,73,77,80,82,83,84,87,95,104,108,103,93,86,83,82,81,78,75,71,67,62,55,47,43,41,34,26,19,11,3],[406,511,207,3,11,19,26,34,41,46,53,60,66,70,74,77,80,82,84,86,90,99,109,113,108,98,89,85,83,81,79,76,72,68,63,57,49,43,41,34,26,19,11,3],[419,511,206,3,11,18,26,34,40,45,54,61,67,72,76,79,81,83,85,88,95,105,114,117,113,103,94,88,85,83,80,78,74,70,65,58,50,44,41,34,26,18,11,3],[432,511,205,3,11,18,26,33,39,45,54,62,68,73,77,80,83,85,87,91,99,110,119,122,118,109,98,91,87,84,82,79,76,72,66,59,51,44,40,33,26,18,11,3],[445,511,204,3,11,18,26,33,38,43,54,63,69,74,79,82,84,87,90,95,104,115,123,126,123,114,103,94,89,86,84,81,78,73,67,61,51,43,40,33,26,18,11,3],[459,511,203,3,11,18,26,33,38,44,54,64,70,75,80,83,86,88,91,97,107,118,124,127,124,117,107,96,90,88,85,82,79,74,68,62,52,43,38,33,26,18,11,3],[472,511,202,3,11,18,26,33,38,44,54,63,70,76,80,84,86,89,91,97,106,115,121,123,121,114,106,96,91,88,86,83,80,75,69,62,53,42,37,33,26,18,11,3],[485,511,201,3,11,18,26,33,38,44,54,63,70,76,80,84,87,88,91,96,102,108,113,116,113,108,101,95,90,88,86,83,80,75,69,63,53,42,37,33,26,18,11,3],[498,511,199,4,11,19,26,33,38,45,54,63,70,75,80,83,86,88,91,95,99,103,106,108,106,103,99,95,91,88,85,83,79,74,69,62,53,44,38,33,26,19,11,4],[511,511,198,6,13,20,27,34,39,45,54,62,69,74,79,82,85,88,91,95,99,102,104,105,104,102,98,95,91,87,84,82,78,73,68,61,53,45,39,34,27,20,13,6],[525,511,196,8,15,22,29,36,40,45,53,60,67,72,77,81,84,87,90,94,98,101,103,104,103,102,98,94,90,86,83,80,77,72,66,59,52,44,40,36,29,22,15,8],[538,511,193,12,19,25,32,38,42,46,52,59,65,71,75,79,82,85,88,92,97,100,102,103,102,100,97,92,88,84,81,78,75,70,64,58,51,44,41,38,32,25,19,12],[551,511,191,16,22,28,34,40,45,46,50,57,63,69,73,77,79,82,85,89,94,97,100,101,100,98,95,90,85,81,79,76,73,69,63,56,49,44,42,40,34,28,22,16],[564,511,188,21,27,32,38,43,48,46,48,55,61,67,72,75,78,80,84,88,93,96,99,99,99,97,94,89,84,80,77,75,71,67,61,55,48,44,44,43,38,32,27,21],[577,511,184,26,31,36,41,46,51,49,48,53,59,65,70,74,77,80,84,88,92,96,98,99,98,97,93,89,84,80,77,73,70,65,59,53,48,46,49,46,41,36,31,26],[591,511,180,31,36,40,45,49,54,55,49,51,57,63,68,72,76,79,83,87,91,94,96,97,96,95,92,88,84,80,76,72,68,63,57,51,47,50,53,49,45,40,36,31],[604,511,175,37,41,45,49,53,57,59,52,49,54,60,66,71,75,79,83,86,90,92,93,94,94,92,90,87,84,80,76,71,67,61,55,50,51,57,56,53,49,45,41,37],[617,511,170,42,45,49,53,56,59,62,61,53,53,58,64,70,74,79,82,86,89,91,92,93,92,91,90,87,83,80,75,71,66,60,54,55,61,62,59,56,53,49,45,42],[630,511,162,47,50,53,56,59,62,65,67,65,59,60,65,70,75,79,83,86,88,90,91,92,91,91,89,87,84,80,76,71,66,61,60,66,67,65,62,59,56,53,50,47],[643,511,152,51,54,57,59,62,64,67,69,71,70,66,68,72,76,79,82,85,87,88,89,90,89,89,88,86,84,81,77,73,69,67,70,71,69,67,64,62,59,57,54,51],[657,511,139,56,58,60,62,64,66,68,70,72,73,73,72,74,77,79,81,83,85,85,86,86,86,86,85,84,82,80,78,75,73,73,73,72,70,68,66,64,62,60,58,56],[670,511,122,59,61,62,64,66,67,69,70,72,73,74,75,76,77,78,79,80,81,82,82,82,82,82,81,81,80,79,77,76,75,74,73,72,70,69,67,66,64,62,61,59],[683,511,93,62,63,64,65,66,68,69,70,71,72,73,73,74,75,75,76,76,77,77,77,77,77,77,77,76,76,75,75,74,73,73,72,71,70,69,68,66,65,64,63,62],[696,511,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[709,511,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,511,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[50,511,64,3,5,8,10,13,15,17,19,21,23,25,27,28,29,31,32,32,33,34,34,34,34,34,33,32,32,31,29,28,27,25,23,21,19,17,15,13,10,8,5,3],[63,511,110,3,7,11,15,19,23,27,31,34,37,40,43,46,48,50,52,53,54,55,56,56,56,55,54,53,52,50,48,46,43,40,37,34,31,27,23,19,15,11,7,3],[76,511,133,3,8,13,18,23,27,32,36,40,44,48,51,55,57,60,62,64,65,66,67,67,67,66,65,64,62,60,57,55,51,48,44,40,36,32,27,23,18,13,8,3],[89,511,150,3,9,14,20,25,31,36,41,45,50,54,58,61,64,67,70,72,73,74,75,75,75,74,73,72,70,67,64,61,58,54,50,45,41,36,31,25,20,14,9,3],[102,511,163,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,79,81,81,82,81,81,79,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[115,511,174,3,10,16,23,29,35,41,47,52,57,62,67,71,74,78,80,83,84,86,86,87,86,86,84,83,80,78,74,71,67,62,57,52,47,41,35,29,23,16,10,3],[127,511,183,3,10,17,24,30,37,43,49,55,60,65,70,74,78,82,84,87,89,90,91,91,91,90,89,87,84,82,78,74,70,65,60,55,49,43,37,30,24,17,10,3],[140,511,192,3,10,17,25,32,38,45,51,57,63,68,73,78,82,85,88,91,93,94,95,95,95,94,93,91,88,85,82,78,73,68,63,57,51,45,38,32,25,17,10,3],[153,511,200,3,11,18,25,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,25,18,11,3],[166,511,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,97,100,101,102,102,102,101,100,97,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[179,511,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,101,103,104,104,104,103,101,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[192,511,212,3,11,19,27,34,42,49,56,63,69,75,80,85,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,85,80,75,69,63,56,49,42,34,27,19,11,3],[205,511,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,98,100,102,104,105,105,105,104,102,100,98,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[218,511,214,3,11,19,27,35,42,50,57,63,70,76,81,86,91,94,98,101,103,104,105,106,105,104,103,101,98,94,91,86,81,76,70,63,57,50,42,35,27,19,11,3],[231,511,214,3,11,19,27,35,42,50,57,64,70,76,81,86,91,95,98,101,103,105,106,106,106,105,103,101,98,95,91,86,81,76,70,64,57,50,42,35,27,19,11,3],[244,511,215,3,11,19,27,35,43,50,57,64,70,76,81,87,91,95,98,101,103,104,105,106,105,104,103,101,98,95,91,87,81,76,70,64,57,50,43,35,27,19,11,3],[257,511,215,3,11,19,27,35,43,50,57,64,70,76,81,86,90,94,97,100,102,103,104,104,104,103,102,100,97,94,90,86,81,76,70,64,57,50,43,35,27,19,11,3],[270,511,216,3,11,19,27,35,43,50,57,64,70,76,80,84,89,93,96,99,101,102,103,103,103,102,101,99,96,92,88,84,79,75,70,64,57,50,43,35,27,19,11,3],[282,511,216,3,11,19,27,35,43,50,57,64,69,73,78,83,88,92,96,98,100,102,102,103,102,101,100,98,95,91,87,82,77,72,69,64,57,50,43,35,27,19,11,3],[295,511,216,3,11,19,27,35,43,50,57,64,66,70,77,83,88,92,96,98,100,101,102,102,102,101,100,98,95,91,87,82,76,69,65,63,57,50,43,35,27,19,11,3],[308,511,216,3,11,19,27,35,43,50,57,62,64,71,78,85,89,93,96,98,100,101,102,102,102,101,100,98,95,92,88,83,77,69,63,61,57,50,43,35,27,19,11,3],[321,511,216,3,11,19,27,35,43,50,55,57,63,72,80,86,90,93,96,98,100,101,102,102,101,101,99,98,95,92,89,84,78,70,61,56,55,50,43,35,27,19,11,3],[334,511,215,3,11,19,27,35,43,49,51,54,63,73,81,86,90,92,95,97,98,100,101,101,101,100,98,96,94,92,89,85,79,71,61,52,50,49,43,35,27,19,11,3],[347,511,215,3,11,19,27,35,42,49,49,54,64,74,80,85,88,90,91,93,95,97,99,100,99,97,95,92,91,89,87,84,79,73,63,53,48,49,42,35,27,19,11,3],[360,511,214,3,11,19,27,35,42,47,48,55,65,73,78,82,84,86,87,88,90,94,97,99,97,93,90,88,87,86,84,81,77,72,64,53,47,47,42,35,27,19,11,3],[373,511,213,3,11,19,27,35,42,44,47,55,64,70,75,78,81,83,84,84,86,90,96,99,96,90,86,84,84,83,81,78,74,70,63,54,46,43,42,35,27,19,11,3],[386,511,212,3,11,19,27,35,42,44,48,56,63,68,72,76,79,81,83,83,84,89,97,101,97,89,84,82,82,81,78,75,71,67,62,54,46,43,41,35,27,19,11,3],[399,511,212,3,11,19,27,34,42,45,50,57,63,67,71,75,79,81,82,83,85,91,100,104,99,90,84,82,82,80,78,74,70,66,61,55,48,44,41,34,27,19,11,3],[412,511,211,3,11,19,27,34,42,47,52,58,64,68,72,76,79,81,83,84,88,95,104,108,104,94,87,84,82,81,78,75,71,67,62,56,49,45,41,34,27,19,11,3],[425,511,210,3,11,19,27,34,42,46,52,60,66,70,74,78,80,82,84,86,91,100,109,113,108,99,90,86,83,81,79,76,73,69,64,58,51,45,41,34,27,19,11,3],[437,511,209,3,11,19,26,34,41,45,52,60,67,72,76,79,82,84,86,89,94,104,114,117,113,103,93,88,85,83,81,78,75,71,65,59,51,45,41,34,26,19,11,3],[450,511,208,3,11,19,26,34,40,44,52,61,68,73,78,81,83,86,88,91,98,109,118,122,118,108,97,90,87,85,82,80,76,72,66,60,51,44,41,34,26,19,11,3],[463,511,207,3,11,19,26,34,39,43,53,62,69,74,79,82,85,87,89,93,101,113,122,124,121,112,101,92,89,86,84,81,78,73,67,61,52,44,40,34,26,19,11,3],[476,511,206,3,11,19,26,34,38,43,53,62,69,75,80,83,86,88,90,95,104,115,123,125,122,114,103,94,90,87,85,82,79,74,68,61,52,43,39,34,26,19,11,3],[489,511,205,3,11,18,26,33,37,42,52,62,69,75,80,84,87,88,90,95,103,112,119,121,119,112,103,94,90,88,86,83,79,74,68,61,52,41,37,33,26,18,11,3],[502,511,203,4,11,19,26,34,37,42,53,62,69,75,80,84,86,88,90,94,99,105,111,114,111,105,99,93,90,88,86,83,79,74,68,61,52,42,37,34,26,19,11,4],[515,511,202,6,13,20,28,35,38,42,52,62,69,74,79,83,86,88,90,94,97,102,105,107,105,101,97,93,90,87,85,82,79,74,68,61,52,43,39,35,28,20,13,6],[528,511,200,8,16,23,29,36,39,42,51,60,67,73,78,82,85,87,91,94,98,101,104,104,103,101,97,93,90,87,84,81,78,72,66,60,51,43,40,36,29,23,16,8],[541,511,197,12,19,25,32,38,43,45,51,59,65,71,77,80,83,86,90,94,98,101,103,104,103,101,97,93,89,86,83,80,76,71,64,58,51,45,43,38,32,25,19,12],[554,511,195,16,22,29,35,41,46,47,49,56,63,70,75,79,82,84,88,92,96,100,102,103,102,100,96,92,87,84,81,78,74,69,63,56,49,47,46,41,35,29,22,16],[567,511,191,21,27,32,38,44,48,46,47,54,61,68,73,77,80,82,85,90,94,98,100,101,100,97,94,89,85,82,79,76,72,67,61,53,47,46,48,44,38,32,27,21],[580,511,188,26,31,36,42,47,51,48,47,53,59,66,71,75,78,81,85,89,94,97,99,100,99,97,94,89,84,81,78,75,71,65,59,52,47,48,51,47,42,36,31,26],[592,511,183,31,36,41,45,50,54,55,49,51,57,63,69,73,77,81,85,89,93,96,98,99,98,96,93,89,84,80,77,73,69,63,57,51,49,55,54,50,45,41,36,31],[605,511,179,37,41,45,49,53,57,59,52,48,54,61,67,72,76,80,84,88,91,94,96,96,96,94,91,88,84,80,76,72,67,61,54,49,53,59,57,53,49,45,41,37],[618,511,173,42,46,49,53,56,60,63,61,53,52,59,65,70,75,80,84,87,90,92,94,94,94,92,90,87,84,80,75,70,65,59,53,54,62,63,60,56,53,49,46,42],[631,511,166,47,50,53,56,59,62,65,67,65,59,59,65,70,75,80,84,87,89,91,92,93,92,91,89,87,84,80,75,70,65,60,59,66,67,65,62,59,56,53,50,47],[644,511,155,51,54,57,59,62,64,67,69,71,70,66,67,72,76,80,84,86,88,90,90,91,90,90,88,86,83,80,76,72,68,66,70,71,69,67,64,62,59,57,54,51],[657,511,142,56,58,60,62,64,66,68,70,72,74,73,73,74,77,80,82,84,86,87,87,87,87,87,86,84,82,80,77,74,72,73,74,72,70,68,66,64,62,60,58,56],[670,511,125,59,61,63,64,66,68,69,71,72,74,75,76,77,77,79,80,81,82,82,83,83,83,82,82,81,80,79,77,76,75,75,74,72,71,69,68,66,64,63,61,59],[683,511,95,62,63,64,65,67,68,69,70,71,72,73,74,74,75,76,76,77,77,77,77,78,77,77,77,77,76,76,75,74,74,73,72,71,70,69,68,67,65,64,63,62],[696,511,52,63,64,65,65,66,66,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[709,511,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[40,515,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[52,515,62,3,5,8,10,12,14,17,19,21,22,24,26,27,28,30,31,31,32,32,33,33,33,32,32,31,31,30,28,27,26,24,22,21,19,17,14,12,10,8,5,3],[65,515,106,3,7,11,15,19,23,26,30,33,36,39,42,44,46,48,50,51,53,53,54,54,54,53,53,51,50,48,46,44,42,39,36,33,30,26,23,19,15,11,7,3],[77,515,128,3,8,13,17,22,27,31,35,39,43,46,50,53,55,58,60,61,63,64,64,64,64,64,63,61,60,58,55,53,50,46,43,39,35,31,27,22,17,13,8,3],[90,515,145,3,8,14,19,24,30,35,39,44,48,52,56,59,62,65,67,69,71,72,72,72,72,72,71,69,67,65,62,59,56,52,48,44,39,35,30,24,19,14,8,3],[102,515,157,3,9,15,21,26,32,37,43,47,52,57,61,64,68,70,73,75,77,78,78,79,78,78,77,75,73,70,68,64,61,57,52,47,43,37,32,26,21,15,9,3],[115,515,168,3,9,16,22,28,34,40,45,50,55,60,64,68,72,75,78,80,81,83,83,84,83,83,81,80,78,75,72,68,64,60,55,50,45,40,34,28,22,16,9,3],[127,515,177,3,10,16,23,29,35,42,47,53,58,63,68,72,75,79,81,84,86,87,88,88,88,87,86,84,81,79,75,72,68,63,58,53,47,42,35,29,23,16,10,3],[139,515,185,3,10,17,24,31,37,43,50,55,61,66,71,75,79,82,85,88,90,91,92,92,92,91,90,88,85,82,79,75,71,66,61,55,50,43,37,31,24,17,10,3],[152,515,193,3,10,18,25,32,38,45,51,58,63,69,74,78,82,86,89,91,93,95,95,96,95,95,93,91,89,86,82,78,74,69,63,58,51,45,38,32,25,18,10,3],[164,515,199,3,11,18,25,33,40,46,53,59,65,71,76,80,85,88,91,94,96,98,98,99,98,98,96,94,91,88,85,80,76,71,65,59,53,46,40,33,25,18,11,3],[177,515,203,3,11,18,26,33,40,47,54,60,66,72,77,82,86,90,93,96,98,99,100,101,100,99,98,96,93,90,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[189,515,204,3,11,18,26,33,41,48,54,61,67,72,78,82,87,90,94,96,98,100,101,101,101,100,98,96,94,90,87,82,78,72,67,61,54,48,41,33,26,18,11,3],[202,515,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,102,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[214,515,206,3,11,18,26,34,41,48,55,61,67,73,78,83,87,91,94,97,99,101,102,102,102,101,99,97,94,91,87,83,78,73,67,61,55,48,41,34,26,18,11,3],[226,515,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[239,515,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,97,100,101,102,102,102,101,99,97,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[251,515,207,3,11,19,26,34,41,48,55,62,68,73,79,84,88,92,95,97,99,101,102,102,102,101,99,97,94,91,87,83,79,73,68,62,55,48,41,34,26,19,11,3],[264,515,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,99,101,102,102,101,101,99,97,94,91,87,82,78,73,68,62,55,48,41,34,26,19,11,3],[276,515,208,3,11,19,26,34,41,48,55,62,68,74,79,84,89,92,95,98,100,101,102,102,102,101,99,97,94,91,87,82,76,72,68,62,55,48,41,34,26,19,11,3],[288,515,208,3,11,19,26,34,41,48,55,62,68,74,80,85,90,93,96,99,100,101,102,102,102,101,100,98,95,92,88,83,77,71,67,62,55,48,41,34,26,19,11,3],[301,515,208,3,11,19,26,34,41,48,55,61,67,75,82,87,91,95,97,99,101,102,102,102,102,101,100,98,96,93,89,85,78,71,64,60,55,48,41,34,26,19,11,3],[313,515,208,3,11,19,26,34,41,48,55,61,68,77,84,89,92,95,98,100,101,102,102,103,102,101,100,98,96,93,90,86,80,72,63,57,55,48,41,34,26,19,11,3],[326,515,207,3,11,19,26,34,41,48,54,61,70,78,84,88,91,94,96,98,100,101,102,102,101,100,98,96,94,92,89,86,81,73,63,55,53,48,41,34,26,19,11,3],[338,515,207,3,11,19,26,34,41,48,53,61,71,78,83,87,89,91,93,95,97,99,100,101,100,97,95,93,91,89,87,84,80,74,64,54,49,48,41,34,26,19,11,3],[351,515,206,3,11,18,26,34,41,46,52,61,70,77,81,84,87,88,89,90,93,96,99,99,98,94,91,89,88,87,84,82,78,72,64,54,48,47,41,34,26,18,11,3],[363,515,205,3,11,18,26,33,40,45,52,61,69,74,78,81,84,86,86,87,89,93,97,99,96,91,87,86,85,84,82,79,75,70,64,55,48,46,41,34,26,18,11,3],[375,515,205,3,11,18,26,33,39,44,52,61,67,72,75,79,82,84,85,85,86,91,98,101,97,90,85,84,84,83,80,76,73,68,63,56,47,43,40,33,26,18,11,3],[388,515,204,3,11,18,26,33,39,45,53,60,66,70,74,78,81,83,84,84,86,92,100,103,99,91,85,84,83,82,80,76,72,68,63,57,49,44,40,33,26,18,11,3],[400,515,203,3,11,18,26,33,39,46,54,61,66,71,74,78,81,83,84,85,88,95,103,107,103,94,88,85,84,82,80,77,73,69,65,59,51,46,40,33,26,18,11,3],[413,515,202,3,11,18,26,33,40,47,55,62,68,72,76,79,81,83,85,87,91,99,107,111,107,99,91,87,84,83,81,78,75,71,66,60,52,45,40,33,26,18,11,3],[425,515,202,3,11,18,26,33,40,47,56,63,69,74,77,80,82,84,86,89,94,102,111,115,112,103,94,89,86,84,82,80,77,73,68,61,52,44,40,33,26,18,11,3],[438,515,201,3,11,18,26,33,38,45,55,64,70,75,79,82,84,86,88,91,97,106,115,119,116,107,97,91,88,86,84,81,78,74,69,62,53,44,40,33,26,18,11,3],[450,515,200,3,11,18,25,33,38,45,56,64,71,76,80,83,85,87,89,93,100,110,119,122,120,112,101,93,89,87,85,82,79,75,70,63,54,45,40,33,25,18,11,3],[462,515,199,3,10,18,25,32,38,45,56,65,71,76,81,84,86,88,90,94,102,112,120,123,122,115,104,94,90,88,86,83,80,76,70,63,54,45,39,33,25,18,10,3],[475,515,197,3,10,18,25,32,37,44,55,64,71,76,81,84,87,88,90,94,102,111,118,121,119,112,103,94,90,88,86,84,81,76,70,63,53,44,39,32,25,18,10,3],[487,515,196,4,11,18,26,33,38,44,54,64,70,76,80,84,86,88,90,93,98,104,111,114,112,106,99,93,90,88,86,84,80,76,70,61,52,44,39,33,26,18,11,4],[500,515,194,6,13,20,27,34,40,45,54,63,70,75,80,83,86,87,89,92,96,100,104,106,105,101,97,93,90,87,85,83,80,75,68,58,48,43,40,34,27,20,13,6],[512,515,192,8,15,22,29,35,41,45,53,61,68,73,78,82,84,86,89,92,96,99,102,103,102,100,97,93,89,86,84,81,78,73,67,58,49,44,41,35,29,22,15,8],[525,515,190,12,18,25,31,37,43,46,51,59,65,71,76,80,82,85,88,91,95,99,101,102,102,100,97,92,88,84,82,79,76,71,65,58,50,46,43,37,31,25,18,12],[537,515,187,16,22,28,34,40,45,46,49,56,63,69,74,77,80,82,85,89,94,97,100,101,100,98,95,90,86,82,79,77,74,69,63,56,48,45,45,40,34,28,22,16],[549,515,184,21,26,32,37,43,48,47,46,52,60,66,71,75,78,80,83,87,92,95,98,99,98,97,93,89,84,80,78,75,72,67,61,54,47,47,47,43,37,32,26,21],[562,515,181,26,31,36,41,46,51,52,47,50,57,63,69,73,76,79,82,86,91,95,97,98,98,96,93,89,84,80,76,73,70,65,59,52,49,52,51,46,41,36,31,26],[574,515,177,31,36,40,45,49,53,56,50,48,54,60,66,70,74,78,81,86,90,94,96,97,97,95,92,88,84,79,76,72,67,62,56,51,52,56,53,49,45,40,36,31],[587,515,172,37,41,45,49,53,56,60,59,51,51,57,63,68,73,77,81,84,88,91,93,94,94,93,90,87,83,79,75,70,65,59,53,53,60,60,56,53,49,45,41,37],[599,515,167,42,45,49,52,56,59,62,65,63,55,55,60,66,71,76,80,84,87,89,91,92,92,91,89,86,83,79,74,69,63,57,56,63,65,62,59,56,52,49,45,42],[612,515,160,47,50,53,56,59,62,65,67,69,67,60,61,65,71,76,80,83,86,88,89,90,90,89,88,85,83,79,74,69,63,60,66,69,67,65,62,59,56,53,50,47],[624,515,150,51,54,57,59,62,64,66,69,71,72,71,67,68,72,76,80,83,85,87,88,88,88,88,87,85,82,79,75,71,67,67,71,71,69,66,64,62,59,57,54,51],[636,515,137,56,58,60,62,64,66,68,70,71,73,74,74,73,74,77,79,81,83,84,85,85,85,85,84,83,81,79,76,74,74,74,73,71,70,68,66,64,62,60,58,56],[649,515,120,59,61,62,64,66,67,69,70,72,73,74,75,76,77,77,78,79,80,81,81,81,81,81,81,80,79,78,77,76,75,74,73,72,70,69,67,66,64,62,61,59],[661,515,92,62,63,64,65,66,67,69,70,71,71,72,73,74,75,75,76,76,76,77,77,77,77,77,76,76,76,75,74,74,73,72,71,71,70,69,67,66,65,64,63,62],[674,515,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,70,71,71,71,71,71,71,71,71,71,70,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[686,515,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[27,495,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[40,495,64,3,5,8,10,13,15,17,19,21,23,25,27,28,29,31,32,32,33,34,34,34,34,34,33,32,32,31,29,28,27,25,23,21,19,17,15,13,10,8,5,3],[52,495,110,3,7,11,15,19,23,27,31,34,37,40,43,46,48,50,52,53,54,55,56,56,56,55,54,53,52,50,48,46,43,40,37,34,31,27,23,19,15,11,7,3],[65,495,133,3,8,13,18,23,27,32,36,41,44,48,52,55,57,60,62,64,65,66,67,67,67,66,65,64,62,60,57,55,52,48,44,41,36,32,27,23,18,13,8,3],[78,495,150,3,9,14,20,25,31,36,41,45,50,54,58,61,65,67,70,72,73,74,75,75,75,74,73,72,70,67,65,61,58,54,50,45,41,36,31,25,20,14,9,3],[90,495,164,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,79,81,81,82,81,81,79,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[103,495,174,3,10,16,23,29,35,41,47,52,57,62,67,71,74,78,80,83,84,86,87,87,87,86,84,83,80,78,74,71,67,62,57,52,47,41,35,29,23,16,10,3],[116,495,184,3,10,17,24,30,37,43,49,55,60,65,70,74,78,82,85,87,89,90,91,91,91,90,89,87,85,82,78,74,70,65,60,55,49,43,37,30,24,17,10,3],[128,495,192,3,10,17,25,32,38,45,51,57,63,68,73,78,82,85,88,91,93,94,95,96,95,94,93,91,88,85,82,78,73,68,63,57,51,45,38,32,25,17,10,3],[141,495,201,3,11,18,25,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,25,18,11,3],[154,495,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,98,100,101,102,102,102,101,100,98,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[166,495,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,102,103,104,104,104,103,102,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[179,495,212,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[191,495,213,3,11,19,27,35,42,49,57,63,70,75,81,86,90,94,98,100,103,104,105,105,105,104,103,100,98,94,90,86,81,75,70,63,57,49,42,35,27,19,11,3],[204,495,214,3,11,19,27,35,42,50,57,63,70,76,81,86,91,95,98,101,103,105,105,106,105,105,103,101,98,95,91,86,81,76,70,63,57,50,42,35,27,19,11,3],[217,495,215,3,11,19,27,35,42,50,57,64,70,76,81,86,91,95,98,101,103,105,106,106,106,105,103,101,98,95,91,86,81,76,70,64,57,50,42,35,27,19,11,3],[229,495,215,3,11,19,27,35,43,50,57,64,70,76,81,86,91,94,98,101,103,104,105,105,105,104,103,100,97,94,90,86,81,76,70,64,57,50,43,35,27,19,11,3],[242,495,215,3,11,19,27,35,43,50,57,64,70,76,81,85,90,94,97,100,102,103,104,104,104,103,102,99,96,93,89,84,79,75,70,64,57,50,43,35,27,19,11,3],[255,495,216,3,11,19,27,35,43,50,57,64,70,75,80,85,90,93,97,99,101,102,103,103,103,102,100,98,95,92,87,82,76,72,69,64,57,50,43,35,27,19,11,3],[267,495,216,3,11,19,27,35,43,50,57,63,68,73,80,85,90,94,97,99,101,102,102,102,102,101,100,98,95,91,87,81,75,68,64,63,57,50,43,35,27,19,11,3],[280,495,216,3,11,19,27,35,43,50,57,61,66,74,80,86,90,94,96,99,100,101,102,102,101,100,99,97,94,91,87,81,74,66,59,60,57,50,43,35,27,19,11,3],[293,495,216,3,11,19,27,35,43,50,56,59,66,75,82,87,90,93,95,97,99,100,100,100,100,98,96,95,92,90,86,81,74,65,56,54,56,50,43,35,27,19,11,3],[305,495,216,3,11,19,27,35,43,50,52,57,67,76,82,86,89,91,92,93,95,97,99,99,97,95,92,91,89,87,84,80,74,65,55,48,52,50,43,35,27,19,11,3],[318,495,215,3,11,19,27,35,43,48,50,57,67,76,81,84,86,87,88,89,91,94,97,97,94,90,88,86,86,84,82,78,73,66,55,46,46,49,43,35,27,19,11,3],[331,495,215,3,11,19,27,35,42,45,48,57,67,74,78,81,83,84,85,85,87,91,96,96,92,87,84,83,83,81,78,75,71,65,56,47,45,48,42,35,27,19,11,3],[343,495,214,3,11,19,27,35,42,44,48,57,65,71,74,78,80,82,82,82,84,90,97,98,92,85,82,82,81,79,76,72,68,64,57,49,45,47,42,35,27,19,11,3],[356,495,213,3,11,19,27,35,42,45,50,57,64,68,72,75,78,81,82,82,84,91,100,102,95,86,82,81,80,78,75,71,67,63,57,50,44,42,42,35,27,19,11,3],[369,495,213,3,11,19,27,35,42,46,51,57,63,67,71,75,78,81,82,83,87,95,104,106,100,90,84,82,81,79,76,73,69,64,59,52,44,41,41,35,27,19,11,3],[381,495,212,3,11,19,27,34,42,47,52,58,64,68,72,76,79,81,83,85,90,100,109,111,105,95,88,84,82,80,78,75,71,66,61,54,46,42,41,34,27,19,11,3],[394,495,211,3,11,19,27,34,42,46,52,59,65,70,74,77,80,82,84,87,94,104,114,116,110,100,91,86,84,82,80,77,73,68,63,56,47,43,41,34,27,19,11,3],[407,495,210,3,11,19,27,34,41,46,52,60,66,71,76,79,82,84,86,90,97,109,118,121,115,105,95,89,86,84,81,79,75,70,64,57,47,42,41,34,27,19,11,3],[419,495,210,3,11,19,27,34,41,44,51,60,67,72,77,80,83,86,88,93,101,113,122,124,120,111,99,92,88,86,83,80,76,71,65,58,48,42,40,34,27,19,11,3],[432,495,209,3,11,19,26,34,41,44,51,60,67,73,78,82,84,87,90,95,105,116,123,125,122,114,103,94,89,87,84,81,77,72,66,59,49,42,38,34,26,19,11,3],[444,495,208,3,11,19,26,34,41,45,51,61,68,73,79,83,85,88,91,97,106,115,121,123,120,113,104,95,90,88,85,82,78,73,66,59,50,41,37,34,26,19,11,3],[457,495,206,3,11,19,26,34,41,43,50,60,67,73,79,83,86,88,90,95,102,109,115,117,114,108,101,94,90,88,86,83,78,73,67,60,50,41,37,33,26,19,11,3],[470,495,205,3,11,18,26,33,40,43,49,59,67,73,79,83,86,88,90,94,98,104,108,109,107,103,98,94,90,88,85,83,78,73,67,60,52,44,39,33,26,18,11,3],[482,495,204,4,11,19,26,34,41,44,50,59,67,73,78,82,85,88,90,94,97,101,104,105,104,102,98,94,91,88,85,82,78,73,67,60,53,45,39,34,26,19,11,4],[495,495,202,6,13,20,28,35,41,45,50,59,66,72,77,81,85,87,91,94,98,101,104,105,104,102,99,95,91,88,84,81,77,72,66,59,52,44,40,35,28,20,13,6],[508,495,200,8,16,23,30,36,42,44,49,57,64,70,75,80,84,87,90,94,98,101,104,105,104,102,99,95,90,87,83,80,76,71,65,58,52,45,41,36,30,23,16,8],[520,495,198,12,19,25,32,38,44,45,48,55,62,68,74,79,82,85,88,92,97,100,103,104,103,101,98,93,89,85,82,79,75,70,64,57,50,45,42,38,32,25,19,12],[533,495,195,16,22,29,35,41,46,45,46,53,60,67,73,77,80,83,86,90,94,98,101,101,101,99,96,91,87,83,80,78,74,69,63,57,50,45,43,41,35,29,22,16],[546,495,192,21,27,32,38,44,49,47,45,50,58,65,71,76,79,81,84,88,93,97,100,101,100,99,96,92,87,83,80,77,73,68,62,56,51,46,46,44,38,32,27,21],[558,495,188,26,31,36,42,47,51,52,47,50,57,64,70,74,78,81,84,88,93,97,99,100,100,99,96,92,87,83,80,76,72,67,61,56,51,49,50,47,42,36,31,26],[571,495,184,31,36,41,45,50,54,57,51,49,55,62,68,73,77,80,84,88,92,95,98,98,98,97,95,91,87,83,80,75,71,66,60,55,51,52,54,50,45,41,36,31],[584,495,179,37,41,45,49,53,57,61,59,50,52,60,66,71,76,80,84,87,91,94,95,96,96,95,93,91,87,83,79,75,70,65,59,54,54,58,57,53,49,45,41,37],[596,495,173,42,46,49,53,56,60,63,64,54,51,57,64,70,75,79,83,87,90,93,94,95,95,94,93,90,87,84,79,75,70,64,59,58,63,63,60,56,53,49,46,42],[609,495,166,47,50,53,56,59,62,65,68,65,58,59,64,70,75,79,83,87,90,92,93,94,94,93,92,90,87,84,80,76,70,65,62,66,68,65,62,59,56,53,50,47],[622,495,156,51,54,57,59,62,65,67,69,71,70,66,67,71,76,80,83,86,88,90,91,92,92,91,90,89,86,84,81,77,72,68,67,70,69,67,65,62,59,57,54,51],[634,495,142,56,58,60,62,64,66,68,70,72,74,73,73,74,77,79,82,84,86,87,87,88,88,87,87,86,84,82,80,77,74,72,72,72,70,68,66,64,62,60,58,56],[647,495,125,59,61,63,64,66,68,69,71,72,74,75,76,76,77,79,80,81,82,83,83,83,83,83,82,82,81,80,78,77,76,75,73,72,71,69,68,66,64,63,61,59],[660,495,95,62,63,64,65,67,68,69,70,71,72,73,74,74,75,76,76,77,77,77,78,78,78,77,77,77,76,76,75,74,74,73,72,71,70,69,68,67,65,64,63,62],[672,495,52,63,64,65,65,66,66,67,68,68,69,69,69,70,70,71,71,71,71,71,71,71,71,71,71,71,71,71,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[685,495,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,523,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[49,523,63,3,5,8,10,12,15,17,19,21,23,24,26,27,29,30,31,32,32,33,33,33,33,33,32,32,31,30,29,27,26,24,23,21,19,17,15,12,10,8,5,3],[61,523,107,3,7,11,15,19,23,26,30,33,36,39,42,45,47,49,51,52,53,54,54,54,54,54,53,52,51,49,47,45,42,39,36,33,30,26,23,19,15,11,7,3],[73,523,129,3,8,13,17,22,27,31,35,39,43,47,50,53,56,58,60,62,63,64,65,65,65,64,63,62,60,58,56,53,50,47,43,39,35,31,27,22,17,13,8,3],[84,523,146,3,9,14,19,25,30,35,40,44,49,53,56,60,63,66,68,70,71,72,73,73,73,72,71,70,68,66,63,60,56,53,49,44,40,35,30,25,19,14,9,3],[96,523,159,3,9,15,21,27,32,38,43,48,53,57,61,65,68,71,74,76,77,79,79,79,79,79,77,76,74,71,68,65,61,57,53,48,43,38,32,27,21,15,9,3],[108,523,169,3,9,16,22,28,34,40,46,51,56,61,65,69,72,76,78,80,82,83,84,84,84,83,82,80,78,76,72,69,65,61,56,51,46,40,34,28,22,16,9,3],[120,523,178,3,10,16,23,30,36,42,48,53,59,64,68,72,76,79,82,85,86,88,89,89,89,88,86,85,82,79,76,72,68,64,59,53,48,42,36,30,23,16,10,3],[132,523,187,3,10,17,24,31,37,44,50,56,61,67,71,76,80,83,86,89,90,92,93,93,93,92,90,89,86,83,80,76,71,67,61,56,50,44,37,31,24,17,10,3],[144,523,195,3,10,18,25,32,39,46,52,58,64,69,74,79,83,86,90,92,94,96,96,97,96,96,94,92,90,86,83,79,74,69,64,58,52,46,39,32,25,18,10,3],[156,523,201,3,11,18,26,33,40,47,54,60,66,71,77,81,85,89,92,95,97,98,99,100,99,98,97,95,92,89,85,81,77,71,66,60,54,47,40,33,26,18,11,3],[167,523,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,102,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[179,523,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[191,523,207,3,11,19,26,34,41,48,55,62,68,73,79,84,88,92,95,98,100,101,102,103,102,101,100,98,95,92,88,84,79,73,68,62,55,48,41,34,26,19,11,3],[203,523,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,100,102,103,103,103,102,100,98,95,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[215,523,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,96,98,100,102,103,103,103,102,100,98,96,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[227,523,209,3,11,19,26,34,41,49,55,62,68,74,79,84,88,92,95,97,99,101,102,102,101,101,99,97,95,92,88,84,79,74,68,62,55,49,41,34,26,19,11,3],[239,523,209,3,11,19,26,34,42,49,56,62,68,74,79,83,86,89,92,94,96,98,99,99,99,98,96,94,92,89,86,83,79,74,68,62,56,49,42,34,26,19,11,3],[250,523,210,3,11,19,27,34,42,49,56,62,68,72,74,78,82,86,89,92,94,95,96,96,96,95,93,91,88,85,81,78,78,74,68,62,56,49,42,34,27,19,11,3],[262,523,210,3,11,19,27,34,42,49,56,62,67,67,70,75,81,85,88,90,92,93,94,94,94,93,91,89,86,83,78,74,71,71,68,62,56,49,42,34,27,19,11,3],[274,523,210,3,11,19,27,34,42,49,56,62,65,63,69,75,80,84,87,89,91,92,92,92,92,91,90,88,85,82,78,72,66,62,64,62,56,49,42,34,27,19,11,3],[286,523,210,3,11,19,27,34,42,49,55,59,58,62,69,76,80,84,86,87,88,89,91,91,91,90,89,87,84,82,78,73,65,56,54,60,56,49,42,34,27,19,11,3],[298,523,210,3,11,19,27,34,42,49,52,50,53,62,70,76,79,82,83,84,84,86,88,90,89,88,86,84,82,80,77,73,66,56,49,55,55,49,42,34,27,19,11,3],[310,523,209,3,11,19,26,34,41,48,46,46,54,63,70,75,77,79,80,80,81,83,86,89,88,86,82,79,78,77,75,72,67,58,47,47,54,49,41,34,26,19,11,3],[322,523,209,3,11,19,26,34,41,46,44,47,56,64,69,72,75,78,79,78,78,80,86,90,89,84,78,76,76,75,73,70,66,59,48,44,52,49,41,34,26,19,11,3],[333,523,208,3,11,19,26,34,41,43,44,50,57,64,68,71,74,76,78,78,78,81,88,94,92,85,77,75,74,73,71,67,64,58,49,43,49,48,41,34,26,19,11,3],[345,523,207,3,11,19,26,34,40,43,46,53,59,64,68,71,74,77,78,79,80,84,93,99,98,89,80,75,74,72,70,66,62,57,49,41,43,47,41,34,26,19,11,3],[357,523,207,3,11,19,26,34,39,43,49,56,61,66,70,73,76,78,80,81,84,90,99,106,105,96,85,78,76,73,70,67,62,57,50,42,41,46,41,34,26,19,11,3],[369,523,206,3,11,18,26,34,39,44,52,59,64,69,73,76,79,81,82,84,88,96,105,112,111,103,91,82,78,75,73,69,65,60,53,45,42,46,41,34,26,18,11,3],[381,523,205,3,11,18,26,33,40,46,54,62,67,72,76,79,81,83,85,88,93,101,111,117,117,109,97,87,81,78,75,72,68,63,56,48,43,46,41,33,26,18,11,3],[393,523,204,3,11,18,26,33,40,47,56,64,69,74,78,81,84,86,88,91,97,107,116,121,120,114,103,92,85,81,78,75,71,65,59,51,44,45,41,33,26,18,11,3],[405,523,204,3,11,18,26,33,40,48,57,65,71,76,80,83,86,88,90,94,101,110,117,121,121,116,106,95,88,84,81,77,73,68,61,52,42,41,40,33,26,18,11,3],[416,523,203,3,11,18,26,33,41,49,59,67,72,77,82,85,88,90,91,95,102,108,114,117,117,113,105,96,90,86,83,80,75,69,63,53,42,40,40,33,26,18,11,3],[428,523,202,3,11,18,26,33,41,50,60,68,74,78,83,86,89,91,93,95,100,105,109,111,111,107,102,96,90,87,85,81,77,71,64,56,46,41,39,33,26,18,11,3],[440,523,201,3,11,18,26,33,41,51,60,69,75,79,83,87,90,92,94,96,100,103,106,107,107,104,100,96,91,88,86,82,77,72,65,57,47,41,39,33,26,18,11,3],[452,523,199,3,11,18,25,33,42,52,61,69,75,80,84,87,90,92,95,98,101,104,106,107,107,105,101,97,93,89,86,83,78,73,66,57,46,40,39,33,25,18,11,3],[464,523,198,4,11,19,26,34,43,52,62,69,75,80,84,87,90,93,96,99,102,105,108,108,108,106,102,98,94,90,86,83,78,72,66,58,48,42,39,33,26,19,11,4],[476,523,196,6,13,20,27,35,43,53,62,69,75,80,84,87,90,93,96,99,103,106,108,108,108,106,102,98,94,90,86,82,78,72,65,58,49,43,40,34,27,20,13,6],[488,523,194,8,15,22,29,36,45,54,62,69,75,80,84,87,90,92,95,98,102,105,107,107,106,104,101,97,92,89,86,82,77,71,65,57,49,43,42,36,29,22,15,8],[499,523,192,12,19,25,31,38,46,55,63,69,75,80,84,87,90,92,94,97,101,105,106,107,106,104,100,95,91,88,85,81,77,71,64,56,49,45,43,38,31,25,19,12],[511,523,189,16,22,28,34,41,48,56,63,70,76,80,84,87,90,92,94,98,102,105,107,108,107,105,101,96,91,88,85,81,77,71,64,55,48,45,45,40,34,28,22,16],[523,523,186,21,27,32,38,43,50,57,64,70,76,80,84,87,90,93,96,99,102,105,107,107,106,105,101,97,92,89,85,81,77,71,64,56,48,47,48,43,38,32,27,21],[535,523,183,26,31,36,41,46,52,58,64,71,76,80,84,87,90,93,96,99,102,104,105,105,105,103,101,97,93,89,85,81,77,71,64,57,52,53,51,46,41,36,31,26],[547,523,178,31,36,40,45,49,54,59,65,71,76,80,84,88,91,94,97,99,102,103,104,104,104,102,100,97,93,90,86,81,76,71,64,57,54,57,54,49,45,40,36,31],[559,523,174,37,41,45,49,53,56,61,65,71,76,80,84,88,91,95,98,100,102,104,104,104,104,102,100,97,94,90,86,81,76,70,63,57,56,59,56,53,49,45,41,37],[571,523,168,42,45,49,52,56,59,63,66,71,76,80,84,88,92,95,98,101,103,104,105,105,104,103,101,98,95,91,86,81,76,70,64,61,63,62,59,56,52,49,45,42],[582,523,161,47,50,53,56,59,62,65,68,71,75,80,84,88,91,95,97,100,101,102,103,103,102,101,100,97,94,90,86,82,76,71,67,68,67,65,62,59,56,53,50,47],[594,523,151,51,54,57,59,62,64,67,69,71,75,79,83,86,89,92,94,96,97,98,98,98,98,97,96,94,91,89,85,81,77,73,72,71,69,67,64,62,59,57,54,51],[606,523,138,56,58,60,62,64,66,68,70,72,74,77,80,83,85,87,89,90,91,91,92,92,91,91,90,89,87,85,83,80,77,75,73,72,70,68,66,64,62,60,58,56],[618,523,122,59,61,62,64,66,67,69,70,72,73,75,76,78,80,81,82,83,84,84,85,85,84,84,84,83,82,81,79,78,76,74,73,72,70,69,67,66,64,62,61,59],[630,523,93,62,63,64,65,66,68,69,70,71,72,72,73,74,75,75,76,76,77,77,77,78,77,77,77,77,76,75,75,74,73,72,72,71,70,69,68,66,65,64,63,62],[642,523,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[653,523,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,515,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[50,515,66,3,6,8,10,13,15,17,20,22,24,26,27,29,30,31,32,33,34,34,35,35,35,34,34,33,32,31,30,29,27,26,24,22,20,17,15,13,10,8,6,3],[63,515,113,3,7,12,16,20,24,28,31,35,38,42,44,47,49,52,53,55,56,57,57,57,57,57,56,55,53,52,49,47,44,42,38,35,31,28,24,20,16,12,7,3],[76,515,137,3,8,13,18,23,28,33,37,42,46,49,53,56,59,62,64,65,67,68,68,69,68,68,67,65,64,62,59,56,53,49,46,42,37,33,28,23,18,13,8,3],[89,515,155,3,9,15,20,26,31,37,42,47,51,56,59,63,66,69,72,74,75,76,77,77,77,76,75,74,72,69,66,63,59,56,51,47,42,37,31,26,20,15,9,3],[101,515,168,3,9,16,22,28,34,40,45,51,56,60,65,68,72,75,78,80,82,83,84,84,84,83,82,80,78,75,72,68,65,60,56,51,45,40,34,28,22,16,9,3],[114,515,179,3,10,16,23,30,36,42,48,54,59,64,69,73,76,80,83,85,87,88,89,89,89,88,87,85,83,80,76,73,69,64,59,54,48,42,36,30,23,16,10,3],[127,515,189,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,93,93,94,93,93,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[140,515,198,3,10,18,25,32,39,46,53,59,65,70,75,80,84,88,91,93,96,97,98,98,98,97,96,93,91,88,84,80,75,70,65,59,53,46,39,32,25,18,10,3],[153,515,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[166,515,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,98,100,102,104,105,105,105,104,102,100,98,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[179,515,217,3,11,19,27,35,43,50,57,64,71,77,82,87,92,96,99,102,104,106,107,107,107,106,104,102,99,96,92,87,82,77,71,64,57,50,43,35,27,19,11,3],[192,515,218,3,11,19,27,35,43,51,58,65,71,77,83,88,92,96,100,103,105,107,108,108,108,107,105,103,100,96,92,88,83,77,71,65,58,51,43,35,27,19,11,3],[205,515,219,3,11,19,28,36,43,51,58,65,71,77,83,88,93,97,100,103,105,107,108,108,108,107,105,103,100,97,93,88,83,77,71,65,58,51,43,36,28,19,11,3],[218,515,220,3,11,20,28,36,43,51,58,65,72,78,83,89,93,97,101,104,106,107,108,109,108,107,106,104,101,97,93,89,83,78,72,65,58,51,43,36,28,20,11,3],[230,515,221,3,11,20,28,36,44,51,58,65,72,78,84,89,93,97,101,104,106,108,109,109,109,108,106,104,101,97,93,89,84,78,72,65,58,51,44,36,28,20,11,3],[243,515,221,3,11,20,28,36,44,51,59,65,72,78,84,89,94,98,101,104,106,108,109,109,109,108,106,104,101,98,94,89,84,78,72,65,59,51,44,36,28,20,11,3],[256,515,222,3,11,20,28,36,44,51,59,66,72,78,84,89,93,96,99,102,104,106,107,107,107,106,105,103,100,97,94,89,84,78,72,66,59,51,44,36,28,20,11,3],[269,515,222,3,11,20,28,36,44,51,59,66,72,78,83,86,90,93,97,100,102,104,105,105,105,104,103,101,98,95,92,89,84,78,72,66,59,51,44,36,28,20,11,3],[282,515,222,3,11,20,28,36,44,51,59,66,72,77,79,82,87,92,95,98,101,102,103,104,104,103,102,100,97,94,90,86,82,78,72,66,59,51,44,36,28,20,11,3],[295,515,222,3,11,20,28,36,44,51,59,66,70,71,75,81,87,91,95,98,100,102,102,103,103,102,101,99,97,94,90,85,80,76,71,65,59,51,44,36,28,20,11,3],[308,515,222,3,11,20,28,36,44,51,59,62,62,67,74,81,87,91,95,98,100,101,102,102,102,102,101,99,97,94,90,86,81,74,67,63,59,51,44,36,28,20,11,3],[321,515,222,3,11,20,28,36,44,51,57,55,57,67,76,83,88,92,96,98,100,101,102,103,102,102,101,100,98,95,92,88,83,76,68,61,58,51,44,36,28,20,11,3],[334,515,221,3,11,20,28,36,44,51,57,53,58,69,78,85,89,93,96,98,100,102,102,103,103,102,101,100,98,96,93,89,85,78,70,61,56,51,44,36,28,20,11,3],[346,515,221,3,11,20,28,36,44,51,54,52,60,71,80,85,89,92,94,96,98,100,102,102,102,101,100,98,97,95,93,90,86,80,71,62,54,50,44,36,28,20,11,3],[359,515,220,3,11,20,28,36,44,50,48,50,61,71,78,83,86,89,91,92,94,97,100,101,101,99,96,94,94,92,91,88,85,80,73,63,53,48,43,36,28,20,11,3],[372,515,220,3,11,20,28,36,43,49,47,51,60,69,74,79,82,85,86,86,88,92,97,100,99,95,91,89,89,88,87,85,82,78,72,63,53,46,42,36,28,20,11,3],[385,515,219,3,11,19,28,35,43,48,47,52,59,66,71,75,78,81,82,83,84,89,96,101,98,92,87,85,85,84,83,81,77,74,69,62,52,45,41,35,28,19,11,3],[398,515,218,3,11,19,27,35,43,44,46,53,59,64,69,73,77,79,81,81,83,89,99,104,101,92,85,83,82,82,80,77,74,70,66,60,53,45,40,35,27,19,11,3],[411,515,217,3,11,19,27,35,42,42,46,54,60,66,70,74,77,80,81,83,86,94,104,109,106,96,87,83,82,81,80,76,73,69,64,59,53,45,40,35,27,19,11,3],[424,515,216,3,11,19,27,35,42,43,47,56,62,68,72,76,79,81,83,85,91,100,110,114,111,101,92,86,83,82,80,77,73,69,65,60,53,45,40,35,27,19,11,3],[437,515,216,3,11,19,27,35,42,43,48,57,64,70,74,78,81,83,85,89,95,106,115,120,116,106,96,89,85,83,81,79,75,71,67,61,54,45,40,35,27,19,11,3],[450,515,215,3,11,19,27,35,42,43,50,59,66,72,76,80,83,85,88,92,101,112,121,124,121,112,100,92,88,85,83,80,77,73,68,62,54,45,40,35,27,19,11,3],[463,515,214,3,11,19,27,35,41,44,52,61,67,73,78,81,84,87,90,96,106,117,124,127,124,116,105,95,90,87,85,82,79,74,69,63,54,44,39,35,27,19,11,3],[475,515,212,3,11,19,27,34,39,42,52,62,68,74,79,83,86,88,91,97,107,117,124,127,125,118,107,96,91,88,86,83,80,75,69,63,54,44,39,34,27,19,11,3],[488,515,211,3,11,19,27,34,38,42,53,62,69,75,80,83,86,88,91,97,104,113,119,122,120,114,105,96,91,89,87,84,80,75,70,63,54,44,39,34,27,19,11,3],[501,515,210,4,12,19,27,35,39,44,54,62,69,75,79,83,86,88,91,96,101,106,111,113,111,107,101,95,91,89,87,84,80,75,70,63,54,43,39,34,27,19,12,4],[514,515,208,6,13,21,28,35,40,46,54,62,68,74,79,83,86,88,92,96,100,103,106,107,106,103,99,95,91,89,86,84,80,75,69,63,54,44,39,35,28,21,13,6],[527,515,206,8,16,23,30,37,41,45,53,60,67,73,78,82,85,88,92,96,100,103,105,105,105,102,99,95,91,88,86,83,79,74,68,62,53,45,41,37,30,23,16,8],[540,515,203,12,19,26,33,39,42,46,52,59,65,72,76,80,83,86,90,95,99,102,104,105,104,102,98,94,90,87,84,81,77,72,66,60,52,45,42,39,33,26,19,12],[553,515,200,16,23,29,35,41,44,45,51,58,64,70,75,78,81,84,88,93,97,100,102,103,102,100,96,92,88,85,82,79,75,70,64,57,51,47,46,42,35,29,23,16],[566,515,197,21,27,33,39,44,46,46,50,57,63,69,73,77,80,83,87,92,96,99,100,101,100,98,94,89,85,82,80,77,73,68,61,54,48,47,49,44,39,33,27,21],[579,515,193,26,31,37,42,47,51,49,51,56,62,67,72,76,79,83,87,91,95,98,100,100,99,97,93,88,84,81,78,75,71,66,59,52,46,47,51,47,42,37,31,26],[592,515,189,31,36,41,46,50,54,53,51,54,60,66,71,75,79,83,87,90,94,96,97,98,97,95,92,88,84,81,77,74,69,64,57,51,47,50,54,50,46,41,36,31],[604,515,184,37,41,45,49,54,58,58,52,53,58,64,70,74,79,83,87,90,93,94,95,95,95,93,90,87,84,80,76,72,67,61,54,49,51,58,57,54,49,45,41,37],[617,515,178,42,46,49,53,57,60,62,56,52,57,63,69,74,79,83,87,90,92,94,94,94,94,92,90,87,83,79,75,70,65,59,52,50,60,63,60,57,53,49,46,42],[630,515,171,47,50,53,57,60,63,66,65,58,58,64,70,75,79,83,87,90,92,93,94,94,93,92,90,87,83,79,75,70,65,59,55,58,67,66,63,60,57,53,50,47],[643,515,160,51,54,57,60,62,65,67,69,69,66,67,72,76,80,84,86,89,90,91,92,92,91,90,88,86,83,80,76,72,68,66,69,70,70,67,65,62,60,57,54,51],[656,515,146,56,58,60,62,64,67,69,71,72,73,72,74,77,80,82,84,86,87,87,88,88,88,87,86,84,82,80,77,74,73,74,74,72,71,69,67,64,62,60,58,56],[669,515,129,59,61,63,64,66,68,69,71,73,74,75,76,77,79,80,81,82,83,83,83,83,83,83,82,81,80,79,78,76,76,75,74,73,71,69,68,66,64,63,61,59],[682,515,98,62,63,64,65,67,68,69,70,71,72,73,74,75,75,76,77,77,78,78,78,78,78,78,77,77,77,76,75,75,74,73,72,71,70,69,68,67,65,64,63,62],[695,515,53,63,64,65,65,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,72,72,72,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,65,65,64,63],[708,515,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[28,512,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[41,512,64,3,5,8,10,12,15,17,19,21,23,25,26,28,29,30,31,32,33,33,34,34,34,33,33,32,31,30,29,28,26,25,23,21,19,17,15,12,10,8,5,3],[54,512,109,3,7,11,15,19,23,27,30,34,37,40,43,45,48,50,51,53,54,55,55,55,55,55,54,53,51,50,48,45,43,40,37,34,30,27,23,19,15,11,7,3],[67,512,131,3,8,13,18,23,27,32,36,40,44,48,51,54,57,59,61,63,64,65,66,66,66,65,64,63,61,59,57,54,51,48,44,40,36,32,27,23,18,13,8,3],[80,512,149,3,9,14,20,25,30,35,40,45,49,54,57,61,64,67,69,71,72,74,74,74,74,74,72,71,69,67,64,61,57,54,49,45,40,35,30,25,20,14,9,3],[93,512,162,3,9,15,21,27,33,38,44,49,54,58,62,66,69,72,75,77,79,80,81,81,81,80,79,77,75,72,69,66,62,58,54,49,44,38,33,27,21,15,9,3],[106,512,173,3,10,16,22,29,35,41,46,52,57,62,66,70,74,77,80,82,84,85,86,86,86,85,84,82,80,77,74,70,66,62,57,52,46,41,35,29,22,16,10,3],[119,512,182,3,10,17,23,30,36,43,49,54,60,65,69,74,77,81,84,86,88,89,90,90,90,89,88,86,84,81,77,74,69,65,60,54,49,43,36,30,23,17,10,3],[131,512,190,3,10,17,24,31,38,45,51,57,62,68,73,77,81,85,88,90,92,93,94,95,94,93,92,90,88,85,81,77,73,68,62,57,51,45,38,31,24,17,10,3],[144,512,198,3,10,18,25,32,39,46,53,59,65,70,76,80,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,76,70,65,59,53,46,39,32,25,18,10,3],[157,512,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,101,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[170,512,209,3,11,19,26,34,41,49,55,62,68,74,79,84,89,92,96,98,101,102,103,103,103,102,101,98,96,92,89,84,79,74,68,62,55,49,41,34,26,19,11,3],[183,512,210,3,11,19,27,34,42,49,56,62,69,74,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,74,69,62,56,49,42,34,27,19,11,3],[196,512,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,102,103,104,104,104,103,102,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[209,512,212,3,11,19,27,34,42,49,56,63,69,75,80,85,90,94,97,100,102,103,104,105,104,103,102,100,97,94,90,85,80,75,69,63,56,49,42,34,27,19,11,3],[222,512,212,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[235,512,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,93,97,99,102,103,104,104,104,103,101,99,97,93,90,85,81,75,69,63,56,49,42,35,27,19,11,3],[248,512,213,3,11,19,27,35,42,50,57,63,70,75,80,84,88,92,96,98,100,102,103,103,103,102,100,98,95,92,88,84,80,75,70,63,57,50,42,35,27,19,11,3],[261,512,213,3,11,19,27,35,42,50,57,63,70,75,79,83,87,91,95,98,100,101,102,102,102,101,99,97,94,91,87,82,78,75,70,63,57,50,42,35,27,19,11,3],[274,512,214,3,11,19,27,35,42,50,57,63,68,72,77,83,87,91,95,97,99,100,101,101,101,100,98,96,94,90,86,81,75,71,68,63,57,50,42,35,27,19,11,3],[287,512,214,3,11,19,27,35,42,50,57,62,64,70,77,83,88,92,95,97,99,100,100,100,100,99,98,96,94,91,87,81,75,68,63,61,57,50,42,35,27,19,11,3],[300,512,214,3,11,19,27,35,42,50,56,57,61,70,79,84,89,92,94,96,97,99,99,100,99,98,97,95,93,90,87,82,76,68,59,55,56,50,42,35,27,19,11,3],[312,512,213,3,11,19,27,35,42,49,54,54,61,72,80,85,88,90,91,93,94,96,98,98,98,96,94,91,90,88,85,82,77,69,59,51,53,49,42,35,27,19,11,3],[325,512,213,3,11,19,27,35,42,49,50,53,63,73,79,83,86,87,88,89,90,93,96,97,96,93,89,87,86,85,83,80,76,70,60,50,47,49,42,35,27,19,11,3],[338,512,213,3,11,19,27,35,42,47,47,53,64,72,77,81,83,85,85,85,86,89,94,97,95,89,85,83,83,82,80,78,74,69,60,50,45,48,42,35,27,19,11,3],[351,512,212,3,11,19,27,34,42,44,46,54,63,70,74,78,80,82,83,83,83,87,95,99,95,88,82,81,81,80,78,75,71,67,60,51,45,46,42,34,27,19,11,3],[364,512,211,3,11,19,27,34,41,44,48,55,63,68,72,75,79,81,82,82,83,88,97,102,98,89,82,80,80,79,76,72,69,64,59,51,44,42,41,34,27,19,11,3],[377,512,210,3,11,19,27,34,41,45,50,57,63,68,72,75,78,81,82,83,85,92,102,107,103,93,85,81,80,78,76,72,68,64,59,52,44,41,41,34,27,19,11,3],[390,512,210,3,11,19,27,34,41,45,51,59,64,69,73,76,79,81,83,85,89,98,108,112,109,99,89,83,81,79,77,73,70,65,60,53,44,41,41,34,27,19,11,3],[403,512,209,3,11,19,26,34,40,45,53,61,66,71,75,79,81,83,85,88,93,103,113,118,114,104,93,87,83,81,78,76,72,68,62,55,46,42,41,34,26,19,11,3],[416,512,208,3,11,19,26,34,39,45,54,62,68,74,78,81,83,85,87,91,98,109,119,123,120,110,98,90,86,83,80,78,74,70,64,57,49,43,41,34,26,19,11,3],[429,512,207,3,11,19,26,34,38,44,55,64,70,75,80,83,85,87,90,94,103,114,123,125,123,115,103,94,88,85,83,80,76,72,66,59,50,43,40,34,26,19,11,3],[442,512,206,3,11,19,26,34,39,45,56,65,71,77,81,84,87,89,92,97,107,117,124,126,124,118,107,97,90,87,84,81,78,73,67,61,51,43,40,34,26,19,11,3],[455,512,205,3,11,18,26,33,39,46,57,66,73,78,82,86,88,90,92,97,106,114,120,123,121,115,107,97,91,88,86,83,79,74,68,62,53,43,39,33,26,18,11,3],[468,512,204,3,11,18,26,33,39,46,57,67,73,78,83,86,88,90,92,97,103,108,113,116,114,109,103,96,91,88,86,84,80,75,69,62,52,42,37,33,26,18,11,3],[481,512,203,3,11,18,26,33,40,47,58,67,74,79,83,86,88,90,93,96,101,105,108,109,108,104,100,96,91,88,86,83,80,75,70,63,53,42,37,33,26,18,11,3],[494,512,202,4,11,19,26,34,41,49,58,67,73,78,82,85,87,90,93,97,100,104,106,106,105,103,100,96,92,88,85,83,79,75,69,62,54,44,38,33,26,19,11,4],[506,512,200,6,13,20,27,35,42,50,58,65,71,77,81,84,87,89,93,97,101,104,105,106,105,103,100,96,92,88,85,82,78,73,68,61,53,45,40,34,27,20,13,6],[519,512,198,8,15,22,29,36,42,49,57,64,70,75,79,82,85,88,92,96,100,103,105,106,105,103,100,96,91,86,83,80,76,71,66,60,53,46,42,36,29,22,15,8],[532,512,196,12,19,25,32,38,44,49,56,63,68,73,77,80,83,85,89,94,98,101,103,104,103,101,98,94,88,84,81,78,74,70,64,58,51,47,44,38,32,25,19,12],[545,512,193,16,22,29,35,41,45,48,54,61,67,72,76,79,81,84,88,93,97,99,101,102,101,99,96,92,87,82,79,76,73,68,63,56,49,46,46,41,35,29,22,16],[558,512,190,21,27,32,38,43,46,48,54,60,66,71,75,78,81,84,88,93,97,100,102,102,101,100,97,92,87,82,79,75,72,67,61,55,48,46,48,43,38,32,27,21],[571,512,186,26,31,36,41,46,48,49,54,59,64,69,74,77,81,84,88,93,97,100,102,102,102,100,97,92,87,83,78,75,71,66,60,54,48,49,51,46,41,36,31,26],[584,512,182,31,36,41,45,50,53,53,53,57,63,68,72,77,81,84,88,92,96,99,100,101,100,98,95,91,87,83,78,74,69,64,58,52,50,55,54,50,45,41,36,31],[597,512,177,37,41,45,49,53,57,58,56,56,61,66,71,76,80,84,88,92,95,97,98,99,98,97,94,91,87,83,78,73,68,62,55,50,53,59,57,53,49,45,41,37],[610,512,171,42,45,49,53,56,60,63,63,59,60,65,71,76,80,85,89,92,95,97,98,98,98,96,94,91,87,83,78,73,67,60,54,54,62,63,60,56,53,49,45,42],[623,512,164,47,50,53,56,59,62,65,67,67,64,66,71,76,81,85,88,91,94,96,97,97,96,95,93,91,87,83,78,73,67,62,60,66,67,65,62,59,56,53,50,47],[636,512,154,51,54,57,59,62,64,67,69,71,71,70,73,77,81,84,87,90,92,93,93,94,93,93,91,89,86,83,79,74,70,68,70,71,69,67,64,62,59,57,54,51],[649,512,141,56,58,60,62,64,66,68,70,72,73,74,75,77,80,83,85,86,88,88,89,89,89,88,87,86,84,82,79,76,74,74,73,72,70,68,66,64,62,60,58,56],[662,512,124,59,61,63,64,66,67,69,71,72,73,75,76,77,78,80,81,82,83,83,83,84,83,83,83,82,81,79,78,76,75,75,73,72,71,69,67,66,64,63,61,59],[675,512,94,62,63,64,65,66,68,69,70,71,72,73,73,74,75,76,76,77,77,77,77,78,77,77,77,77,76,76,75,74,73,73,72,71,70,69,68,66,65,64,63,62],[688,512,51,63,64,65,65,66,66,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[700,512,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[36,517,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[48,517,61,3,5,8,10,12,14,16,18,20,22,24,25,27,28,29,30,31,31,32,32,32,32,32,31,31,30,29,28,27,25,24,22,20,18,16,14,12,10,8,5,3],[61,517,104,3,7,11,15,18,22,26,29,32,35,38,41,43,46,47,49,50,51,52,53,53,53,52,51,50,49,47,46,43,41,38,35,32,29,26,22,18,15,11,7,3],[73,517,125,3,8,12,17,22,26,30,34,38,42,46,49,52,54,57,59,60,61,62,63,63,63,62,61,60,59,57,54,52,49,46,42,38,34,30,26,22,17,12,8,3],[85,517,141,3,8,14,19,24,29,34,39,43,47,51,55,58,61,64,66,68,69,70,71,71,71,70,69,68,66,64,61,58,55,51,47,43,39,34,29,24,19,14,8,3],[97,517,154,3,9,15,20,26,31,37,42,47,51,55,59,63,66,69,71,73,75,76,77,77,77,76,75,73,71,69,66,63,59,55,51,47,42,37,31,26,20,15,9,3],[110,517,164,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,80,81,82,82,82,81,80,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[122,517,173,3,10,16,22,29,35,41,46,52,57,62,66,70,74,77,80,82,84,85,86,86,86,85,84,82,80,77,74,70,66,62,57,52,46,41,35,29,22,16,10,3],[134,517,181,3,10,17,23,30,36,43,49,54,60,65,69,73,77,81,83,86,88,89,90,90,90,89,88,86,83,81,77,73,69,65,60,54,49,43,36,30,23,17,10,3],[147,517,189,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,93,93,94,93,93,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[159,517,195,3,10,18,25,32,39,46,52,58,64,69,74,79,83,86,90,92,94,95,96,97,96,95,94,92,90,86,83,79,74,69,64,58,52,46,39,32,25,18,10,3],[171,517,199,3,10,18,25,32,40,46,53,59,65,70,76,80,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,76,70,65,59,53,46,40,32,25,18,10,3],[184,517,200,3,11,18,25,33,40,47,53,59,65,71,76,81,85,89,92,94,96,98,99,99,99,98,96,94,92,89,85,81,76,71,65,59,53,47,40,33,25,18,11,3],[196,517,201,3,11,18,26,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,26,18,11,3],[208,517,201,3,11,18,26,33,40,47,54,60,66,71,77,81,86,89,92,95,97,99,99,100,99,99,97,95,92,89,86,81,77,71,66,60,54,47,40,33,26,18,11,3],[220,517,202,3,11,18,26,33,40,47,54,60,66,72,77,82,86,89,93,95,97,99,100,100,100,99,97,95,93,89,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[233,517,202,3,11,18,26,33,40,47,54,60,66,72,77,82,85,89,92,95,97,98,99,99,99,98,97,95,92,89,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[245,517,203,3,11,18,26,33,40,47,54,60,66,72,77,81,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,77,72,66,60,54,47,40,33,26,18,11,3],[257,517,203,3,11,18,26,33,40,47,54,60,66,71,75,79,84,87,91,93,95,96,97,97,97,96,95,93,90,87,83,78,74,71,66,60,54,47,40,33,26,18,11,3],[270,517,203,3,11,18,26,33,40,47,54,60,65,69,74,79,84,88,91,93,95,96,96,97,96,95,94,92,90,87,83,78,72,68,65,60,54,47,40,33,26,18,11,3],[282,517,203,3,11,18,26,33,40,47,54,59,62,68,74,80,85,88,91,93,94,96,96,96,96,95,94,92,90,87,83,78,72,65,61,60,54,47,40,33,26,18,11,3],[294,517,203,3,11,18,26,33,40,47,54,55,60,68,76,81,85,88,90,92,93,94,95,95,95,94,93,91,89,86,83,79,73,65,58,58,54,47,40,33,26,18,11,3],[307,517,203,3,11,18,26,33,40,47,52,53,60,70,77,81,84,86,87,89,90,92,94,94,94,92,90,88,86,85,82,79,74,66,57,53,53,47,40,33,26,18,11,3],[319,517,203,3,11,18,26,33,40,47,49,53,62,70,76,80,82,84,85,85,87,89,92,94,93,90,87,85,83,82,80,78,74,67,58,51,51,47,40,33,26,18,11,3],[331,517,202,3,11,18,26,33,40,46,47,53,62,70,74,78,80,82,83,83,84,87,91,94,92,88,83,82,81,80,78,76,72,67,58,49,46,46,40,33,26,18,11,3],[343,517,202,3,11,18,26,33,40,44,47,54,62,68,72,76,78,81,81,81,82,85,92,96,93,86,81,80,79,78,76,73,70,65,58,49,45,46,40,33,26,18,11,3],[356,517,201,3,11,18,26,33,40,44,48,55,62,67,71,74,77,80,81,81,81,86,94,99,96,87,81,79,79,77,75,71,68,63,57,50,45,45,40,33,26,18,11,3],[368,517,200,3,11,18,25,33,39,44,50,57,63,67,71,75,78,80,81,82,84,90,99,104,101,91,83,80,79,77,75,71,67,63,58,51,44,42,39,33,25,18,11,3],[380,517,200,3,11,18,25,33,38,44,51,59,64,69,73,76,79,81,82,84,87,95,104,110,107,97,87,82,80,78,76,72,69,64,59,53,45,41,39,33,25,18,11,3],[393,517,199,3,10,18,25,32,38,44,53,61,67,71,75,78,81,82,84,86,91,100,110,115,112,102,92,85,82,80,77,75,71,67,61,55,47,41,39,33,25,18,10,3],[405,517,198,3,10,18,25,32,39,46,55,63,69,74,78,81,83,85,87,90,95,105,115,119,117,108,96,88,85,82,80,77,74,69,63,56,48,42,39,32,25,18,10,3],[417,517,197,3,10,18,25,32,39,47,57,65,70,75,80,83,85,87,89,93,100,110,119,122,120,112,101,92,87,85,82,79,76,71,65,58,48,41,39,32,25,18,10,3],[430,517,196,3,10,18,25,32,39,47,57,66,72,77,81,84,87,89,91,95,103,112,119,122,121,114,104,94,89,86,84,81,78,73,67,59,49,42,39,32,25,18,10,3],[442,517,195,3,10,18,25,32,40,48,59,67,73,78,82,86,88,90,91,95,102,110,115,118,117,111,103,95,90,88,85,83,79,74,68,61,50,43,39,32,25,18,10,3],[454,517,194,3,10,18,25,32,40,49,59,68,74,79,83,86,88,90,92,95,100,105,109,112,110,106,100,95,90,88,86,84,80,75,69,62,51,43,38,32,25,18,10,3],[466,517,193,3,10,18,25,32,39,48,59,68,75,79,83,86,88,90,92,95,99,103,106,107,106,103,99,95,91,88,86,84,80,76,70,63,52,43,38,32,25,18,10,3],[479,517,192,4,11,18,25,32,39,49,59,68,74,79,83,86,88,90,93,96,100,103,105,105,105,103,99,95,92,89,86,83,80,75,70,63,54,45,39,32,25,18,11,4],[491,517,190,6,13,20,26,33,40,50,59,67,73,78,82,85,87,89,92,96,100,103,105,105,105,103,100,96,92,88,85,83,79,74,69,62,54,46,40,33,26,20,13,6],[503,517,188,8,15,22,28,35,41,50,59,66,72,77,81,83,85,88,91,95,99,102,104,105,104,102,99,95,91,87,84,81,77,73,67,61,53,46,41,35,28,22,15,8],[516,517,186,12,18,25,31,37,43,50,58,65,71,76,79,82,84,86,88,92,97,100,102,103,102,100,97,93,89,85,82,80,76,71,66,60,52,47,43,37,31,25,18,12],[528,517,183,16,22,28,34,39,44,50,56,64,70,75,78,81,83,85,88,93,97,99,101,102,101,99,97,93,88,84,81,78,75,70,65,58,51,47,45,39,34,28,22,16],[540,517,180,21,26,32,37,42,46,50,56,63,68,73,77,80,83,86,89,93,97,100,102,103,102,100,97,93,88,84,81,78,74,69,64,57,49,47,47,42,37,32,26,21],[553,517,177,26,31,36,41,45,49,51,56,62,67,72,76,79,83,86,90,93,97,100,102,103,102,100,97,93,88,84,80,77,73,68,63,56,50,49,50,45,41,36,31,26],[565,517,173,31,36,40,45,49,52,53,56,61,66,71,75,79,83,86,90,93,96,99,100,101,100,99,96,92,88,84,80,76,72,67,61,55,52,54,53,49,45,40,36,31],[577,517,168,37,41,44,48,52,55,55,55,59,64,69,74,78,83,86,90,93,96,98,99,100,99,98,95,92,89,84,80,76,71,65,59,54,55,58,56,52,48,44,41,37],[589,517,163,42,45,49,52,55,59,60,58,60,63,68,73,78,83,87,91,94,96,98,99,99,99,98,95,92,89,85,80,75,70,64,58,57,61,62,59,55,52,49,45,42],[602,517,156,47,50,53,56,59,61,64,66,66,66,69,73,78,83,87,90,93,95,97,98,98,97,96,94,92,89,85,80,75,70,65,63,66,66,64,61,59,56,53,50,47],[614,517,146,51,54,56,59,61,64,66,68,70,71,72,74,78,82,85,88,91,92,94,94,94,94,93,92,90,87,84,80,76,72,69,70,70,68,66,64,61,59,56,54,51],[626,517,134,56,58,60,62,64,66,68,69,71,73,74,75,78,81,83,85,86,88,88,89,89,89,88,87,86,84,82,79,76,74,73,73,71,69,68,66,64,62,60,58,56],[639,517,118,59,61,62,64,66,67,69,70,71,73,74,75,76,78,79,81,82,82,83,83,83,83,83,82,81,80,79,78,76,75,74,73,71,70,69,67,66,64,62,61,59],[651,517,90,62,63,64,65,66,67,68,69,70,71,72,73,74,74,75,75,76,76,77,77,77,77,77,76,76,76,75,74,74,73,72,71,70,69,68,67,66,65,64,63,62],[663,517,49,63,64,65,65,66,66,67,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,67,66,66,65,65,64,63],[676,517,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]]]");function R0(i){const{x:e,d:t,a:n,v:s,steer:r,px:a,pd:o,pa:l,boatSpeed:c,stroke:h,distance:u}=i;return{x:e,d:t,a:n,v:s,steer:r,px:a,pd:o,pa:l,boatSpeed:c,stroke:h,distance:u}}function i6(i,e,t){const n={...i};for(const s of Object.keys(e))n[s]=e[s]+(i[s]-e[s])*Yt(t,0,1);return n}function ma(i,e){const t=Math.min(Math.abs(i-he(e)),Math.abs(i-dt(e)));return wn(i,e)+(t<5?.065:t<12?.02:-.09)}function C0(i,e,t){return yn.some(([n,s,r,a])=>Math.abs(i-n)<r+t&&Math.abs(e-s)<a+t)}function P0(i,e,t,n){const s=e-i.x,r=t-i.d;return Math.abs(s*Math.cos(i.a)-r*Math.sin(i.a))<1.14+n&&Math.abs(s*Math.sin(i.a)+r*Math.cos(i.a))<2.55+n}function s6(i,e,t,n){const s=Math.max(1,Math.hypot(e,t)),r=(n?5:2.55)/60/s,a=Math.cos(i.pa),o=Math.sin(i.pa),l=r*(a*e+o*t),c=r*(a*t-o*e),h=i.px,u=i.pd;function f(d,_){var M;return!(_<ji||_>Ft||Math.min(Math.abs(d-he(_)),Math.abs(d-dt(_)))>36||d<(((M=Qe(_))==null?void 0:M.near)??-1/0)+1||i.tent&&Math.hypot(d-he(1770)+9,_-1774)<2.1||Math.abs(wn(d,_)-wn(h,u))>.33||C0(d,_,.23)||P0(i,d,_,.2))}return f(h+l,u+c)?(i.px+=l,i.pd+=c):f(h+l,u)?i.px+=l:f(h,u+c)&&(i.pd+=c),Math.hypot(i.px-h,i.pd-u)}class r6{constructor(){rs(this,"heading",0);rs(this,"radius",0);rs(this,"tilt",0)}update(e,t,n,s,r,a){const o=e.mode==="drive",l=o?e.x:e.px,c=o?e.d:e.pd,h=a?1:-Math.expm1(-r*(o?11:20)),u=t-this.heading;this.heading+=Math.atan2(Math.sin(u),Math.cos(u))*h,this.tilt+=(n-this.tilt)*h;const f=Math.sin(this.heading),d=-Math.cos(this.heading);let _=s;const M=o?2.9:e.mode==="sit"?1.55:.48;for(let y=M;y<s;y+=.13){const b=l-f*y,T=c+d*y;if(e.mode==="boat"&&jo(b,T,1.45)||C0(b,T,.19)||!o&&P0(e,b,T,.14)||e.mode!=="boat"&&wn(b,T)>ma(l,c)+1.25){_=Math.max(M,y-.19);break}}e.mode==="boat"&&Math.abs(c-3350)<80&&(this.radius=Math.min(this.radius,_)),this.radius+=(_-this.radius)*(a?1:-Math.expm1(-r*(_<this.radius?24:6)));const g=(e.mode==="boat"?Qe(c).level:o?Ze(c)+.07:ma(l,c))+(o?1.3:e.mode==="sit"?1.04:1.22),x=(o?.25:e.mode==="boat"?.38:.29)-this.tilt;return{x:l-f*this.radius,d:c+d*this.radius,y:Math.max(g+this.radius*x,ma(l-f*this.radius,c+d*this.radius)+.35),aimY:g}}}const a6=new f0,L0=[];function Xf(){return Promise.all(L0)}function vn(i,e=!1){let t,n;L0.push(new Promise((r,a)=>{t=r,n=a}));const s=a6.load(i,()=>t(),void 0,()=>n(new Error("Could not load scenery. Check your connection and reload.")));return e||(s.colorSpace=Gt),s.wrapS=s.wrapT=Qi,s.anisotropy=4,s}function o6(){const i=vn("./reflection.webp");i.mapping=ca;const e=vn("./tarmac.webp"),t=vn("./tarmac-n.webp",!0),n=vn("./tarmac-r.webp",!0),s=new St({map:e,normalMap:t,normalScale:new Te(.29,.29),roughnessMap:n,roughness:.58,envMap:i,envMapIntensity:.56,vertexColors:!0});s.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 float damp = texture2D(roughnessMap, vRoughnessMapUv * .19).g;
 roughnessFactor *= mix(.68,1.42,smoothstep(.63,.85,damp));
 `)};const r=vn("./earth.webp"),a=new St({map:r,vertexColors:!0}),o=new St({map:vn("./meadow.webp"),color:9747548,vertexColors:!0}),l=new St({map:n,vertexColors:!0,roughness:.65}),c=new St({map:vn("./stone.webp"),color:11574147}),h=vn("./trees.webp"),u=vn("./plants.webp");h.anisotropy=u.anisotropy=1;const f=p=>new Dt({map:p,alphaTest:.39,side:mn,vertexColors:!0,forceSinglePass:!0}),d=new St({map:vn("./verge.webp"),vertexColors:!0}),_=vn("./planks.webp"),M=vn("./iron.webp");return _.repeat.set(2,1.2),{env:i,planks:_,verge:d,iron:M,asphalt:s,grass:o,earth:a,stripe:l,stone:c,canopy:f(h),understory:f(u)}}const l6=[[[.01,.35],[.01,.35],[.01,.35],[.01,.354],[.01,.354]],[[.379,.625],[.38,.626],[.382,.66],[.354,.686],[.35,.686]],[[.64,.999],[.64,.999],[.66,.999],[.69,.999],[.69,.999]]];function qf(i,e){const t=[],n=[],s=[],r=[];function a(l,c,h,u,f,d,_,M,p=!1){const g=e?4:1,x=t.length/3;for(let y=0;y<=g;y++){const b=y/g,T=M*(e?.22+.67*b:.07+.66*b);for(let E=0;E<=1;E++){const m=f*(E-.5);if(t.push(c+m*Math.cos(_),h+b*d,-u-m*Math.sin(_)),e){const v=p?l===0?.236:.078:0;n.push(l6[l][y][E],.005+.993*(v+(1-v)*b))}else n.push(l%2*.5+.006+E*.488,(l<2?.515:.012)+b*.48);s.push(T,T*.994,T*.93)}if(y>0){const E=x+y*2;r.push(E-2,E-1,E,E,E-1,E+1)}}}function o(){const l=new Mt;l.setAttribute("position",new We(t,3)),l.setAttribute("uv",new We(n,2)),l.setAttribute("color",new We(s,3)),l.setIndex(r);const c=new Oe(l,i);return c.castShadow=e,c}return{add:a,mesh:o}}function c6(i,e,t,n){const s=qf(t.canopy,!0),r=qf(t.understory,!1);function a(o,l,c,h){const u=Qe(l);if(l>=3600&&l<4e3&&o<he(l)&&o>he(l)-47||Math.abs(l-6350)<95&&u&&o<u.far-10||u&&o<he(l)-7&&o>u.far-4)return;const f=wn(o,l)-.52,d=(n()-.5)*.86+(u&&o<u.far?1.53:-Math.sign(o-he(l))*.49),_=c*(h===1?.68:.72+n()*.25),M=.45+n()*.51;s.add(h,o,f,l,_,c,d,M)}for(const[o,{x:l,d:c,h}]of Ms.entries()){if(c<e||c>=e+100)continue;const u=Qe(c).level;for(let f=0;f<3;f++){const d=o+f*Math.PI/3;s.add(f===1?0:2,l,u+4.1+.42*Math.sin(o),c,h*1.52,h*.76,d,1.06+.19*Math.sin(o),!0),r.add(2,l+Math.cos(d)*1.5,u+4.16+.44*Math.sin(o+f),c+Math.sin(d)*1.5,7,4.3,d,.8)}}for(let o=0;o<(e<1900?360:185);o++){const l=e+n()*100,c=he(l)+(n()-.5)*205,h=Math.min(Math.abs(c-he(l)),Math.abs(c-dt(l)));h<16||mu(l)&&h<42||a(c,l,8+n()*18,o%9===0?1:o%2?2:0)}for(let o=e;o<e+100;o+=.5){const l=Qe(o);if(l&&l.offset<100&&Number.isInteger(o)){const f=l.far-1.1-3.1*Math.sin(o*1.61)**2,d=1.65+2.3*Math.sin(o*2.354)**2;r.add(o%2?2:3,f,wn(f,o)-.6,o,d*1.36,d,1.54+.52*Math.sin(o*4.37),.42+.22*Math.sin(o*1.84)**2),o>6200?o%5===0&&Math.sin(o*.078)>.03&&a(l.far-5,o,4+Math.sin(o*3.4)**2*6,o%3):o%4===0&&a(l.far-5,o,10+6*Math.sin(o*.8)**2,2)}const c=At.some(f=>Math.abs(o-f)<15),h=mu(o),u=Ze(o);for(const f of[-1,1]){const d=he(o);if(f<0&&o>=3600&&o<4e3){if(Number.isInteger(o))for(let _=0;_<16;_++){const M=d-8.8-_*1.94;r.add(0,M,u+.12,o,2.44,.63+n()*.26,.8+n()*.6,.81)}continue}if(c){if(o>1900||h){if(h&&Number.isInteger(o))for(let _=0;_<10;_++){const M=d+f*(19+_*2.62);r.add(2,M,wn(M,o)-.34,o,3.5,2,-f*.8,.79)}continue}Number.isInteger(o)&&f===1&&(a(d+17+n()*9,o,10+n()*11,o%4===0?1:2),r.add(3,d+14,u-.31,o,5.6,4.7,-.7,.8));continue}if(!(f<0&&Math.abs(d-dt(o))>1&&Math.abs(d-dt(o))<21)){if(o%7===0&&(!h||o%24===0)){const _=d+f*(9+n()*5);a(_,o,9+n()*10,n()<.205?1:n()>.5?0:2)}for(let _=0;_<(e<1900?3:2);_++){const M=d+f*(5.16+n()*3.9),p=.35+n()*.83;r.add(_<2?0:1,M,u-.23,o+n(),p*1.61,p,.8*(n()-.5),.52+n()*.59)}if(Number.isInteger(o)){const _=1+n()*2.1;if(r.add(o%5===0?3:o%3===0?2:1,d+f*(8.2+n()*(f<0&&Qe(o)?2:4)),u-.36,o,_*1.53,_,n()-.5,.72),h)for(let M=0;M<10;M++){const p=d+f*(12+3.2*M);r.add(2,p,wn(p,o)-.36,o,3.42,1.98,-f*.8,.65+n()*.31)}}}}}i.add(s.mesh(),r.mesh())}function h6(i,e){const t=new F,n=new Ci({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{sunUv:{value:new Te},light:{value:0},aspect:{value:1}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform vec2 sunUv;uniform float light,aspect;
 void main(){
 vec2 p=(st-sunUv)*vec2(aspect,1.);
 float d=length(p);
 float glare=light*(.28*exp(-5.*d)+.32*exp(-19.*d));
 float edge=.27*smoothstep(.32,.79,length(st-.5));
 gl_FragColor=vec4(mix(vec3(.005,.012,.019),vec3(1.,.69,.29),glare/max(.001,glare+edge)),glare+edge);
 #include <colorspace_fragment>
 }`}),s=new Oe(new En(2,2),n);return s.frustumCulled=!1,s.renderOrder=100,i.add(s),(r,a)=>{e.updateMatrixWorld(),t.set(.066,.142,-1).transformDirection(e.matrixWorldInverse),n.uniforms.light.value=t.z<-.2&&!r&&!a?1:0,t.applyMatrix4(e.projectionMatrix),n.uniforms.sunUv.value.set(t.x*.5+.5,t.y*.5+.5),n.uniforms.aspect.value=innerWidth/innerHeight}}const qc=[1518145,7612471,16772571,15655350,12917302,1648715,6797222,3553345],Yc=[0,1,2,-1,3,4,5,-1,-1];function I0(i){const e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){const r=(s+n*128)*4,a=7*Math.sin(s*39+n*19)+6*((s+n)%2),o=i&&s%16<2?48:0;e[r]=e[r+1]=e[r+2]=194+a+o,e[r+3]=255}const t=new Fa(e,128,128);return t.wrapS=t.wrapT=Qi,t.generateMipmaps=!0,t.minFilter=Ti,t.magFilter=jt,t.repeat.set(5,2),t.needsUpdate=!0,t}const u6=I0(!1),f6=I0(!0),d6=new Ws(1,18,14),Jl=new Map;function p6(i){if(!Jl.has(i)){const e=qc.includes(i)||i===1911100||i===15458508;Jl.set(i,new St({color:i,roughness:e?.97:.79,map:e?i===qc[7]?f6:u6:null}))}return Jl.get(i)}function us(i,e,t,n){const s=new mt;return i.add(s),s.position.set(e,t,n),s}function wi(i,e,t,n,s,r){const a=new Oe(e,typeof t=="number"?p6(t):t);return a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,i.add(a),a}function xn(i,e,t,n,s,r,a,o){const l=wi(i,d6,e,t,n,s);return l.scale.set(r,a,o),l}function ki(i,e,t){const n=t.map(([a,o])=>new Te(o,a)),s=new Dh(n,40),r=s.attributes.position;for(let a=0;a<r.count;a++){const[,o,l,c=0]=t[a%t.length],h=r.getY(a),u=Math.atan2(r.getX(a),r.getZ(a)),d=1+Math.min(1,o*10)*Math.sin(Math.PI*(a%t.length)/(t.length-1))*(.024*Math.sin(9*u+3*h)+.018*Math.sin(15*u-11*h));r.setX(a,r.getX(a)*d),r.setZ(a,r.getZ(a)*l/(o||1)*d+c)}return s.computeVertexNormals(),wi(i,s,e,0,0,0)}function fs(i,e,t,...n){const s=new sl(n.map(([r,a,o])=>new F(r,a,o)));return wi(i,new Ba(s,12,t,6,!1),e,0,0,0)}function m6(i,e,t,n){const s=us(i,0,.669,.004),r=1446676,a=n6[e],o=[],l=[],c=[],h=[],u=[],f=new Re(n),d=new Re(r),_=qd.smoothstep,M=80;for(let x=0;x<a.length;x++){const[y,b,T,...E]=a[x],m=x/(a.length-1),v=_(m,.67,1),S=T*445e-6,w=.157-m*.267,R=.003+.061*v;for(let P=0;P<M;P++){const N=(P-20)*Math.PI/40,I=Math.cos(N),k=Math.sin(N),H=Math.max(I,0),z=k*S,$=P<=40?E[P]/1e3:R+I*S*(1.34-.48*v),D=.32+.33*_(-I,-.24,.57)+.025*Math.sin(4*N),W=1-_(m,D-.035,D+.03),ne=.001*(W*(1-_(I,.15,.85)))*Math.sin(P*7+x*11);o.push(z+k*ne,w+ne,$+I*ne),l.push((e%4+(b+k*T)/1e3)/4,1-(Math.floor(e/4)+y/1e3)/2);const fe=f.clone().lerp(d,W);if(c.push(fe.r,fe.g,fe.b),h.push(_(H,.12,.68)*_(m,.018,.135)*(1-_(m,.93,1))),x){const Z=x*M+P,G=x*M+(P+1)%M;u.push(Z-M,Z,G,G,G-M,Z-M)}}}const p=new Mt;for(const[x,y,b]of[["position",o,3],["uv",l,2],["color",c,3],["blend",h,1]])p.setAttribute(x,new We(y,b));p.setIndex(u),p.computeVertexNormals();const g=new St({map:t,vertexColors:!0,roughness:.84});g.onBeforeCompile=x=>{x.vertexShader=`attribute float blend;varying float portraitMix;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
portraitMix=blend;`),x.fragmentShader=`varying float portraitMix;
`+x.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb=mix(diffuseColor.rgb, texture2D(map,vMapUv).rgb,portraitMix);`)},wi(s,p,g,0,0,0);for(const x of[-1,1])xn(s,n,.096*x,.001,.001,.015,.03,.018),xn(s,n,.096*x,-.019,.003,.012,.016,.013),(e===6||e===7)&&fs(s,1578009,.003,[x*.072,.021,.063],[x*.087,.018,.041],[x*.101,.024,-.007]);if(e===1||e===2){const x=e===1,y=[],b=[],T=[[],[]];for(const[m,v,S,w]of[[.169,.003,.004,.9],[.158,.055,.071,.85],[.13,.09,.111,.82],[.086,.11,.136,.85],[.015,.121,.141,.91],[-.045,.125,.143,.89],[-.124,.136,.148,.77],[-.184,.16,.144,.92],[-.262,.175,.148,1.48],[-.334,.159,.15,1.71]]){const R=y.length/3;for(let P=0;P<=44;P++){const N=w+(2*Math.PI-2*w)*P/44,I=.003*Math.sin(13*N+m*3)*_(-m,-.04,.24),k=Math.sin(N)*(v+I),H=Math.cos(N)*(S+I)-.003;y.push(k,m,H),(P===0||P===44)&&T[P===0?0:1].push(new F(k,m,H));const z=R+P;R&&P&&b.push(z-46,z-1,z,z,z-45,z-46)}}const E=new Mt;E.setAttribute("position",new We(y,3)),E.setIndex(b),E.computeVertexNormals(),wi(s,E,new St({color:x?6758450:r,side:mn}),0,0,0);for(const m of T)wi(s,new Ba(new sl(m),32,x?.003:.009,6,!1),x?14462064:2301472,0,0,0)}return s}function yo(i,e){const t=new mt,n=us(t,0,.91,0),s=us(n,0,0,0),r=qc[i],a=[12154192,10379840,13141089,12089677,10971462,10183237,9920329,9590589][i],o=i===0||i===7,l=i>=1&&i<=4,c=i===1||i===2,h=l?15458508:1911100;ki(s,r,[[l?-.23:-.077,.201,.14],[0,.185,.123],[.032,.19,.122],[.044,.184,.117],[.056,.187,.121],[.13,c?.15:.174,.108],[.22,.177,.115],[.32,.195,.122],[.39,.215,.121],[.432,.219,.114],[.48,.17,.098],[.523,.082,.072],[.526,.001,.001]]),ki(s,a,[[.47,.091,.083],[.516,.067,.065],[.552,.058,.056,-.004],[.608,.055,.055,-.007],[.665,.062,.055,-.007]]);const u=us(s,0,.004,0);if(ki(u,o?16774106:i===6?5607299:r,[[.493,.098,.096],[.515,.09,.094],[o||l?.538:.522,.076,.083],[o||l?.538:.524,.062,.061]]),o){for(const p of[-1,1]){const g=new Mt;g.setAttribute("position",new We([p*.061,.517,.102,p*.152,.462,.108,p*.113,.412,.128,p*.155,.406,.115,0,.171,.124,p*.047,.369,.137],3)),g.setIndex([0,1,2,0,2,5,5,2,3,5,3,4]),g.computeVertexNormals(),wi(s,g,new St({color:i===0?2373452:4605262,side:mn}),0,0,0)}for(let p=0;p<2;p++)xn(s,1053722,0,.151-p*.09,.117,.009,.009,.004)}i===6&&(fs(s,4816242,.006,[-.087,.506,.035],[-.06,.489,.089],[0,.478,.105],[.06,.489,.089],[.087,.506,.035]),fs(s,5344642,.002,[-.129,.355,.096],[-.117,.287,.102],[-.084,.27,.114],[-.048,.29,.121],[-.047,.356,.125],[-.129,.355,.096]));const f=m6(s,i,e,a),d=new Oe(new _r(.37,24),new Dt({color:1447698,transparent:!0,opacity:.31,depthWrite:!1}));if(d.rotation.x=-Math.PI/2,d.position.y=.024,d.scale.y=.72,t.add(d),i===6){for(const p of[-1,1])fs(s,5519138,.019,[p*.159,.17,.066],[p*.158,.383,.099],[p*.132,.5,.016],[p*.129,.434,-.12],[p*.126,.22,-.148]);xn(s,5716777,0,.265,-.149,.166,.215,.088),xn(s,11168045,0,.231,-.177,.157,.178,.087),xn(s,8078887,0,.18,-.228,.118,.084,.057),fs(s,5322017,.01,[-.133,.34,-.204],[0,.31,-.257],[.133,.34,-.204])}const _=[],M=[];for(const p of[-1,1]){const g=us(n,.096*p,0,0);ki(g,h,[[-.424,.065,.074],[-.35,.072,.077],[-.1,.085,.093],[.015,.076,.078],[.04,.068,.07]]);const x=us(g,0,-.413,0);ki(x,h,[[-.418,.059,.063],[-.39,.065,.06],[-.16,.067,.075],[-.04,.062,.068],[.036,.063,.069]]),xn(x,2105120,0,-.433,.037,.069,.058,.139),xn(x,i===6?14866107:1249810,0,-.47,.04,.071,.023,.14),_.push({thigh:g,shin:x});const y=us(s,.196*p,.399,0);y.rotation.z=p*.116,ki(y,i===6?a:r,[[-.322,.031,.037],[-.288,.052,.057],[-.244,.056,.062],[-.157,.065,.071],[-.1,.068,.074],[-.019,.074,.082],[.023,.069,.079],[.056,.05,.06],[.071,.021,.031],[.074,.001,.001]]),i===6&&ki(y,r,[[-.176,.068,.074],[-.174,.076,.081],[-.163,.076,.081],[-.157,.074,.079],[-.09,.077,.085],[-.02,.079,.09],[.021,.076,.086],[.058,.058,.065],[.075,.024,.032],[.079,.001,.001]]);const b=us(y,0,-.29,0);ki(b,i===6?a:r,[[-.28,.032,.037],[-.248,.036,.039],[-.215,.041,.051],[-.066,.059,.062],[.027,.051,.055]]),i!==6&&ki(b,r,[[-.265,.04,.046],[-.261,.044,.048],[-.224,.044,.049],[-.218,.04,.045]]),xn(b,a,0,-.292,.005,.032,.058,.047);for(let T=0;T<4;T++){const E=xn(b,a,-p*.008,-.352+.004*Math.abs(T-2),-.025+.02*T,.014,.039-.004*Math.abs(T-2),.011);E.rotation.z=-p*.24}xn(b,a,-p*.03,-.285,.038,.016,.043,.019),p===1&&xn(b,2105376,0,-.228,0,.046,.024,.061),M.push({shoulder:y,elbow:b})}if(o){const p=new Mt;p.setAttribute("position",new We([-.065,.519,.089,0,.517,.096,.065,.519,.089,-.064,.435,.115,0,.435,.126,.064,.435,.115,-.045,.33,.128,0,.33,.132,.045,.33,.128,0,.207,.125],3)),p.setIndex([0,3,1,1,3,4,1,4,2,2,4,5,3,6,4,4,6,7,4,7,5,5,7,8,6,9,7,7,9,8]),p.computeVertexNormals(),wi(s,p,16774886,0,0,0);for(let g=0;g<3;g++)xn(s,12298386,0,.433-g*.068,.133,.005,.005,.004)}if(l||i===5){fs(s,i===2?16358038:i===1?14064217:i===3?13408605:2695212,.012,[0,.49,.095],[0,.32,.124],[0,.185,.117]);for(let g=0;g<5;g++)xn(s,13806951,0,.453-g*.054,.133,.007,.007,.006)}if(c){const p=i===2?16361635:6957618;for(let g=0;g<4;g++)fs(s,p,.023,[-.18,.437+g*.011,.051],[-.071,.384+g*.019,.136],[.048,.361+g*.022,.145],[.171,.417+g*.014,.082],[.154+g*.014,.267,.116],[.073+g*.021,-.16,.153]);fs(s,i===2?16768975:14793083,.004,[-.18,.43,.073],[-.071,.379,.159],[.048,.356,.165],[.177,.421,.104],[.146,.27,.136],[.066,-.16,.171])}return t.scale.setScalar(c?.94:1),i===5&&(t.scale.x=1.13),{root:t,pose(p,g,x,y,b=0){n.position.y=x?.685:.91+Math.sin(p*2)*.018*g,s.rotation.y=Math.cos(p)*g*.14,s.rotation.x=b+(x?.13:g*.064),f.rotation.y=y,f.rotation.x=.025*Math.cos(p*2)*g,n.rotation.y=-.064*Math.cos(p)*g,s.rotation.z=.029*Math.sin(p)*g,_.forEach(({thigh:T,shin:E},m)=>{const v=Math.sin(p+m*Math.PI)*g;T.rotation.x=x?-1.57:-v*.55,E.rotation.x=x?1.54:Math.max(0,Math.cos(p+m*Math.PI))*g*.65,M[m].shoulder.rotation.x=x?-.58:v*.45+.052-b*1.55,M[m].elbow.rotation.z=(m?1:-1)*(-.11+.045*g),M[m].elbow.rotation.x=x?-.81:-.18-.35*g})}}}function g6(i,e){const t=vn("./people.webp"),n=[yo(6,t),yo(7,t)],s=Yc.map((d,_)=>{if(d<0)return;const M=yo(d,t),p=e[_];return i.add(M.root),M.root.position.set(p.x,Ze(p.d)+.04,-p.d),M}),r=[];function a(d){if(!r[d]){const _=yo([1,4,2,3,5,3,4][d],t),M=wi(_.root,new Ct(.247,.17,.49,12),11763521,0,1,-.244);M.name="basket";const p=wi(_.root,new Pt(.22,.295,.22),13341511,.336,.604,.04);p.name="bag",i.add(_.root),r[d]=_}return r[d]}n.forEach(d=>i.add(d.root));let o=0,l=0,c=0,h=0,u=0,f=!1;return(d,_,M)=>{r.forEach(E=>E.root.visible=!1);const p=d.mode==="drive"?d.d:d.pd;if(Sd(d,p).forEach(({x:E,d:m,phase:v,role:S,facing:w},R)=>{if(Math.abs(p-m)>39)return;const P=a(R),N=S==="pick";P.root.visible=!0,P.root.position.set(E,ma(E,m),-m),P.root.getObjectByName("basket").visible=N,P.root.getObjectByName("bag").visible=S==="shop",P.root.rotation.y=w,P.pose(v*22,S==="rest"?0:Math.abs(Math.cos(v))*.6,!1,.25*Math.sin(v),N?.36+.24*Math.sin(v*11):0)}),d.job===2&&!d.stage&&Math.abs(p-1120)<36){const E=a(6);E.root.visible=!0,E.root.getObjectByName("basket").visible=!1,E.root.getObjectByName("bag").visible=!0,E.root.position.set(he(1120)+5.7,Ze(1120),-1117),E.root.rotation.y=-Math.PI/2,E.pose(0,0,!1,.23*Math.sin(M))}if(Qe(p))for(let E=0;E<2;E++){const m=ya(d,Ei(p),E,M);if(Math.abs(m.d-p)>62)continue;const v=a(5+E);v.root.visible=!0,v.root.getObjectByName("basket").visible=v.root.getObjectByName("bag").visible=!1,v.root.position.set(m.x+2.24*Math.sin(m.angle),m.y+.07,-m.d+2.24*Math.cos(m.angle)),v.root.rotation.y=m.angle+Math.PI,v.pose(0,0,!0,.26*Math.sin(M),.06*Math.cos(M*2))}const g=d.mode!=="drive",x=d.mode==="sit",y=d.px-h,b=d.pd-u,T=Math.hypot(y,b);if(!f||T>1)l=d.pa,c=0;else if(T>1e-4&&g){const E=Math.atan2(y,b)-l;l+=Math.atan2(Math.sin(E),Math.cos(E))*(1-Math.exp(-_*19)),o+=T*3.94}c+=(Math.min(1,T/Math.max(.001,_)/2.5)-c)*(1-Math.exp(-_*17)),f=g,h=d.px,u=d.pd,n.forEach((E,m)=>{if(E.root.visible=g&&m===Number(d.flags.includes("blazer")),!!E.root.visible){if(d.mode==="boat"){const v=ya(d,Ei(u),2,M);E.root.position.set(h,v.y+.014,-u),E.root.rotation.y=v.angle,E.pose(0,0,!0,0);return}if(E.root.position.set(h,ma(h,u),-u),x){const v=[e[3],e[7],e[8]].find(S=>Math.hypot(S.x-h,S.d-u)<4);v&&E.root.position.set(v.x,Ze(v.d),-v.d)}E.root.rotation.y=Math.PI-(x?-Math.PI/2:l),E.pose(o,c,x,0)}}),s.forEach((E,m)=>{if(!E)return;const v=e[m],S=(f?h:d.x)-v.x,w=(f?u:d.d)-v.d;if(E.root.visible=Math.abs(w)<58,!E.root.visible)return;const P=(Math.hypot(S,w)<6?Math.atan2(S,-w):Math.sign(-v.x)*1.18)-E.root.rotation.y;E.root.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-_*6)),E.pose(0,0,!1,.11*Math.sin(d.time*.38+m))})}}const _6=[370,245,164,116],v6=[462,307,213,160,123,102,86,72,61];class N0{constructor(e=!1){rs(this,"v8");rs(this,"gear",0);rs(this,"rpm",840);rs(this,"shift",0);this.v8=e,this.rpm=e?700:840}display(e,t){return e<-.1?"R":t?"4L":Math.abs(e)<.14?"P":"D"+(this.gear+1)}update(e,t,n,s,r,a){const o=this.v8?v6:_6,l=Math.abs(e),c=n||e*t<0,h=r&&!c&&t!==0,u=e<0||e===0&&t<0;if(this.shift=Math.max(0,this.shift-a),s||u||l<1)this.gear=0,this.shift=0;else if(!this.shift){const x=this.gear;for(;this.gear<o.length-1&&l*o[this.gear]>(this.v8?3950:2680);)this.gear++;for(;this.gear>0&&l*o[this.gear]<(this.v8?1710:1260);)this.gear--;this.gear>x&&(this.shift=.135)}const f=l*(s?425:u?341:o[this.gear]),d=(this.v8?1380:1150)+f*.33,_=h?Math.max(d,f+105):f,M=Math.max(this.v8?700:840,Math.min(c?this.rpm:this.v8?5800:3380,_));this.rpm+=(M-this.rpm)*-Math.expm1(-a/(c?.052:M>this.rpm?.092:.075));const p=Math.min(1,Math.max(0,(this.rpm-900)/570)),g=h?1-.52*Math.min(1,this.shift/.1):c?.08:.23;return{rpm:this.rpm,load:g,blend:p,stopping:c,speed:l}}}const D0=1500;function x6(i){const t=576e4/D0,n=new Float32Array(50*t),s=[1,5,4,8,6,3,7,2];let r=1987;const a=()=>(r=Math.imul(1664525,r)+1013904223|0)/2147483648;for(let o=0;o<400;o++){const l=+(s[o%8]>4)===i,c=o*t/8+Math.round(24*a())+(s[o%8]>4?83:0)+(l?0:94),h=(l?1:.29)*(s[o%8]>4?1.23:.71)*(1+.24*a());let u=0;for(let f=0;f<3200;f++){const d=f/48e3,_=2*Math.PI*d;u+=.19*(a()-u);const M=Math.sin(_*71)*Math.exp(-96*d)+.52*Math.sin(_*151)*Math.exp(-129*d)+.33*Math.sin(_*307)*Math.exp(-221*d)+.21*Math.sin(_*519)*Math.exp(-303*d)+1.05*Math.min(1,f/32)*u*Math.exp(-134*d);n[(n.length+c+f)%n.length]+=h*M}}for(let o=0;o<n.length;o++)n[o]=Math.tanh(n[o]*1.4);return n}function M6(i,e){const t=i.createBuffer(2,192e3,48e3);for(let o=0;o<2;o++)t.copyToChannel(x6(o),o);const n=i.createBufferSource(),s=i.createBiquadFilter(),r=i.createBiquadFilter(),a=i.createGain();return n.buffer=t,n.loop=!0,a.gain.value=0,s.type="lowpass",s.Q.value=-3,r.type="highpass",r.frequency.value=24,r.Q.value=-3,n.connect(r).connect(s).connect(a).connect(e),n.start(),(o,l,c,h)=>{const u=i.currentTime;n.playbackRate.setTargetAtTime(o/D0,u,.021),s.frequency.setTargetAtTime((320+o*.24+l*2050)*(h?.51:1),u,.052),a.gain.setTargetAtTime(c*(h?.78:1)*(.116+.243*l),u,.025)}}let $r,Kc;const Xh=["./0.mp3","./1.mp3","./2.mp3","./3.mp3","./4.mp3",null,"./6.mp3","./7.mp3","./8.mp3"];function y6(i,e){const t=i.sampleRate,[n,s]=e===8?[.382354,5.38]:e===3?[3.830938,7.87]:[e===0?.283229:.05,i.duration-.05],r=Math.round(n*t),a=Math.round(s*t),o=Math.round(.1*t);for(let l=0;l<i.numberOfChannels;l++){const c=i.getChannelData(l);for(let h=0;h<o;h++){const u=.5-.5*Math.cos(Math.PI*h/(o-1));c[a-o+h]=c[a-o+h]*(1-u)+c[r+h]*u}}return{start:(r+o)/t,end:a/t}}let sn,cr;const Jc=[],qh=[];let ga=!1,U0=Xh.map(()=>0),F0=Xh.map(()=>1);function O0(i){if(ga=i,!i){sn==null||sn.suspend();return}if(window.AudioContext){if(!sn){const e=sn=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-8,t.knee.value=6,t.ratio.value=12,Kc=t,t.connect(e.destination),Xh.forEach(async(n,s)=>{if(n)try{const r=await e.decodeAudioData(await(await fetch(n)).arrayBuffer());if(Jc[s]=r,s===6)return;const a=e.createBufferSource(),o=e.createGain(),l=y6(r,s);a.loopStart=l.start,a.loopEnd=l.end,a.buffer=r,a.loop=!0,o.gain.value=0,s===8?(cr=e.createBiquadFilter(),cr.type="lowpass",cr.Q.value=-3,a.connect(cr).connect(o).connect(t)):a.connect(o).connect(t),a.start(0,l.start),qh[s]={source:a,volume:o},B0(s)}catch{console.warn("Sound unavailable",s)}})}sn.resume().catch(()=>{})}}function B0(i){const e=qh[i];!e||!sn||(e.volume.gain.setTargetAtTime(U0[i],sn.currentTime,i===8||i===0?.022:.054),e.source.playbackRate.setTargetAtTime(F0[i],sn.currentTime,.022))}function Yf(i){if(!sn||!ga||!Jc[6])return;const e=sn.createBufferSource(),t=sn.createGain();e.buffer=Jc[6],t.gain.value=i/55,e.connect(t).connect(sn.destination),e.start()}let Ds=new N0;function k0(i,e){return Ds.display(i,e)}function S6(i,e,t,n,s=0,r=!1,a=!1,o=0){const l=!!(n!=null&&n.v8);(l!==Ds.v8||!n&&(Ds.rpm!==840||Ds.gear!==0))&&(Ds=new N0(l));const{speed:c,load:h,rpm:u,blend:f,stopping:d}=Ds.update((n==null?void 0:n.v)??0,(n==null?void 0:n.pedal)??0,(n==null?void 0:n.brake)??!1,(n==null?void 0:n.low)??!1,!!(n!=null&&n.fuel),s),_=n!=null&&n.fuel?i/45:0;ga&&sn&&Kc&&(l&&!$r&&($r=M6(sn,Kc)),$r==null||$r(u,h,l?_:0,!!(n!=null&&n.cabin)));const M=_*(l?n!=null&&n.cabin?.21:.31:1),p=Math.min(1,c/14)**.76*(d?1.52:1),g=n?.05/(1+c*.18):1;ga&&cr&&sn&&cr.frequency.setTargetAtTime(1100+1.1*u+h*4e3,sn.currentTime,.036);const x=f*Math.PI/2;U0=[M*Math.cos(x)*(.69+.29*h),g*e/(r?29:11),r?e/(n?190:85):0,a?0:p*t/155,a?p*t/132:0,0,0,o*g*e/49,M*Math.sin(x)*(.23+.56*h)*(.8+.2*u/2700)],F0=[Math.min(1.8,u/840),1,1,.7+c*.022,.78+c*.028,1,1,1,u/1740],ga&&qh.forEach((y,b)=>B0(b))}const b6=()=>Ds.rpm,jr=new F;function Hn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();const c=.5*a/(a+o),h=1-jr.angleTo(i)/l;return Math.sign(jr[t])===1?h*c:o/(a+o)+c+c*(1-h)}class bs extends Pt{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=u.length/6,M=new F,p=.5/a;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/_)){case 0:M.set(1,0,0),d[x+0]=Hn(M,c,"z","y",r,n),d[x+1]=1-Hn(M,c,"y","z",r,t);break;case 1:M.set(-1,0,0),d[x+0]=1-Hn(M,c,"z","y",r,n),d[x+1]=1-Hn(M,c,"y","z",r,t);break;case 2:M.set(0,1,0),d[x+0]=1-Hn(M,c,"x","z",r,e),d[x+1]=Hn(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),d[x+0]=1-Hn(M,c,"x","z",r,e),d[x+1]=1-Hn(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),d[x+0]=1-Hn(M,c,"x","y",r,e),d[x+1]=1-Hn(M,c,"y","x",r,t);break;case 5:M.set(0,0,-1),d[x+0]=Hn(M,c,"x","y",r,e),d[x+1]=1-Hn(M,c,"y","x",r,t);break}}static fromJSON(e){return new bs(e.width,e.height,e.depth,e.segments,e.radius)}}function w6(){const i=new Zd,e=new cn(72,1,.012,6),t=new Yn(384,112);t.texture.repeat.x=-1,t.texture.offset.x=1;const n=new Dt({map:t.texture}),s=new Bh(16769979),r=new d0(15398399,11237730);s.position.set(-2,4,-1),i.add(s,r);const a=(G,K=12)=>new Sm({color:G,shininess:K,specular:K>30?12303291:1513239}),o=a(1118743),l=a(197897),c=a(11121596,65),h=a(4738646,40),u=a(9913383),f=a(14259812),d=a(11036232),_=a(13272166),M=a(1595478),p=a(4213070,55),g=G=>new Dt({color:G}),x=g(6938367),y=g(15399679),b=g(16003876),T=F,E=Math.PI;function m(G,K=0,ae=0,re=0){const Ae=new mt;return G.add(Ae),Ae.position.set(K,ae,re),Ae}function v(G,K,ae,re,Ae,Ie){const xe=new Oe(ae,K);return xe.position.set(re,Ae,Ie),G.add(xe),xe}function S(G,K,ae,re,Ae,Ie,xe,Be,Xe=0){return v(G,K,Xe?new bs(Ie,xe,Be,2,Xe):new Pt(Ie,xe,Be),ae,re,Ae)}function w(G,K,ae,re,Ae,Ie,xe){return v(G,K,new Jn(Ie,xe,10,56),ae,re,Ae)}function R(G,K,ae,re,Ae,Ie,xe,Be){const Xe=v(G,K,new Ws(1,20,14),ae,re,Ae);return Xe.scale.set(Ie,xe,Be),Xe}function P(G,K,ae,re){const Ae=new sl(ae.map(Ie=>new T(...Ie)));return v(G,K,new Ba(Ae,ae.length*4,re,8),0,0,0)}function N(G){const K=new Map;for(const ae of[...G.children])if(ae instanceof Oe){ae.updateMatrix();const re=ae.geometry.index?ae.geometry.toNonIndexed():ae.geometry;K.has(ae.material)||K.set(ae.material,[]),K.get(ae.material).push(re.applyMatrix4(ae.matrix)),G.remove(ae)}K.forEach((ae,re)=>v(G,re,Xs(ae),0,0,0))}const I=m(i);S(I,p,-.41,-.372,-1.73,1.87,.13,1.57,.052);for(const G of[-1.21,.39])S(I,p,G,-.325,-1.79,.22,.16,1.45,.046),S(I,l,G,-.243,-2.26,.124,.034,.21,.016),S(I,c,G,-.225,-2.26,.11,.025,.19,.012);S(I,l,-.41,-1.23,.53,1.83,.14,3.3),S(I,o,-.41,.302,.55,1.85,.096,3.29,.042),S(I,l,-.41,.253,.08,1.09,.024,1.16,.012),S(I,h,-.41,.24,.08,1.04,.012,1.11),S(I,o,-.41,.262,-.82,1.82,.15,.29,.055),S(I,o,-.41,-.68,2.11,1.82,.99,.105),S(I,o,-.41,.19,2.11,1.82,.2,.115),R(I,l,-.41,-.49,2.3,.41,.41,.14);for(const G of[-1,1]){const K=-.41+G*.89;S(I,o,K,.192,.57,.134,.16,3,.04),S(I,o,K,-.67,.54,.111,.99,3,.032),S(I,o,K,-.035,-.907,.106,.64,.144,.032).rotation.x=.42;for(const Ie of[.315,1.46,2.06])S(I,o,K,-.03,Ie,.117,.59,Ie>2?.32:.145,.02);S(I,o,K-G*.43,.223,-.69,.69,.102,.038,.018);for(const Ie of[-.29,.877]){const xe=K-G*.065;S(I,u,xe,-.505,Ie,.072,.388,.99,.035),S(I,c,xe,-.259,Ie,.065,.052,1.01,.015),S(I,x,xe-G*.034,-.291,Ie,.008,.006,1),S(I,o,xe-G*.054,-.535,Ie,.17,.083,.82,.036),S(I,l,xe-G*.04,-.374,Ie-.186,.04,.081,.215,.02),S(I,c,xe-G*.06,-.36,Ie-.186,.021,.027,.18,.01);for(let Be=-6;Be<=6;Be++)S(I,f,xe-G*.037,-.45,Ie+Be*.058,.002,.205,.002).rotation.x=.39}const ae=K+G*.138;S(I,o,K,-.171,-.713,.32,.058,.092,.02),S(I,p,ae,-.104,-.729,.262,.158,.091,.042),S(I,l,ae,-.104,-.682,.246,.144,.022,.01);const re=new En(.224,.123),Ae=re.getAttribute("uv");for(let Ie=0;Ie<Ae.count;Ie++)Ae.setX(Ie,Ae.getX(Ie)*.51+(G>0?.49:0));v(I,n,re,ae,-.104,-.669)}for(const[G,K]of[[-.82,.21],[0,.21],[-.92,1.43],[-.41,1.43],[.1,1.43]]){S(I,u,G,-.769,K-.26,.51,.17,.56,.061),S(I,u,G,-.46,K,.509,.65,.14,.069).rotation.x=.105;for(const ae of[-1,1])S(I,u,G+ae*.207,-.465,K-.05,.098,.604,.13,.048),S(I,f,G+ae*.157,-.465,K-.076,.004,.53,.004).rotation.x=.105,S(I,c,G+ae*.078,-.114,K+.03,.015,.159,.015);for(let ae=-4;ae<=4;ae++)for(const re of[-1,1])S(I,f,G+ae*.029,-.445,K-.076,.0017,.438,.002).rotation.set(.105,0,re*.38);S(I,u,G,-.043,K+.046,.294,.212,.137,.059)}S(I,o,-.41,-.762,-.25,.299,.469,1.05,.05),S(I,u,-.41,-.523,.042,.303,.102,.46,.041),S(I,h,-.41,-.522,-.423,.265,.04,.414,.018),S(I,l,-.41,-.497,-.416,.241,.023,.382,.01),S(I,o,-.41,-.471,-.39,.111,.046,.139,.02);for(const G of[-1,1]){w(I,c,-.41+G*.076,-.482,-.546,.052,.005).rotation.x=E/2;for(let K=0;K<4;K++)S(I,c,-.41+G*.091,-.48,-.455+K*.044,.044,.017,.024,.005);R(I,o,G*.116,-.671,-.317,.108,.132,.323)}S(I,o,-.183,-.145,-.754,.764,.027,.249,.013),S(I,c,-.183,-.314,-.652,.752,.008,.058,.004),S(I,o,-.41,-.593,-.941,1.81,.819,.386,.06),S(I,o,-.41,-.264,-.821,1.8,.116,.325,.043),S(I,c,-.41,-.372,-.751,1.79,.104,.059,.019),S(I,x,-.41,-.316,-.704,1.78,.008,.01),S(I,u,-.41,-.466,-.782,1.788,.105,.16,.033),S(I,o,-.971,-.367,-.662,.478,.049,.057,.021);for(const G of[-1.186,-.593,-.463,-.333,-.203,.291]){R(I,l,G,-.394,-.681,.063,.063,.032),w(I,c,G,-.394,-.665,.057,.005),w(I,h,G,-.394,-.65,.045,.004);for(let K=0;K<6;K++)S(I,h,G,-.394,-.649,.087,.006,.007).rotation.z=K*E/6;w(I,c,G,-.394,-.641,.013,.003)}for(let G=0;G<13;G++)S(I,G===6?b:c,-.624+G*.038,-.484,-.672,.033,.017,.023,.005);S(I,l,-.41,.159,-.769,.033,.16,.045),S(I,o,-.41,.088,-.739,.268,.086,.036,.017),v(I,n,new En(.248,.068),-.41,.088,-.719);const k=document.createElement("canvas");k.width=1536,k.height=336;const H=k.getContext("2d"),z=new Oa(k);z.colorSpace=Gt;const $=m(I,-.183,-.227,-.642);$.rotation.x=-.14,S($,h,0,0,0,.756,.184,.048,.014),S($,l,0,0,.02,.751,.179,.024,.011),v($,new Dt({map:z}),new En(.718,.157),0,0,.033),N($),S(I,M,0,-.453,.033,.406,.51,.248,.095);for(const G of[-1,1])R(I,M,.177*G,-.275,.047,.114,.098,.107);N(I);let D="";function W(G,K){const ae=Math.round(Math.abs(G.v)*3.6),re=G.fuel>0?Math.round(b6()/50)*50:0,Ae=k0(G.v,G.low),Ie=[ae,re,Ae,K,Math.floor(G.time),Math.round(G.fuel),Math.round(G.phone)].join();if(D===Ie)return;D=Ie;const xe=H.createLinearGradient(0,0,0,336);xe.addColorStop(0,"#09111b"),xe.addColorStop(.65,"#11304b"),xe.addColorStop(1,"#030508"),H.fillStyle=xe,H.fillRect(0,0,1536,336);function Be(Xe,qe,bt,gt,Ut="#fff",at=710){H.fillStyle=Ut,H.textAlign="center",H.font="bold "+gt+"px sans-serif",H.fillText(Xe,qe,bt,at)}for(const[Xe,qe,bt,gt]of[[950,ae,240,"km/h"],[1364,re,8e3,"rpm"]]){for(let Ut=0;Ut<=48;Ut++){const at=E*(.77+Ut*1.46/48);H.save(),H.translate(Xe,167),H.rotate(at),H.fillStyle=Ut>38?"#ff5942":"#94dfff",H.fillRect(122,0,Ut%4?9:22,4),H.restore()}H.beginPath(),H.arc(Xe,167,116,.77*E,(.77+1.46*qe/bt)*E),H.lineWidth=11,H.strokeStyle="#ff5931",H.stroke(),Be(String(qe),Xe,182,68),Be(gt,Xe,229,31,"#a6dbff")}Be(Ae,1157,166,57),Be(Math.round(G.fuel)+"%",1157,236,34),Be("AMG     /     G 63",1157,47,29),Be("SYLHET     •     NAVIGATION",373,74,36,"#8cdaff"),Be(K||"Free drive",373,185,53),Be("Phone   "+Math.round(G.phone)+"%",530,279,35,"#a6dbff"),Be([Math.floor(G.time/60)%24,Math.floor(G.time%60)].map(Xe=>String(Xe).padStart(2,"0")).join(":"),210,279,44,"#fdd59d"),z.needsUpdate=!0}const te=m(i,0,-.306,-.526);te.rotation.x=-.29;const ne=m(te);w(ne,o,0,0,0,.185,.019),w(ne,f,0,0,.013,.174,.0014),S(ne,b,0,.184,0,.013,.04,.04,.005);for(const G of[-1,1]){S(ne,c,G*.112,-.015,0,.13,.065,.028,.012).rotation.z=G*.15,S(ne,l,G*.108,-.012,.012,.093,.051,.02,.009);for(let K=0;K<3;K++)for(const ae of[-1,1])S(ne,K===1?c:y,G*(.082+.023*K),-.012+ae*.011,.023,.012,K===1?.012:.002,.002);S(ne,c,G*.028,-.116,0,.024,.129,.022,.007).rotation.z=G*.166}R(ne,o,0,0,.013,.084,.079,.033),w(ne,c,0,0,.045,.031,.0027);for(let G=0;G<3;G++){const K=G*2*E/3;v(ne,c,new ts(.005,.031,6),-.015*Math.sin(K),.015*Math.cos(K),.049).rotation.z=K}S(ne,l,0,-.146,.015,.072,.021,.013,.005);for(let G=0;G<5;G++)S(ne,y,(G-2)*.008,-.146,.023,.004,.009,.001).rotation.z=-.35;N(ne);const fe=[-1,1].map(G=>{const K=m(ne,G*.185,.018,0);R(K,d,G*.009,-.007,.014,.037,.052,.028);for(let at=0;at<4;at++){const kt=.034-at*.02;P(K,d,[[G*.019,kt-.009,.034],[G*.036,kt,.018],[G*.038,kt,.001],[G*.016,kt,-.026],[-G*.012,kt,-.025],[-G*.021,kt,-.011]],.0103-at*45e-5)}P(K,d,[[G*.011,-.028,.028],[-G*.016,-.011,.032],[-G*.032,.019,.016],[-G*.029,.032,.003]],.015),R(K,_,-G*.032,.023,.024,.009,.012,.004),N(K);const ae=m(K,G*.012,-.044,.026),re=v(i,d,new Ct(.031,.052,1,24),0,0,0),Ae=v(i,M,new Ct(.061,.077,1,24),0,0,0),Ie=m(i);G<0&&(v(Ie,o,new Ct(.039,.041,.028,24),0,0,0),R(Ie,c,-.013,0,.036,.024,.024,.006),R(Ie,l,-.013,0,.04,.021,.021,.004),S(Ie,y,-.013,.007,.045,.002,.015,.001),S(Ie,y,-.007,0,.045,.012,.002,.001));const xe=new T(.204*G,-.266,.058),Be=new T(0,1,0),Xe=new T,qe=new T,bt=new T,gt=new T;function Ut(at,kt,Ht){at.position.lerpVectors(kt,Ht,.5),at.scale.y=kt.distanceTo(Ht)+.026,at.quaternion.setFromUnitVectors(Be,bt.subVectors(Ht,kt).normalize())}return()=>{ae.getWorldPosition(Xe),bt.subVectors(Xe,xe).normalize(),qe.set(.45*G,-1,0),qe.addScaledVector(bt,-qe.dot(bt)).normalize(),gt.lerpVectors(xe,Xe,.5).addScaledVector(qe,Math.sqrt(Math.max(.001,.33**2-xe.distanceToSquared(Xe)/4))),Ut(Ae,xe,gt),Ut(re,gt,Xe),Ie.position.lerpVectors(Xe,gt,.17),Ie.quaternion.copy(re.quaternion)}}),Z=[-.386,.366].map(G=>{const K=m(i,G,-.25,-1.047);return S(K,l,-.266,0,0,.531,.009,.012),S(K,o,-.405,.017,0,.567,.014,.011),K});return{mirror:t,eye:e,draw(G,K,ae,re,Ae,Ie,xe){r.intensity=.65+1.55*ae,s.intensity=.21+1.85*ae,p.color.set(Ie),M.color.set(K.flags.includes("blazer")?3421502:1595478),ne.rotation.z=-K.steer*1.19,fe.forEach(Be=>Be()),Z.forEach(Be=>Be.rotation.z=re?-.77*(1-Math.cos(Ae*5)):0),W(K,xe),G.autoClear=!1;try{G.clearDepth(),G.render(i,e)}finally{G.autoClear=!0}}}}function E6(i){const e=[],t=new St({color:4405542,emissive:16754232}),n=new Pt,s=new Ws(1,10,7),r=new Map;function a(y,b=he(y),T=wn(b,y)){const E=new mt;return E.position.set(b,T,-y),e.push({g:E,d:y}),i.add(E),E}function o(y,b,T,E,m,v,S,w,R=n){typeof b=="number"&&!r.has(b)&&r.set(b,new St({color:b}));const P=new Oe(R,typeof b=="number"?r.get(b):b);return P.position.set(T,E,m),P.scale.set(v,S,w),y.add(P),P.castShadow=P.receiveShadow=!0,P}for(const y of[49,58,170,1140,1150,1722,1900,2730,3520,3532,4400,5262,6100,6112,6955,7530]){const b=a(y,he(y)+14);o(b,y%3?11307867:9073751,0,1.34,0,5.23,3.2,6.95),o(b,3615521,-2.63,1.126,0,.1,2.31,1.12);for(const T of[-1,1]){o(b,4020052,-.5,3.35,2*T,6.74,.123,4.49).rotation.x=T*.352,o(b,t,-2.65,1.61,2*T,.104,1.13,1.58);for(const E of[-1,0,1])o(b,3485217,-2.72,1.61,2*T+E*.77,.068,1.19,.069);o(b,5060897,-3.6,1.42,3*T,.13,3.35,.13)}}const l=a(770,dt(770));o(l,5780766,0,.42,0,9,.68,.71).rotation.y=.12;for(let y=0;y<6;y++)o(l,5454115,y-2,.91,-.56,.17,1.87,.16).rotation.x=-.62,o(l,3956769,y-2,1.34,-1,.95,.52,.81,s);const c=fh.map(y=>{const b=a(y,he(y)-2,Ze(y)+.059),T=o(b,new St({color:6717575,roughness:.07,metalness:.41}),0,0,0,1.72,.014,4.8,s);return T.rotation.x=Math.atan(Ze(y+.5)-Ze(y-.5)),b}),h=a(gn.d,gn.x,Qe(gn.d).level);for(let y=0;y<62;y++){const b=3.51*Math.sqrt(y/62);o(h,y%2?15525589:12433577,b*Math.sin(y*2.4),.36-b*.102,b*Math.cos(y*2.4),.85,.59,.776,s)}const u=a(Xi.d,Xi.x,Qe(Xi.d).level),f=o(u,1277861,0,1.53,0,.157,.237,.16,s);o(u,13128225,.087,1.539,0,.103,.136,.098,s),o(u,1003877,0,1.741,0,.14,.134,.14,s),o(u,14909992,.185,1.747,0,.183,.032,.036,s),o(u,6307113,0,.58,0,.082,1.67,.085);for(const y of[570,2210,3870,7040]){const b=a(y,he(y)+12);for(const T of[-1.1,1.1])o(b,6308391,0,.38,T,.26,.72,.19);o(b,10052920,0,.72,0,.87,.11,2.55),o(b,8409130,.42,1.01,0,.096,.55,2.55)}const d=a(5250,he(5250)+11);for(const y of[-3,0,3]){o(d,5848870,0,1.43,y,.08,2.86,.08),o(d,y?12863778:15580777,0,2.61,y,1,.59,1,new ts(1.71,1,10)),o(d,9987118,0,.84,y,.96,.084,.96,s);for(const b of[-1,1])o(d,6836275,b,.275,y,.47,.55,.46)}const _=[1770,6350].map(y=>{const b=a(y,he(y)+10),T=o(b,13529650,0,1,0,1,1,1,new ts(2.3,2.6,5)),E=o(b,3222311,-1.16,.53,0,.11,1.14,1.28);E.rotation.z=-.54;const m=new mt,v=new mt,S=new mt;b.add(m,v,S),m.position.set(-.24,0,2.68);const w=o(m,4216899,.27,.889,0,.051,.63,.696);w.rotation.z=-.17,o(m,5400137,0,.566,0,.618,.043,.683);for(const N of[-1,1]){for(const I of[-1,1])o(m,3618615,0,.318,N*.323,.039,.813,.039).rotation.z=.68*I;o(m,12422499,0,.711,N*.344,.684,.059,.069),o(m,2500903,.291,.864,N*.332,.049,.78,.041).rotation.z=-.17}v.position.set(-2,.23,2.42),o(v,3487793,0,0,0,1,1,1,new Ct(.322,.251,.35,16));for(let N=0;N<12;N++){const I=N*Math.PI/6;o(v,7431768,Math.cos(I)*.31,.016,Math.sin(I)*.31,.032,.299,.024)}for(const N of[-1,1])o(v,4408904,N*.28,.335,0,.028,.514,.039),o(v,3750457,N*.31,.626,0,.194,.043,.046);o(v,9212558,0,.649,0,1,1,1,new Ct(.288,.23,.226,22)),o(v,5199191,0,.781,0,.309,.058,.309,s),o(v,1513496,0,.864,0,.062,.046,.062,s),S.position.set(-2,.508,2.42);const R=new Dt({color:16756786});for(let N=0;N<8;N++)o(S,R,.161*Math.cos(N*.785),.06*Math.sin(N),.161*Math.sin(N*.785),.094,.194,.09,s);const P=new Fh(16745522,5,5);return P.position.copy(S.position),b.add(P),{g:b,d:y,tent:T,door:E,chair:m,back:w,stove:v,flame:S,glow:P}}),M=new Rh(new En(.215,.82).rotateX(-Math.PI/2),new Dt({color:3156257,transparent:!0,opacity:.47,depthWrite:!1}),160);M.count=0,M.frustumCulled=!1,i.add(M);let p=0,g=-1;const x=new Ot;return(y,b,T)=>{var E;for(const{g:m,d:v}of e)m.visible=Math.abs(b-v)<110;t.emissiveIntensity=2.7*(1-$o(y.time)),l.visible&&(l.visible=Ua(y)),c.forEach(m=>m.visible&&(m.visible=Nn(y))),f.rotation.z=.21*Math.sin(T*2);for(const m of _)(E=m.g).visible&&(E.visible=y.camp===m.d),m.tent.visible=m.door.visible=y.flags.includes("pitched"),m.chair.visible=m.back.visible=y.flags.includes("chair"),m.stove.visible=y.flags.includes("stove"),m.glow.visible=m.flame.visible=y.flags.includes("fire"),m.flame.scale.y=.94+.193*Math.sin(T*14),m.glow.intensity=6+Math.sin(T*13);if(y.distance<g&&(M.count=p=0,g=-1),y.distance-g>.58&&y.mode==="drive"&&(g=y.distance,y.mudLevel>.04||Nn(y)||Math.abs(y.x-he(y.d))>4.6))for(const m of[-1,1]){const v=y.x+.84*m*Math.cos(y.a)-1.4*Math.sin(y.a),S=y.d-.84*m*Math.sin(y.a)-1.4*Math.cos(y.a),w=Math.abs(v-he(S));x.position.set(v,Ze(S)+(w<4.6?.055:w<5.35?.024:.036),-S),x.rotation.set(Math.atan(Ze(S+.5)-Ze(S-.5)),-y.a,0),x.updateMatrix(),M.setMatrixAt(p,x.matrix),p=(p+1)%160,M.count=Math.min(160,M.count+1),M.instanceMatrix.needsUpdate=!0}}}class ll extends Oe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=t.color!==void 0?new Re(t.color):new Re(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||ll.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Hi,u=new F,f=new F,d=new F,_=new $e,M=new F(0,0,-1),p=new ct,g=new F,x=new F,y=new ct,b=new $e,T=new Yn(r,a,{samples:c,type:li}),E=new Ci({name:l.name!==void 0?l.name:"unspecified",uniforms:l0.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=T.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=b,this.material=E,this.onBeforeRender=function(m,v,S){const w=this.getReflectionCamera(S);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(S.matrixWorld),_.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(_),g.subVectors(f,d),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(f),_.extractRotation(S.matrixWorld),M.set(0,0,-1),M.applyMatrix4(_),M.add(d),x.subVectors(f,M),x.reflect(u).negate(),x.add(f),w.position.copy(g),w.up.set(0,1,0),w.up.applyMatrix4(_),w.up.reflect(u),w.lookAt(x),w.far=S.far,w.updateMatrixWorld(),w.projectionMatrix.copy(S.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(w.projectionMatrix),b.multiply(w.matrixWorldInverse),b.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(w.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const P=w.projectionMatrix;w.isOrthographicCamera?(y.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],y.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],y.z=-S.far,y.w=1):(y.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],y.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],y.z=-1,y.w=(1+P.elements[10])/P.elements[14]),p.multiplyScalar(2/p.dot(y)),P.elements[2]=p.x,P.elements[6]=p.y,w.isOrthographicCamera?(P.elements[10]=p.z-o,P.elements[14]=p.w-1):(P.elements[10]=p.z+1-o,P.elements[14]=p.w),n.visible=!1;const N=m.getRenderTarget(),I=m.xr.enabled,k=m.shadowMap.autoUpdate;m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(T),m.state.buffers.depth.setMask(!0),m.autoClear===!1&&m.clear(),m.render(v,w),m.xr.enabled=I,m.shadowMap.autoUpdate=k,m.setRenderTarget(N);const H=S.viewport;H!==void 0&&m.state.viewport(H),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(m){let v=this._reflectionCameras.get(m);return v===void 0&&(v=m.clone(),this._reflectionCameras.set(m,v)),v}}}ll.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function T6(){const e=new Uint8Array(262144);for(let n=0;n<256*256;n++){const s=n%256*Math.PI*2/256,r=Math.floor(n/256)*Math.PI*2/256;let a=0,o=0;for(let l=1;l<=19;l++){const c=Math.round(6*Math.cos(l*7.7)),h=Math.round(10*Math.sin(l*5.19)),u=Math.sin(s*c+r*h+l*7.53+Math.sin(s*2+r*3+l));a+=c*u,o+=h*u}e[4*n]=128+Math.min(125,Math.max(-125,a*5)),e[4*n+1]=128+Math.min(125,Math.max(-125,o*4)),e[4*n+3]=255}const t=new Fa(e,256,256);return t.wrapS=t.wrapT=Qi,t.generateMipmaps=!0,t.minFilter=Ti,t.magFilter=jt,t.needsUpdate=!0,t}const A6=`
uniform mat4 textureMatrix;
varying vec4 reflection;
varying vec3 world;
varying vec2 edge;
void main(){
 world=(modelMatrix*vec4(position,1.)).xyz;
 reflection=textureMatrix*vec4(position,1.);
 edge=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,R6=`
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
}`;function C6(i,e,t){const n=T6(),s=Da.map(r=>{const a=[],o=[],l=[],c=[],h=[],u=[],f=[];for(let x=0;x<=224;x++){const y=r+x-112,{near:b,far:T}=Qe(y);for(let m=0;m<=1;m++){const v=m?b+1:T-1;a.push(v,y-r,0),o.push(b-v,v-T)}const E=x*2;x&&l.push(E-2,E-1,E,E,E-1,E+1);for(let m=0;m<=20;m++){const v=b-2+Math.min(12,he(y)-10.98-b+2)*m/20;c.push(v,wn(v,y)-.109+.11*Math.max(0,(m-18)/2),-y),h.push(v/3.7,y/3.7);const S=.44+.48*Math.min(1,Math.max(0,(v-b)/3));u.push(S,S*.95,S*.83);const w=x*21+m;x&&m&&f.push(w-22,w-21,w,w,w-1,w-22)}}const d=new Mt;d.setAttribute("position",new We(c,3)),d.setAttribute("uv",new We(h,2)),d.setAttribute("color",new We(u,3)),d.setIndex(f),d.computeVertexNormals();const _=new Oe(d,e);_.receiveShadow=!0,i.add(_);const M=new Mt;M.setAttribute("position",new We(a,3)),M.setAttribute("uv",new We(o,2)),M.setIndex(l);const p=new ll(M,{textureWidth:t?256:640,textureHeight:t?144:360,multisample:0,shader:{vertexShader:A6,fragmentShader:R6,uniforms:{color:{value:new Re},textureMatrix:{value:null},tDiffuse:{value:null},seconds:{value:0},light:{value:1},propulsion:{value:0},ripples:{value:null},deep:{value:new Re},haze:{value:new Re},glint:{value:new Re},craft:{value:[new ct,new ct,new ct]}}}});p.getRenderTarget().texture.type=Sn;const g=p.material.uniforms;return g.ripples.value=n,p.rotation.x=-Math.PI/2,p.position.set(0,Qe(r).level,-r),i.add(p),{origin:r,water:p,bank:_,u:g}});return(r,a,o,l,c)=>{var h;for(const{origin:u,water:f,u:d,bank:_}of s){if(f.visible=_.visible=Math.abs(r-u)<220,!f.visible)continue;const M=$o(a),p=M<.22,g=M<.85;d.seconds.value=o,d.propulsion.value=c.mode==="boat"?Math.min(1,Math.abs(c.boatSpeed)/3):0,d.light.value=.065+M*.935,d.haze.value.copy(l),d.deep.value.set(((h=Pi.find(x=>x.d===u))==null?void 0:h.water)??(u===0?2316629:1337705)).multiplyScalar(d.light.value),d.glint.value.set(p?6455459:g?16755804:16772550);for(let x=0;x<3;x++){const{x:y,d:b,angle:T}=ya(c,u,x,o),E=x===2&&c.boatSpeed<0?-1:1;d.craft.value[x].set(y,-b,E*Math.sin(T),E*Math.cos(T))}}}}function P6(i,e,t,n,s,r,a,o,l){i.add(e);function c(D,W,te=0,ne=0){return new Fn({color:D,roughness:W,metalness:te,clearcoat:ne,clearcoatRoughness:.13,envMap:a,envMapIntensity:1.35})}const h=c(15886616,.26,.48,1),u=c(1516843,.13,.43,.88),f=c(16772304,.32,.22,.55),d=c(12107194,.29,.86),_=c(1317147,.44,.51),M=c(3356730,.59,.18),p=c(1119254,.92),g=c(2303011,.86),x=c(7627582,.91),y=c(12339224,.76),b=new Dt({color:16729138}),T=new Dt({color:16773839}),E=new Dt({color:16750882}),m=new Map;function v(D,W,te,ne,fe,Z=0,G=0,K=0){D.index&&(D=D.toNonIndexed()),D.rotateX(Z),D.rotateY(G),D.rotateZ(K),D.translate(te,ne,fe),m.has(W)||m.set(W,[]),m.get(W).push(D)}function S(D,W,te,ne,fe,Z,G,K=0,ae=0,re=0,Ae=0){v(K?new bs(fe,Z,G,K>.06?3:1,K):new Pt(fe,Z,G),D,W,te,ne,ae,re,Ae)}function w(D,W,te,ne,fe,Z){v(new Ct(fe,fe,Z,48),D,W,te,ne,Math.PI/2)}function R(D,W,te,ne,fe,Z){v(new Jn(fe,Z,8,48),D,W,te,ne)}function P(D){for(const[W,te]of m){const ne=new Oe(Xs(te),W);ne.castShadow=ne.receiveShadow=!0,D.add(ne),te.forEach(fe=>fe.dispose())}m.clear()}u.onBeforeCompile=D=>{D.uniforms.dawn={value:o},D.uniforms.leaves={value:l},D.fragmentShader=`uniform sampler2D dawn,leaves;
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
 `)};const N=new mt;w(p,0,0,0,.46,.32);for(const D of[-1,1]){R(p,0,0,D*.133,.363,.077),R(g,0,0,D*.197,.399,.006),w(_,0,0,D*.18,.288,.05),R(d,0,0,D*.209,.269,.012),w(M,0,0,D*.21,.094,.04),w(d,0,0,D*.231,.056,.01);for(let W=0;W<40;W++){const te=W*Math.PI/20,ne=Math.cos(te),fe=Math.sin(te);S(g,.455*ne,.455*fe,D*.094,.055,.056,.18,0,.14*D,0,te),W%5===0&&(S(M,.16*ne,.16*fe,D*.207,.18,.045,.024,0,0,0,te),w(d,.078*ne,.078*fe,D*.231,.012,.014)),W%2===0&&w(d,.249*ne,.249*fe,D*.209,.007,.013)}}P(N);for(const D of[-1,1])for(const W of[-1.44,1.44]){const te=new mt,ne=N.clone();ne.rotation.y=D*Math.PI/2,te.add(ne),i.add(te),te.position.set(D*.993,.48,W),t.push(te)}S(_,0,.56,0,1.84,.36,4.46,.09),S(h,0,1.016,0,2.08,.873,4.53,.14),S(h,0,1.407,-1.64,2.01,.17,1.23,.085),S(h,0,1.483,-1.672,1.18,.094,.947,.045);for(const D of[-1,1]){S(M,D*.85,1.496,-1.586,.212,.018,.361,.009);for(let W=0;W<8;W++)S(_,D*.85,1.509,-1.735+W*.04,.173,.014,.016)}S(_,0,1.785,.474,1.99,.873,3.464,.124),S(u,0,1.79,.5,2.003,.798,3.453,.095),S(h,0,1.794,2.183,2.036,.92,.174,.085),S(_,0,1.803,2.263,1.86,.746,.06,.025),S(u,0,1.807,2.295,1.785,.677,.031,.014,-.035);for(let D=0;D<10;D++)S(M,0,1.52+D*.06,2.324-D*.0021,1.71,.003,.003);S(_,.38,1.583,2.34,.73,.034,.034,.009,0,0,.13),w(_,.724,1.633,2.34,.055,.062),S(_,-.893,2.52,1.839,.015,.635,.015,0,0,0,.11);for(let D=0;D<5;D++)S(M,-.307,2.45+D*.064,1.695,.68,.007,.006);for(const D of[-.68,-.51,.197])S(d,D,1.434,2.275,.027,.034,.023,.008);S(f,0,2.25,.487,2.083,.151,3.68,.072),S(_,0,2.18,.5,2.084,.033,3.66,.015),S(_,0,2.165,2.335,.59,.079,.09,.027),S(b,0,2.163,2.385,.48,.037,.012);for(const D of[-1,1]){for(const fe of[-1.44,1.44])v(new Jn(.57,.091,8,28,Math.PI),M,D*1.078,.54,fe,0,D*Math.PI/2),S(_,D*1.012,.31,fe+.51,.36,.45,.052,.018);S(M,D*1.041,.56,0,.166,.256,1.76,.05),S(d,D*1.051,.418,0,.23,.054,1.75,.02);for(const fe of[-1.146,-.122,.997,2.11])S(h,D*.99,1.774,fe,.088,.9,.111,.035);for(const fe of[-.14,.95])S(_,D*1.048,1.281,fe-.16,.065,.054,.24,.022),S(M,D*1.04,1.036,fe,.006,.607,.014);S(_,D*1.137,1.64,-.946,.307,.202,.161,.052),S(u,D*1.15,1.64,-.859,.245,.157,.018,.008),S(_,D*1.04,1.166,0,.024,.061,4.23),S(f,D*1.045,1.22,0,.013,.018,4.21),S(M,D*1.036,.721,0,.056,.083,2.03,.019);for(const fe of[-.33,.96])S(_,D*1.006,1.785,fe,.041,.8,.04);S(_,D*.699,1.198,2.293,.089,.285,.066,.016),S(_,D*.871,1.014,2.248,.263,.65,.103,.045);const W=new Oe(new bs(.19,.44,.055,2,.025),c(10817547,.17,.24,.9));W.position.set(D*.871,1.059,2.307),n.push(W),e.add(W);for(const fe of[-.098,.103])S(b,D*.871,1.059+fe,2.34,.149,.024,.016),S(b,D*.871,1.139+fe,2.34,.149,.021,.016),S(b,D*.934,1.1+fe,2.34,.021,.093,.016);S(T,D*.87,.8,2.318,.152,.045,.038),S(E,D*.87,.729,2.318,.152,.036,.038),S(_,D*.681,.541,2.357,.25,.1,.044,.017),S(b,D*.681,.546,2.383,.171,.026,.016),R(y,D*.565,.383,2.304,.059,.022),S(_,D*.799,1.182,-2.247,.459,.32,.085,.04),w(u,D*.794,1.18,-2.305,.138,.06),R(T,D*.794,1.18,-2.342,.109,.014);const te=new m0(16769716,0,65,.46,.59,1.52);te.position.set(D*.74,1.24,-2.4),te.target.position.set(D*2,.12,-19),e.add(te,te.target),s.push(te);const ne=new Oe(new Pt(.7,.024,.018),_);ne.position.set(D*.425,1.598,-1.272),e.add(ne),r.push(ne),S(_,D*.892,2.51,.45,.047,.049,3.08,.015);for(let fe=0;fe<7;fe++)S(_,D*.893,2.42,fe*.49-1,.039,.21,.039)}for(const D of[-2.247,2.247])S(M,0,.556,D,2.189,.259,.222,.066),S(_,0,.448,D,1.91,.104,.255,.045),S(d,0,.465,D*1.06,.931,.082,.075,.021);S(_,0,1.151,-2.261,1.149,.394,.075,.031);for(let D=0;D<6;D++)S(M,0,1.01+D*.057,-2.305,1.056,.024,.028);for(let D=0;D<=8;D++)S(_,0,2.353,-1+D*.378,1.846,.059,.086,.023);for(const D of[-1.039,1.989])for(let W=0;W<3;W++)S(_,0,2.39+W*.061,D,1.81,.036,.035,.01);S(x,-.308,2.633,.815,1.04,.543,1.758,.171);for(const D of[-.62,-.059])S(_,D,2.631,.815,.074,.569,1.786,.031),S(d,D,2.692,1.721,.101,.073,.026,.01),S(_,D,2.692,1.736,.056,.034,.01);for(const D of[.298,1.13]){S(y,.523,2.638,D,.542,.516,.752,.062),S(_,.523,2.783,D,.555,.034,.77,.012);for(let W=0;W<4;W++)S(M,.358+W*.11,2.594,D+.375,.043,.236,.028,.013)}S(M,0,2.524,-.606,1.583,.32,.688,.09);for(const D of[.522,.798])S(_,D,1.72,2.41,.037,1.625,.054,.015);for(let D=0;D<7;D++)S(_,.66,1.052+D*.241,2.411,.279,.033,.061,.014);S(_,.47,.827,2.303,.656,.214,.073,.031),S(_,0,.697,2.259,1.36,.034,.029),P(e);const I=N.clone();I.position.set(-.137,1.287,2.518),e.add(I);const k=document.createElement("canvas");k.width=k.height=128;const H=k.getContext("2d"),z=H.createRadialGradient(64,64,1,64,64,64);z.addColorStop(0,"#000"),z.addColorStop(.61,"#000d"),z.addColorStop(1,"#0000"),H.fillStyle=z,H.fillRect(0,0,128,128);const $=new Oe(new En(3.94,7),new Dt({map:new Oa(k),transparent:!0,depthWrite:!1}));$.rotation.x=-Math.PI/2,$.position.y=.098,$.name="contactShadow",e.add($)}const Us=document.createElement("canvas");function L6(i,e,t,n,s,r=!1){var m;const a=innerWidth,o=innerHeight;(Us.width!==a||Us.height!==o)&&(Us.width=a,Us.height=o);const l=Us.getContext("2d"),c=i.mode==="drive",h=c?i.x:i.px,u=c?i.d:i.pd,f=(r?1.65:1)*Math.min(a/32,o/29)*(c?[1,1.38,.7][t]:1.32),d=(c?i.a:i.pa)+n,_=Math.ceil(Math.hypot(a,o)/f)+8,M=Nn(i);function p(v,S,w,R,P){l.fillStyle=v,l.fillRect(S,w,R,P)}function g(v,S,w,R,P=R){l.fillStyle=v,l.beginPath(),l.ellipse(S,w,R,P,0,0,Math.PI*2),l.fill()}p("#6e9149",0,0,a,o),l.save(),l.translate(a/2,o*.56),l.scale(f,f),l.rotate(-d),l.translate(-h,u);const x=Math.floor(u)-_,y=x+2*_;for(const v of Da)if(!(Math.abs(v-u)>_+110)){for(let S=-110;S<110;S++){const{near:w,far:R}=Qe(S+v);p("#b89f70",R,-v-S,w-R+3,1.1),p("#478d83",R,-v-S,w-R,1.1),p("#23615e",R+2,-v-S,w-R-5,1.1)}if(v===3350)for(const S of Ms)g("#1e332d99",S.x,-S.d,3.9),g("#477643",S.x,-S.d,2.7),g("#8daf4d",S.x-.5,-S.d-.6,1.8),g("#53371f",S.x,-S.d,.72);for(let S=0;S<3;S++){const w=ya(i,v,S,performance.now()/1e3);l.save(),l.translate(w.x,-w.d),l.rotate(w.angle),g("#523620",0,0,.85,3.5),p(S===2?"#3e9be5":"#c6a366",-.74,S===2?-2:-1,1.48,S===2?4:2.5),S===2&&g("#ffe2a1",0,2.62,.37),l.restore()}}function b(v,S,w,R,P=!1,N=!1){l.strokeStyle=w,l.lineWidth=R,l.setLineDash(N?[3,5]:[]),l.beginPath();for(let I=Math.max(x,ji);I<=Math.min(y,Ft);I++)!P||Zo(I)?l.lineTo(v(I)+S,-I):l.moveTo(v(I)+S,-I);l.stroke()}b(dt,0,M?"#754c32":"#ad8556",8,!0);for(const v of[-1,1])b(dt,v,"#5a453555",.58,!0);b(he,0,"#c9a574",10.8),b(he,0,M?"#344750":"#464e4e",9.2);for(const v of[-1,1])b(he,v*4.15,"#ece2b9",.14);b(he,0,"#e9be63",.15,!1,!0);for(let v=x;v<y;v+=1){const S=Math.sin(v*235.19)*12345,w=S-Math.floor(S);for(const R of[-1,1]){const P=(R<0?dt(v):he(v))+R*(6+w*12);if(P<(((m=Qe(v))==null?void 0:m.near)??-1/0)+2||e.some(I=>Math.abs(I.d-v)<6&&Math.abs(I.x-P)<9))continue;const N=.45+w*1.86;g("#1a37294f",P+.45,-v+.55,N),g(v%3?"#335f39":"#386d47",P,-v,N),g(v%3?"#53883c":"#659947",P-.23,-v-.3,N*.76),g("#92ae54",P-.42,-v-.61,N*.43)}}function T(v,S,w){l.save(),l.translate(S,-w),l.rotate(d),l.scale(1/f,1/f),l.font="bold 13px sans-serif",l.textAlign="center";const R=l.measureText(v).width+16;p("#102e2a",-R/2,-32,R,22),l.fillStyle="#fff4d5",l.fillText(v,0,-17),l.restore()}if(!c&&i.mode!=="boat"){const v=Hs(i);Math.abs(u-v.d)<_&&T("Boat",v.x,v.d)}e.forEach((v,S)=>{if(Math.abs(v.d-u)>_)return;const w=Math.sign(v.x-he(v.d));if(S>=9){if(v.d>=2500)for(let R=0;R<30;R++){const P=v.x-10-R*7%13,N=-v.d+R*11%31-15;v.d===2500&&Math.abs(N+2506)>2&&g("#faf4e0",Qe(-N).near+.4,N,.35+R%4*.15),v.d===4300&&p("#4b7523",v.x-3-R%6*2,-v.d+Math.floor(R/6)*4-10,1.4,3.9),v.d===5250&&R%10===0&&g(["#d29435","#963d26","#259a82"][R/10],P-4,N,1,3),v.d===6350&&R%5===0&&p("#d5c595",P,N,.21,4)}g("#ffcf65",v.x,-v.d,.36),T(v.label.split(" · ")[0],v.x,v.d);return}if([3,7,8].includes(S))p("#744127",v.x-.38,-v.d-1.2,.76,2.4),S===8&&i.tent&&(p("#ea9536",v.x-4,-v.d-6,4,4),p("#fbd079",v.x-4,-v.d-6,2,4));else{const R=v.x+w*5;p("#422f21",R-2.55,-v.d-3.7,5.1,7.4),p("#be5837",R-2.45,-v.d-3.6,4.9,7.2),p("#e18450",R-2.45,-v.d-3.6,2.45,7.2);for(let P=0;P<10;P++)p(P%2?"#ffdb94":"#af3b28",v.x+w*1.75-.79,-v.d-3+P*.6,1.58,.6);g("#ffc066",v.x,-v.d,.46),g("#452d25",v.x,-v.d,.29)}T(v.label.split(" · ")[0],v.x,v.d)}),l.save();for(const v of Sd(i,u))g(v.role==="pick"?"#dd7146":"#ffd466",v.x,-v.d,.41),g("#492c19",v.x,-v.d,.18);if(M)for(const v of fh)g("#60858f",he(v)-2,-v,1.66,4.7);Ua(i)&&p("#614128",dt(770)-4.5,-770,9,.94),g("#f4edcf",gn.x,-2543,4),i.camp&&g("#ee8e35",he(i.camp)+10,-i.camp,2);for(let v=0;v<10;v++){const S=v%2?1:-1,w=S*i.riverClock*10+v*76+46,R=w+Math.round((u-w)/760)*760;if(R<ji||R>Ft||Math.abs(R-u)>_)continue;const P=he(R)-S*2.15;if(Math.hypot(P-i.x,R-i.d)<4)continue;const N=v===7?7:v===8?1.7:4;p(Si[(v+1)%Si.length][2],P-.81,-R-N/2,1.62,N),p("#172623",P-.737,-R-S*N*.32,1.474,.44)}l.translate(i.x,-i.d),l.rotate(i.a),p("#222727",-1.12,-2.22,2.24,4.44);for(const v of[-1,1]){for(const S of[-1.81,.95])p("#151f20",v*1.06-.24,S,.48,.92);p(s?"#ff2613":"#b33927",v*.77-.19,2.08,.38,.24),p("#fff3ad",v*.75-.19,-2.3,.38,.23)}const E=ye.vehicle===1?ye.paint:Si[ye.vehicle][2];if(p(E,-1,-2.04,2,4.06),p("#233c42",-.91,-1.15,1.82,2.96),ye.vehicle?(p(ye.vehicle===2?"#272a2e":E,-.9,-.52,1.8,1.69),ye.vehicle<=2&&g("#1c1f20",0,2.15,.48,.22),ye.vehicle===6&&p("#e4dfc8",-.91,-.24,1.82,2.15)):(p("#ffe6ac",-.92,-.55,1.84,2),p("#343834",-.79,-.45,1.58,1.76),p("#8c814d",-.65,-.3,1.3,1.47),p("#363726",-.05,-.3,.1,1.47),g("#20201e",0,2,.57,.3)),l.restore(),c||(l.save(),l.translate(h,-u),l.rotate(-d),g("#18222185",.07,.17,.59,.4),g(i.flags.includes("blazer")?"#353941":"#79cbb6",0,0,.48,.23),g("#a1724b",0,0,.21),g("#181919",0,.03,.195),l.restore()),l.restore(),p("rgba(19,32,71,"+.45*(1-$o(i.time))+")",0,0,a,o),M)for(let v=0;v<100;v++)p("#cee2ed99",v*179%a,(performance.now()*.43+v*301)%o,1,8)}function I6(i){const e=new Map,t=new Map,n=i.clone();return z0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function z0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)z0(i.children[n],e.children[n],t)}class N6 extends Ur{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new B6(t)}),this.register(function(t){return new k6(t)}),this.register(function(t){return new z6(t)}),this.register(function(t){return new J6(t)}),this.register(function(t){return new Z6(t)}),this.register(function(t){return new $6(t)}),this.register(function(t){return new H6(t)}),this.register(function(t){return new V6(t)}),this.register(function(t){return new W6(t)}),this.register(function(t){return new X6(t)}),this.register(function(t){return new O6(t)}),this.register(function(t){return new q6(t)}),this.register(function(t){return new G6(t)}),this.register(function(t){return new K6(t)}),this.register(function(t){return new Y6(t)}),this.register(function(t){return new U6(t)}),this.register(function(t){return new Kf(t,it.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kf(t,it.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new j6(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=pa.extractUrlBase(e);a=pa.resolveURL(c,this.path)}else a=pa.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new u0(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===G0){try{a[it.KHR_BINARY_GLTF]=new Q6(e)}catch(u){s&&s(u);return}r=JSON.parse(a[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new f_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:a[u]=new F6;break;case it.KHR_DRACO_MESH_COMPRESSION:a[u]=new e_(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:a[u]=new t_;break;case it.KHR_MESH_QUANTIZATION:a[u]=new n_;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function D6(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Bt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class U6{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Un);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bh(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Fh(h),c.distance=u;break;case"spot":c=new m0(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class F6{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){const s=[];e.color=new Re(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Un),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Gt))}return Promise.all(s)}}class O6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class B6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(r,r)}return Promise.all(s)}}class k6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class z6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class G6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class H6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Gt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class V6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class W6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(r[0],r[1],r[2],Un),Promise.all(s)}}class X6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class q6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(r[0],r[1],r[2],Un),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Gt)),Promise.all(s)}}class Y6{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class K6{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bt(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Bt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class J6{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Z6{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class $6{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Kf{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class j6{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Wn.TRIANGLES&&c.mode!==Wn.TRIANGLE_STRIP&&c.mode!==Wn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(const _ of u){const M=new $e,p=new F,g=new ci,x=new F(1,1,1),y=new Rh(_.geometry,_.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,T),l.SCALE&&x.fromBufferAttribute(l.SCALE,T),y.setMatrixAt(T,M.compose(p,g,x));let b=null;for(const T in l)if(T==="_COLOR_0"){const E=l[T];y.instanceColor=new ko(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(b===null){const m=y.geometry;b=new Mt,b.name=m.name;for(const v in m.attributes)b.setAttribute(v,m.attributes[v]);for(const v in m.morphAttributes)b.morphAttributes[v]=m.morphAttributes[v];m.index!==null&&b.setIndex(m.index),b.morphTargetsRelative=m.morphTargetsRelative;for(const v of m.groups)b.addGroup(v.start,v.count,v.materialIndex);m.boundingBox!==null&&(b.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(b.boundingSphere=m.boundingSphere.clone()),b.drawRange.start=m.drawRange.start,b.drawRange.count=m.drawRange.count,b.userData=Object.assign({},m.userData),y.geometry=b}const E=l[T];b.setAttribute(T,new ko(E.array,E.itemSize,E.normalized))}Ot.prototype.copy.call(y,_),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const G0="glTF",Qr=12,Jf={JSON:1313821514,BIN:5130562};class Q6{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==G0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Qr,r=new DataView(e,Qr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Jf.JSON){const c=new Uint8Array(e,Qr+a,o);this.content=n.decode(c)}else if(l===Jf.BIN){const c=Qr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class e_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=Zc[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Zc[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=vr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const _ in d.attributes){const M=d.attributes[_],p=l[_];p!==void 0&&(M.normalized=p)}u(d)},o,c,Un,f)})})}}class t_{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class n_{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class H0 extends Ir{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,_=e*c,M=_-c,p=-2*d+3*f,g=d-f,x=1-p,y=g-f+u;for(let b=0;b!==o;b++){const T=a[M+b+o],E=a[M+b+l]*h,m=a[_+b+o],v=a[_+b]*h;r[b]=x*T+y*E+p*m+g*v}return r}}const i_=new ci;class s_ extends H0{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return i_.fromArray(r).normalize().toArray(r),r}}const Wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zf={9728:Nt,9729:jt,9984:Eo,9985:Nd,9986:fc,9987:Ti},$f={33071:bi,33648:No,10497:Qi},Zl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r_={CUBICSPLINE:void 0,LINEAR:Ea,STEP:wa},$l={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function a_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new St({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ys})),i.DefaultMaterial}function Ns(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function o_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function l_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c_(i){let e;const t=i.extensions&&i.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jl(t.attributes):e=i.indices+":"+jl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+jl(i.targets[n]);return e}function jl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $c(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function h_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const u_=new $e;class f_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new D6,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new f0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Xm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new u0(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ns(r,o,s),vi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(pa.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Zl[s.type],o=vr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Dn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Zl[s.type],c=vr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0;let M,p;if(d&&d!==u){const g=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let y=t.cache.get(x);y||(M=new c(o,g*d,s.count*d/h),y=new X1(M,d/h),t.cache.add(x,y)),p=new Th(y,l,f%d/h,_)}else o===null?M=new c(s.count*l):M=new c(o,f,s.count*l),p=new Dn(M,l,_);if(s.sparse!==void 0){const g=Zl.SCALAR,x=vr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,T=new x(a[1],y,s.sparse.count*g),E=new c(a[2],b,s.sparse.count*l);o!==null&&(p=new Dn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let m=0,v=T.length;m<v;m++){const S=T[m];if(p.setX(S,E[m*l]),l>=2&&p.setY(S,E[m*l+1]),l>=3&&p.setZ(S,E[m*l+2]),l>=4&&p.setW(S,E[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=_}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Zf[f.magFilter]||jt,h.minFilter=Zf[f.minFilter]||Ti,h.wrapS=$f[f.wrapS]||Qi,h.wrapT=$f[f.wrapT]||Qi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==jt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,_){t.parse(f,d,_)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,_){let M=d;t.isImageBitmapLoader===!0&&(M=function(p){const g=new Qt(p);g.needsUpdate=!0,d(g)}),t.load(pa.resolveURL(f,r.path),M,void 0,_)})})}const u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),vi(f,a),f.userData.mimeType=a.mimeType||h_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Lh,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new e0,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return St}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){const u=s[it.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Un),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Gt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=mn);const h=r.alphaMode||$l.OPAQUE;if(h===$l.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===$l.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Dt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Dt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Dt){const u=r.emissiveFactor;o.emissive=new Re().setRGB(u[0],u[1],u[2],Un)}return r.emissiveTexture!==void 0&&a!==Dt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Gt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ns(s,u,r),u})}createUniqueName(e){const t=xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return jf(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c_(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=jf(new Mt,c,t),c.mode===Wn.TRIANGLE_STRIP?f=f.then(d=>Wf(d,zd)):c.mode===Wn.TRIANGLE_FAN&&(f=f.then(d=>Wf(d,Vc))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?a_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,_=h.length;d<_;d++){const M=h[d],p=a[d];let g;const x=c[d];if(p.mode===Wn.TRIANGLES||p.mode===Wn.TRIANGLE_STRIP||p.mode===Wn.TRIANGLE_FAN||p.mode===void 0){const y=r.isSkinnedMesh===!0,b=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");y&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&b?new $1(M,x):new Oe(M,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===Wn.LINES)g=new tm(M,x);else if(p.mode===Wn.LINE_STRIP)g=new Ph(M,x);else if(p.mode===Wn.LINE_LOOP)g=new nm(M,x);else if(p.mode===Wn.POINTS)g=new t0(M,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&l_(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),vi(g,r),p.extensions&&Ns(s,g,p),t.assignFinalMaterial(g),u.push(g)}for(let d=0,_=u.length;d<_;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ns(s,u[0],r),u[0];const f=new mt;r.extensions&&Ns(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,_=u.length;d<_;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(qd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Oh(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const f=new $e;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ah(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],_=s.samplers[d.sampler],M=d.target,p=M.node,g=s.parameters!==void 0?s.parameters[_.input]:_.input,x=s.parameters!==void 0?s.parameters[_.output]:_.output;M.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(_),h.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],_=u[2],M=u[3],p=u[4],g=[];for(let y=0,b=f.length;y<b;y++){const T=f[y],E=d[y],m=_[y],v=M[y],S=p[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const w=n._createAnimationTracks(T,E,m,v,S);if(w)for(let R=0;R<w.length;R++)g.push(w[R])}const x=new Um(r,void 0,g);return vi(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,u_)});for(let d=0,_=u.length;d<_;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){const d=h.userData.pivot,_=u[0];h.pivot=new F().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],_.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Qd:c.length>1?h=new mt:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),vi(h,r),r.extensions&&Ns(n,h,r),r.matrix!==void 0){const u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new mt;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&Ns(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const f=l[h];f.parent!==null?r.add(I6(f)):r.add(f)}const c=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof Kn||f instanceof Qt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}hs[r.path]===hs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(hs[r.path]){case hs.weights:h=Pa;break;case hs.rotation:h=La;break;case hs.translation:case hs.scale:h=Ho;break;default:switch(n.itemSize){case 1:h=Pa;break;case 2:case 3:default:h=Ho;break}break}const u=s.interpolation!==void 0?r_[s.interpolation]:Ea,f=this._getArrayFromAccessor(n);for(let d=0,_=l.length;d<_;d++){const M=new h(l[d]+"."+hs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=$c(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof La?s_:H0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function d_(i,e,t){const n=e.attributes,s=new hi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){const h=$c(vr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new F,l=new F;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){const M=$c(vr[f.componentType]);l.multiplyScalar(M)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Ii;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function jf(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Zc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),vi(i,e),d_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?o_(i,e.targets,t):i})}function cl(){const i=new mt,e=new mt,t=[],n=[];return i.add(e),{root:i,body:e,wheels:t,brakes:n}}function Yh(i,e,t,n){const s=new mt;return s.position.set(e,t,n),s.userData.radius=t,i.wheels.push(s),i.root.add(s),s}function hl(i,e){const t=(d,_=.35,M=.32)=>new St({color:d,envMap:e,metalness:_,roughness:M}),n=t(1119770,.25,.5),s=t(14476261,.87,.19),r=t(1517619,.56,.13),a=new Dt({color:16774607}),o=new Map;function l(d,_,M,p,g){o.has(d)||o.set(d,[]),o.get(d).push((_.index?_.toNonIndexed():_).translate(M,p,g))}function c(d,_,M,p,g,x,y,b=0){l(d,new bs(g,x,y,1,.035).rotateX(b),_,M,p)}function h(d,_,M,p,g,x){l(d,new Jn(g,x,6,48),_,M,p)}function u(d,_,M,p,g){const x=new Oe(new bs(p,g,.028,2,.012),t(11276561,.22,.18));x.position.set(d,_,M),i.brakes.push(x),i.body.add(x)}function f(){for(const[d,_]of o){const M=new Oe(Xs(_),d);i.body.add(M)}return i.root.traverse(d=>{d instanceof Oe&&(d.castShadow=d.receiveShadow=!0)}),i}return{add:l,box:c,ring:h,finish:t,black:n,chrome:s,glass:r,white:a,brake:u,bake:f}}function jc(i,e,t,n,s){const r=new St({color:1448218,roughness:.86}),a=new St({color:12306644,envMap:e,metalness:.86,roughness:.21}),o=new St({color:2369579,envMap:e,metalness:.66}),l=new mt,c=(u,f,d,_)=>{const M=new Oe(new Ct(f,f,d,40),u);M.rotation.z=Math.PI/2,M.position.x=_,l.add(M)};c(r,s,.287,0),c(o,s*.71,.295,0);const h=[];for(const u of[-1,1]){c(a,s*.137,.028,u*.16);const f=new Oe(new Jn(s*.662,.014,6,42).rotateY(Math.PI/2),a);f.position.x=.15*u,l.add(f);for(let d=0;d<10;d++)for(const _ of[-1,1])h.push(new Pt(.018,s*.56,.013).rotateX(_*.141).translate(u*.157,s*.36,0).rotateX(d*Math.PI/5))}l.add(new Oe(Xs(h),a));for(const u of[-t,t])for(const f of[-n,n])Yh(i,u,s,f).add(l.clone())}function p_(i){const e=cl(),{box:t,ring:n,black:s,white:r,chrome:a,glass:o,brake:l,bake:c,add:h}=hl(e,i),u=new Fn({color:4213070,envMap:i,metalness:.65,roughness:.22,clearcoat:1,clearcoatRoughness:.15});u.name="graphite",t(s,0,.51,0,1.61,.28,4.32),t(u,0,.953,.039,1.783,.727,4.356),t(u,0,1.307,-1.502,1.687,.13,1.402),t(u,0,1.366,-1.46,1.212,.06,1.27),t(u,0,1.997,.776,1.827,.124,2.87),t(s,0,1.926,.76,1.836,.045,2.883),t(o,0,1.626,-.766,1.716,.643,.087,-.425),t(o,0,1.624,2.154,1.715,.626,.089),t(u,0,1.226,2.194,1.797,.09,.103),t(s,0,.567,2.224,1.93,.206,.138),t(s,0,.578,-2.2,1.902,.22,.186),t(s,0,.797,-2.17,1.874,.239,.13);for(const p of[-1,1]){t(u,p*.865,1.644,-.754,.095,.685,.108,-.425),t(u,p*.856,1.616,2.146,.103,.704,.132),t(u,p*.827,1.263,-1.475,.203,.156,1.32),t(r,p*.802,1.38,-1.946,.121,.065,.222),t(s,p*.897,1.009,.038,.052,.079,4.327),t(a,p*.926,1.016,.038,.012,.013,4.32),t(s,p*.91,.593,.012,.068,.11,1.99),t(s,p*.952,1.364,-.724,.252,.068,.083),t(u,p*1.025,1.45,-.711,.218,.162,.105),t(a,p*1.025,1.454,-.655,.186,.134,.017);for(let g=0;g<3;g++){const x=-.319+g*.975;if(t(o,p*.867,1.592,x,.041,.633,.991),t(u,p*.875,1.619,x+.463,.065,.641,.073),t(s,p*.896,.918,x+.462,.015,.694,.017),g<2){t(s,p*.916,1.18,x+.284,.079,.063,.202);for(const y of[.717,1.156])t(u,p*.926,y,x-.458,.053,.065,.103)}}for(const g of[-1.46,1.46]){t(u,p*.902,.983,g,.229,.166,1.09);for(const x of[-1,1])t(u,p*.915,.777,g+.527*x,.214,.134,.49,1.29*x)}}for(const[p,g,x,y]of[[.414,.344,2.396,a],[.398,.052,2.583,u],[.342,.018,2.614,s]])h(y,new Ct(p,p,g,60).rotateX(Math.PI/2),0,1.21,x);jc(e,i,.871,1.46,.445);const f=new mt;f.name="rack",e.body.add(f);for(let p=0;p<7;p++){const g=new Oe(new Pt(1.67,.055,.072),s);g.position.set(0,2.117,-.38+p*.371),f.add(g)}for(const p of[-1,1]){const g=new Oe(new Pt(.075,.105,2.38),a);g.position.set(p*.79,2.158,.725),f.add(g)}const d=new Oe(new bs(1.39,.334,1.68,3,.134),s);d.position.set(0,2.333,.774),d.name="carrier",f.add(d),f.visible=!1;function _(p,g,x,y,b,T,E=!1){const m=document.createElement("canvas");m.width=512,m.height=112;const v=m.getContext("2d");E&&(v.fillStyle="#10191c",v.fillRect(0,0,512,112)),v.textAlign="center",v.font="italic bold 86px sans-serif",v.fillStyle="#f0f2ea",v.fillText(p,256,86,470);const S=new Oa(m);S.colorSpace=Gt;const w=new Oe(new En(b,T),new Dt({map:S,alphaTest:.42}));w.position.set(g,x,y),y<0&&(w.rotation.y=Math.PI),e.body.add(w)}_("G 63",.583,1.232,2.282,.233,.048),_("AMG",-.583,1.232,2.282,.24,.047),_("SYL  0063",0,.592,2.303,.461,.119,!0),_("SYL  0063",0,.772,-2.364,.461,.119,!0),t(s,0,1.009,-2.257,1.047,.412,.189);for(let p=-6;p<=6;p++)t(a,p*.077,1.01,-2.363,.019,.346,.02);for(const[p,g,x]of[[-2.401,1.01,.131],[2.65,1.21,.123]]){const y=new Oe(new Ct(x,x,.043,40),s);y.rotation.x=Math.PI/2,y.position.set(0,g,p-Math.sign(p)*.027),e.body.add(y),n(a,0,g,p,x,.011);for(let b=0;b<3;b++){const T=b*2*Math.PI/3,E=new Oe(new ts(x*.13,x,5),a);E.position.set(-Math.sin(T)*x/2,g+Math.cos(T)*x/2,p),E.rotation.z=T,e.body.add(E)}}const M=new Oe(new Jn(.35,.012,8,56),a);M.rotation.x=-.086,M.position.set(0,1.21,2.599),e.body.add(M);for(const p of[-1,1]){t(s,p*.686,1.006,-2.225,.341,.338,.189),n(a,p*.686,1.006,-2.323,.143,.009),n(r,p*.686,1.006,-2.335,.12,.012),t(r,p*.686,1.006,-2.332,.178,.022,.016),t(s,p*.6,.69,-2.27,.354,.127,.068),t(a,p*.6,.69,-2.308,.324,.015,.019),t(s,p*.741,.565,2.345,.301,.122,.035),l(p*.741,.572,2.369,.261,.056),t(a,p*.939,.427,0,.144,.046,1.98);for(const g of[.64,.805]){const x=new Oe(new Ct(.063,.063,.22,22,1,!0),a);x.rotation.z=Math.PI/2,x.position.set(p*.91,.322,g),e.body.add(x),t(s,p*.962,.322,g,.018,.103,.103)}}return l(0,1.97,2.132,.39,.032),c()}function m_(i){const e=cl(),{add:t,box:n,ring:s,black:r,chrome:a,glass:o,white:l,brake:c,bake:h,finish:u}=hl(e,i),f=u(14889497,.46,.21),d=u(1579804,.03,.82),_=u(2435372,.16,.64);n(r,0,.57,0,1.65,.4,4.34),n(f,0,.951,.55,1.81,.71,3.29),n(f,0,1.06,-1.58,1.43,.55,1.1),n(f,0,1.302,-1.57,1.49,.11,1.13),n(_,0,1.581,.79,1.8,.66,2.83),n(_,0,1.942,.74,1.87,.12,2.98),n(o,0,1.61,-.886,1.67,.626,.079,-.49),n(o,0,1.596,2.216,1.65,.53,.048),n(f,0,1.047,-2.15,1.67,.612,.12);for(let x=-3;x<=3;x++)n(r,x*.143,1.05,-2.217,.093,.456,.046);for(const x of[-1,1]){t(r,new Ct(.207,.207,.09,32).rotateX(Math.PI/2),x*.637,1.09,-2.22),s(l,x*.637,1.09,-2.276,.152,.021),n(f,x*.861,1.59,-.878,.09,.71,.107,-.49),n(r,x*1.002,1.439,-.91,.212,.219,.141),n(r,x*.936,.505,.08,.226,.103,2.26),n(r,x*.747,1.038,2.225,.257,.31,.113),c(x*.747,1.038,2.29,.202,.265);for(let y=0;y<3;y++){const b=y*.906-.126;if(n(o,x*.904,1.59,b,.033,.531,.832),y!==2){n(r,x*.91,.965,b-.441,.014,.656,.016),n(r,x*.923,1.199,b+.245,.044,.053,.207);for(const T of[.76,1.105])n(f,x*.929,T,b-.44,.053,.079,.117)}}for(const y of[-1.49,1.49]){n(r,x*.927,.994,y,.383,.155,.888);for(const b of[-1,1])n(r,x*.927,.814,y+b*.516,.38,.134,.459,b*.99)}n(r,0,.61,x*2.231,2.07,.263,.214),s(a,x*.735,.606,-2.344,.074,.015),n(a,x*.868,1.008,-1.49,.307,.051,.91),n(l,x*.747,1.038,2.311,.129,.047,.017);for(let y=0;y<4;y++)n(r,x*.728,1.167,-1.283-y*.058,.026,.11,.031)}const M=new Map;function p(x,y){M.has(x)||M.set(x,[]),M.get(x).push(y.index?y.toNonIndexed():y)}p(d,new Ct(.441,.441,.307,48).rotateX(Math.PI/2));for(let x=0;x<36;x++)p(_,new Pt(.057,.045,.326).translate(0,.441,0).rotateZ(x*Math.PI/18));for(const x of[-1,1]){p(a,new Ct(.065,.065,.021,16).rotateX(Math.PI/2).translate(0,0,x*.19)),p(a,new Jn(.274,.019,7,36).translate(0,0,x*.153));for(let y=0;y<5;y++)p(r,new Pt(.089,.265,.034).translate(0,.13,.164*x).rotateZ(y*2*Math.PI/5))}const g=new mt;for(const[x,y]of M)g.add(new Oe(Xs(y),x));for(const x of[-.928,.928])for(const y of[-1.49,1.49]){const b=g.clone();b.rotation.y=Math.PI/2,Yh(e,x,.464,y).add(b)}return g.position.set(0,1.19,2.408),e.body.add(g),h()}function ar(i,e){const t=cl(),{box:n,black:s,glass:r,white:a,finish:o,chrome:l,brake:c,bake:h}=hl(t,e),u=i==="bus",f=i==="bike",d=i==="cng",_=i==="classic",M=o(u?15243560:d?556360:_?7453107:10890530);if(f){jc(t,e,0,.69,.307),t.wheels.splice(2).forEach(p=>t.root.remove(p)),n(s,0,.52,0,.251,.317,1.479),n(M,0,.764,-.18,.438,.317,.612),n(s,0,.743,.359,.321,.19,.68),n(a,0,.9,-.72,.194,.173,.097),n(s,0,.949,-.638,.811,.044,.058),n(o(1724486),0,1.142,.144,.468,.657,.348,-.19),n(s,0,1.635,.058,.314,.36,.348);for(const p of[-1,1])n(s,p*.19,.587,.041,.143,.679,.187),n(M,p*.203,1.144,-.229,.139,.131,.759,-.51);c(0,.706,.739,.162,.062)}else{const p=u?2.227:d?1.36:1.818,g=u?7.58:d?2.845:4.5,x=u?3.156:d?1.907:1.465;if(jc(t,e,p/2-.144,g*.31,u?.46:d?.26:.337),d){t.root.remove(t.wheels.splice(2,1)[0]),t.wheels[0].position.x=0;for(let b=0;b<5;b++)n(s,0,.684+b*.059,g/2+.012,.584,.024,.027);for(const b of[-1,1])n(s,b*.63,.889,0,.15,.682,1.294),n(l,b*.697,.873,0,.039,.049,1.399),n(s,b*.754,1.26,-1.307,.149,.242,.06)}n(M,0,x*.397,0,p,x*.424,g);const y=_?2.424:g-.114;if(n(r,0,x*.747,.091,p-.093,x*.347,y),n(d?s:M,0,x*.943,.091,p,.128,y),_)for(const b of[-1,1])n(r,0,1.113,.091+b*1.39,1.643,.721,.083,b*.688);for(const b of[-1,1]){n(l,0,x*.281,b*g/2,p,.132,.116);for(let T=0;T<=(u?8:2);T++)n(M,b*(p/2-.041),x*.751,.091+y*(T/(u?8:2)-.5),.094,x*.366,.062);if(n(a,b*p*.35,x*.442,-g/2-.017,p*.161,.123,.049),c(b*p*.354,x*.444,g/2+.026,p*.176,.102),u)for(const T of[0,1,2])n(T===1?M:o(1336426),b*p*.5,1.06+T*.098,0,.014,.119,g-.017)}}return h()}async function Ql(i,e){const t=cl(),{scene:n}=await new N6().loadAsync(i);n.rotation.y=Math.PI,n.position.z=-new hi().setFromObject(n,!0).getCenter(new F).z,t.body.add(n),n.updateMatrixWorld(!0);const s=[];n.traverse(r=>{if(/wheel_[fr]/i.test(r.name)&&s.push(r),!(r instanceof Oe))return;r.castShadow=r.receiveShadow=!0;const a=r.material;/Lamp_Red|LED_Red/.test(a.name)&&(r.material=a.clone(),r.material.emissiveIntensity=1,t.brakes.push(r)),/paint|glass|body|window/i.test(a.name)&&(a.envMap=e,a.envMapIntensity=.82,/glass|window/i.test(a.name)&&(a.color.set(2109497),a.opacity=.9,a.roughness=.15))});for(const r of s){const a=new hi().setFromObject(r,!0).getCenter(new F);Yh(t,a.x,a.y,a.z).attach(r)}if(!t.brakes.length){const{brake:r}=hl(t,e);for(const a of[-1,1])r(.55*a,.711,2.277,.243,.062),t.brakes.at(-1).rotation.y=.17*a}return t}async function g_(i,e,t,n){const s=await Promise.all([e,p_(n),m_(n),Ql("./sport-sedan.glb",n),Ql("./executive-sedan.glb",n),ar("classic",n),Ql("./kei-truck-with-canopy.glb",n),ar("cng",n),ar("bus",n),ar("bike",n)]),r=e.body.getObjectByName("contactShadow");for(const u of s.slice(1))u.body.add(r.clone()),i.add(u.root),u.root.visible=!1;for(const u of t)e.root.add(u,u.target);const a=[...s.slice(1),ar("cng",n)].slice(0,10).map(({root:u,wheels:f,brakes:d},_)=>{const M=u.clone();i.add(M);const p=f.map(R=>M.children[u.children.indexOf(R)]),g=d.map(R=>R.material);M.traverse(R=>{R instanceof Oe&&g.includes(R.material)&&(R.material=R.material.clone(),R.material.emissive.set(9766912))});const x=new mt,y=_===7,b=_===8,T=[4213070,12925220,7501696,2114152,8111554,5538988,556360,15243560,3743005,556360][_],E=y?3.13:b?1.49:_<2?1.99:1.54,m=y?2.23:b?.51:1.72,v=y?7.58:b?1.66:_===6||_===9?2.85:4.48,S=new Oe(Xs([new Pt(m,E*.52,v).translate(0,E*.39,0),new Pt(m*.95,E*.41,v*(y?.94:.72)).translate(0,E*.78,0)]),new bm({color:T}));x.add(S);const w=new J1;return w.addLevel(M,0),w.addLevel(x,74),i.add(w),{other:w,tires:p}}),o=ar("classic",n);i.add(o.root);const l=s[1],c=[];l.body.traverse(u=>{u instanceof Oe&&u.material.name==="graphite"&&(u.material=u.material.clone(),c.push(u.material))});const h=l.wheels.map(u=>{const f=new Oe(new Jn(.283,.024,6,40),new St({color:12948306,metalness:.76,roughness:.24,envMap:n}));return f.rotation.y=Math.PI/2,f.position.x=Math.sign(u.position.x)*.174,u.add(f),f});return(u,f,d,_,M,p={paint:"#40494e",gold:!1,rack:!1,carrier:!1})=>{if(u===1){for(const y of c)y.color.set(p.paint).lerp(new Re(6705465),f.mudLevel*.42);for(const y of h)y.visible=p.gold;l.body.getObjectByName("rack").visible=p.rack||p.carrier,l.body.getObjectByName("carrier").visible=p.carrier}const g=f.job===3?713:2430;o.root.visible=(f.job===3||f.job===4)&&Math.abs(d-g)<100,o.root.visible&&(o.root.position.set((f.job===3?dt:he)(g)+5.3,Ze(g)+(f.stage?.21:f.job===3?-.16:.03),-g),o.root.rotation.z=f.stage?.105:-.047,o.wheels[0].scale.y=f.job===4?.58:1);const x=s[u]||e;for(const y of s)y.root.visible=y===x;for(const y of t)y.parent!==x.root&&x.root.add(y,y.target);return a.forEach(({other:y,tires:b},T)=>{const E=T%2?1:-1,m=E*_*10+T*76+46,v=m+Math.round((d-m)/760)*760;if(y.visible=v>-16&&v<Ft&&Math.abs(d-v)<(M?85:165),!y.visible)return;const S=-E*2.15;let w=S;for(const[R,P]of[[f.x,f.d],...f.mode==="walk"?[[f.px,f.pd]]:[]]){const N=R-he(P)-S;if(Math.abs(N)<2.55){const I=Yt((28-Math.abs(v-P))/21,0,1);w+=(N>0?-1:1)*(2.55-Math.abs(N))*I*I*(3-2*I)}}y.position.set(he(v)+w,Ze(v)+.06,-v),y.rotation.set(E*Math.atan(Ze(v+.5)-Ze(v-.5)),(E<0?Math.PI:0)-Math.atan(he(v+.5)-he(v-.5)),0,"YXZ");for(const R of b)R.rotation.x=-_*10/R.userData.radius}),x}}let Qf,ed=-1,V0,W0,zi=0,X0,q0;const __=new r6;let ec="",Y0,Qc,Wt,Pr=!1;const Ln=[["Pial · Guesthouse",-7,2],["Nazma Parvin · Fuel & supplies",7,8],["Anila · Tea house",-7,389],["Viewpoint bench",-9,398],["Najmush Sakib · Post runner",7,395],["Rana Shanto · Jaintapur Bazar",-7,1120],["Afran Sheikh Sujan · Workshop",7,1126],["Jaflong bench",-9,1470],["Bichanakandi Camp",-7,1770]].map(([i,e,t])=>({label:String(i),x:he(+t)+Number(e),d:+t}));Ln.push(...Wh);const Kh=[],Vn=new cn(33,2,.08,570),Tt=new Zd,Et=new cn(61,1,.06,570),Cn=new Bh(16769184,2.25),Lo=new d0(16774883,8491117,1.45),_a=new Eh(13098964,.008),tc=new mt,So=new mt,gi=new mt,td=[],nd=[],eh=[],K0=[];let Zt,va,xa,th="",id=4221;const Mn=()=>(id=id*16807%2147483647)/2147483647,ni=7750952,J0=1976360,nh=16770222,v_=13912867,x_=15296544,Gi=new Pt,Io=new Ih(1);new Ct(1,1,1,12);const M_=new ts(1,1,8),nc=new Map;function Xo(i,e,t,n,s,r,a,o,l){nc.has(t)||nc.set(t,new St({color:t,roughness:.8}));const c=new Oe(e,nc.get(t));return c.position.set(n,s,r),c.scale.set(a,o,l),i.add(c),c.castShadow=c.receiveShadow=!0,c}function Vt(i,e,t,n,s,r,a,o){return Xo(i,Gi,e,t,n,s,r,a,o)}function hr(i,e,t,n,s,r,a,o="#194339"){const l=document.createElement("canvas");l.width=512,l.height=128;const c=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,512,128),c.strokeStyle=c.fillStyle="#fff1c6",c.lineWidth=5,c.strokeRect(6,6,500,116),c.textAlign="center",c.font="bold 52px sans-serif",c.fillText(e,256,83,477);const h=new Oa(l);h.colorSpace=Gt;const u=new Oe(new En(r,a),new Dt({map:h,side:mn}));return u.position.set(t,n,s),i.add(u),u}let Z0;async function y_(){Tt.add(tc),P6(tc,So,td,nd,eh,K0,Wt.env,Qc,Wt.canopy.map),hr(So,"MM   042",.47,.827,2.344,.59,.158,"#c98017"),hr(So,"T A M A R",-.087,2.021,2.32,.67,.113,"#142124"),Z0=await g_(Tt,{root:tc,body:So,wheels:td,brakes:nd},eh,Wt.env)}function or(i,e,t,n,s,r,a,o=!1){const l=[],c=[],h=[],u=[],f=a===5264469,d=a===15392185,_=o?Da.some(g=>g>=i-122&&g<=e+122)?320:70:f?20:1;for(let g=i;g<=e;g+=2)for(let x=0;x<=_;x++){const y=t(g)+n+(s-n)*x/_;c.push(y,(o?wn(y,g):Ze(g))+r,-g);const b=n+(s-n)*x/_,T=o?6:f||d?4.6:3.4;l.push(b/T,g/T);const E=Math.pow(Math.sin(b*1.37),6),m=new Re(o||f?16777215:d?16774351:a===7488813?9136471:13680550);if(m.multiplyScalar(f?.89-.18*E+.045*Math.sin(g*.68)+.056*Mn():o?.7+Mn()*.48:.91+Mn()*.09),u.push(m.r,m.g,m.b),g===i||!x)continue;const v=c.length/3-1;h.push(v-_-2,v-_-1,v,v,v-1,v-_-2)}const M=new Mt;M.setAttribute("position",new We(c,3)),M.setAttribute("color",new We(u,3)),M.setAttribute("uv",new We(l,2)),M.setIndex(h),M.computeVertexNormals();const p=new Oe(M,o?Wt.grass:f?Wt.asphalt:d?Wt.stripe:t===dt?Wt.earth:Wt.verge);Tt.add(p),p.receiveShadow=!0,Kh.push({start:i,end:e,parts:[p]})}function S_(){for(let e=-200;e<Ft+200;e+=200){if(or(e,e+200,()=>45,-210,210,-.15,7574594,!0),e>Ft)continue;const t=Math.max(ji-4,e),n=Math.min(Ft+4,e+200);or(t,n,he,-5.35,5.35,.01,12098675),or(t,n,he,-4.6,4.6,.04,5264469);for(const s of[-4.2,4.2])or(t,n,he,s,s+.1,.06,15392185)}for(const[e,t,n]of[[510,660,9598555],[660,896,7488813],[896,1020,9598555],...Na.slice(1).map(([s,r])=>[s,r,9598555])])or(e,t,dt,-4,4,.025,n);for(const e of At.filter(t=>t!==660))or(e-14,e+18,he,-11,11,0,12821369);W0=C6(Tt,Wt.verge,ye.quality==="Low");for(let e=-100;e<Ft+100;e+=100){let t=function(a,o,l,c,h,u,f,d,_=0,M=0){if(!s.has(a)){const g=new Rh(a,a===Io?Wt.stone:new St,e>=3600&&e<4e3?650:350);g.count=0,g.castShadow=g.receiveShadow=!0,Tt.add(g),s.set(a,g)}const p=s.get(a);r.position.set(l,c,-h),r.scale.set(u,f,d),r.rotation.set(0,_,M),r.updateMatrix(),p.setMatrixAt(p.count,r.matrix),p.setColorAt(p.count++,new Re(o))};const n=Tt.children.length,s=new Map,r=new Ot;if(c6(Tt,e,Wt,Mn),e>=3600&&e<4e3)for(let a=e;a<e+100;a+=2)for(let o=0;o<4;o++){const l=he(a)-12-o*8;t(Gi,[11843145,9940791,13415244,9282617][(o+Math.floor(a/36))%4],l,Ze(a)-.09,a,8.2,.65,2.05),t(Gi,7365159,l+3.91,Ze(a),a,.31,.74,2.12)}for(let a=e;a<e+100;a+=4){if(!(a>16&&a<87||a>245&&a<366||a>1380&&a<1450))continue;const o=he(a)-5.74,l=Ze(a);t(Gi,6244665,o,l+.49,a,.122,1.13,.13);const c=he(a+4)-he(a),h=Ze(a+4)-l;for(const u of[.45,.89])t(Gi,9005131,o+c*.5,l+h*.5+u,a+2,.082,.139,Math.hypot(c,4)+.1,-Math.atan2(c,4))}for(let a=e;a<e+100;a+=2){const o=he(a),l=Ze(a),c=Math.atan(he(a+1)-o);a>=ji&&a<=Ft&&a%10===0&&t(Gi,16767875,o,l+.075,a,.13,.02,3,-c);for(const h of[-1,1])if(a%14===0&&(!Zo(a)||h===1)&&At.every(u=>Math.abs(a-u)>18)&&(t(Gi,nh,o+h*5.2,l+.4,a,.17,1,.17),t(Gi,J0,o+h*5.2,l+.72,a,.18,.22,.18)),a>535&&a<1e3&&Math.abs(o-dt(a))>10&&(t(Gi,5847849,dt(a)+h*1,l+.047,a,.58,.02,2.2,dt(a)-dt(a+1)),Mn()<.22&&t(Io,10458496,dt(a)+h*3,l,a,.38,.29,.52)),Mn()<.61&&At.every(u=>Math.abs(u-a)>15)){const u=o+h*(6.2+Mn()*4);t(Io,16777215,u,l-.21,a,.6+Mn(),.32+Mn()*.66,.69+Mn(),Mn()*3)}}Kh.push({start:e,end:e+100,parts:Tt.children.slice(n)})}const i=new Ws(1,22,15);for(let e=0;e<(Ft+200)/33;e++){const t=(e%2?1:-1)*(125+Mn()*75);e*33>6100&&t<0||Xo(Tt,i,3763810,Math.sign(t)*(Math.abs(t)+50),-58,-e*33,75,80+Mn()*28,112)}}function b_(){for(const[i,{x:e,d:t,label:n}]of Ln.slice(0,9).entries()){const s=Ze(t),r=Math.sign(e-he(t)),a=new mt;if(a.position.set(e,s,-t),Tt.add(a),i===3||i===7||i===8){for(const o of[-.9,.9])Vt(a,ni,0,.24,o,.47,.55,.14);for(const o of[-.24,0,.24])Vt(a,10774578,o,.57,0,.21,.1,2.38);if(Vt(a,ni,.32,.92,0,.08,.48,2.38),yn.push([e,t,.38,1.2]),i===8){Tt.add(gi),gi.position.set(e-2,s,-t-4);for(const l of[-.24,.24])Vt(gi,ni,2.6,.25,l,.62,.54,.08);Vt(gi,10705705,2.6,.55,0,.72,.11,.7),Vt(gi,10705705,2.9,.89,0,.11,.72,.7),Xo(gi,M_,16750133,0,1,0,2.3,2.3,2.3),Vt(gi,J0,0,.54,1.42,.83,1,.28);const o=new Fh(16750390,12,7);o.position.set(1,1,2),gi.add(o),Vt(gi,16764534,1,.53,2,.3,.6,.3)}}else{const o=[14653786,10832940,6395787,0,10768946,15316834,6855064][i],l=Vt(a,o,r*5,1.63,0,4,3.7,7);l.material=new St({map:Wt.planks,color:16766631});for(const c of[-1,1]){Vt(a,ni,r*5,1.8,c*3.52,3.98,.19,.09),Vt(a,ni,r*5,.35,c*3.52,3.98,.19,.09);for(const h of[-1,1])Vt(a,ni,r*5+h*1.9,1.65,c*3.52,.14,3.42,.13)}yn.push([e+r*5,t,2,3.5]);for(const c of[-1,1]){Vt(a,3231050,r*2.97,1.74,c*2,.12,1.5,1.56);for(const u of[-.7,0,.7])Vt(a,nh,r*2.89,1.74,2*c+u,.1,1.6,.07);Vt(a,ni,r*1.6,1.6,c*3,.16,3.7,.16);const h=Vt(a,i%2?10700071:3429201,r*4,3.82,c*2,6.5,.18,4.65);h.material=h.material.clone(),h.material.map=Wt.iron,h.material.metalness=.3,h.rotation.x=c*.34}Vt(a,ni,r*2.91,1.14,0,.2,2.45,1.35),Vt(a,ni,r*1.24,.49,0,.8,.92,4),yn.push([e+r*1.24,t,.42,2]);for(let c=0;c<11;c++)Vt(a,c%2?nh:v_,r*.88,2.94,c*.58-2.9,1.64,.13,.59).rotation.z=r*.24;hr(a,n.split(" · ")[1],r*.91,2.38,0,4,.92).rotation.y=-r*Math.PI/2;for(let c=0;c<15;c++)Xo(a,Io,c%3?x_:9546296,r*1.22,1,c*.25-1.7,.145,.16,.15);yn.push([e,t,.34,.32])}hr(a,n.split(" · ")[0],0,2.11,.6,n.split(" · ")[0].length>9?2.1:1.15,.29,"#133b32")}for(const[i,e]of At.entries()){const t=he(e-21)+5.8;Vt(Tt,ni,t,Ze(e-21)+1,21-e,.13,2.7,.13),hr(Tt,oi[i],t,Ze(e-21)+2.27,21-e,4,.89)}hr(Tt,"↖ RIDGE  •  MUD     |     PAVED ↗",he(526)+.5,Ze(526)+4,-526,9,1.4);for(const i of[-1,1])Vt(Tt,ni,he(526)+i*5,Ze(526)+2,-526,.17,4.8,.17)}const sd=new F,ic=new F;async function w_(){if(Zt||Pr)return Xf();const i=document.createElement("canvas"),e=location.search.includes("lite")?null:i.getContext("webgl2",{antialias:ye.quality!=="Low",preserveDrawingBuffer:!0}),t=e==null?void 0:e.getExtension("WEBGL_debug_renderer_info"),n=t&&/swiftshader|llvmpipe/i.test(e==null?void 0:e.getParameter(t.UNMASKED_RENDERER_WEBGL));if(!e||n&&!location.search.includes("3d")){Pr=!0,document.querySelector("#world").replaceChildren(Us),Ln.slice(0,9).forEach(({x:r,d:a},o)=>{const l=Math.sign(r-he(a));[3,7,8].includes(o)?yn.push([r,a,.38,1.2]):yn.push([r+l*5,a,2,3.5],[r+l*1.24,a,.42,2],[r,a,.34,.32])});return}Zt=new Q5({canvas:i,context:e,antialias:ye.quality!=="Low",preserveDrawingBuffer:!0}),document.querySelector("#world").append(Zt.domElement),await document.fonts.load("700 20px Sylhet","সিলেট").catch(()=>{}),Wt=o6(),Y0=h6(Tt,Et),Qc=vn("./dawn.webp"),Zt.shadowMap.type=oa,Tt.add(Cn,Cn.target,Lo),Tt.fog=_a,Cn.castShadow=!0,Cn.shadow.mapSize.setScalar(ye.quality==="High"?2048:1536),Cn.shadow.bias=-24e-5,Cn.shadow.radius=2,Cn.shadow.normalBias=.04,Object.assign(Cn.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:.5,far:145}),va=new Oe(new Ws(470,48,24),new Ci({side:_n,uniforms:{horizon:{value:_a.color},upper:{value:new Re(16777215)},skyMap:{value:Qc}},vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D skyMap;uniform vec3 horizon,upper;void main(){

 vec3 n=normalize(p);
 float u=atan(n.x,-n.z)/3.14159265+.567;
 vec2 st=vec2(1.-abs(mod(u,2.)-1.),clamp(.119+asin(n.y)*.83,.008,.99));
 vec3 c=texture2D(skyMap,st).rgb*upper;
 c=mix(horizon,c,smoothstep(-.06,.112,n.y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})),Tt.add(va);const s=Array.from({length:3600},()=>Mn()*36-18);xa=new t0(new Mt().setAttribute("position",new We(s,3)),new Lh({color:14939391,size:.075,transparent:!0,opacity:.7})),Tt.add(xa),S_(),b_(),V0=E6(Tt),q0=g6(Tt,Ln),X0=t6(Tt,Wt.stone.map),await Promise.all([y_(),Xf()])}const rd=new Re;let ad="",od=0,$0=1;function ld(i){$0=i,th=""}function j0(i,e,t,n,s,r=!1,a=1/60,o=!1,l=""){if(Pr)return L6(i,Ln,e,t,s,o);zi+=a,q0(i,a,zi);const c=i.mode==="drive"?i.d:i.pd;V0(i,c,zi),X0(c,i.time,zi,i);const h=ye.quality==="Low"?145:ye.quality==="Medium"?260:405;for(const{start:D,end:W,parts:te}of Kh)for(const ne of te){const fe=ne instanceof Oe&&ne.material===Wt.understory?ye.quality==="Low"?55:120:h;ne.visible=D<c+fe&&W>c-fe}const u=ye.quality,f=[innerWidth,innerHeight,u].join();th!==f&&(th=f,Et.aspect=innerWidth/innerHeight,Et.fov=Et.aspect<1?62:54,Et.updateProjectionMatrix(),Zt.setPixelRatio($0*Math.min(devicePixelRatio,u==="High"?1.7:u==="Low"?.7:1)),Zt.setSize(innerWidth,innerHeight),Zt.shadowMap.enabled=u!=="Low");const d=i.mode==="drive"&&e===2&&ye.vehicle===1,_=d?Et.aspect<1?90:72:o?23:Et.aspect<1?62:54;Et.fov!==_&&(Et.fov=_,Et.updateProjectionMatrix());const M=Nn(i),p=$o(i.time),g=p<.45,x=u+M+Math.floor(i.time*2);if(ad!==x){ad=x;const D=Math.min(1,4*p*(1-p)),W=(te,ne,fe,Z)=>{te.set(ne).lerp(rd.set(fe),p),M||te.lerp(rd.set(Z),D*.73)};W(_a.color,M?2503753:3688035,M?8492697:16768945,16756081),W(Wt.canopy.color,3951978,M?11781057:16777215,16760202),Wt.understory.color.copy(Wt.canopy.color),_a.density=(M?.017:u==="Low"?.013:.007)+Md(i)*.022,W(va.material.uniforms.upper.value,1385275,M?6654112:16775666,16745550),Wt.asphalt.roughness=M?.37:.76,Wt.asphalt.envMapIntensity=M?.91:.37,W(Cn.color,10008051,16765338,16748870),Cn.intensity=.12+p*(M?.37:3.24),Lo.color.set(13229822),Lo.groundColor.set(7956563),Lo.intensity=.46+p*.97}W0(c,i.time,zi,_a.color,i),xa.visible=M,gi.visible=i.tent,Cn.target.position.set(i.mode==="drive"?i.x:i.px,Ze(c),-c),Cn.position.copy(Cn.target.position).add(sd.set(42*Math.cos((i.time-360)*Math.PI/720),17+p*21,-45));const y=i.a,b=Math.sin(y),T=Math.cos(y),E=Ze(i.d)+.07,{root:m,body:v,wheels:S,brakes:w}=Z0(ye.vehicle,i,c,zi,ye.quality==="Low",ye);m.position.set(i.x,E,-i.d),m.rotation.y=-y;const R=Math.atan((Ze(i.d+1)-Ze(i.d-1))/2),P=Math.abs(i.x-he(i.d))>4.6&&!ye.motion?Math.sin(i.distance*1.15)*(ye.vehicle===1?.011:.017):0,N=r||ye.motion?1:-Math.expm1(-a*10);v.position.y+=(P-v.position.y)*N,v.rotation.x+=(R*T+(s&&i.v>1?-.035:0)-v.rotation.x)*N,v.rotation.z+=(-b*R+i.steer*i.v*.001-v.rotation.z)*N,S.forEach((D,W)=>{const te=i.d-b*D.position.x-T*D.position.z;D.position.y=Ze(te)+(D.userData.radius??.457)+.06-E+P*(W%2?1:-1),D.rotation.order="YXZ",D.rotation.y=D.position.z>0?0:-i.steer*.42,D.rotation.x-=i.v*a/(D.userData.radius??.46)}),w.forEach(D=>D.material.emissive.set(s?16721920:10356736)),eh.forEach(D=>D.intensity=i.lights||g?180:0),K0.forEach(D=>(D.visible=e!==1,D.rotation.z=M?.85+.8*Math.sin(od*.13):0));const I=i.mode==="drive",k=(I?i.a:i.pa)+t+(I&&e===0&&!ye.motion?.285*Math.max(0,1-i.distance/26)**2:0),H=Math.sin(k),z=-Math.cos(k);v.visible=!I||e===0||e===1&&Math.abs(t)<.65,S.forEach(D=>D.visible=v.visible);const $=i.mode+(I?e:"");if(!I||e===0){const D=i.mode==="sit"?[Ln[3],Ln[7],Ln[8]].find(ne=>Math.hypot(ne.x-i.px,ne.d-i.pd)<4):void 0,W=D?{...i,px:D.x,pd:D.d}:i,te=__.update(W,k,n,i.mode==="boat"?9.4:I?8.3+Math.max(0,1-Et.aspect)*5:4.1,a,r||ec!==$||ye.motion);Et.position.set(te.x,te.y,-te.d),i.mode==="boat"&&Math.abs(i.pd-3350)<80&&(Et.position.y=Math.min(Et.position.y,7.94)),i.mode==="boat"&&Math.abs(te.d-22)<4&&(Et.position.y=Math.min(Et.position.y,2.6)),ic.set(I?i.x:W.px,te.aimY+(I?.88:0),I?-i.d:-W.pd)}else{const D=e===1?1.31:.36;Et.position.set(i.x+b*D,E+(e===1?1.798+R*T*D:1.89),-i.d-T*D),ic.copy(Et.position).add(sd.set(H,n-.06+R*T,z))}if(d){const{eye:D,mirror:W}=Qf??(Qf=w6());D.fov=_,D.aspect=Et.aspect,D.updateProjectionMatrix(),D.rotation.set(n-.19,-t,0,"YXZ");const te=(1-Math.cos(t))*.5;D.position.set(-.29*te,0,-.065*te),Et.position.set(.41,1.61+v.position.y,-.14).add(D.position).applyQuaternion(m.quaternion).add(m.position),Et.quaternion.copy(m.quaternion).multiply(v.quaternion).multiply(D.quaternion),(r||$!==ec||zi-ed>.09)&&(ed=zi,Vn.position.copy(m.position),Vn.position.y+=1.58,Vn.rotation.set(0,Math.PI-i.a,0),Vn.aspect=W.width/W.height,Vn.updateProjectionMatrix(),va.position.copy(Vn.position),Zt.setRenderTarget(W),Zt.render(Tt,Vn),Zt.setRenderTarget(null))}else Et.lookAt(ic);if(ec=$,va.position.copy(Et.position),xa.position.copy(Et.position),xa.position.y-=od++*.36%12,Y0(M,g),Zt.render(Tt,Et),d)Qf.draw(Zt,i,p,M,zi,ye.paint,l);else if(I&&e===2){Vn.position.copy(Et.position),Vn.rotation.set(0,Math.PI-i.a,0);const D=innerWidth,W=innerHeight;Vn.aspect=.22*D/(.089*W),Vn.updateProjectionMatrix(),Zt.setScissorTest(!0),Zt.setScissor(.39*D,.746*W,.22*D,.089*W),Zt.setViewport(.39*D,.746*W,.22*D,.089*W),Zt.render(Tt,Vn),Zt.setScissorTest(!1),Zt.setViewport(0,0,D,W)}}const ih=()=>Pr?Us:Zt.domElement,Q0=new Promise((i,e)=>{const t=indexedDB.open("mile-monsoon",1);t.onupgradeneeded=()=>t.result.createObjectStore("trips"),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)});async function sh(i=!1){const e=await Q0;for(const t of i?["backup"]:["current","backup"]){const n=await new Promise((s,r)=>{const a=e.transaction("trips").objectStore("trips").get(t);a.onsuccess=()=>s(a.result),a.onerror=r});if(n)try{return lh(n)}catch{}}}async function Ma(i){const e=JSON.stringify(i),t=await Q0;return new Promise((n,s)=>{const r=t.transaction("trips","readwrite"),a=r.objectStore("trips");if(r.oncomplete=()=>n(),r.onabort=()=>s(r.error),!i){a.clear();return}const o=a.get("current");o.onsuccess=()=>{if(o.result)try{lh(o.result),a.put(o.result,"backup")}catch{}a.put(e,"current")}})}const xr=()=>Si[ye.vehicle][1];let Wi=!1,rh,Mr=0,yr=0,Sr=!1,A,br=!1,xi=!1,ns=0,$t=0,pn=0,ra=0,ur=0,cd=0,vs=!1,E_=0;const In=new Set,ht=i=>A.flags.includes(i),ep=[["plan","Check the map with Pial"],["stock","Buy water from Nazma Parvin"],["tea","Sip tea at the viewpoint"],["parcel","Carry Najmush Sakib’s parcel to Rana Shanto"],["ridge","Park and get out at Jaintapur Bazar"],["charge","Charge at Afran Sheikh Sujan’s workshop"],["river","Sit for tea at Jaflong"],["bridge","Visit Keane Bridge by the Surma"],["leaves","Pick fresh tea at Malnicherra"],["piyain","Watch the boats at Jaflong"],["seven","Sip seven-layer tea"],["satkora","Taste satkora curry at the bazar"],["sleep","Pitch camp and sleep"],...Pi.map(i=>[i.flag,i.name+" · "+i.action])],T_=["Pial","Nazma Parvin","Anila","Viewpoint bench","Najmush Sakib","Rana Shanto","Afran Sheikh Sujan","Jaflong bench","Bichanakandi Camp",...Wh.map(i=>i.label.split(" · ")[0])],Pn=(i,e)=>Math.hypot(A.px-i,A.pd-e),Jh=()=>String(Math.floor(A.time/60)).padStart(2,"0")+":"+String(Math.floor(A.time%60)).padStart(2,"0"),qn=()=>A.mode==="drive"?A.d:A.pd,xs=()=>At.reduce((i,e,t)=>Math.abs(qn()-e)<Math.abs(qn()-At[i])?t:i,0);function Zh(){Ma(A).catch(()=>Ye("Local save failed · export before leaving"))}function pt(i){if(!ht(i)){A.flags.push(i);const e=ep.find(t=>t[0]===i);e&&Ye("Diary stamp · "+e[1])}}function $h(){let i=3.8,e=-1;return Ln.forEach((t,n)=>{const s=Pn(t.x,t.d);s<i&&(i=s,e=n)}),Pn(A.x,A.d)<Math.min(i,3.2)?-2:e}function fr(i,e){const t=Math.atan2(i-A.px,e-A.pd)-A.pa-$t;return"↑↗→↘↓↙←↖"[(Math.round(t*4/Math.PI)%8+8)%8]+" "+Math.ceil(Pn(i,e))+" m"}function A_(){if(A.mode==="boat"){if(ht("birdHunt")&&!ht("kingfisher")&&Math.abs(A.pd-3350)<80)return"Kingfisher "+fr(Xi.x,Xi.d);if(ht("islandHunt")&&!ht("islet")&&Math.abs(A.pd-2500)<80)return"White island "+fr(gn.x,gn.d)}if(Ua(A)&&Math.hypot(A.x-dt(770),A.d-770)<42)return"Fallen tree · Explore to clear";if(A.gps>=0&&A.mode==="drive")return ul();if(A.mode==="drive"&&Math.abs(A.d-At[xs()])<25&&xs()>5)return"Explore · "+oi[xs()];if(A.mode==="boat"){const e={0:"Surma",1470:"Piyain",2500:"Dhalai",3350:"Ratargul",5250:"Lalakhal",6350:"Hakaluki"}[Ei(A.pd)];if(Qo(A))return e+(Math.abs(A.boatSpeed)>.85?" · Stop to go ashore":" · At the bank");const t=yp(A);return e+" · Road bank "+fr(t.x,t.d)}if(A.mode==="walk"&&Qe(A.pd)){const e=Hs(A);if(uh(A))return"Blue boat · Board here";const t=$h();if(Pn(e.shore,e.d)<35&&(t<0||Ln[t].d===2500||Ln[t].d===3350))return"Blue boat "+fr(e.shore,e.d)}if(A.mode==="sit"&&A.camp&&Math.abs(A.pd-A.camp)<5&&A.px>he(A.camp))return"At camp · E to stand up";if(A.mode==="drive"&&!A.fuel)return"Out of fuel · Pause → Recover";if(ch(A))return"Road ends · Stop to turn around";if(A.mode==="drive"&&(A.d>=1785||Math.cos(A.a)<0)){const e=Math.cos(A.a)>0,t=e?At.findIndex(s=>s>=A.d-14):At.reduce((s,r,a)=>r<=A.d+14?a:s,-1);if(t<0)return"Turning point ahead";const n=Math.abs(A.d-At[t]);return oi[t]+" · "+(n<=14?e?"Park left":"Park right":Math.round(n)+" m")}if(A.condition<40)return"Condition low · Visit Afran Sheikh Sujan";if(A.free&&A.mode==="drive")return A.d>1745?"Next · Bholaganj Sada Pathor":"Free Drive · Explore Sylhet";if(A.mode==="walk"){const e=Ln.reduce((t,n)=>Pn(t.x,t.d)<Pn(n.x,n.d)?t:n);return Pn(e.x,e.d)<24?e.label+" · "+Math.round(Pn(e.x,e.d))+" m":xr()+" · "+Math.round(Pn(A.x,A.d))+" m"}if(A.mode==="sit")return"Enjoy the view";if(A.d<30&&!ht("plan"))return"Park & exit · Visit Pial on the left";if(A.d>25&&A.d<365&&!ht("leaves"))return"Malnicherra Tea · "+Math.round(390-A.d)+" m";if(A.d>475&&A.d<665)return"Left · Hill track   /   Right · Paved";if(A.d>660&&A.d<1e3)return"Jaintapur Bazar ahead · L for low range";if(A.d>1750)return ht("sleep")?"Next · Bholaganj Sada Pathor":"Camp on the left · Exit to set up";const i=[1,3,4,5].find(e=>At[e]+14>=A.d)??5;return oi[i]+" · "+(At[i]>A.d+12?Math.round(At[i]-A.d)+" m":i===3&&A.parcel==="active"?"Deliver to Rana Shanto":"Park & explore")}function jh(i){const e=document.createElement("div");return e.className="portrait",e.style.backgroundPosition=i%4*100/3+"% "+Math.floor(i/4)*100+"%",e}function qo(){ai.innerHTML='<div class="nav"></div><div class="cluster" id="buttons"></div><div class="meters"></div><div id="cockpit"></div><div class="touch" id="left" style="left:2vw"></div><div class="touch" id="right" style="right:2vw"></div>',A.mode!=="drive"&&ai.querySelector(".meters").before(jh(ht("blazer")?7:6));const i=(t,n,s)=>{const r=se(yi(t),s,"round",st("buttons"));r.title=n,r.setAttribute("aria-label",n)};i("Compass","Explore",ws),i("Map","Map",Br),i("BookOpen","Diary",Ia),i("Backpack","Inventory",Er),A.mode==="drive"?i("Camera","Camera",np):i("Camera","Take photo",Lr),i("Pause","Pause",wr);const e=se("",tp,"prompt",ai);if(e.id="prompt",A.mode==="walk"){const t=se("<span></span>",()=>{},"stick",st("left"));t.setAttribute("aria-label","Walk");const n=r=>{if(!t.hasPointerCapture(r.pointerId))return;const a=t.getBoundingClientRect(),o=(r.clientX-a.x-a.width/2)/(a.width*.34),l=(r.clientY-a.y-a.height/2)/(a.height*.34),c=Math.max(1,Math.hypot(o,l));Mr=o/c,yr=-l/c,t.firstChild.style.transform="translate("+Mr*a.width*.34+"px,"+-yr*a.height*.34+"px)"};t.onpointerdown=r=>{t.setPointerCapture(r.pointerId),n(r)},t.onpointermove=n,t.onlostpointercapture=()=>{Mr=yr=0,t.firstChild.style.transform=""};const s=se("Run",()=>{Sr=!Sr,s.classList.toggle("held",Sr)},"",st("right"));se("↻",()=>{A.pa+=Math.PI},"",st("right")).title="Turn view around"}if(A.mode==="drive"||A.mode==="boat")for(const[t,n]of[["left","ChevronLeft"],["right","ChevronRight"],["back","ArrowDown"],["forward","ArrowUp"]]){const s=se(yi(n),()=>{},"",st(t==="left"||t==="right"?"left":"right"));s.setAttribute("aria-label",t),s.onpointerdown=r=>{s.setPointerCapture(r.pointerId),In.add(t),s.classList.add("held")},s.onlostpointercapture=()=>{In.delete(t),s.classList.remove("held")}}if(A.mode==="drive"||A.mode==="boat"){const t=se(A.mode==="boat"?"Stop":"P",()=>{},"",st("right"));t.title="Hold to brake",t.onpointerdown=n=>{vs=!1,t.setPointerCapture(n.pointerId),In.add("brake")},t.onlostpointercapture=()=>In.delete("brake"),A.mode==="drive"&&se(A.low?"4L":"4H",()=>{A.low=!A.low,qo()},"",st("left")),ye.auto&&A.mode==="drive"&&se(vs?"Stop":"Auto",()=>{vs=!vs,qo()},"",st("right"))}Qh()}function Qh(){const i=A.mode==="drive",e=Math.round((((i?A.a:A.pa)+$t)*180/Math.PI+3600)%360),t=["N","NE","E","SE","S","SW","W","NW","N"][Math.round(e/45)],n=Math.round(Math.abs(A.v)*3.6),s=k0(A.v,A.low);ai.querySelector(".nav").innerHTML="<small>Day "+A.day+" · "+Jh()+" &nbsp; "+t+" "+e+"° · "+(Nn(A)?"Rain":Md(A)>.35?"Fog":oi[xs()])+"</small><br>"+A_(),ai.querySelector(".meters").innerHTML=A.mode==="boat"?"<b>"+Math.round(Math.abs(A.boatSpeed)*3.6)+"</b><small>km/h · Boat<br>"+xr()+" · "+Math.round(Pn(A.x,A.d))+" m</small>":i?"<b>"+n+"</b><small>km/h · "+s+"<br>"+oh(A.x,A.d,Nn(A))+" · Fuel "+Math.ceil(A.fuel)+"%</small>":"<small>Cash "+A.money+" · "+Math.ceil(A.phone)+"% ☏</small>";const r=$h(),a=st("prompt");a.hidden=!1,a.style.display="flex";const o=A.mode==="boat"?Qo(A)?Math.abs(A.boatSpeed)>.85?"Slow down":"Go ashore":"":uh(A)?"Board boat":i?Math.abs(A.v)<.65?ch(A)?"Turn around":"Exit "+xr():"":A.mode==="sit"?"At the bench":r===-2?"Enter "+xr():r>=0?T_[r]:"";A.mode==="sit"&&A.camp&&Math.abs(A.pd-A.camp)<5&&A.px>he(A.camp)?a.textContent=ye.keys.interact.toUpperCase()+" · Stand up":o?a.textContent=ye.keys.interact.toUpperCase()+"  ·  "+o:a.style.display="none",st("cockpit").classList.toggle("wet",Nn(A));const l=i&&ns===2&&!Pr;if(ai.classList.toggle("inside",l),ai.classList.toggle("seat3d",Yi()),l&&!Yi()){Ap(st("cockpit"),A,ye.vehicle,s,ul());return}st("cockpit").firstChild&&st("cockpit").replaceChildren()}function R_(){xi=!0,In.clear(),Mr=yr=0,Sr=!1,vs=!1,kr(),Zh()}function Fe(){if(ye.vehicle===7&&!A.free&&!ht("cng")){hn("Buy a CNG?",A.money+" credits · Own the Sylhet CNG for this journey. All other vehicles are included. Free Drive includes every vehicle.",()=>{ye.vehicle=0,Ki(),Fe()}),se("Buy CNG · 1,200",()=>{if(!Xn(A,1200))return Ye("Not enough credits");pt("cng"),Fe()},"primary"),se("Use Tamar 4×4",()=>{ye.vehicle=0,Ki(),Fe()});return}pr.innerHTML="",(Math.abs(qn()-6350)>80||A.mode==="drive")&&(Wi=!1),ai.classList.toggle("binocular",Wi),xi=!1,ra=performance.now(),rh=R0(A),ur=0,In.clear(),Mr=yr=0,Sr=!1,qo(),Zh()}function hn(i,e="",t=Fe,n="River to Ridge"){R_(),Gs(i,t,e,n)}function wr(){hn("Paused","Ziaul Hasan Saikot · "+oi[xs()]+" · Day "+A.day+" · "+Jh());const i=document.createElement("div");i.className="row outfit",i.append(jh(ht("blazer")?7:6)),st("choices").append(i),se(ht("blazer")?"Wear mint T-shirt":"Wear pinstripe blazer",()=>{ht("blazer")?A.flags=A.flags.filter(e=>e!=="blazer"):pt("blazer"),wr()},"",i),se("Resume",Fe,"primary"),se("Explore & local requests",ws),se("Map & route",Br),se("Journey diary",Ia),se("Backpack & vehicle",Er),se("Recover "+xr()+" · "+(A.free||!A.fuel?"Free":Math.min(50,A.money)),()=>{_p(A),$t=pn=0,Fe()}),se("Settings",()=>Ko(wr)),se("Save & return to title",async()=>{br=!1,await Ma(A).catch(()=>Ye("Save failed")),Os()})}function Br(){hn(A.phone?"Route map":"Paper map",`Sylhet, Bangladesh · Fictional route
7.6 km · Surma Ghat to Lawachara · Estimated range `+(A.fuel/26).toFixed(1)+` km
Jaintapur Ridge splits at 510 m. The paved road bends east. The shorter western track turns muddy in rain. Dirt forks at 1.92, 2.78 and 5.58 km. Tap a stop to navigate.`);const i=document.createElement("div");i.className="sylhet",i.textContent=Vh.join("  •  "),st("choices").append(i);const e=document.createElement("canvas");e.id="map",e.width=760,e.height=820,st("choices").append(e);const t=e.getContext("2d"),n=l=>133+l*1.45,s=l=>778-l*(740/Ft);for(const l of[dt,he]){t.beginPath();for(let c=0;c<=Ft;c+=5)t.lineTo(n(l(c)),s(c));t.lineWidth=8,t.strokeStyle=l===he?"#305448":"#b0773d",t.stroke()}if(A.gps>=0){t.beginPath();for(let l=Math.min(qn(),A.gps);l<=Math.max(qn(),A.gps);l++)t.lineTo(n(A.job===3&&l>510&&l<1020?dt(l):he(l)),s(l));t.strokeStyle="#eb8424",t.lineWidth=9,t.stroke()}for(const[l,c]of Na){t.beginPath();for(let h=l;h<=c;h+=2)t.lineTo(n(dt(h)),s(h));t.strokeStyle="#ad7438",t.lineWidth=5,t.stroke()}At.forEach((l,c)=>{t.fillStyle="#203c34",t.beginPath(),t.arc(n(he(l)),s(l),10,0,7),t.fill(),t.font="bold 22px sans-serif",t.fillText((ht("visit"+c)?"✓ ":"")+oi[c]+"   "+l+" m",318,s(l)+7,423)}),t.fillStyle="#e45111",t.beginPath(),t.arc(n(A.mode==="drive"?A.x:A.px),s(qn()),14,0,7),t.fill();const r=l=>l.reduce((c,h)=>Math.abs(c-qn())<Math.abs(h-qn())?c:h),a=r(xd),o=r([1770,6350]);for(const[l,c,h]of[["F",a,"#006e62"],["C",o,"#a1551a"],["!",A.job<0?-1:A.stage?Ji[A.job].to:Ji[A.job].from,"#bc3225"],["◎",A.gps,"#b83228"]])c<0||(t.fillStyle=h,t.font="bold 28px sans-serif",t.fillText(l,l==="F"?15:l==="C"?44:l==="!"?75:n(he(c))-12,s(c)+9));e.onclick=l=>{const c=(778-(l.clientY-e.getBoundingClientRect().top)*820/e.clientHeight)*Ft/740;Fs(At.reduce((h,u)=>Math.abs(h-c)<Math.abs(u-c)?h:u))},se("F · Nearest fuel · "+a+" m",()=>Fs(a)),se("C · Nearest camp · "+o+" m",()=>Fs(o)),se("! · Local requests",Yo),A.gps>=0&&se("Clear GPS",()=>Fs(-1)),se("Back to the valley",Fe,"primary")}function Fs(i){A.gps=i,Fe(),Ye(i<0?"GPS off":"Route set · "+i+" m")}function ul(){const i=A.gps-qn();return A.gps<0?"":Math.abs(i)<15?"At marker · Explore":(i>0?"N ↑ ":"S ↓ ")+Math.round(Math.abs(i))+" m · "+(oi[At.indexOf(A.gps)]||"Waypoint")}function Yo(){if(hn("Local requests","Day "+A.day+" · "+A.money+` credits
Optional jobs refresh at midnight. Your accepted job travels with you.`,ws),A.job>=0){const i=Ji[A.job],e=A.stage?i.to:i.from,t=document.createElement("p");t.textContent=i.name+" · +"+i.reward+`
`+(A.job===3?"Western mud track":A.job===5?"Take the western fork at 1,920 m":oi[At.indexOf(e)]||"Main road")+" · "+e+" m",st("choices").append(t),se(A.stage?i.finish:i.action,()=>{const n=Tp(A);Fe(),Ye(n)},"primary"),se("Navigate to "+e+" m",()=>Fs(e)),se("Release job",()=>{A.job=-1,A.stage=0,A.gps=-1,Yo()})}else for(const i of yd(A)){const e=Ji[i],t=ht("paid"+A.day+"-"+i);se((t?"✓ ":"")+e.name+" · "+e.from+" m · +"+e.reward,()=>{Ep(A,i)&&Yo()}).disabled=t}se("Back to the valley",Fe)}function C_(){Fe(),ai.hidden=!0;const i=()=>{ai.hidden=!1,window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",i,!0)};window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",i,!0)}function aa(i){const e=Math.hypot(A.x-he(i),A.d-i)<24;if(hn(i===1770?"Bichanakandi camp":"Hakaluki camp",e?"The clearing is 10 m east of the road. Unpack the boot, set out a chair and cook on the stove.":"Bring your vehicle within 24 m of camp.",ws),!!e){if(A.mode==="drive"&&Math.abs(A.v)>.65){se("Stop before opening the boot",Fe);return}if(i===6350&&!ht("haorPermit")){se("Unlock lakeside camp · 250",()=>{if(!Xn(A,A.free?0:250))return Ye("Not enough credits");pt("haorPermit"),aa(i)});return}if(!A.camp){se("Open boot",()=>{A.camp=i,aa(i)},"primary");return}if(A.camp!==i){se("Locate your camp",()=>Fs(A.camp));return}for(const[t,n]of[["pitched","Pitch tent"],["chair","Unfold chair"],["stove","Set out stove"]])ht(t)||se(n+(t==="stove"&&!ht("boughtStove")&&!A.free?" · Buy for 120":""),()=>{if(t==="stove"&&!ht("boughtStove")){if(!Xn(A,A.free?0:120))return Ye("Not enough credits");pt("boughtStove")}pt(t),aa(i)});ht("stove")&&!ht("fire")&&se("Light stove",()=>{pt("fire"),aa(i)}),ht("fire")&&(se("Boil tea",()=>{A.water=100,pt("brew"),Fe(),Ye("Tea ready · Water restored")}),se("Cook khichuri · 35",()=>{if(!Xn(A,35))return Ye("Not enough credits");A.food=100,pt("khichuri"),Fe()})),ht("chair")&&A.mode!=="sit"&&se("Sit by the stove",()=>{A.px=he(i)+9.76,A.pd=i-2.68,A.mode="sit",A.pa=-Math.PI/2,$t=0,Fe()}),ht("pitched")&&se("Sleep until dawn",()=>{const t=Nn(A),n=()=>{A.time>=325&&A.day++,A.time=325,A.water=A.food=100,A.mode="walk",A.px=he(i)+7,A.pd=i,pt("sleep"),Fe()};if(!t||!ye.sound)return n();let s=!1;function r(){s||(s=!0,n())}hn("Rain on canvas","Resting until 05:25…",r),kr(void 0,1/60,!0,!1,.55),se("Wake now",r),window.setTimeout(()=>{var a,o;((o=(a=st("choices"))==null?void 0:a.querySelector("h2"))==null?void 0:o.textContent)==="Rain on canvas"&&r()},4800)}),se("Pack boot",()=>{A.camp=0,A.flags=A.flags.filter(t=>!["chair","pitched","stove","fire"].includes(t)),A.mode==="sit"&&(A.mode="walk"),Fe()}),se("Return to camp",Fe,"primary")}}function dr(){hn("Glovebox",xr()+" · "+Math.round(A.fuel)+"% fuel · "+Math.round(A.phone)+`% phone
`+A.money+" credits · "+(A.charging?"USB connected":"USB idle"),ws),se("GPS & stops",Br),se(A.charging?"Disconnect phone":"Plug phone into car",()=>{A.charging=!A.charging,dr()}),se("Headlights · "+(A.lights?"On":"Auto"),()=>{A.lights=!A.lights,dr()}),xd.some(i=>Math.hypot(he(i)-A.x,i-A.d)<19)&&se("Fill tank · "+(A.free?"Free":"220"),()=>{if(A.fuel===100)return Ye("Tank full");Xn(A,A.free?0:220)?(A.fuel=100,dr()):Ye("Not enough credits")}),A.mudLevel>0&&se("Wash vehicle · 30",()=>{Xn(A,30)?(A.mudLevel=0,dr()):Ye("Not enough credits")}),se("Backpack & supplies",Er),se("Close glovebox",Fe,"primary")}function ws(){const i=qn(),e=At[xs()],t=Math.abs(e-i)<33,n=A.mode==="boat";if(hn("Explore",oi[xs()]+" · "+Math.round(i)+" m · "+Jh()+`
`+(ul()||"Choose your own pace."),Fe,"Sylhet  /  Day "+A.day),se(A.job>=0?Ji[A.job].name+" · "+(A.stage?Ji[A.job].finish:Ji[A.job].action):"Local requests · 3 today",Yo,"primary"),A.mode==="drive"&&se("Glovebox & fuel",dr),t){const r=document.createElement("p");r.textContent={2500:"Walk onto the beach for a picnic, or row north to the stone island.",3350:"Board the blue boat and follow the bird call into the trees.",4300:"Walk into the estate to gather, roll and steep tea.",5250:"Visit the café 11 m east of the sign or row from 17:15 to 19:00.",6350:"Look west through binoculars on foot. Photograph sunrise between 05:00 and 06:30."}[e]||"",r.textContent&&st("choices").append(r)}A.mode==="sit"&&se("Stand up",()=>{A.mode="walk",Fe()}),!n&&t&&(e===1770||e===6350)&&se("Boot & camping",()=>aa(e)),!n&&Ua(A)&&Math.hypot(A.x-dt(770),A.d-770)<26&&se("Move fallen branch",()=>{pt("clear"+A.day),Fe()});const s=(r,a,o=()=>{})=>{ht(r)||se(a,()=>{o(),pt(r),A.notes.push("Day "+A.day+" · "+a),Fe(),Ye("Journal updated")})};if(n&&Math.abs(i-3350)<80&&(Pn(Xi.x,Xi.d)<8?s("kingfisher","Spot the kingfisher"):se("Find the hidden bird · "+fr(Xi.x,Xi.d),()=>{pt("birdHunt"),Fe()})),n&&Math.abs(i-2500)<80&&(Pn(gn.x,gn.d)<13?s("islet","Reach the white stone island"):se("Rocky island · "+fr(gn.x,gn.d),()=>{pt("islandHunt"),Fe()})),!n&&t&&e===2500&&A.mode==="walk"&&A.px<he(i)-8&&s("picnic","Picnic by the Dhalai",()=>{A.food=100}),t&&e===4300&&A.mode==="walk"&&(ht("harvest")?ht("rolled")?s("ownTea","Steep your own tea",()=>{A.water=100}):s("rolled","Roll and dry leaves"):s("harvest","Gather tea leaves")),Math.abs(i-5250)<80&&(n&&A.time>=1035&&A.time<=1140&&s("sunset","Sunset cruise on the Sari"),!n&&A.mode==="walk"&&Math.hypot(A.px-he(5250)-11,i-5250)<6&&se("River café · Lemon tea · 45",()=>{if(!Xn(A,45))return Ye("Not enough credits");pt("lemon"),A.water=100,Fe()})),Math.abs(i-6350)<80&&A.mode!=="drive"&&(se(Wi?"Lower binoculars":"Raise binoculars",()=>{Wi=!Wi,Fe()}),Wi&&A.time>300&&A.time<1120&&se("Identify the white birds",()=>{hn("Field guide","Look for long necks and white plumage above the nets.",ws),se("Little egret",()=>{pt("egret"),Wi=!1,Fe(),Ye("Little egret · Added to passport")}),se("Kingfisher",()=>Ye("Look for a larger white wader"))}),A.time>=300&&A.time<=390&&se("Photograph sunrise",Lr)),A.mode==="walk")for(const r of[570,2210,3870,7040])Pn(he(r)+12,r)<5&&s("lookout"+r,"Discover viewpoint · "+r+" m");se("Map & GPS",Br),se("Travel journal",Ia),se("Hide HUD · tap or press a key to restore",C_),se("Back to the valley",Fe)}function Ia(){hn("Travel journal","Day "+A.day+"   /   "+(A.distance/1e3).toFixed(2)+" km   /   "+A.flags.filter(r=>r.startsWith("visit")).length+" of "+At.length+" stamps",Fe,"Ziaul Hasan Saikot");const i=document.createElement("div");i.className="passport";for(const[r,a]of oi.entries()){const o=se("",()=>Fs(At[r]),"stamp",i);o.innerHTML="<small>"+(ht("visit"+r)?"✓ VISITED":"○ "+(At[r]/1e3).toFixed(2)+" KM")+"</small><strong>"+a+'</strong><span class="sylhet">'+Vh[r]+"</span>",o.classList.toggle("visited",ht("visit"+r)),o.style.backgroundPosition="center,"+r*19%100+"% "+(15+r*7%80)+"%"}st("choices").append(i);const e=document.createElement("p"),t=[["seven","Seven-layer tea"],["satkora","Satkora curry"],["khichuri","Khichuri"],["lemon","Lemon tea"],["ownTea","Estate tea"]];e.textContent="Tastes of Sylhet · "+(t.filter(([r])=>ht(r)).map(([,r])=>r).join(" • ")||"Try the local tea")+`
`+A.flags.filter(r=>r.startsWith("paid")).length+" requests · "+A.flags.filter(r=>r.startsWith("track")).length+" tracks · "+A.flags.filter(r=>r.startsWith("lookout")).length+" viewpoints"+(ht("egret")?" · Little egret":"")+(ht("sunrise")?" · Dawn at the haor":""),st("choices").append(e);const n=document.createElement("div");n.className="album";for(const r of A.photos){const a=document.createElement("img");a.src=r,a.alt="Trip photo",n.append(a)}st("choices").append(n);const s=document.createElement("p");if(s.textContent=A.notes.slice(-16).reverse().join(`
`),st("choices").append(s),se("Optional stamps & past entries",()=>hn("Field notes",ep.map(([r,a])=>(ht(r)?"✓ ":"○ ")+a).join(`
`)+`
`+A.notes.join(`
`),Ia)),A.phone>=1){const r=document.createElement("textarea");r.placeholder="Write a memory…",r.maxLength=250,st("choices").append(r),se("Add entry",()=>{r.value.trim()&&(A.notes.push("Day "+A.day+" · "+r.value.trim()),A.phone--,Ia())},"primary")}se("Take a photo",Lr)}function Lr(){if(A.phone<2)return Ye("Charge your phone first");A.phone-=2,pt("photo"),Math.abs(qn()-6350)<80&&A.time>=300&&A.time<=390&&pt("sunrise");const i=document.createElement("canvas");i.width=320,i.height=180,i.getContext("2d").drawImage(ih(),0,0,320,180),A.photos=[i.toDataURL("image/jpeg",.76),...A.photos].slice(0,12),op(ih().toDataURL("image/jpeg",.92),"valley-"+Date.now()+".jpg"),Fe(),Ye("Photo captured")}function Er(){hn("Backpack",A.bag.length+"/8 slots · "+A.money+` credits
Food `+Math.ceil(A.food)+"% · Water "+Math.ceil(A.water)+"% · Phone "+Math.ceil(A.phone)+`%
Fuel `+Math.ceil(A.fuel)+"% · Condition "+A.condition+"%"),A.bag.forEach((i,e)=>se(i==="Fresh leaves"?"Fresh leaves · for Anila":i==="Parcel"?"Parcel · for Rana Shanto":"Use "+i,()=>{i==="Parcel"||i==="Fresh leaves"||(i==="Seven-layer tea"&&pt("seven"),i==="Satkora curry"&&pt("satkora"),A.bag.splice(e,1),i==="Snack"||i==="Meal"||i==="Satkora curry"?A.food=Math.min(100,A.food+48):A.water=Math.min(100,A.water+44),Er())})),A.mode==="drive"&&(se(A.charging?"Disconnect phone":"Plug phone into car",()=>{A.charging=!A.charging,Er()}),se("Headlights · "+(A.lights?"On":"Off"),()=>{A.lights=!A.lights,Er()})),se("Done",Fe,"primary")}function ah(i){if(i>=9){const r=Wh[i-9];hn(r.label.split(" · ")[0],r.story,Fe,"Sylhet · Bangladesh");const a=document.createElement("div");a.className="sylhet",a.textContent=r.label.split(" · ")[1],st("choices").querySelector("h2").after(a),r.d>1770&&(pt("visit"+At.indexOf(r.d)),A.free||se("Fuel · 220",()=>{if(A.fuel>=100)return Ye("Tank full");if(!Xn(A,220))return Ye("Not enough credits");A.fuel=100,Fe(),Ye("Tank full")})),ht(r.flag)||se(r.action,()=>{if(r.flag==="leaves"&&!Xn(A,0,"Fresh leaves"))return Ye("Free one slot first");A.notes.push(r.label+" — "+r.story.split(".")[0]+"."),pt(r.flag),Fe()},"primary"),se("Local activities",ws),se("Take photo",Lr),se("Leave",Fe);return}const e=[0,0,1,1,1,3,3,4,5][i];pt("visit"+e),e===3&&pt("ridge");const t=["Welcome to Sylhet! Follow the Surma north past my shop to see Keane Bridge and Ali Amjad’s clock. Malnicherra is the first tea stop.","Water for the climb? Take a snack too. My brother runs the workshop up at the market.","Try seven-layer tea, a specialty of the Sylhet region. You can also pick a bud and two leaves near the garden sign past the bench. Bring them to me for a free brew.","Sit for a moment and watch the mist roll through the tea.",A.parcel==="delivered"?"Rana Shanto sent his thanks!":A.parcel==="active"?"Rana Shanto has a yellow stall on the left at Jaintapur Bazar.":"Would you take this packet of tea to Rana Shanto at Jaintapur Bazar? He’ll pay you 350.",A.parcel==="delivered"?"The tea smells like home. Stay for lunch?":"Try the local beef curry with satkora. The citrus rind gives it a sharp, fragrant bite.","Leave your phone at the outlet. I’ll take a look at the suspension.","Welcome to Jaflong. Follow the stones south to the Piyain sign, or brew tea and watch the boats from here.",A.tent?"The lantern is lit. Rest as long as you like.":"A level clearing above the river. Your kit includes a tent and a chair."];hn(Ln[i].label,(A.time>1e3&&![3,7,8].includes(i)?"Evening, traveller! ":"")+t[i],Fe,A.money+" credits · "+A.bag.length+"/8 slots"),Yc[i]>=0&&st("choices").querySelector("h2").before(jh(Yc[i]));const n=(r,a)=>se(r,a,"primary");function s(r,a){se(r+" · "+a,()=>{if(r==="Fuel"&&A.fuel>=100)return Ye("Tank full");if(!Xn(A,a,r==="Fuel"?void 0:r))return Ye("Check your balance and free slots");r==="Fuel"&&(A.fuel=100),r==="Water"&&pt("stock"),Fe(),Ye(r+" purchased · "+A.money+" left")})}if(i===0&&n("Plan the route",()=>{pt("plan"),Br()}),(i===1||i===5)&&(i===5&&s("Satkora curry",145),s("Water",30),s(i===1?"Snack":"Meal",i===1?55:115),s("Fuel",220)),i===2&&(A.bag.includes("Fresh leaves")&&n("Brew fresh leaves · Free",()=>{A.bag[A.bag.indexOf("Fresh leaves")]="Tea",Fe(),Ye("Tea brewed · Find the viewpoint bench")}),s("Seven-layer tea",80),s("Tea",40),s("Coffee",65),se("Ask about the ridge",()=>hn("Anila","The old bridge is closed. Keep right at the split for pavement, or follow the gravel straight ahead. Low range helps on wet clay.",()=>ah(2)))),i===4&&A.parcel==="open"&&(n("Accept parcel",()=>{if(!Xn(A,0,"Parcel"))return Ye("Free one slot first");A.parcel="active",Fe()}),se("Decline",()=>{A.parcel="declined",Fe()})),i===5&&A.parcel==="active"&&n("Deliver parcel · +350",()=>{mp(A)&&pt("parcel"),ah(5)}),i===6&&(n("Charge phone · Free",()=>{A.phone=100,pt("charge"),Fe()}),se("Repair · 160",()=>{if(A.condition===100)return Ye("Already in good condition");if(!Xn(A,160))return Ye("Not enough credits");A.condition=100,Fe()})),[3,7,8].includes(i)&&(i===8&&(A.free||s("Fuel",220),n(A.tent?"Pack up":"Set up camp",()=>{A.tent=!A.tent,Fe()}),A.tent&&n("Sleep until morning",()=>{A.time>=405&&A.day++,A.time=405,A.food=A.water=100,A.mode="walk",pt("sleep"),Fe(),Ye("Day "+A.day+" · Saved at Bichanakandi Camp")})),i!==8||A.tent))if(A.mode!=="sit")se("Sit down",()=>{A.mode="sit",A.pa=-Math.PI/2,$t=0,Fe()});else{const r=A.bag.findIndex(a=>["Tea","Coffee","Seven-layer tea"].includes(a));(r>=0||i!==3)&&n(r>=0?"Sip "+A.bag[r]:"Brew & sip camp tea",()=>{r>=0&&(A.bag[r]==="Seven-layer tea"&&pt("seven"),A.bag.splice(r,1)),A.water=100,pt(i===3?"tea":i===7?"river":"brew"),Fe()}),se("Take photo",Lr),se("Stand up",()=>{A.mode="walk",Fe()})}se("Leave",Fe)}function tp(){if(A.mode==="sit"&&A.camp&&Math.abs(A.pd-A.camp)<5&&A.px>he(A.camp)){A.mode="walk",Fe();return}if(A.mode==="boat"){if(!Sp(A))return Ye(Qo(A)?"Stop first":"Approach the bank beside the road");$t=pn=0,Fe(),Ye("Moored · Walk uphill to the road");return}if(Mp(A)){vs=!1,ns=$t=pn=0,Fe(),Ye(matchMedia("(pointer: coarse)").matches?"Arrows to steer · Stop near the bank":"W/S move · A/D turn · Space to stop · E to land");return}if(A.mode==="drive"){if(Math.abs(A.v)>.65)return Ye("Brake to a stop first");if(gp(A)){vs=!1,$t=pn=0,Fe(),Ye(A.d>0?"Return via Hakaluki Haor":"North to Bichanakandi");return}for(const e of[-1,1,0]){const t=A.x+(e?e*1.92*Math.cos(A.a):-2.7*Math.sin(A.a)),n=A.d-(e?e*1.92*Math.sin(A.a):2.7*Math.cos(A.a));if(!md(t,n,.3))continue;A.px=t,A.pd=n,A.pa=A.a,A.mode="walk",Yf(ye.fx),A.v=0,$t=pn=0;const s=xs();Math.abs(A.d-At[s])<22&&(pt("visit"+s),s===3&&pt("ridge")),Fe(),Ye(matchMedia("(pointer: coarse)").matches?"Joystick to walk · Drag to look · ↻ to turn":"Drag to orbit · V to face camera · Shift to run");return}return Ye("Move to an open spot")}const i=$h();i===-2?(Yf(ye.fx),A.mode="drive",$t=pn=0,Fe()):i>=0?ah(i):Ye("Walk closer to interact")}function Yi(){return!Pr&&A.mode==="drive"&&ns===2&&ye.vehicle===1}function np(){ns=(ns+1)%3,Yi()&&Ye("Drag to look · V or double tap to centre"),$t=pn=0,Qh()}function P_(){const i=o=>({ArrowLeft:"left",ArrowRight:"right",ArrowUp:"forward",ArrowDown:"back"})[o.key]||Object.keys(ye.keys).find(l=>ye.keys[l]===o.key.toLowerCase())||"";window.onkeydown=o=>{var c;if(!br)return;if(o.key==="Escape"){o.repeat||(xi?(c=st("close"))==null||c.click():wr());return}if(xi||o.repeat)return;if(Yi()&&o.key.toLowerCase()==="v"){$t=pn=0;return}if(o.key.toLowerCase()==="j")return ws();if(o.key.toLowerCase()==="g"&&A.mode==="drive")return dr();if(o.key==="Shift"){In.add("sprint");return}if(A.mode==="boat"&&o.key.toLowerCase()==="v"){$t=$t===0?Math.PI:0;return}if(A.mode!=="drive"&&o.key.toLowerCase()==="v"){A.pa+=Math.PI;return}const l=i(o);l&&(o.preventDefault(),In.add(l),l==="interact"&&tp(),l==="camera"&&(A.mode==="drive"?np():Lr()),l==="map"&&Br(),l==="low"&&A.mode!=="boat"&&(A.low=!A.low,qo()),l==="lights"&&A.mode!=="boat"&&(A.lights=!A.lights,Ye(A.lights?"Lights on":"Lights off")))},window.onkeyup=o=>In.delete(o.key==="Shift"?"sprint":i(o)),window.onblur=window.onorientationchange=()=>{br&&!xi&&wr()},document.onvisibilitychange=()=>{document.hidden&&br&&!xi&&wr()};const e=ih();let t=0,n=0,s=-500,r=0,a=0;e.onpointerdown=o=>{!xi&&Yi()&&o.timeStamp-s<320&&Math.hypot(o.clientX-r,o.clientY-a)<24&&($t=pn=0),s=o.timeStamp,r=o.clientX,a=o.clientY,t=o.clientX,n=o.clientY,xi||e.setPointerCapture(o.pointerId)},e.onpointermove=o=>{if(xi||!e.hasPointerCapture(o.pointerId))return;const l=(o.clientX-t)*65e-6*ye.sensitivity;A.mode==="drive"||A.mode==="boat"?$t+=l:A.pa+=l,pn=Yi()?Yt(pn-(o.clientY-n)*.005,-1.32,1.7):Yt(pn-(o.clientY-n)*.003,-.52,.48),t=o.clientX,n=o.clientY},e.onlostpointercapture=()=>{Yi()||(A.mode==="drive"||A.mode==="boat")&&($t=pn=0)},e.addEventListener("webglcontextlost",o=>{o.preventDefault(),hn("Graphics interrupted","Your progress was saved. Reload to restore the renderer.",()=>location.reload()),se("Reload",()=>location.reload())},{once:!0})}function ip(){const i=n=>Number(In.has(n)),e=(vs&&!In.has("back")?1:i("forward"))-i("back"),t=i("right")-i("left");return{throttle:e,turn:t,brake:In.has("brake")}}function L_(){const{throttle:i,turn:e,brake:t}=ip();vp(A,i,e,t,1/60,ye.vehicle),A.mode==="walk"&&s6(A,e+Mr,i+yr,Sr||In.has("sprint"))}let ea=[];function sp(i){if(!br||(requestAnimationFrame(sp),xi))return;if(i>ra&&ea.push(i-ra),ea.length===60){ea.sort((o,l)=>o-l);const a=ea[56];a>55?ld(.72):a<24&&ld(1),ea=[]}const e=Math.max(0,(i-ra)/1e3),t=Math.min(e,.15);for(pd(A,e-t),ur+=t,ra=i;ur>=1/60;)ur-=1/60,rh=R0(A),L_();const{throttle:n,brake:s}=ip();j0(i6(A,rh,ur*60),ns,$t,pn,s||n*A.v<0,!1,t,Wi,Yi()?ul():"");const r=Qe(qn());kr(A.mode==="drive"?{v:A.v,pedal:n,brake:s,v8:ye.vehicle===1,cabin:Yi(),low:A.low,fuel:A.fuel>0}:void 0,t,Nn(A),["Mud","Grass","Gravel"].includes(oh(A.x,A.d,Nn(A))),A.mode==="boat"?1:r?Yt(1-((A.mode==="drive"?A.x:A.px)-r.near)/13,0,1):0),(E_++%3===0||ns===2)&&Qh(),i-cd>8e3&&(cd=i,Zh())}async function I_(i){await w_(),Wi=!1,A=i,ns=$t=pn=ur=0,br=!0,P_(),Fe(),j0(A,ns,0,0,!1,!0),requestAnimationFrame(sp),Ye(matchMedia("(pointer: coarse)").matches?"Hold arrows to move · P to brake · Drag to look":"WASD to move · Space to brake · E to interact · Drag to look")}/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=([i,e,t])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(s=>{e[s]!=null&&n.setAttribute(s,String(e[s]))}),t!=null&&t.length&&t.forEach(s=>{const r=rp(s);n.appendChild(r)}),n},D_=(i,e={})=>{const n={...N_,...e};return rp(["svg",n,i])};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X_=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q_=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y_=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K_=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J_=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z_=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $_=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q_=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],tv={Play:Z_,Settings:$_,VolumeX:Q_,Volume2:j_,Maximize:Y_,Minimize:K_,ArrowRight:F_,Disc3:W_,X:ev,Map:q_,Pause:J_,Camera:z_,Backpack:B_,BookOpen:k_,ChevronLeft:G_,ChevronRight:H_,ArrowUp:O_,ArrowDown:U_,LoaderCircle:X_,Compass:V_},yi=i=>D_(tv[i]).outerHTML,pr=document.querySelector("#menu"),ai=document.querySelector("#hud"),st=i=>document.getElementById(i),ye={vehicle:0,paint:"#40494e",gold:!1,rack:!1,carrier:!1,quality:"Medium",sound:!1,engine:45,fx:55,nature:55,motion:!1,scale:100,sensitivity:100,auto:!1,keys:{forward:"w",back:"s",left:"a",right:"d",interact:"e",camera:"c",map:"m",low:"l",lights:"h",brake:" "}};try{Object.assign(ye,JSON.parse(localStorage.options||"{}"))}catch{}(!Number.isInteger(ye.vehicle)||!Si[ye.vehicle])&&(ye.vehicle=0);function kr(i,e=0,t=!1,n=!1,s=0){S6(ye.engine,ye.nature,ye.fx,i,e,t,n,s)}function Ki(){try{localStorage.options=JSON.stringify(ye)}catch{}document.documentElement.style.fontSize=ye.scale+"%",O0(ye.sound)}kr();document.addEventListener("pointerdown",()=>{ye.sound&&O0(!0)});Ki();let hd;function Ye(i){st("toast").textContent=i,clearTimeout(hd),hd=window.setTimeout(()=>st("toast").textContent="",2600)}function se(i,e,t="",n=st("choices")){const s=document.createElement("button");return s.innerHTML=i,s.className=t,s.onclick=e,n.append(s),s}function Gs(i,e,t="",n="Mile & Monsoon"){var s;if(pr.querySelector(".home")||(pr.innerHTML=""),(s=pr.querySelector(".shade"))==null||s.remove(),pr.insertAdjacentHTML("beforeend",'<div class="shade"><section class="panel" id="choices"><div class="row"><small>'+n+'</small><button id="close" aria-label="Close" class="round">'+yi("X")+"</button></div><h2>"+i+"</h2></section></div>"),st("close").onclick=e,t){const r=document.createElement("p");r.textContent=t,st("choices").append(r)}}function Ko(i){Gs("Settings",i);const e=document.createElement("label");e.textContent="Vehicle";const t=document.createElement("select");t.id="vehicle",Si.forEach(([h],u)=>t.add(new Option(h,String(u)))),t.value=String(ye.vehicle);const n=["./car0.webp","./car1.webp","./car2.webp","./car3.webp","./car4.webp","./car5.webp","./car6.webp","./car7.webp"],s=document.createElement("div");s.className="garage";const r=document.createElement("img"),a=()=>{r.src=n[ye.vehicle],r.alt=Si[ye.vehicle][0]},o=document.createElement("div");o.className="trim";function l(){if(o.hidden=ye.vehicle!==1,o.replaceChildren(),!o.hidden){for(const[h,u]of[["#40494e","Graphite"],["#d9d1c5","Ivory"],["#163c32","Forest"],["#75261e","Garnet"]]){const f=se(ye.paint===h?"✓":"",()=>{ye.paint=h,Ki(),l()},"paint",o);f.style.background=h,f.setAttribute("aria-label",u),f.title=u}for(const[h,u]of[["gold","Bronze rims"],["rack","Roof rack"],["carrier","Camp box"]])se((ye[h]?"✓ ":"")+u,()=>{ye[h]=!ye[h],h==="rack"&&!ye.rack&&(ye.carrier=!1),ye.carrier&&(ye.rack=!0),Ki(),l()},"",o)}}l(),t.onchange=()=>{ye.vehicle=+t.value,l(),Ki(),a()};for(const h of[-1,1])se(yi(h<0?"ChevronLeft":"ChevronRight"),()=>{t.selectedIndex=(ye.vehicle+h+Si.length)%Si.length,t.dispatchEvent(new Event("change"))},"",s).setAttribute("aria-label",h<0?"Previous vehicle":"Next vehicle"),h<0&&s.append(r);a(),e.append(t),st("choices").append(e,s,o);const c={sound:"Sound",engine:"Engine",fx:"Tires, doors & footsteps",nature:"Ambience",quality:"Graphics",motion:"Reduced motion",scale:"Text size",sensitivity:"Camera sensitivity",auto:"Auto throttle"};for(const h in c){const u=ye[h],f=document.createElement("label");f.innerHTML=c[h]+(h==="quality"?"<select><option>Low</option><option>Medium</option><option>High</option></select>":typeof u=="boolean"?'<input type="checkbox">':'<input type="range" min="'+(["scale","sensitivity"].includes(h)?70:0)+'" max="'+(["scale","sensitivity"].includes(h)?150:100)+'">');const d=f.lastChild;d.checked=!!u,d.value=u,d.oninput=()=>{ye[h]=typeof u=="number"?+d.value:typeof u=="boolean"?d.checked:d.value,Ki(),kr()},st("choices").append(f)}se("Controls",()=>ap(()=>Ko(i))),se("Save management",()=>nv(()=>Ko(i))),se("Done",i,"primary")}function ap(i){Gs("Controls",i,"Tap a binding and press a new key. Arrow keys also work. Esc pauses. Drag to look around.");for(const[e,t]of Object.entries(ye.keys)){const n=se(e.toUpperCase()+" · "+(t===" "?"Space":t),()=>{n.textContent="Press a key…",n.onkeydown=s=>{s.preventDefault(),s.stopPropagation();const r=s.key.toLowerCase();r.length===1&&!Object.values(ye.keys).includes(r)&&(ye.keys[e]=r,Ki()),ap(i)}})}}function op(i,e){const t=document.createElement("a");t.href=i,t.download=e,t.click()}async function nv(i){Gs("Local saves",i,"Importing, restoring or resetting ends your current session.");const e=await sh().catch(()=>{});e&&se("Export journey",()=>op("data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(e)),"journey.json")),se("Import journey",()=>{const t=document.createElement("input");t.type="file",t.accept=".json",t.onchange=async()=>{try{const n=lh(await t.files[0].text());confirm("Replace current journey?")&&(await Ma(n),location.reload())}catch{Ye("Cannot load this save")}},t.click()}),se("Restore previous save",async()=>{const t=await sh(!0);if(!t)return Ye("No backup yet");confirm("Restore previous save?")&&(await Ma(t),location.reload())}),se("Reset journey",async()=>{confirm("Delete journey and backup?")&&(await Ma(),location.reload())})}async function Os(){ai.innerHTML="",kr();const i=await sh().catch(()=>{});pr.innerHTML=`<main class="home"><div class="hero">
 <svg class="badge" viewBox="0 0 120 44" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.6"><path d="M1 39h16L44 9l13 14L76 4l29 35h14M34 21l10-3 6 5 5-2M40 40L63 18l7 4 6-7 8 6 6 1M22 42h78M64 39l11-12 11 12"/><circle cx="32" cy="10" r="6" fill="currentColor" stroke="none"/></svg>
 <h1><div>Mile <span>&amp;</span></div><div>Monsoon</div></h1>
 <div class="sub">THE OVERLAND DIARIES</div><div class="actions" id="actions"></div></div>
 <div class="tools" id="tools"></div><div class="foot">V 1.0 <i></i> SYLHET &nbsp; / &nbsp; BANGLADESH</div>
 <div class="location"><div><strong>Sylhet · সুরমা নদী</strong>24°53′ N &nbsp; 91°52′ E</div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor"><circle cx="30" cy="32" r="21" stroke-dasharray="1 3"/><circle cx="30" cy="32" r="18"/><path d="M30 9l4 20 18 3-18 3-4 20-4-20-18-3 18-3Z"/><path fill="currentColor" d="M30 9l4 20-4 3-4-3Z"/><text x="30" y="7" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">N</text></svg></div></main>`;const e=(r,a,o,l=!1)=>se(yi(r)+a+(l?yi("ArrowRight"):""),o,l?"primary":"",st("actions"));i&&e("Play","Continue",()=>ud(i),!0);function t(r){const a=()=>ud(bo(r));if(!i)return a();Gs("Start fresh?",Os,"Your current save will be replaced."),se("Start trip",a,"primary")}e(i?"BookOpen":"Play","New Journey",()=>t(!1),!i),e("Disc3","Free Drive",()=>t(!0)),e("Settings","Settings",()=>Ko(Os));const n=se(yi(ye.sound?"Volume2":"VolumeX"),()=>{ye.sound=!ye.sound,Ki(),n.innerHTML=yi(ye.sound?"Volume2":"VolumeX"),n.title=ye.sound?"Mute":"Enable sound"},"",st("tools"));n.title=ye.sound?"Mute":"Enable sound";const s=se(yi(document.fullscreenElement?"Minimize":"Maximize"),async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ye("Fullscreen unavailable")}},"",st("tools"));s.title="Toggle fullscreen"}document.onfullscreenchange=()=>{st("tools")&&(st("tools").lastElementChild.innerHTML=yi(document.fullscreenElement?"Minimize":"Maximize"))};async function ud(i){Gs("Loading valley…",Os);try{await I_(i)}catch(e){console.error(e),Gs("Unable to start",Os,String(e)),se("Back",Os)}}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(()=>Ye("Offline cache unavailable"));Os();
