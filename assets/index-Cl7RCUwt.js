var rp=Object.defineProperty;var ap=(i,e,t)=>e in i?rp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var bs=(i,e,t)=>ap(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const xi=[["Tamar 4×4","4×4","#e76d27"],["Mercedes-AMG G 63","G 63","#42454a"],["Jeep Wrangler","Wrangler","#c53924"],["Sport Sedan","Sport","#727780"],["Executive Sedan","Executive","#204268"],["1990s Sedan","Sedan","#7bc5c2"],["Kei Canopy Truck","Kei","#5484ac"],["Sylhet CNG","CNG","#087d48"]],Xt=(i,e,t)=>Math.min(t,Math.max(e,i)),Ai=[{d:2500,name:"Bholaganj Sada Pathor",bn:"ভোলাগঞ্জ সাদা পাথর",flag:"stones",action:"Sketch the white stones",story:"Pale boulders line the Dhalai at Bholaganj. Follow the shore north to the blue boat. Paddle between the white limestone bars and look across to the hills.",water:1481109},{d:3350,name:"Ratargul Swamp Forest",bn:"রাতারগুল জলাবন",flag:"swamp",action:"Log the flooded forest",story:"During the monsoon, water rises among the trunks of the freshwater swamp forest at Ratargul. The blue boat is south of the lookout. Paddle between the trees and turn in the clearings.",water:2575927},{d:4300,name:"Lakkatura Tea Estate",bn:"লাক্কাতুরা চা বাগান",flag:"estate",action:"Draw the tea terraces",story:"Rows of low tea bushes follow the rolling slopes of Lakkatura. Walk around the tea pavilion to see the rows on both sides of the road.",water:0},{d:5250,name:"Lalakhal",bn:"লালাখাল",flag:"khal",action:"Record the colours of the river",story:"The Sari River changes colour with the light and sediment. Watch the painted boats beside the blue water at Lalakhal.",water:556446},{d:6350,name:"Hakaluki Haor",bn:"হাকালুকি হাওর",flag:"haor",action:"Add a birdwatching note",story:"Hakaluki Haor stretches across Sylhet and Moulvibazar. Look over the fishing nets for a flock of birds, then follow the forest road to Lawachara.",water:3565929},{d:7e3,name:"Sreemangal Tea Hills",bn:"শ্রীমঙ্গল",flag:"hills",action:"Sketch the shade trees",story:"Pause beneath the shade trees above the tea rows. A footpath on the right leads to a quiet overlook.",water:0},{d:7550,name:"Lawachara Forest Gate",bn:"লাউয়াছড়া",flag:"forest",action:"Record the forest sounds",story:"At the edge of Lawachara, turn off the engine and listen for the calls in the canopy.",water:0}],ti=["Surma Ghat","Malnicherra Tea","Jaintapur Ridge","Jaintapur Bazar","Jaflong","Bichanakandi Camp",...Ai.map(i=>i.name)],Mt=[0,390,660,1120,1470,1770,...Ai.map(i=>i.d)],Ra=[[510,1020,107],[1920,2180,32],[2780,3070,34],[5580,5890,38]],Yo=i=>Ra.some(([e,t])=>i>e&&i<t);function ct(i){const e=14*Math.sin(i/76)**2-22*Math.sin(i/125)**2;if(i<=1830)return e;const t=i-1830;return e+Math.min(1,t/260)**2*(24*Math.sin(t/139)+9*Math.sin(t/53))}function re(i){const e=Ra.find(([t,n])=>i>t&&i<n);return ct(i)+(e?e[2]*Math.sin(Math.PI*(i-e[0])/(e[1]-e[0]))**2:0)}const ul=i=>17-17*Math.cos(i/234)+4*Math.sin(i/73)**2;function qe(i){if(i<2200)return ul(i);const e=Ai.find(s=>Math.abs(s.d-i)<(s.d>=7e3?270:300));if(!e)return ul(i);const t=Xt((Math.abs(i-e.d)-117)/(e.d>=7e3?153:183),0,1),n=e.water?6:25;return n+(ul(i)-n)*t*t*(3-2*t)}const hh=i=>i>235&&i<510||Math.abs(i-4300)<250||Math.abs(i-7e3)<205,Ca=[0,1470,...Ai.filter(i=>i.water).map(i=>i.d)],$r=Ca;function Je(i){const e=Ca.find(o=>Math.abs(o-i)<122);if(e===void 0)return;const t=Math.abs(i-e),n=Math.max(0,t-48),s=re(i)-17.8-1.35*Math.sin(i*.13)-.65*Math.sin(i*.33)-.014*n*n,r=s-(e===6350?104:e===3350?72:e===5250?55:39)-3*Math.sin(i*.092);return{near:s,far:r,level:e===0?-.98:e===1470?.55:5.1,offset:t}}function yn(i,e){const t=re(e)-i,n=e>=3600&&e<=4e3&&t>0?Math.min(1,(4e3-e)/30,(e-3600)/30):0,s=qe(e)+Math.min(20,Math.max(0,Math.min(Math.abs(t),Math.abs(i-ct(e)))-17)*.55)*(1+.45*Math.sin(e*.046+i*.057))*(1-n*Xt((49-t)/8,0,1))*(1-Xt((155-Math.abs(e-6350))/50,0,1)*Xt((t-18)/25,0,1)*.94),r=Je(e);if(!r||t<=11.25)return s;const{near:a,far:o,level:l,offset:c}=r;let u;if(i>a)u=qe(e)+(l+.15-qe(e))*((t-11.25)/(re(e)-a-11.25));else if(i>=o)u=l+.15-Math.min(2.6,(a-i)*.68,(i-o)*.62);else{const f=Xt((o-i)/32,0,1);u=l+.15+(s-l-.15)*f*(1.45-.45*f)}const h=Xt((i-a-7)/16,0,1);return u+(s-u)*Math.max(h,Xt((c-102)/10,0,1))}function od(i,e,t){const n=t*(.047+e*.006)+e*2.1,s=i+Math.sin(n)*15,r=Je(s),a=r.near-(i===3350?50:16)-e*9-2.4*Math.cos(n),o=(Je(s+.1).near-Je(s-.1).near)*5;return{x:a,d:s,y:r.level+.025+.031*Math.sin(t*1.7+e),angle:Math.atan2(o*15*Math.cos(n)+2.4*Math.sin(n),-15*Math.cos(n))}}const tu=(i,e,t)=>Math.abs(i-re(e))<4.6?t?"Wet road":"Asphalt":Yo(e)&&Math.abs(i-ct(e))<4?t&&e>660&&e<895?"Mud":"Gravel":"Grass",ld={job:-1,stage:0,jobDay:0,gps:-1,camp:0,mudLevel:0,photos:[],surmaDock:9,piyainDock:1466,dhalaiDock:2506,ratargulDock:3344,lalaDock:5256,haorDock:6356,boatSpeed:0,riverClock:0,stroke:0},_o=(i=!1)=>({...ld,version:2,free:i,seed:Math.floor(Math.random()*1e4),x:0,d:0,a:0,v:0,steer:0,px:0,pd:0,pa:0,mode:"drive",low:!1,lights:!1,day:1,time:470,money:2500,fuel:81,condition:100,food:91,water:86,phone:76,charging:!1,bag:["Water","Snack"],flags:[],notes:[],distance:0,parcel:"open",tent:!1});function nu(i){const e={...ld,...JSON.parse(i)};if(![1,2].includes(e==null?void 0:e.version)||e.version===2&&Object.keys(_o()).some(s=>!(s in e)))throw Error();const t={..._o(),...e,version:2};if(!["open","active","declined","delivered"].includes(t.parcel)||t.bag.some(s=>!["Snack","Water","Tea","Coffee","Meal","Parcel","Fresh leaves","Seven-layer tea","Satkora curry"].includes(s))||t.day<1||t.time<0||t.time>=1440||Math.abs(t.v)>25||t.pd<-20||t.pd>Ct||Math.abs(t.px)>160)throw Error();for(const[s,r]of Object.entries(_o())){const a=t[s];if(typeof r=="number"&&!Number.isFinite(a)||typeof r!=typeof a||Array.isArray(r)&&(!Array.isArray(a)||a.some(o=>typeof o!="string")))throw Error()}if(t.mode==="boat"&&Math.hypot(t.px-dn.x,t.pd-dn.d)<8.4&&mi(t.dhalaiDock,2500)&&(t.pd=t.dhalaiDock,t.px=Ns(t.pd).right,t.boatSpeed=0),t.mode==="boat"&&Math.abs(t.pd-3350)<=76&&Jo(t.px,t.pd,su)&&Number.isFinite(t.ratargulDock)&&mi(t.ratargulDock,3350)&&(t.pd=t.ratargulDock,t.px=Ns(t.pd).right,t.boatSpeed=0),t.mudLevel<0||t.mudLevel>1||!Number.isSafeInteger(t.jobDay)||t.jobDay<0||t.jobDay>t.day||!Number.isInteger(t.job)||t.job<-1||t.job>5||![0,1].includes(t.stage)||![0,1770,6350].includes(t.camp)||t.gps<-1||t.gps>7600||t.photos.length>12||t.photos.some(s=>!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s)||s.length>14e4)||!Number.isSafeInteger(t.day)||!Number.isSafeInteger(t.money)||t.money<0||Math.abs(t.x-re(t.d))>140||t.d<-20||t.d>Ct||!["drive","walk","sit","boat"].includes(t.mode)||!mi(t.surmaDock,0)||!mi(t.piyainDock,1470)||!mi(t.dhalaiDock,2500)||!mi(t.ratargulDock,3350)||!mi(t.lalaDock,5250)||!mi(t.haorDock,6350)||Math.abs(t.boatSpeed)>6||t.mode==="boat"&&!fd(t.px,t.pd)||t.bag.length>8||["food","water","phone","fuel","condition"].some(s=>t[s]<0||t[s]>100))throw Error();const n=Je(t.pd);return t.mode==="walk"&&n&&t.px<n.near+1&&(t.px=re(t.pd)-6),t}function Hn(i,e,t){return i.money<e||!Number.isSafeInteger(e)||e<0||t&&i.bag.length>=8?!1:(i.money-=e,t&&i.bag.push(t),!0)}function op(i){return i.parcel!=="active"||!i.bag.includes("Parcel")?!1:(i.bag.splice(i.bag.indexOf("Parcel"),1),i.money+=350,i.parcel="delivered",!0)}function cd(i,e){const t=i.time+e*.4,n=Math.floor((t+1e-8)/1440);i.time=Math.max(0,t-n*1440),i.day+=n}function Ko(i){const e=Xt(Math.min(i-300,1155-i)/90,0,1);return e*e*(3-2*e)}function Cn(i){const e=i.mode==="drive"?i.d:i.pd;if(e>510&&e<1040&&(i.day===1||(i.seed+i.day)%3!==0))return!0;const t=(i.seed+37*i.day)%105;return i.time>=535+t&&i.time<595+t||i.time>=944+t&&i.time<1034+t}const Ki=-18,Ct=7600;function iu(i){return i.mode==="drive"&&(Math.cos(i.a)>0?i.d>Ct-24:i.d<Ki+14)}function lp(i){return!iu(i)||Math.abs(i.v)>.65?!1:(i.a=Math.atan(re(i.d+1)-re(i.d))+(i.d>Ct-24?Math.PI:0),i.v=i.steer=0,!0)}const vn=[];function ud(i,e,t){return e>=Ki&&e<=Ct&&Math.min(Math.abs(i-re(e)),Math.abs(i-ct(e)))<=15&&!(Je(e)&&i<re(e)-11.25-(t<1?2:0))&&!vn.some(([n,s,r,a])=>Math.abs(i-n)<r+t&&Math.abs(e-s)<a+t)}function cp(i){!i.free&&i.fuel>0&&(i.money-=Math.min(50,i.money)),i.fuel=Math.max(i.fuel,20),i.mode="drive",i.v=i.steer=0;const e=Math.abs(i.x-re(i.d))<Math.abs(i.x-ct(i.d))?re:ct;i.x=e(i.d),i.a=Math.atan(e(i.d+1)-i.x)}function up(i,e,t,n,s=1/60,r=0){const a=i.free,o=i.mode==="drive",l=Cn(i);cd(i,s),i.phone=Xt(i.phone+s*(i.charging&&o?1:a?0:-.043),0,100),a||(i.food=Math.max(0,i.food-s*.084),i.water=Math.max(0,i.water-s*.11));const c=i.riverClock+s;if((i.mode!=="boat"||dd(i.px,i.pd,c))&&(i.riverClock=c),i.mode==="boat"&&mp(i,e,t,n,s),!o)return;const u=tu(i.x,i.d,l),h=u==="Mud",f=u==="Grass"||h,[d,_,M,p,g]=fh[r]||fh[0],y=(l&&gp(i.x,i.d)?.66:1)*(f||u==="Gravel"?M:1)*(h?.48:u==="Wet road"?.81:u==="Asphalt"?1:.72),S=Math.min(i.low?9:f?13:24,h?i.low?9:5:26)*(.65+i.condition*.0035),A=e*i.v<0?10:i.fuel?(i.low?8:5)*y*d:0,E=(qe(i.d+1)-qe(i.d-1))*.5*Math.cos(i.a);i.v+=s*(e*A-E*8-i.v*Math.abs(i.v)*.006),i.v=Math.sign(i.v)*Math.max(0,Math.abs(i.v)-s*(n?17*p:!e&&Math.abs(i.v)<.5?2:f?1.4:.48)),i.v=Xt(i.v,-7,Math.max(S,Math.abs(i.v)-s*5)),i.v>S&&(i.v=Math.max(S,i.v-s*7)),i.steer+=(t-i.steer)*s*6,i.a+=s*i.steer*y*_*Math.sign(i.v)*Math.min(1.25,Math.abs(i.v)*.34);const m=i.v*s,v=i.x+m*Math.sin(i.a),w=i.d+m*Math.cos(i.a);if(w>Ct&&w>i.d||w<Ki&&w<i.d){i.v=0;return}if(Pa(i)&&Math.abs(w-770)<5&&Math.abs(v-ct(w))<4.5&&Math.abs(w-770)<Math.abs(i.d-770)){i.v=0;return}if(ud(v,w,2.05))i.x=v,i.d=w;else{!a&&Math.abs(i.v)>6&&(i.condition=Math.max(0,i.condition-4)),i.v=0;return}i.distance+=Math.abs(m),i.mudLevel=Xt(i.mudLevel+Math.abs(m)*(h?.012:f?.002:l?-.001:0),0,1),i.job===5&&i.stage&&Math.abs(w-2050)<25&&Math.abs(v-ct(w))<3&&Ql(i,"survey"),Yo(w)&&Math.abs(v-ct(w))<3&&Math.abs(v-re(w))>16&&Ql(i,"track"+Ra.findIndex(([b,R])=>w>b&&w<R)),a||(i.fuel=Math.max(0,i.fuel-g*Math.abs(m)*(h?.069:i.low?.044:.026)))}const bi=i=>$r.reduce((e,t)=>Math.abs(i-t)<Math.abs(i-e)?t:e),hp={0:"surmaDock",1470:"piyainDock",2500:"dhalaiDock",3350:"ratargulDock",5250:"lalaDock",6350:"haorDock"},hd=i=>hp[i],ps=Array.from({length:30},(i,e)=>{const t=Math.floor(e/10),s=3344+(e%10-4.5)*14+Math.sin(e*4.72)*1.55;return{x:Je(s).near-14-t*12.6-1.34*Math.cos(e*7.22),d:s,h:10+3.2*Math.cos(e*2.1)**2}});for(const[i,e]of[...ps].entries())for(const t of[-1,1]){const n=e.d+t*(2.1+1.55*Math.sin(i*23)**2);if(Math.abs(n-3344)<5.6||Math.abs(n-3359)<5.4)continue;const s=e.x+1.22*Math.sin(i*5.13+t);Je(n).near-s<11||Je(n).near-s>41||ps.push({x:s,d:n,h:7.6+2.8*Math.cos(i+t)**2})}for(let i=0;i<65;i++){const e=3254+i*3+Math.sin(i*12.1),{far:t,near:n}=Je(e);ps.push({x:t+1.6+2.1*Math.sin(i*2.1)**2,d:e,h:11+3*Math.sin(i)}),(Math.abs(e-3350)>79||Math.abs(e-3350)>27&&Math.abs(e-3350)<70)&&ps.push({x:n-13-21*Math.cos(i)**2,d:e,h:9+3*Math.cos(i)})}function Jo(i,e,t){if(!(Math.abs(e-3350)>82))return ps.find(n=>(n.x-i)**2+(n.d-e)**2<t*t)}const su=4.72;function mi(i,e){return Math.abs(i-e)<=64&&i<=Ct-1&&i>=-16&&(e!==0||Math.abs(i-22)>8)}function Ns(i){let e=-1/0,t=1/0;for(let n=-4;n<=4;n++){const s=Je(i+n),r=Math.sqrt(17-n*n)+.35;e=Math.max(e,s.far+r),t=Math.min(t,s.near-r)}return{left:e,right:t}}function fd(i,e){if(e<-17||e>Ct||Math.abs(e-bi(e))>76)return!1;const{left:t,right:n}=Ns(e);return Math.abs(e-dn.d)<10&&Math.hypot(i-dn.x,e-dn.d)<8.4||i<t||i>n||Jo(i,e,su)?!1:Math.abs(e-22)>7.1||[-12.7,-27.7,-42.7].every(s=>Math.abs(s-i)>4.65)}function dd(i,e,t){for(let n=0;n<2;n++){const s=od(bi(e),n,t),r=i-s.x,a=s.d-e,o=Math.sin(s.angle),l=Math.cos(s.angle),c=Xt(r*o+a*l,-3.15,3.15);if(Math.hypot(r-c*o,a-c*l)<4.75)return!1}return!0}function Bs(i,e=bi(i.pd)){const t=i[hd(e)];return{d:t,x:Ns(t).right,shore:Je(t).near+2.1}}function ga(i,e,t,n){if(t!==2)return od(e,t,i.riverClock);const s=i.mode==="boat"&&bi(i.pd)===e,{x:r,d:a}=s?{x:i.px,d:i.pd}:Bs(i,e);return{x:r,d:a,angle:s?Math.PI-i.pa:-Math.PI/2,y:Je(a).level+.025+.026*Math.sin(1.7*n+t)}}function ru(i){if(i.mode!=="walk")return!1;const e=Bs(i);return Math.hypot(i.px-e.shore,i.pd-e.d)<3.2}function fp(i){if(!ru(i))return!1;const e=Bs(i);return i.px=e.x,i.pd=e.d,i.pa=-Math.PI/2,i.boatSpeed=0,i.mode="boat",!0}function dp(i){const e=bi(i.pd);let t=Xt(i.pd,Math.max(-16,e-64),Math.min(Ct-1,e+64));return mi(t,e)||(t=t<22?13:31),{d:t,x:Ns(t).right}}function Zo(i){return i.mode!=="boat"||!mi(i.pd,bi(i.pd))?!1:i.px>=Ns(i.pd).right-1.9}function pp(i){return!Zo(i)||Math.abs(i.boatSpeed)>.85?!1:(i[hd(bi(i.pd))]=i.pd,i.mode="walk",i.boatSpeed=0,i.px=Bs(i).shore,i.pa=Math.PI/2,!0)}function mp(i,e,t,n,s){i.pa+=t*s*1.31;const r=n?0:e*(e>0?5.4:3.1);i.boatSpeed+=(r-i.boatSpeed)*-Math.expm1(-s*(n?6:e?1.65:1.04)),Math.abs(i.boatSpeed)<.02&&(i.boatSpeed=0);const a=Math.sin(i.pa)*i.boatSpeed*s,o=Math.cos(i.pa)*i.boatSpeed*s,l=(d,_)=>fd(d,_)&&dd(d,_,i.riverClock),{left:c,right:u}=Ns(i.pd+o),h=Xt(i.px+a,c,u),f=Jo(h,i.pd+o,su);if(f){const d=i.px-f.x,_=i.pd-f.d,M=(a*d+o*_)/(d*d+_*_),p=a-d*M,g=o-_*M;l(i.px+p,i.pd+g)&&(i.px+=p,i.pd+=g),i.boatSpeed*=Math.exp(-s*6);return}(h===i.px+a||Math.abs(o)>Math.abs(a)*.25)&&l(h,i.pd+o)?(i.px=h,i.pd+=o):Math.abs(o)>Math.abs(a)*.25&&l(i.px,i.pd+o)?i.pd+=o:Math.abs(a)>Math.abs(o)*.25&&l(i.px+a,i.pd)?i.px+=a:i.boatSpeed=0,i.stroke+=s*i.boatSpeed*1.01}const fh=[[1,1,1,1,1],[1.42,.95,1.17,1.13,1.19],[1.09,1.12,1.27,1,.99],[1.56,1.21,.67,1.24,1.08],[1.18,.96,.77,1.08,.91],[.94,1.08,.81,.93,.81],[.85,1.18,.96,.92,.71],[.78,1.07,1.1,.9,.95]],dn={x:Je(2543).near-19,d:2543},Gi={x:Je(3344).near-31,d:3344},pd=[8,1126,1770,...Ai.map(i=>i.d)],au=[570,890,1378,2130,3212,5740],gp=(i,e)=>au.some(t=>Math.abs(t-e)<5&&Math.abs(i-re(e)+2)<1.9),Pa=i=>i.day%2===0&&Cn(i)&&!i.flags.includes("clear"+i.day),md=i=>Xt(1-Math.abs(i.time-357)/85,0,1);function Ql(i,e){i.flags.includes(e)||i.flags.push(e)}const Xi=[{name:"Fresh tea parcel",from:390,to:1120,action:"Collect the tea",finish:"Deliver at the bazar",reward:330},{name:"Shop supplies",from:8,to:1770,action:"Load groceries",finish:"Drop supplies at camp",reward:440},{name:"A lift to Jaflong",from:1120,to:1470,action:"Welcome the traveller",finish:"Drop off at Jaflong",reward:240},{name:"Mud rescue",from:713,to:713,action:"Hook up the tow rope",finish:"Pull in low range",reward:410},{name:"Roadside tyre change",from:2430,to:2430,action:"Jack up the car",finish:"Fit the spare wheel",reward:290},{name:"Scout a detour",from:1880,to:2210,action:"Start the survey",finish:"Report on the dirt road",reward:380}],gd=i=>[[0,2,4],[1,3,5],[2,3,0],[5,1,4],[3,4,2],[1,5,0]][(i.day-1)%6];function _p(i,e){return i.job!==-1||!gd(i).includes(e)||i.flags.includes("paid"+i.day+"-"+e)?!1:(i.job=e,i.stage=0,i.jobDay=i.day,i.gps=Xi[e].from,i.flags=i.flags.filter(t=>t!=="survey"),!0)}function vp(i){const e=Xi[i.job];if(!e)return"Choose a job first";const t=i.stage?e.to:e.from;if(i.mode!=="drive"||Math.abs(i.v)>.65||Math.hypot(i.x-(i.job===3?ct:re)(t),i.d-t)>15)return"Park within 15 m of the marker";if(!i.stage)return i.stage=1,i.gps=e.to,e.action+" ✓";if(i.job===3&&!i.low)return"Select low range with L or 4H";if(i.job===5&&!i.flags.includes("survey"))return"Drive the gravel shortcut at 2050 m";const n="paid"+i.jobDay+"-"+i.job;return i.flags.includes(n)?"Already paid":(Ql(i,n),i.money+=e.reward,i.job=-1,i.stage=0,i.gps=-1,"Earned "+e.reward+" credits")}function _d(i,e){const t=[],n=i.time/60;for(const s of[390,1120,4300,5250,7e3]){if(Math.abs(e-s)>70)continue;const r=s===1120,a=s===5250;if(n<(r?7:6)||n>(r?21:a?20:17.5))continue;const o=n>=12&&n<14;for(let l=0;l<(o?2:r?5:4);l++){const c=i.riverClock*.19+l*1.79,u=s+(r?-7-l*3:a?-10-l*1.95:3*l-6)+(r?1:a?.51:2.3)*Math.sin(c),h=re(u)+(r?-7.26-.61*Math.cos(c):a?10+l*.71:12+l*1.52);t.push({x:h,d:u,phase:c,role:r?"shop":a||o?"rest":"pick",facing:r?-1.57:Math.cos(c)>0?Math.PI:0})}}return t}const os=document.createElement("canvas");os.className="cabin";const lt=os.getContext("2d"),On=Math.PI;function xp(i,e,t,n,s){os.parentElement!==i&&i.replaceChildren(os);const r=innerWidth,a=innerHeight,o=Math.min(r/980,a/530),l=Math.min(1.5,devicePixelRatio);(os.width!==Math.floor(r*l)||os.height!==Math.floor(a*l))&&(os.width=r*l,os.height=a*l),lt.setTransform(l,0,0,l,0,0),lt.clearRect(0,0,r,a);function c(p,g,x,y,S,A){lt.fillStyle=A,lt.beginPath(),lt.roundRect(p,g,x,y,S),lt.fill()}function u(p,g,x,y,S,A){lt.strokeStyle=A,lt.lineWidth=S,lt.beginPath(),lt.moveTo(p,g),lt.lineTo(x,y),lt.stroke()}function h(p,g,x,y,S,A,E){lt.strokeStyle=E,lt.lineWidth=A,lt.beginPath(),lt.arc(p,g,x,y,S),lt.stroke()}function f(p,g,x,y,S="#fff8e6",A=230){lt.font="bold "+y+"px sans-serif",lt.textAlign="center",lt.fillStyle=S,lt.fillText(p,g,x,A)}const d=a*.681;if(Cn(e))for(let p=0;p<2;p++){const g=.24+(.5-.5*Math.cos(e.riverClock*5.7))*1.86,x=r*(.36+p*.46),y=d+8,S=-Math.cos(g),A=-Math.sin(g),E=Math.min(r*.32,a*.56);u(x,y,x+S*E*.62,y+A*E*.62,6*o,"#24262a"),u(x+S*E*.24,y+A*E*.24,x+S*E,y+A*E,8*o,"#0d1214")}for(const p of[-1,1]){const g=p===1?r:0;u(g-p*r*.13,0,g+p*9,d,37*o,"#14191c"),u(g-p*r*.15,0,g-p*8,d,5*o,"#776f63")}const _=lt.createLinearGradient(0,d-10,0,a);for(const[p,g]of["#616263","#202429","#0b0e11","#292626","#100e0d"].entries())_.addColorStop(p/4,g);c(-10,d,r+20,a*.39,16,_),c(0,d+64*o,r,3*o,1,"#bd8c5d"),c(0,d+69*o,r,2*o,1,"#77d1d3"),lt.save(),lt.translate(r*.55,d),lt.scale(o,o);const M=lt.createLinearGradient(0,-40,0,146);M.addColorStop(0,"#535456"),M.addColorStop(.34,"#e5e4e0"),M.addColorStop(.67,"#55565b"),M.addColorStop(1,"#948980"),c(-352,-41,572,112,12,M),c(-349,-38,566,106,10,"#091015"),c(-339,-29,287,86,7,"#172a2b"),f(s||"SYLHET    /    BANGLADESH",-194,2,15,"#ffd294",265),f("FUEL  "+Math.ceil(e.fuel)+"%     •     "+(e.charging?"⚡ ":"")+"PHONE  "+Math.round(e.phone)+"%",-194,31,13);for(let p=0;p<4;p++){const g=-291+p*65;h(g,106,25,0,On*2,5,M);for(let x=-1;x<=1;x++)u(g-18,106+x*8,g+18,106+x*8,3,"#656768")}for(const p of[18,150]){const g=p===18?Math.abs(e.v)*3.6:e.fuel;h(p,16,41,On*.77,On*2.23,3,"#72deed");for(let y=0;y<21;y++){const S=On*(.77+1.46*y/20),A=y%5?36:32;u(p+Math.cos(S)*39,16+Math.sin(S)*39,p+Math.cos(S)*A,16+Math.sin(S)*A,1.5,"#e8e6d6")}const x=On*(.77+1.46*g/100);u(p+Math.cos(x)*24,16+Math.sin(x)*24,p+Math.cos(x)*40,16+Math.sin(x)*40,3,"#ff7041"),f(String(Math.round(g)),p,19,23),f(p===18?"km/h":"fuel %",p,34,10)}f(n,84,21,19,"#ffcb76"),lt.translate(85,139),lt.scale(.76,.76),lt.rotate(e.steer*1.3),h(0,0,119,0,2*On,23,"#0b0c0e"),h(0,0,124,0,2*On,3,M),h(0,0,108,0,2*On,1,"#ab7352"),c(-10,-129,20,21,2,"#a95531");for(const p of[0,On,On*.5]){lt.save(),lt.rotate(p),c(31,-11,81,27,6,M),c(43,-8,58,18,4,"#141b20");for(let g=0;g<3;g++)c(51+g*16,-5,8,4,2,"#dad1b9");lt.restore()}if(c(-44,-41,88,84,34,"#1b1e20"),h(0,0,22,0,On*2,2,M),t===1)for(let p=0;p<3;p++){const g=p*On*2/3;u(0,0,21*Math.sin(g),-21*Math.cos(g),3,"#eaeaea")}else f(xi[t][1],0,4,12,"#fff",40);lt.restore()}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ou="188",Mp=0,dh=1,yp=2,sa=1,Sp=2,jr=3,ms=0,pn=1,fn=2,ur=0,ra=1,ph=2,mh=3,gh=4,bp=5,ir=100,Ep=101,wp=102,Tp=103,Ap=104,Rp=200,Cp=201,Pp=202,Lp=203,vd=204,xd=205,Ip=206,Np=207,Dp=208,Up=209,Fp=210,Op=211,Bp=212,kp=213,zp=214,ec=0,tc=1,nc=2,_a=3,ic=4,sc=5,rc=6,ac=7,lu=0,Hp=1,Gp=2,qi=0,Md=1,yd=2,Sd=3,bd=4,Ed=5,wd=6,Td=7,_h="attached",Vp="detached",Ad=300,gs=301,Ds=302,aa=303,vo=304,Ji=1e3,Mi=1001,Ao=1002,At=1003,xo=1004,oc=1005,qt=1006,Rd=1007,Ei=1008,xn=1009,Cd=1010,Pd=1011,va=1012,cu=1013,wi=1014,Mn=1015,si=1016,uu=1017,hu=1018,yr=1020,Ld=35902,Id=35899,Nd=1021,Dd=1022,jn=1023,Zi=1026,zi=1027,fu=1028,du=1029,Us=1030,pu=1031,mu=1033,Mo=33776,yo=33777,So=33778,bo=33779,lc=35840,cc=35841,uc=35842,hc=35843,fc=36196,dc=37492,pc=37496,mc=37488,gc=37489,Ro=37490,_c=37491,vc=37808,xc=37809,Mc=37810,yc=37811,Sc=37812,bc=37813,Ec=37814,wc=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Lc=37821,Ic=36492,Nc=36494,Dc=36495,Uc=36283,Fc=36284,Co=36285,Oc=36286,xa=2300,Ma=2301,hl=2302,vh=2303,xh=2400,Mh=2401,yh=2402,Wp=2500,Xp=0,Ud=1,Bc=2,qp=3200,Po=0,Yp=1,us="",Ot="srgb",Ln="srgb-linear",Lo="linear",pt="srgb",fl=7680,Kp=519,Jp=512,Zp=513,$p=514,Fd=515,jp=516,Qp=517,Od=518,Bd=519,kd=35044,Sh="300 es",Qn=2e3,ya=2001;function e1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function t1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n1(){const i=Sa("canvas");return i.style.display="block",i}const bh={};function Io(...i){const e="THREE."+i.shift();console.log(e,...i)}function zd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=zd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=zd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ei(...i){const e=i.join(" ");e in bh||(bh[e]=!0,Le(...i))}function i1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const s1={[ec]:ec,[nc]:rc,[ic]:ic,[_a]:sc,[tc]:tc,[rc]:nc,[ac]:ac,[sc]:_a};class ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Eh=1234567;const oa=Math.PI/180,Sr=180/Math.PI;function Ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function gu(i,e){return(i%e+e)%e}function r1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function a1(i,e,t){return i!==e?(t-i)/(e-i):0}function la(i,e,t){return(1-t)*i+t*e}function o1(i,e,t,n){return la(i,e,1-Math.exp(-t*n))}function l1(i,e=1){return e-Math.abs(gu(i,e*2)-e)}function c1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function u1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function h1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function f1(i,e){return i+Math.random()*(e-i)}function d1(i){return i*(.5-Math.random())}function p1(i){i!==void 0&&(Eh=i);let e=Eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m1(i){return i*oa}function g1(i){return i*Sr}function _1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function v1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function No(i){return Math.pow(2,Math.floor(Math.log2(i)))}function x1(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*_,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*_,o*c);break;case"ZYZ":i.set(l*_,l*d,o*u,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $o(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _u(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=$o(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Hd={DEG2RAD:oa,RAD2DEG:Sr,generateUUID:Ri,clamp:Ze,euclideanModulo:gu,mapLinear:r1,inverseLerp:a1,lerp:la,damp:o1,pingpong:l1,smoothstep:c1,smootherstep:u1,randInt:h1,randFloat:f1,randFloatSpread:d1,seededRandom:p1,degToRad:m1,radToDeg:g1,isPowerOfTwo:_1,ceilPowerOfTwo:v1,floorPowerOfTwo:No,setQuaternionFromProperEuler:x1,normalize:vu,denormalize:_u},Zu=class Zu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zu.prototype.isVector2=!0;let Ee=Zu;class ri{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],M=r[a+3];if(h!==M||l!==f||c!==d||u!==_){let p=l*f+c*d+u*_+h*M;p<0&&(f=-f,d=-d,_=-_,M=-M,p=-p);let g=1-o;if(p<.9995){const x=Math.acos(p),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+f*o,c=c*g+d*o,u=u*g+_*o,h=h*g+M*o}else{l=l*g+f*o,c=c*g+d*o,u=u*g+_*o,h=h*g+M*o;const x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+u*h+l*d-c*f,e[t+1]=l*_+u*f+c*h-o*d,e[t+2]=c*_+u*d+o*f-l*h,e[t+3]=u*_-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $u=class $u{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$u.prototype.isVector3=!0;let F=$u;const dl=new F,wh=new ri,ju=class ju{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],M=s[0],p=s[3],g=s[6],x=s[1],y=s[4],S=s[7],A=s[2],E=s[5],m=s[8];return r[0]=a*M+o*x+l*A,r[3]=a*p+o*y+l*E,r[6]=a*g+o*S+l*m,r[1]=c*M+u*x+h*A,r[4]=c*p+u*y+h*E,r[7]=c*g+u*S+h*m,r[2]=f*M+d*x+_*A,r[5]=f*p+d*y+_*E,r[8]=f*g+d*S+_*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,_=t*h+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=h*M,e[1]=(s*c-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(u*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=d*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ju.prototype.isMatrix3=!0;let We=ju;const pl=new We,Th=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M1(){const i={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ln]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}const nt=M1();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let zs;class y1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=Sa("canvas")),zs.width=e.width,zs.height=e.height;const s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let S1=0;class xu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?y1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let b1=0;const gl=new F;class Yt extends ks{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Mi,s=Mi,r=qt,a=Ei,o=jn,l=xn,c=Yt.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=Ri(),this.name="",this.source=new xu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Ad;Yt.DEFAULT_ANISOTROPY=1;const Qu=class Qu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ze(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],M=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,S=(d+1)/2,A=(g+1)/2,E=(u+f)/4,m=(h+M)/4,v=(_+p)/4;return y>S&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=m/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-_)*(p-_)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(h-M)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qu.prototype.isVector4=!0;let rt=Qu;class E1 extends ks{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new xu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends E1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gd extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class w1 extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=At,this.minFilter=At,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qo=class qo{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,_,M,p)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,_,M,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=_,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,d=a*h,_=o*u,M=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+_*c,t[5]=f-M*c,t[9]=-o*l,t[2]=M-f*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,_=c*u,M=c*h;t[0]=f+M*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-_,t[6]=M+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,_=c*u,M=c*h;t[0]=f-M*o,t[4]=-a*h,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*u,t[9]=M-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,_=o*u,M=o*h;t[0]=l*u,t[4]=_*c-d,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=M-f*h,t[8]=_*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+_,t[10]=f-M*h}else if(e.order==="XZY"){const f=a*l,d=a*c,_=o*l,M=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=a*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=o*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T1,e,A1)}lookAt(e,t,n){const s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),es.crossVectors(n,bn),es.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),es.crossVectors(n,bn)),es.normalize(),Da.crossVectors(bn,es),s[0]=es.x,s[4]=Da.x,s[8]=bn.x,s[1]=es.y,s[5]=Da.y,s[9]=bn.y,s[2]=es.z,s[6]=Da.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],M=n[6],p=n[10],g=n[14],x=n[3],y=n[7],S=n[11],A=n[15],E=s[0],m=s[4],v=s[8],w=s[12],b=s[1],R=s[5],P=s[9],I=s[13],U=s[2],z=s[6],G=s[10],O=s[14],Y=s[3],D=s[7],V=s[11],ee=s[15];return r[0]=a*E+o*b+l*U+c*Y,r[4]=a*m+o*R+l*z+c*D,r[8]=a*v+o*P+l*G+c*V,r[12]=a*w+o*I+l*O+c*ee,r[1]=u*E+h*b+f*U+d*Y,r[5]=u*m+h*R+f*z+d*D,r[9]=u*v+h*P+f*G+d*V,r[13]=u*w+h*I+f*O+d*ee,r[2]=_*E+M*b+p*U+g*Y,r[6]=_*m+M*R+p*z+g*D,r[10]=_*v+M*P+p*G+g*V,r[14]=_*w+M*I+p*O+g*ee,r[3]=x*E+y*b+S*U+A*Y,r[7]=x*m+y*R+S*z+A*D,r[11]=x*v+y*P+S*G+A*V,r[15]=x*w+y*I+S*O+A*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],M=e[7],p=e[11],g=e[15],x=l*d-c*f,y=o*d-c*h,S=o*f-l*h,A=a*d-c*u,E=a*f-l*u,m=a*h-o*u;return t*(M*x-p*y+g*S)-n*(_*x-p*A+g*E)+s*(_*y-M*A+g*m)-r*(_*S-M*E+p*m)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],M=e[13],p=e[14],g=e[15],x=t*o-n*a,y=t*l-s*a,S=t*c-r*a,A=n*l-s*o,E=n*c-r*o,m=s*c-r*l,v=u*M-h*_,w=u*p-f*_,b=u*g-d*_,R=h*p-f*M,P=h*g-d*M,I=f*g-d*p,U=x*I-y*P+S*R+A*b-E*w+m*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/U;return e[0]=(o*I-l*P+c*R)*z,e[1]=(s*P-n*I-r*R)*z,e[2]=(M*m-p*E+g*A)*z,e[3]=(f*E-h*m-d*A)*z,e[4]=(l*b-a*I-c*w)*z,e[5]=(t*I-s*b+r*w)*z,e[6]=(p*S-_*m-g*y)*z,e[7]=(u*m-f*S+d*y)*z,e[8]=(a*P-o*b+c*v)*z,e[9]=(n*b-t*P-r*v)*z,e[10]=(_*E-M*S+g*x)*z,e[11]=(h*S-u*E-d*x)*z,e[12]=(o*w-a*R-l*v)*z,e[13]=(t*R-n*w+s*v)*z,e[14]=(M*y-_*A-p*x)*z,e[15]=(u*A-h*y+f*x)*z,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,_=r*h,M=a*u,p=a*h,g=o*h,x=l*c,y=l*u,S=l*h,A=n.x,E=n.y,m=n.z;return s[0]=(1-(M+g))*A,s[1]=(d+S)*A,s[2]=(_-y)*A,s[3]=0,s[4]=(d-S)*E,s[5]=(1-(f+g))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(_+y)*m,s[9]=(p-x)*m,s[10]=(1-(f+M))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length();const o=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);const c=1/a,u=1/o,h=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Qn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let _,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===Qn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===ya)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let _,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===Qn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===ya)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qo.prototype.isMatrix4=!0;let Ye=qo;const Hs=new F,Yn=new Ye,T1=new F(0,0,0),A1=new F(1,1,1),es=new F,Da=new F,bn=new F,Rh=new Ye,Ch=new ri;class $i{constructor(e=0,t=0,n=0,s=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Vd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let R1=0;const Ph=new F,Gs=new ri,Pi=new Ye,Ua=new F,Or=new F,C1=new F,P1=new ri,Lh=new F(1,0,0),Ih=new F(0,1,0),Nh=new F(0,0,1),Dh={type:"added"},L1={type:"removed"},Vs={type:"childadded",child:null},_l={type:"childremoved",child:null};let vl=!0,xl=!0;class Pt extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new F,t=new $i,n=new ri,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new We}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=xl,this.matrixWorldNeedsUpdate=!1,this.layers=new Vd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Nh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Or,Ua,this.up):Pi.lookAt(Ua,Or,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Pi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L1),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,C1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,P1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl=e}}Pt.DEFAULT_UP=new F(0,1,0);class ft extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const I1={type:"move"};class Ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const p=t.getJointPose(M,n),g=this._getHandJoint(c,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function yl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=gu(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yl(a,r,e+1/3),this.g=yl(a,r,e),this.b=yl(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=Wd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return nt.workingToColorSpace(sn.copy(this),e),Math.round(Ze(sn.r*255,0,255))*65536+Math.round(Ze(sn.g*255,0,255))*256+Math.round(Ze(sn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(sn.copy(this),t);const n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Ot){nt.workingToColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,s=sn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Es),Kn.s===0&&(Kn.h=Es.h),Es.s===0&&(Es.h=Kn.h);const n=la(Kn.h,Es.h,t),s=la(Kn.s,Es.s,t),r=la(Kn.l,Es.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new Re;Re.NAMES=Wd;class Mu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new Mu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class N1 extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jn=new F,Li=new F,Sl=new F,Ii=new F,Ws=new F,Xs=new F,Uh=new F,bl=new F,El=new F,wl=new F,Tl=new rt,Al=new rt,Rl=new rt;class hs{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Li.subVectors(n,t),Sl.subVectors(e,t);const a=Jn.dot(Jn),o=Jn.dot(Li),l=Jn.dot(Sl),c=Li.dot(Li),u=Li.dot(Sl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,_=(a*u-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Tl.setScalar(0),Al.setScalar(0),Rl.setScalar(0),Tl.fromBufferAttribute(e,t),Al.fromBufferAttribute(e,n),Rl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Tl,r.x),a.addScaledVector(Al,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Li.subVectors(e,t),Jn.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Jn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hs.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hs.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return hs.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return hs.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hs.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ws.subVectors(s,n),Xs.subVectors(r,n),bl.subVectors(e,n);const l=Ws.dot(bl),c=Xs.dot(bl);if(l<=0&&c<=0)return t.copy(n);El.subVectors(e,s);const u=Ws.dot(El),h=Xs.dot(El);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ws,a);wl.subVectors(e,r);const d=Ws.dot(wl),_=Xs.dot(wl);if(_>=0&&d<=_)return t.copy(r);const M=d*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Xs,o);const p=u*_-d*h;if(p<=0&&h-u>=0&&d-_>=0)return Uh.subVectors(r,s),o=(h-u)/(h-u+(d-_)),t.copy(s).addScaledVector(Uh,o);const g=1/(p+M+f);return a=M*g,o=f*g,t.copy(n).addScaledVector(Ws,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ai{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Br),Oa.subVectors(this.max,Br),qs.subVectors(e.a,Br),Ys.subVectors(e.b,Br),Ks.subVectors(e.c,Br),!Cl(D1,qs,Ys,Ks,Oa)))return!1;ts.subVectors(Ys,qs),ns.subVectors(Ks,Ys),ws.subVectors(qs,Ks);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-ws.z,ws.y,ts.z,0,-ts.x,ns.z,0,-ns.x,ws.z,0,-ws.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-ws.y,ws.x,0];return Cl(t,qs,Ys,Ks,Oa)?(Ba.crossVectors(ts,ns),t=[Ba.x,Ba.y,Ba.z],Cl(t,qs,Ys,Ks,Oa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ni=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,Fa=new ai,qs=new F,Ys=new F,Ks=new F,ts=new F,ns=new F,ws=new F,Br=new F,Oa=new F,Ba=new F,Ts=new F,D1=[1,0,0,0,1,0,0,0,1];function Cl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);const o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),u=n.dot(Ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Gt=new F,ka=new Ee;let U1=0;class Pn extends ks{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kd,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?$o(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_u(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vu(e,this.array)}}class Xd extends Pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qd extends Pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class He extends Pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const F1=new ai,kr=new F,Pl=new F;class Ci{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):F1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);const t=kr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Pl)),this.expandByPoint(kr.copy(e.center).sub(Pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let O1=0;const Bn=new Ye,Ll=new Pt,Js=new F,En=new ai,zr=new ai,hi=new F,za=new F,Ha=new F;class gt extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(e1(e)?qd:Xd)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,En.min),Ha.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(za.addVectors(En.min,zr.min),Ha.addVectors(En.max,zr.max),En.expandByPoint(za),En.expandByPoint(Ha)):(En.expandByPoint(zr.min),En.expandByPoint(zr.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hi));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)hi.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(e,c),hi.add(Js)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new F,l[w]=new F;const u=new F,h=new F,f=new F,d=new Ee,_=new Ee,M=new Ee,p=new F,g=new F;function x(w,b,R){c[w]=c[b]=c[R]=1,u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,w),_.fromBufferAttribute(r,b),M.fromBufferAttribute(r,R),h.sub(u),f.sub(u),_.sub(d),M.sub(d);const P=1/(_.x*M.y-M.x*_.y);isFinite(P)&&(p.copy(h).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(P),g.copy(f).multiplyScalar(_.x).addScaledVector(h,-M.x).multiplyScalar(P),o[w].add(p),o[b].add(p),o[R].add(p),l[w].add(g),l[b].add(g),l[R].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let w=0,b=y.length;w<b;++w){const R=y[w],P=R.start,I=R.count;for(let U=P,z=Math.min(e.count,P+I);U<z;U+=3)x(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const S=new F,A=new F,E=new F,m=new F;function v(w){E.fromBufferAttribute(s,w),m.copy(E);const b=o[w];S.copy(b),S.sub(E.multiplyScalar(E.dot(b))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),A.crossVectors(m,b);const P=A.dot(l[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,P)}for(let w=0,b=n.count;w<b;++w)c[w]&&v(w);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){const _=e.getX(f+0),M=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hi.fromBufferAttribute(e,t),hi.normalize(),e.setXYZ(t,hi.x,hi.y,hi.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,_=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*u;for(let g=0;g<u;g++)f[_++]=c[d++]}return new Pn(f,u,h)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class B1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kd,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Fh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Fh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Fh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const on=new F;class yu{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$o(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_u(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vu(e,this.data.array)}}const Il=new F,k1=new F,z1=new We;class Bi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Il.subVectors(n,t).cross(k1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||z1.getNormalMatrix(e),s=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let H1=0;class ii extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=ra,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=xd,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ga=new F,Oh=new F;class G1 extends Pt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,s=t.length;n<s;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);const s=this.levels;let r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Ga.setFromMatrixPosition(this.matrixWorld);const s=e.ray.origin.distanceTo(Ga);this.getObjectForDistance(s).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){Ga.setFromMatrixPosition(e.matrixWorld),Oh.setFromMatrixPosition(this.matrixWorld);const n=Ga.distanceTo(Oh)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){const a=t[s].distance,o=a*(1-Math.min(t[s].hysteresis,1));n>o&&(t[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){const t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];const n=this.levels;for(let s=0,r=n.length;s<r;s++){const a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}}const Di=new F,Nl=new F,Va=new F,Wa=new F;class jo{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nl.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Wa.copy(this.origin).sub(Nl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Va),o=Wa.dot(this.direction),l=-Wa.dot(Va),c=Wa.lengthSq(),u=Math.abs(1-a*a);let h,f,d,_;if(u>0)if(h=a*l-o,f=a*o-l,_=r*u,h>=0)if(f>=-_)if(f<=_){const M=1/u;h*=M,f*=M,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nl).addScaledVector(Va,f),d}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);const n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,_=t.x-a.x,M=t.y-a.y,p=t.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,S=Math.abs(l),A=Math.abs(c),E=Math.abs(u);let m,v,w,b,R,P,I,U,z,G,O,Y;if(S>=A&&S>=E?(w=l,P=h,z=_,Y=g,l>=0?(m=c,v=u,b=f,R=d,I=M,U=p,G=x,O=y):(m=u,v=c,b=d,R=f,I=p,U=M,G=y,O=x)):A>=E?(w=c,P=f,z=M,Y=x,c>=0?(m=u,v=l,b=d,R=h,I=p,U=_,G=y,O=g):(m=l,v=u,b=h,R=d,I=_,U=p,G=g,O=y)):(w=u,P=d,z=p,Y=y,u>=0?(m=l,v=c,b=h,R=f,I=_,U=M,G=g,O=x):(m=c,v=l,b=f,R=h,I=M,U=_,G=x,O=g)),w===0)return null;const D=m/w,V=v/w,ee=1/w,ae=b-D*P,me=R-V*P,J=I-D*z,le=U-V*z,Se=G-D*Y,Ie=O-V*Y,_e=Se*le-Ie*J,Ge=ae*Ie-me*Se,zt=J*me-le*ae;if(s){if(_e<0||Ge<0||zt<0)return null}else if((_e<0||Ge<0||zt<0)&&(_e>0||Ge>0||zt>0))return null;const Fe=_e+Ge+zt;if(Fe===0)return null;const dt=ee*(_e*P+Ge*z+zt*Y);return(Fe>0?dt<0:dt>0)?null:this.at(dt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bh=new Ye,As=new jo,Xa=new Ci,kh=new F,qa=new F,Ya=new F,Ka=new F,zh=new F,Hh=new F,Gh=new F,Ja=new Ee,Za=new Ee,$a=new Ee,Dl=new rt,ja=new rt,Vh=new F,Qa=new F;class Ue extends Pt{constructor(e=new gt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){ja.setScalar(0);for(let c=0,u=a.length;c<u;c++){const h=l[c];h!==0&&(Dl.fromBufferAttribute(a[c],t),o?ja.addScaledVector(Dl,h):ja.addScaledVector(Dl.sub(n),h))}n.add(ja)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(Xa.containsPoint(As.origin)===!1&&(As.intersectSphere(Xa,kh)===null||As.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),As.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],g=a[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,A=y;S<A;S+=3){const E=o.getX(S),m=o.getX(S+1),v=o.getX(S+2);s=eo(this,g,e,n,c,u,h,E,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let p=_,g=M;p<g;p+=3){const x=o.getX(p),y=o.getX(p+1),S=o.getX(p+2);s=eo(this,a,e,n,c,u,h,x,y,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],g=a[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=x,A=y;S<A;S+=3){const E=S,m=S+1,v=S+2;s=eo(this,g,e,n,c,u,h,E,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let p=_,g=M;p<g;p+=3){const x=p,y=p+1,S=p+2;s=eo(this,a,e,n,c,u,h,x,y,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function V1(i,e,t,n,s,r,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Qa);return c<t.near||c>t.far?null:{distance:c,point:Qa.clone(),object:i}}function eo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,qa),i.getVertexAttribute("position",l,Ya),i.getVertexAttribute("position",c,Ka);const u=V1(i,e,t,n,qa,Ya,Ka,Vh);if(u){const h=new F;hs.getBarycoord(Vh,qa,Ya,Ka,h),s&&(i.getVertexAttribute("uv",o,Ja),i.getVertexAttribute("uv",l,Za),i.getVertexAttribute("uv",c,$a),u.uv=new Ee().addScaledVector(Ja,h.x).addScaledVector(Za,h.y).addScaledVector($a,h.z)),r&&(i.getVertexAttribute("uv1",o,Ja),i.getVertexAttribute("uv1",l,Za),i.getVertexAttribute("uv1",c,$a),u.uv1=new Ee().addScaledVector(Ja,h.x).addScaledVector(Za,h.y).addScaledVector($a,h.z)),a&&(i.getVertexAttribute("normal",o,zh),i.getVertexAttribute("normal",l,Hh),i.getVertexAttribute("normal",c,Gh),u.normal=new F().addScaledVector(zh,h.x).addScaledVector(Hh,h.y).addScaledVector(Gh,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};hs.getNormal(qa,Ya,Ka,f.normal),u.face=f,u.barycoord=h}return u}const Hr=new rt,Wh=new rt,Xh=new rt,qh=new rt,Gr=new rt,to=new F,Ul=new Ci,Yh=new Ye,Fl=new jo;class W1 extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_h,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ci),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(s),e.ray.intersectsSphere(Ul)!==!1&&(Yh.copy(s).invert(),Fl.copy(e.ray).applyMatrix4(Yh),!(this.boundingBox!==null&&Fl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Gr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Gr),n.x=Gr.x,n.y=Gr.y,n.z=Gr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Wh.fromBufferAttribute(s.attributes.skinIndex,e),Xh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Hr.copy(t),t.set(0,0,0,0)):(Hr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=Xh.getComponent(r);if(a!==0){const o=Wh.getComponent(r);qh.copy(Hr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(qh,a)}}return t.isVector4&&(t.w=Hr.w),t.applyMatrix4(this.bindMatrixInverse)}}class Yd extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class La extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=At,u=At,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kh=new Ye,X1=new Ye;class Su{constructor(e=[],t=[]){this.uuid=Ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:X1;Kh.multiplyMatrices(o,t[r]),Kh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Su(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new La(t,e,e,jn,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new Yd),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Do extends Pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zs=new Ye,Jh=new Ye,no=[],Zh=new ai,q1=new Ye,Vr=new Ue,Wr=new Ci;class bu extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Do(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,q1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Zh.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Zh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Wr.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),Jh.multiplyMatrices(n,Zs),Vr.matrixWorld=Jh,Vr.raycast(e,no);for(let a=0,o=no.length;a<o;a++){const l=no[a];l.instanceId=r,l.object=this,t.push(l)}no.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Do(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new La(new Float32Array(s*this.count),s,this.count,fu,Mn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Rs=new Ci,Y1=new Ee(.5,.5),io=new F;class ba{constructor(e=new Bi,t=new Bi,n=new Bi,s=new Bi,r=new Bi,a=new Bi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],M=r[9],p=r[10],g=r[11],x=r[12],y=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,d-u,g-_,A-x).normalize(),s[1].setComponents(c+a,d+u,g+_,A+x).normalize(),s[2].setComponents(c+o,d+h,g+M,A+y).normalize(),s[3].setComponents(c-o,d-h,g-M,A-y).normalize(),n)s[4].setComponents(l,f,p,S).normalize(),s[5].setComponents(c-l,d-f,g-p,A-S).normalize();else if(s[4].setComponents(c-l,d-f,g-p,A-S).normalize(),t===Qn)s[5].setComponents(c+l,d+f,g+p,A+S).normalize();else if(t===ya)s[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);const t=Y1.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(io.x=s.normal.x>0?e.max.x:e.min.x,io.y=s.normal.y>0?e.max.y:e.min.y,io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $h=new Ye;class Eu{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];$h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ba),n[s].setFromProjectionMatrix($h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ba),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Eu().copy(this)}}class Kd extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Uo=new F,Fo=new F,jh=new Ye,Xr=new jo,so=new Ci,Ol=new F,Qh=new F;class wu extends Pt{constructor(e=new gt,t=new Kd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uo.fromBufferAttribute(t,s-1),Fo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uo.distanceTo(Fo);e.setAttribute("lineDistance",new He(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,e.ray.intersectsSphere(so)===!1)return;jh.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(jh);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let M=d,p=_-1;M<p;M+=c){const g=u.getX(M),x=u.getX(M+1),y=ro(this,e,Xr,l,g,x,M);y&&t.push(y)}if(this.isLineLoop){const M=u.getX(_-1),p=u.getX(d),g=ro(this,e,Xr,l,M,p,_-1);g&&t.push(g)}}else{const d=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let M=d,p=_-1;M<p;M+=c){const g=ro(this,e,Xr,l,M,M+1,M);g&&t.push(g)}if(this.isLineLoop){const M=ro(this,e,Xr,l,_-1,d,_-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ro(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Uo.fromBufferAttribute(o,s),Fo.fromBufferAttribute(o,r),t.distanceSqToSegment(Uo,Fo,Ol,Qh)>n)return;Ol.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ol);if(!(c<e.near||c>e.far))return{distance:c,point:Qh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ef=new F,tf=new F;class K1 extends wu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ef.fromBufferAttribute(t,s),tf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ef.distanceTo(tf);e.setAttribute("lineDistance",new He(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class J1 extends wu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Tu extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nf=new Ye,kc=new jo,ao=new Ci,oo=new F;class Jd extends Pt{constructor(e=new gt,t=new Tu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;nf.copy(s).invert(),kc.copy(e.ray).applyMatrix4(nf);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,M=d;_<M;_++){const p=c.getX(_);oo.fromBufferAttribute(h,p),sf(oo,p,l,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let _=f,M=d;_<M;_++)oo.fromBufferAttribute(h,_),sf(oo,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sf(i,e,t,n,s,r,a){const o=kc.distanceSqToPoint(i);if(o<t){const l=new F;kc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Zd extends Yt{constructor(e=[],t=gs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qo extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class br extends Yt{constructor(e,t,n=wi,s,r,a,o=At,l=At,c,u=Zi,h=1){if(u!==Zi&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class $d extends br{constructor(e,t=wi,n=gs,s,r,a=At,o=At,l,c=Zi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class jd extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Rt extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(h,2));function _(M,p,g,x,y,S,A,E,m,v,w){const b=S/m,R=A/v,P=S/2,I=A/2,U=E/2,z=m+1,G=v+1;let O=0,Y=0;const D=new F;for(let V=0;V<G;V++){const ee=V*R-I;for(let ae=0;ae<z;ae++){const me=ae*b-P;D[M]=me*x,D[p]=ee*y,D[g]=U,c.push(D.x,D.y,D.z),D[M]=0,D[p]=0,D[g]=E>0?1:-1,u.push(D.x,D.y,D.z),h.push(ae/m),h.push(1-V/v),O+=1}}for(let V=0;V<v;V++)for(let ee=0;ee<m;ee++){const ae=f+ee+z*V,me=f+ee+z*(V+1),J=f+(ee+1)+z*(V+1),le=f+(ee+1)+z*V;l.push(ae,me,le),l.push(me,J,le),Y+=6}o.addGroup(d,Y,w),d+=Y,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class fr extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new F,u=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ut extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let _=0;const M=[],p=n/2;let g=0;x(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function x(){const S=new F,A=new F;let E=0;const m=(t-e)/n;for(let v=0;v<=r;v++){const w=[],b=v/r,R=b*(t-e)+e;for(let P=0;P<=s;P++){const I=P/s,U=I*l+o,z=Math.sin(U),G=Math.cos(U);A.x=R*z,A.y=-b*n+p,A.z=R*G,h.push(A.x,A.y,A.z),S.set(z,m,G).normalize(),f.push(S.x,S.y,S.z),d.push(I,1-b),w.push(_++)}M.push(w)}for(let v=0;v<s;v++)for(let w=0;w<r;w++){const b=M[w][v],R=M[w+1][v],P=M[w+1][v+1],I=M[w][v+1];(e>0||w!==0)&&(u.push(b,R,I),E+=3),(t>0||w!==r-1)&&(u.push(R,P,I),E+=3)}c.addGroup(g,E,0),g+=E}function y(S){const A=_,E=new Ee,m=new F;let v=0;const w=S===!0?e:t,b=S===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,p*b,0),f.push(0,b,0),d.push(.5,.5),_++;const R=_;for(let P=0;P<=s;P++){const U=P/s*l+o,z=Math.cos(U),G=Math.sin(U);m.x=w*G,m.y=p*b,m.z=w*z,h.push(m.x,m.y,m.z),f.push(0,b,0),E.x=z*.5+.5,E.y=G*.5*b+.5,d.push(E.x,E.y),_++}for(let P=0;P<s;P++){const I=A+P,U=R+P;S===!0?u.push(U,U+1,I):u.push(U+1,U,I),v+=3}c.addGroup(g,v,S===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _s extends Ut{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new _s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class el extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new F,S=new F,A=new F;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],S),d(t[E+2],A),l(y,S,A,x)}function l(x,y,S,A){const E=A+1,m=[];for(let v=0;v<=E;v++){m[v]=[];const w=x.clone().lerp(S,v/E),b=y.clone().lerp(S,v/E),R=E-v;for(let P=0;P<=R;P++)P===0&&v===E?m[v][P]=w:m[v][P]=w.clone().lerp(b,P/R)}for(let v=0;v<E;v++)for(let w=0;w<2*(E-v)-1;w++){const b=Math.floor(w/2);w%2===0?(f(m[v][b+1]),f(m[v+1][b]),f(m[v][b])):(f(m[v][b+1]),f(m[v+1][b+1]),f(m[v+1][b]))}}function c(x){const y=new F;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(x),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function u(){const x=new F;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const S=p(x)/2/Math.PI+.5,A=g(x)/Math.PI+.5;a.push(S,1-A)}_(),h()}function h(){for(let x=0;x<a.length;x+=6){const y=a[x+0],S=a[x+2],A=a[x+4],E=Math.max(y,S,A),m=Math.min(y,S,A);E>.9&&m<.1&&(y<.2&&(a[x+0]+=1),S<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){const S=x*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function _(){const x=new F,y=new F,S=new F,A=new F,E=new Ee,m=new Ee,v=new Ee;for(let w=0,b=0;w<r.length;w+=9,b+=6){x.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),E.set(a[b+0],a[b+1]),m.set(a[b+2],a[b+3]),v.set(a[b+4],a[b+5]),A.copy(x).add(y).add(S).divideScalar(3);const R=p(A);M(E,b+0,x,R),M(m,b+2,y,R),M(v,b+4,S,R)}}function M(x,y,S,A){A<0&&x.x===1&&(a[y]=x.x-1),S.x===0&&S.z===0&&(a[y]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.vertices,e.indices,e.radius,e.detail)}}class Au extends el{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Au(e.radius,e.detail)}}class ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new Ye;for(let d=0;d<=e;d++){const _=d/e;s[d]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ze(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Qd extends ji{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Z1 extends Qd{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ru(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const rf=new F,af=new F,Bl=new Ru,kl=new Ru,zl=new Ru;class Cu extends ji{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(af.subVectors(s[0],s[1]).add(s[0]),c=af);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(rf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rf),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),d),M=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);M<1e-4&&(M=1),_<1e-4&&(_=M),p<1e-4&&(p=M),Bl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,_,M,p),kl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,_,M,p),zl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,_,M,p)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),kl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),zl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Bl.calc(l),kl.calc(l),zl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function of(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function $1(i,e){const t=1-i;return t*t*e}function j1(i,e){return 2*(1-i)*i*e}function Q1(i,e){return i*i*e}function ca(i,e,t,n){return $1(i,e)+j1(i,t)+Q1(i,n)}function em(i,e){const t=1-i;return t*t*t*e}function tm(i,e){const t=1-i;return 3*t*t*i*e}function nm(i,e){return 3*(1-i)*i*i*e}function im(i,e){return i*i*i*e}function ua(i,e,t,n,s){return em(i,e)+tm(i,t)+nm(i,n)+im(i,s)}class sm extends ji{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,s.x,r.x,a.x,o.x),ua(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rm extends ji{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ua(e,s.x,r.x,a.x,o.x),ua(e,s.y,r.y,a.y,o.y),ua(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class am extends ji{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class om extends ji{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lm extends ji{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ca(e,s.x,r.x,a.x),ca(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e0 extends ji{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ca(e,s.x,r.x,a.x),ca(e,s.y,r.y,a.y),ca(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cm extends ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(of(o,l.x,c.x,u.x,h.x),of(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}}var um=Object.freeze({__proto__:null,ArcCurve:Z1,CatmullRomCurve3:Cu,CubicBezierCurve:sm,CubicBezierCurve3:rm,EllipseCurve:Qd,LineCurve:am,LineCurve3:om,QuadraticBezierCurve:lm,QuadraticBezierCurve3:e0,SplineCurve:cm});class ls extends el{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ls(e.radius,e.detail)}}class Pu extends gt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new F,f=new Ee,d=new F,_=new F,M=new F;let p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,M.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,_.copy(d),d.x+=M.x,d.y+=M.y,d.z+=M.z,d.normalize(),l.push(d.x,d.y,d.z),M.copy(_)}for(let x=0;x<=t;x++){const y=n+x*u*s,S=Math.sin(y),A=Math.cos(y);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*S,h.y=e[E].y,h.z=e[E].x*A,a.push(h.x,h.y,h.z),f.x=x/t,f.y=E/(e.length-1),o.push(f.x,f.y);const m=l[3*E+0]*S,v=l[3*E+1],w=l[3*E+0]*A;c.push(m,v,w)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){const S=y+x*e.length,A=S,E=S+e.length,m=S+e.length+1,v=S+1;r.push(A,E,v),r.push(m,v,E)}this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("uv",new He(o,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pu(e.points,e.segments,e.phiStart,e.phiLength)}}class oi extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],_=[],M=[],p=[];for(let g=0;g<u;g++){const x=g*f-a;for(let y=0;y<c;y++){const S=y*h-r;_.push(S,-x,0),M.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,S=x+c*(g+1),A=x+1+c*(g+1),E=x+1+c*g;d.push(y,S,E),d.push(S,A,E)}this.setIndex(d),this.setAttribute("position",new He(_,3)),this.setAttribute("normal",new He(M,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tr extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new F,f=new F,d=[],_=[],M=[],p=[];for(let g=0;g<=n;g++){const x=[],y=g/n,S=a+y*o,A=e*Math.cos(S),E=Math.sqrt(e*e-A*A);let m=0;g===0&&a===0?m=.5/t:g===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){const w=v/t,b=s+w*r;h.x=-E*Math.cos(b),h.y=A,h.z=E*Math.sin(b),_.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),p.push(w+m,1-y),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const y=u[g][x+1],S=u[g][x],A=u[g+1][x],E=u[g+1][x+1];(g!==0||a>0)&&d.push(y,S,E),(g!==n-1||l<Math.PI)&&d.push(S,A,E)}this.setIndex(d),this.setAttribute("position",new He(_,3)),this.setAttribute("normal",new He(M,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class li extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],h=[],f=new F,d=new F,_=new F;for(let M=0;M<=n;M++){const p=a+M/n*o;for(let g=0;g<=s;g++){const x=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),_.subVectors(d,f).normalize(),u.push(_.x,_.y,_.z),h.push(g/s),h.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){const g=(s+1)*M+p-1,x=(s+1)*(M-1)+p-1,y=(s+1)*(M-1)+p,S=(s+1)*M+p;l.push(g,x,S),l.push(x,y,S)}this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class tl extends gt{constructor(e=new e0(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new Ee;let u=new F;const h=[],f=[],d=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function M(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),x(),g()}function p(y){u=e.getPointAt(y/t,u);const S=a.normals[y],A=a.binormals[y];for(let E=0;E<=s;E++){const m=E/s*Math.PI*2,v=Math.sin(m),w=-Math.cos(m);l.x=w*S.x+v*A.x,l.y=w*S.y+v*A.y,l.z=w*S.z+v*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let S=1;S<=s;S++){const A=(s+1)*(y-1)+(S-1),E=(s+1)*y+(S-1),m=(s+1)*y+S,v=(s+1)*(y-1)+S;_.push(A,E,v),_.push(E,m,v)}}function x(){for(let y=0;y<=t;y++)for(let S=0;S<=s;S++)c.x=y/t,c.y=S/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new tl(new um[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Er(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(lf(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lf(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=Er(i[t]);for(const s in n)e[s]=n[s]}return e}function lf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function t0(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const n0={clone:Er,merge:ln};var fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ti extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class pm extends Ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vt extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class In extends vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mm extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=lu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gm extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _m extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vm(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function cf(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function xm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Ar{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Mm extends Ar{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:r=e,o=2*t-n;break;case yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:a=e,l=2*n-t;break;case yh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),M=_*_,p=M*_,g=-f*p+2*f*M-f*_,x=(1+f)*p+(-1.5-2*f)*M+(-.5+f)*_+1,y=(-1-d)*p+(1.5+d)*M+.5*_,S=d*p-d*M;for(let A=0;A!==o;++A)r[A]=g*a[u+A]+x*a[c+A]+y*a[l+A]+S*a[h+A];return r}}class ym extends Ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}}class Sm extends Ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class bm extends Ar{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const _=(n-t)/(s-t),M=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*_;return r}const f=o*2,d=e-1;for(let _=0;_!==o;++_){const M=a[c+_],p=a[l+_],g=d*f+_*2,x=h[g],y=h[g+1],S=e*f+_*2,A=u[S],E=u[S+1],m=wm(n,t,x,A,s);r[_]=i0(m,M,y,E,p)}return r}}function i0(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Em(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=i0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=Em(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ci{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Qr(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ym(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new bm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xa:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break;case vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Qr(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Qr(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&t1(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hl,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){const M=t[h+_];if(M!==t[f+_]||M!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Qr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function uf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Ma;class Rr extends ci{constructor(e,t,n){super(e,t,n)}}Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=xa;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;class s0 extends ci{constructor(e,t,n,s){super(e,t,n,s)}}s0.prototype.ValueTypeName="color";class Ea extends ci{constructor(e,t,n,s){super(e,t,n,s)}}Ea.prototype.ValueTypeName="number";class Tm extends Ar{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}}class wa extends ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Tm(this.times,this.values,this.getValueSize(),e)}}wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;class Cr extends ci{constructor(e,t,n){super(e,t,n)}}Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=xa;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;class Oo extends ci{constructor(e,t,n,s){super(e,t,n,s)}}Oo.prototype.ValueTypeName="vector";class Am{constructor(e="",t=-1,n=[],s=Wp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Cm(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ci.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=vm(l);l=cf(l,1,u),c=cf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ea(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Rm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ea;case"vector":case"vector2":case"vector3":case"vector4":return Oo;case"color":return s0;case"quaternion":return wa;case"bool":case"boolean":return Rr;case"string":return Cr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Cm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Rm(i.type);if(i.times===void 0){const n=[],s=[];xm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Qr(i.settings)&&(t.settings={inTangents:cs(i.settings.inTangents,Float32Array),outTangents:cs(i.settings.outTangents,Float32Array)}),t}const Vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ff(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ff(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ff(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Pm{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],_=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Lm=new Pm;class Pr{constructor(e){this.manager=e!==void 0?e:Lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class Im extends Error{constructor(e,t){super(e),this.response=t}}class r0 extends Pr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Vi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Ui[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0;let M=0;const p=new ReadableStream({start(g){x();function x(){h.read().then(({done:y,value:S})=>{if(y)g.close();else{M+=S.byteLength;const A=new ProgressEvent("progress",{lengthComputable:_,loaded:M,total:d});for(let E=0,m=u.length;E<m;E++){const v=u[E];v.onProgress&&v.onProgress(A)}g.enqueue(S),x()}},y=>{g.error(y)})}}});return new Response(p)}else throw new Im(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(_=>d.decode(_))}}}).then(c=>{Vi.add(`file:${e}`,c);const u=Ui[e];delete Ui[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{const u=Ui[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ui[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const $s=new WeakMap;class Nm extends Pr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Vi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=$s.get(a);h===void 0&&(h=[],$s.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Sa("img");function l(){u(),t&&t(this);const h=$s.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}$s.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Vi.remove(`image:${e}`);const f=$s.get(this)||[];for(let d=0;d<f.length;d++){const _=f[d];_.onError&&_.onError(h)}$s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class a0 extends Pr{constructor(e){super(e)}load(e,t,n,s){const r=new Yt,a=new Nm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class nl extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Dm extends nl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Hl=new Ye,df=new F,pf=new F;class Lu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ya||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const lo=new F,co=new ri,fi=new F;let o0=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lo,co,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lo,co,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}};const is=new F,mf=new Ee,gf=new Ee;class un extends o0{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,mf,gf),t.subVectors(gf,mf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(oa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Um extends Lu{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Sr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class l0 extends nl{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Um}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Fm extends Lu{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}}class Iu extends nl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Nu extends o0{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Om extends Lu{constructor(){super(new Nu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class c0 extends nl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Om}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ha{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Gl=new WeakMap;class Bm extends Pr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Vi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Gl.has(a)===!0?(s&&s(Gl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Gl.set(l,c),Vi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Vi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const js=-90,Qs=1;class Du extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(js,Qs,e,t);s.layers=this.layers,this.add(s);const r=new un(js,Qs,e,t);r.layers=this.layers,this.add(r);const a=new un(js,Qs,e,t);a.layers=this.layers,this.add(a);const o=new un(js,Qs,e,t);o.layers=this.layers,this.add(o);const l=new un(js,Qs,e,t);l.layers=this.layers,this.add(l);const c=new un(js,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class km extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Uu="\\[\\]\\.:\\/",zm=new RegExp("["+Uu+"]","g"),Fu="[^"+Uu+"]",Hm="[^"+Uu.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",Fu),Vm=/(WCOD+)?/.source.replace("WCOD",Hm),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),qm=new RegExp("^"+Gm+Vm+Wm+Xm+"$"),Ym=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"];class Km{constructor(e,t,n){const s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(e){const t=qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(n)||uo.includes(t.objectIndex)||uo.includes(s)||uo.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=Km;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function _f(i,e,t,n){const s=Jm(n);switch(t){case Nd:return i*e;case fu:return i*e/s.components*s.byteLength;case du:return i*e/s.components*s.byteLength;case Us:return i*e*2/s.components*s.byteLength;case pu:return i*e*2/s.components*s.byteLength;case Dd:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case mu:return i*e*4/s.components*s.byteLength;case Mo:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:case hc:return Math.max(i,16)*Math.max(e,8)/4;case lc:case uc:return Math.max(i,8)*Math.max(e,8)/2;case fc:case dc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:case Ro:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Nc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Co:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jm(i){switch(i){case xn:case Cd:return{byteLength:1,components:1};case va:case Pd:case si:return{byteLength:2,components:1};case uu:case hu:return{byteLength:2,components:4};case wi:case cu:case Mn:return{byteLength:4,components:1};case Ld:case Id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ou}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ou);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function u0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zm(i){const e=new WeakMap;function t(l,c){const u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){const h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let _=1;_<f.length;_++){const M=f[d],p=f[_];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++d,f[d]=p)}f.length=d+1;for(let _=0,M=f.length;_<M;_++){const p=f[_];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var $m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i3=`#ifdef USE_AOMAP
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
#endif`,s3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r3=`#ifdef USE_BATCHING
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
#endif`,a3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u3=`#ifdef USE_IRIDESCENCE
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
#endif`,h3=`#ifdef USE_BUMPMAP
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
#endif`,f3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M3=`#define PI 3.141592653589793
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
} // validated`,y3=`vec3 transformedNormal = objectNormal;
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
#endif`,S3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T3="gl_FragColor = linearToOutputTexel( gl_FragColor );",A3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R3=`#ifdef USE_ENVMAP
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
#endif`,C3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P3=`#ifdef USE_ENVMAP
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
#endif`,L3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I3=`#ifdef USE_ENVMAP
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
#endif`,N3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O3=`#ifdef USE_GRADIENTMAP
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
}`,B3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,G3=`#ifdef USE_ANISOTROPY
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
#endif`,V3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y3=`PhysicalMaterial material;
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
#endif`,K3=`uniform sampler2D dfgLUT;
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
}`,J3=`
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
#endif`,Z3=`#if defined( RE_IndirectDiffuse )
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
#endif`,$3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Q3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ag=`#if defined( USE_POINTS_UV )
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
#endif`,og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ug=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#ifdef USE_TRANSMISSION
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform float backgroundBlurriness;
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
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`#include <common>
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
}`,i2=`#if DEPTH_PACKING == 3200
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
}`,s2=`#define DISTANCE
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
}`,r2=`#define DISTANCE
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
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l2=`uniform float scale;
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
}`,c2=`uniform vec3 diffuse;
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
}`,u2=`#include <common>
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
}`,h2=`uniform vec3 diffuse;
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
}`,f2=`#define LAMBERT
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
}`,d2=`#define LAMBERT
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
}`,p2=`#define MATCAP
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
}`,m2=`#define MATCAP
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
}`,g2=`#define NORMAL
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
}`,_2=`#define NORMAL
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
}`,v2=`#define PHONG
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
}`,x2=`#define PHONG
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
}`,M2=`#define STANDARD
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
}`,y2=`#define STANDARD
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
}`,S2=`#define TOON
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
}`,b2=`#define TOON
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
}`,E2=`uniform float size;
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
}`,w2=`uniform vec3 diffuse;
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
}`,T2=`#include <common>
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
}`,A2=`uniform vec3 color;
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
}`,R2=`uniform float rotation;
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
}`,C2=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:$m,alphahash_pars_fragment:jm,alphamap_fragment:Qm,alphamap_pars_fragment:e3,alphatest_fragment:t3,alphatest_pars_fragment:n3,aomap_fragment:i3,aomap_pars_fragment:s3,batching_pars_vertex:r3,batching_vertex:a3,begin_vertex:o3,beginnormal_vertex:l3,bsdfs:c3,iridescence_fragment:u3,bumpmap_pars_fragment:h3,clipping_planes_fragment:f3,clipping_planes_pars_fragment:d3,clipping_planes_pars_vertex:p3,clipping_planes_vertex:m3,color_fragment:g3,color_pars_fragment:_3,color_pars_vertex:v3,color_vertex:x3,common:M3,defaultnormal_vertex:y3,displacementmap_pars_vertex:S3,displacementmap_vertex:b3,emissivemap_fragment:E3,emissivemap_pars_fragment:w3,colorspace_fragment:T3,colorspace_pars_fragment:A3,envmap_fragment:R3,envmap_common_pars_fragment:C3,envmap_pars_fragment:P3,envmap_pars_vertex:L3,envmap_physical_pars_fragment:G3,envmap_vertex:I3,fog_vertex:N3,fog_pars_vertex:D3,fog_fragment:U3,fog_pars_fragment:F3,gradientmap_pars_fragment:O3,lightmap_pars_fragment:B3,lights_lambert_fragment:k3,lights_lambert_pars_fragment:z3,lights_pars_begin:H3,lights_toon_fragment:V3,lights_toon_pars_fragment:W3,lights_phong_fragment:X3,lights_phong_pars_fragment:q3,lights_physical_fragment:Y3,lights_physical_pars_fragment:K3,lights_fragment_begin:J3,lights_fragment_maps:Z3,lights_fragment_end:$3,lightprobes_pars_fragment:j3,logdepthbuf_fragment:Q3,logdepthbuf_pars_fragment:eg,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:ng,map_fragment:ig,map_pars_fragment:sg,map_particle_fragment:rg,map_particle_pars_fragment:ag,metalnessmap_fragment:og,metalnessmap_pars_fragment:lg,morphinstance_vertex:cg,morphcolor_vertex:ug,morphnormal_vertex:hg,morphtarget_pars_vertex:fg,morphtarget_vertex:dg,normal_fragment_begin:pg,normal_fragment_maps:mg,normal_pars_fragment:gg,normal_pars_vertex:_g,normal_vertex:vg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:Sg,iridescence_pars_fragment:bg,opaque_fragment:Eg,packing:wg,premultiplied_alpha_fragment:Tg,project_vertex:Ag,dithering_fragment:Rg,dithering_pars_fragment:Cg,roughnessmap_fragment:Pg,roughnessmap_pars_fragment:Lg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Ng,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ug,skinbase_vertex:Fg,skinning_pars_vertex:Og,skinning_vertex:Bg,skinnormal_vertex:kg,specularmap_fragment:zg,specularmap_pars_fragment:Hg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Vg,transmission_fragment:Wg,transmission_pars_fragment:Xg,uv_pars_fragment:qg,uv_pars_vertex:Yg,uv_vertex:Kg,worldpos_vertex:Jg,background_vert:Zg,background_frag:$g,backgroundCube_vert:jg,backgroundCube_frag:Qg,cube_vert:e2,cube_frag:t2,depth_vert:n2,depth_frag:i2,distance_vert:s2,distance_frag:r2,equirect_vert:a2,equirect_frag:o2,linedashed_vert:l2,linedashed_frag:c2,meshbasic_vert:u2,meshbasic_frag:h2,meshlambert_vert:f2,meshlambert_frag:d2,meshmatcap_vert:p2,meshmatcap_frag:m2,meshnormal_vert:g2,meshnormal_frag:_2,meshphong_vert:v2,meshphong_frag:x2,meshphysical_vert:M2,meshphysical_frag:y2,meshtoon_vert:S2,meshtoon_frag:b2,points_vert:E2,points_frag:w2,shadow_vert:T2,shadow_frag:A2,sprite_vert:R2,sprite_frag:C2};class Ou extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rt(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:ur});r.uniforms.tEquirect.value=t;const a=new Ue(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=qt),new Du(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class h0{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Du(1,10,null),this._boxMesh=new Ue(new Rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===gs||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Bo(i,e,t){return new Ou(i,{minFilter:Ei,generateMipmaps:e,type:si,colorSpace:Ln,depthBuffer:t})}function Lr(i,e,t){return new Ti({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:pn,blending:ur,depthTest:!1,depthWrite:!1})}function vf(i){return Lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xf(i){return Lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const P2=256,Mf=256,L2=512;class I2{constructor(e){this._cubeMapGenerator=new h0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(No(6/r),16),P2),o=Math.min(2*a,Mf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Bo(a,!1,!1),n.texture.minFilter=qt);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=N2());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===gs||e.mapping===Ds?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(No(s),Mf),L2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function N2(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Me={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},_i={basic:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:ln([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:ln([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:ln([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Re(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:ln([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:ln([Me.points,Me.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:ln([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:ln([Me.common,Me.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:ln([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:ln([Me.sprite,Me.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:ln([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:ln([Me.lights,Me.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};_i.physical={uniforms:ln([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ho={r:0,b:0,g:0},D2=new Ye,f0=new We;f0.set(-1,0,0,0,1,0,0,0,1);function U2(i,e,t,n,s,r){const a=new Re(0);let o=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,_=null;function M(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){const m=E.mapping;(m===gs||m===Ds||m===aa||m===vo)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(A):E=e.get(E)}return E}function p(A){const E=A.background;let m=d.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(A,m));const v=A.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==v){const w=E.image;if(!(w&&(E.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;_===null&&(_=new I2(i)),m.renderTarget=_.fromTexture(E,v,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function g(A){let E=!1;const m=M(A);m===null?y(a,o):m&&m.isColor&&(y(m,1),E=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,E){const m=M(E);m&&m.isCubeTexture?(c===void 0&&(c=new Ue(new Rt(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Er(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D2.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(f0),c.material.toneMapped=nt.getTransfer(m.colorSpace)!==pt,(u!==m||h!==m.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ue(new oi(2,2),new Ti({name:"BackgroundMaterial",uniforms:Er(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=nt.getTransfer(m.colorSpace)!==pt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function y(A,E){A.getRGB(ho,t0(i)),t.buffers.color.setClear(ho.r,ho.g,ho.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,y(a,o)},render:g,addToRenderList:x,dispose:S}}function F2(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(R,P,I,U,z){let G=!1;const O=h(R,U,I,P);r!==O&&(r=O,c(r.object)),G=d(R,U,I,z),G&&_(R,U,I,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(R,P,I,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,P,I,U){const z=U.wireframe===!0;let G=n[P.id];G===void 0&&(G={},n[P.id]=G);const O=R.isInstancedMesh===!0?R.id:0;let Y=G[O];Y===void 0&&(Y={},G[O]=Y);let D=Y[I.id];D===void 0&&(D={},Y[I.id]=D);let V=D[z];return V===void 0&&(V=f(l()),D[z]=V),V}function f(R){const P=[],I=[],U=[];for(let z=0;z<t;z++)P[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:U,object:R,attributes:{},index:null}}function d(R,P,I,U){const z=r.attributes,G=P.attributes;let O=0;const Y=I.getAttributes();for(const D in Y)if(Y[D].location>=0){const ee=z[D];let ae=G[D];if(ae===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(ae=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(ae=R.instanceColor)),ee===void 0||ee.attribute!==ae||ae&&ee.data!==ae.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function _(R,P,I,U){const z={},G=P.attributes;let O=0;const Y=I.getAttributes();for(const D in Y)if(Y[D].location>=0){let ee=G[D];ee===void 0&&(D==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),D==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor));const ae={};ae.attribute=ee,ee&&ee.data&&(ae.data=ee.data),z[D]=ae,O++}r.attributes=z,r.attributesNum=O,r.index=U}function M(){const R=r.newAttributes;for(let P=0,I=R.length;P<I;P++)R[P]=0}function p(R){g(R,0)}function g(R,P){const I=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;I[R]=1,U[R]===0&&(i.enableVertexAttribArray(R),U[R]=1),z[R]!==P&&(i.vertexAttribDivisor(R,P),z[R]=P)}function x(){const R=r.newAttributes,P=r.enabledAttributes;for(let I=0,U=P.length;I<U;I++)P[I]!==R[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function y(R,P,I,U,z,G,O){O===!0?i.vertexAttribIPointer(R,P,I,z,G):i.vertexAttribPointer(R,P,I,U,z,G)}function S(R,P,I,U){M();const z=U.attributes,G=I.getAttributes(),O=P.defaultAttributeValues;for(const Y in G){const D=G[Y];if(D.location>=0){let V=z[Y];if(V===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){const ee=V.normalized,ae=V.itemSize,me=e.get(V);if(me===void 0)continue;const J=me.buffer,le=me.type,Se=me.bytesPerElement,Ie=le===i.INT||le===i.UNSIGNED_INT||V.gpuType===cu;if(V.isInterleavedBufferAttribute){const _e=V.data,Ge=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,zt=V.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Fe=0;Fe<D.locationSize;Fe++)g(D.location+Fe,_e.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Fe=0;Fe<D.locationSize;Fe++)p(D.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Fe=0;Fe<D.locationSize;Fe++)y(D.location+Fe,ae/D.locationSize,le,ee,Ge*Se,(zt+ae/D.locationSize*Fe)*Se,Ie)}else{if(V.isInstancedBufferAttribute){for(let _e=0;_e<D.locationSize;_e++)g(D.location+_e,V.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let _e=0;_e<D.locationSize;_e++)p(D.location+_e);i.bindBuffer(i.ARRAY_BUFFER,J);for(let _e=0;_e<D.locationSize;_e++)y(D.location+_e,ae/D.locationSize,le,ee,ae*Se,ae/D.locationSize*_e*Se,Ie)}}else if(O!==void 0){const ee=O[Y];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(D.location,ee);break;case 3:i.vertexAttrib3fv(D.location,ee);break;case 4:i.vertexAttrib4fv(D.location,ee);break;default:i.vertexAttrib1fv(D.location,ee)}}}}x()}function A(){w();for(const R in n){const P=n[R];for(const I in P){const U=P[I];for(const z in U){const G=U[z];for(const O in G)u(G[O].object),delete G[O];delete U[z]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;const P=n[R.id];for(const I in P){const U=P[I];for(const z in U){const G=U[z];for(const O in G)u(G[O].object),delete G[O];delete U[z]}}delete n[R.id]}function m(R){for(const P in n){const I=n[P];for(const U in I){const z=I[U];if(z[R.id]===void 0)continue;const G=z[R.id];for(const O in G)u(G[O].object),delete G[O];delete z[R.id]}}}function v(R){for(const P in n){const I=n[P],U=R.isInstancedMesh===!0?R.id:0,z=I[U];if(z!==void 0){for(const G in z){const O=z[G];for(const Y in O)u(O[Y].object),delete O[Y];delete z[G]}delete I[U],Object.keys(I).length===0&&delete n[P]}}}function w(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:p,disableUnusedAttributes:x}}function O2(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function B2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==jn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const v=m===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==xn&&m!==Mn&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Le("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:S,maxSamples:A,samples:E}}function k2(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Bi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const _=h.clippingPlanes,M=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||_===null||_.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,y=x*4;let S=g.clippingState||null;l.value=S,S=u(_,f,y,d);for(let A=0;A!==y;++A)S[A]=t[A];g.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){const M=h!==null?h.length:0;let p=null;if(M!==0){if(p=l.value,_!==!0||p===null){const g=d+M*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,S=d;y!==M;++y,S+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}const yf=256,z2=3,H2=20,d0=256,p0=16,G2=3,V2=new F,W2=new Re;class ko{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new h0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=V2}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(W2));const p=new Du(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yf,No(e))}_fromTexture(e,t){e.mapping===gs||e.mapping===Ds?this._setSize(e.image.length===0?yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Bo(e,!1,!1),n=Math.log2(e)-z2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X2(),this._integrationMaterial=q2());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/p0);for(let a=0;a<=n;a++){const o=ko.lodToRoughness(a,n);if(a>n-G2)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(d0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Y2());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function X2(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${d0}u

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
	`)}function q2(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p0}},`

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
	`)}function Y2(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H2}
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
	`)}function K2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===aa||d===vo)if(e.has(f)){const _=e.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new Ou(_.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,_=d===aa||d===vo,M=d===gs||d===Ds;if(_||M){let p=t.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ko(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const x=f.image;return _&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new ko(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===aa?f.mapping=gs:d===vo&&(f.mapping=Ds),f}function l(f){let d=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&d++;return d===_}function c(f){const d=f.target;d.removeEventListener("dispose",c);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function J2(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function Z2(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(_){const M=_.attributes;for(const p in M)e.update(M[p],i.ARRAY_BUFFER)}function h(_){const M=_.index,p=_.attributes.position;let g=0;if(p===void 0)return;const x=M!==null?M.count:p.count-1,y=p.count>=65535?qd:Xd,S=new y(Math.ceil(x/3)*6,1),A=S.array;if(M!==null){const m=M.array;g=M.version;for(let v=0,w=0;v<x;v+=3){const b=m[v+0],R=m[v+1],P=m[v+2];A[w++]=b,A[w++]=R,A[w++]=R,A[w++]=P,A[w++]=P,A[w++]=b}}else{g=p.version;for(let m=0,v=0;m<x;m+=3){const w=m+0,b=m+1,R=m+2;A[v++]=w,A[v++]=b,A[v++]=b,A[v++]=R,A[v++]=R,A[v++]=w}}S.version=g;const E=r.get(_);E&&e.remove(E),r.set(_,S)}function f(_){const M=r.get(_);if(M){const p=_.index;p!==null&&M.version<p.version&&h(_)}else h(_);return r.get(_)}function d(){for(const _ in s){const M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function $2(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let M=0;for(let p=0;p<d;p++)M+=f[p];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function j2(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Q2(i,e,t){const n=new WeakMap,s=new rt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let b=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),M===!0&&(S=2),p===!0&&(S=3);let A=o.attributes.position.count*S,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const m=new Float32Array(A*E*4*h),v=new Gd(m,A,E,h);v.type=Mn,v.needsUpdate=!0;const w=S*4;for(let R=0;R<h;R++){const P=g[R],I=x[R],U=y[R],z=A*E*4*R;for(let G=0;G<P.count;G++){const O=G*w;_===!0&&(s.fromBufferAttribute(P,G),m[z+O+0]=s.x,m[z+O+1]=s.y,m[z+O+2]=s.z,m[z+O+3]=0),M===!0&&(s.fromBufferAttribute(I,G),m[z+O+4]=s.x,m[z+O+5]=s.y,m[z+O+6]=s.z,m[z+O+7]=0),p===!0&&(s.fromBufferAttribute(U,G),m[z+O+8]=s.x,m[z+O+9]=s.y,m[z+O+10]=s.z,m[z+O+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new Ee(A,E)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function e4(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const t4={[Md]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[Sd]:"CINEON_TONE_MAPPING",[bd]:"ACES_FILMIC_TONE_MAPPING",[wd]:"AGX_TONE_MAPPING",[Td]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};function n4(i,e,t,n,s,r){const a=new ni(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new gt;u.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new He([0,2,0,0,2,0],2));const h=new pm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ue(u,h),d=new Nu(-1,1,1,-1,0,1);let _=null,M=null,p=!1,g,x=null,y=[],S=!1,A=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let v=0;v<y.length;v++){const w=y[v];w.setSize&&w.setSize(E,m)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const m=a.width,v=a.height;y.length>0&&o===null&&(o=new ni(m,v,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new ni(m,v,{type:si,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&y.some(b=>b.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new br(m,v),r===!0&&(c.format=zi,c.type=yr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let b=0;b<y.length;b++){const R=y[b];R.setSize&&R.setSize(m,v),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,m){if(p||E.toneMapping===qi&&y.length===0)return!1;if(x=m,m!==null){const v=m.width,w=m.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return S===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=qi,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=g,p=!0;const m=performance.now(),v=(m-A)/1e3;A=m;let w=a,b=o;for(let R=0;R<y.length;R++){const P=y[R];P.enabled!==!1&&(P.render(E,b,w,v),P.needsSwap!==!1&&(w=b,b=b===o?l:o))}if(_!==E.outputColorSpace||M!==E.toneMapping){_=E.outputColorSpace,M=E.toneMapping,h.defines={},nt.getTransfer(_)===pt&&(h.defines.SRGB_TRANSFER="");const R=t4[M];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,E.setRenderTarget(x),E.render(f,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const m0=new Yt,g0=new br(1,1),_0=new $d(1),v0=new Gd,x0=new w1,M0=new Zd,Sf=[],bf=[],Ef=new Float32Array(16),wf=new Float32Array(9),Tf=new Float32Array(4);function Ir(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function i4(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function s4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function r4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function a4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function o4(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),Jt(t,n)}}function l4(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),Jt(t,n)}}function c4(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;Ef.set(n),i.uniformMatrix4fv(this.addr,!1,Ef),Jt(t,n)}}function u4(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function h4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function f4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function d4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function p4(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function m4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function g4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function _4(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function sl(i){return i.version===0&&(i.compareFunction=Bd,i.needsUpdate=!0),i}function v4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(g0):r=m0,t.setTexture2D(e||r,s)}function x4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||x0,s)}function M4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(_0):r=M0,t.setTextureCube(e||r,s)}function y4(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||v0,s)}function S4(i){switch(i){case 5126:return i4;case 35664:return s4;case 35665:return r4;case 35666:return a4;case 35674:return o4;case 35675:return l4;case 35676:return c4;case 5124:case 35670:return u4;case 35667:case 35671:return h4;case 35668:case 35672:return f4;case 35669:case 35673:return d4;case 5125:return p4;case 36294:return m4;case 36295:return g4;case 36296:return _4;case 35678:case 36198:case 36298:case 36306:case 35682:return v4;case 35679:case 36299:case 36307:return x4;case 35680:case 36300:case 36308:case 36293:return M4;case 36289:case 36303:case 36311:case 36292:return y4}}function b4(i,e){i.uniform1fv(this.addr,e)}function E4(i,e){const t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function w4(i,e){const t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function T4(i,e){const t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function A4(i,e){const t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function R4(i,e){const t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function C4(i,e){const t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function P4(i,e){i.uniform1iv(this.addr,e)}function L4(i,e){i.uniform2iv(this.addr,e)}function I4(i,e){i.uniform3iv(this.addr,e)}function N4(i,e){i.uniform4iv(this.addr,e)}function D4(i,e){i.uniform1uiv(this.addr,e)}function U4(i,e){i.uniform2uiv(this.addr,e)}function F4(i,e){i.uniform3uiv(this.addr,e)}function O4(i,e){i.uniform4uiv(this.addr,e)}function B4(i,e,t){const n=this.cache,s=e.length,r=il(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sl(g0):a=m0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function k4(i,e,t){const n=this.cache,s=e.length,r=il(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||x0,r[a])}function z4(i,e,t){const n=this.cache,s=e.length,r=il(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sl(_0):a=M0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function H4(i,e,t){const n=this.cache,s=e.length,r=il(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||v0,r[a])}function G4(i){switch(i){case 5126:return b4;case 35664:return E4;case 35665:return w4;case 35666:return T4;case 35674:return A4;case 35675:return R4;case 35676:return C4;case 5124:case 35670:return P4;case 35667:case 35671:return L4;case 35668:case 35672:return I4;case 35669:case 35673:return N4;case 5125:return D4;case 36294:return U4;case 36295:return F4;case 36296:return O4;case 35678:case 36198:case 36298:case 36306:case 35682:return B4;case 35679:case 36299:case 36307:return k4;case 35680:case 36300:case 36308:case 36293:return z4;case 36289:case 36303:case 36311:case 36292:return H4}}class V4{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S4(t.type)}}class W4{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G4(t.type)}}class X4{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Vl=/(\w+)(\])?(\[|\.)?/g;function Af(i,e){i.seq.push(e),i.map[e.id]=e}function q4(i,e,t){const n=i.name,s=n.length;for(Vl.lastIndex=0;;){const r=Vl.exec(n),a=Vl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Af(t,c===void 0?new V4(o,i,e):new W4(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new X4(o),Af(t,h)),t=h}}}class Eo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);q4(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Rf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Y4=37297;let K4=0;function J4(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Cf=new We;function Z4(i){nt._getMatrix(Cf,nt.workingColorSpace,i);const e=`mat3( ${Cf.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Lo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+J4(i.getShaderSource(e),o)}else return r}function $4(i,e){const t=Z4(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const j4={[Md]:"Linear",[yd]:"Reinhard",[Sd]:"Cineon",[bd]:"ACESFilmic",[wd]:"AgX",[Td]:"Neutral",[Ed]:"Custom"};function Q4(i,e){const t=j4[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fo=new F;function e5(){nt.getLuminanceCoefficients(fo);const i=fo.x.toFixed(4),e=fo.y.toFixed(4),t=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function n5(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i5(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ea(i){return i!==""}function Lf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function If(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const s5=/^[ \t]*#include +<([\w\d./]+)>/gm;function zc(i){return i.replace(s5,r5)}function r5(i,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return zc(t)}const a5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(a5,o5)}function o5(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const l5={[sa]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function c5(i){return l5[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const u5={[Ds]:"ENVMAP_MODE_REFRACTION"};function h5(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u5[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const f5={[lu]:"ENVMAP_BLENDING_MULTIPLY",[Hp]:"ENVMAP_BLENDING_MIX",[Gp]:"ENVMAP_BLENDING_ADD"};function d5(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f5[i.combine]||"ENVMAP_BLENDING_NONE"}function p5(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=c5(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=h5(t),h=d5(t),f=t5(t),d=n5(r),_=s.createProgram();let M,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ea).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ea).join(`
`),p.length>0&&(p+=`
`)):(M=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),p=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?je.tonemapping_pars_fragment:"",t.toneMapping!==qi?Q4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,$4("linearToOutputTexel",t.outputColorSpace),e5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=zc(a),a=Lf(a,t),a=If(a,t),o=zc(o),o=Lf(o,t),o=If(o,t),a=Nf(a),o=Nf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+M+a,y=g+p+o,S=Rf(s,s.VERTEX_SHADER,x),A=Rf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,S),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(b){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(A)||"",U=R.trim(),z=P.trim(),G=I.trim();let O=!0,Y=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,A);else{const D=Pf(s,S,"vertex"),V=Pf(s,A,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+D+`
`+V)}else U!==""?Le("WebGLProgram: Program Info Log:",U):(z===""||G==="")&&(Y=!1);Y&&(b.diagnostics={runnable:O,programLog:U,vertexShader:{log:z,prefix:M},fragmentShader:{log:G,prefix:p}})}s.deleteShader(S),s.deleteShader(A),m=new Eo(s,_),v=i5(s,_)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,Y4)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K4++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}let m5=0;class g5{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new _5(e),t.set(e,n)),n}}class _5{constructor(e){this.id=m5++,this.code=e,this.usedTimes=0}}function v5(i){return i===Us||i===Ro||i===Co}function x5(i,e,t,n,s,r){const a=new Vd,o=new g5,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,v,w,b,R,P){const I=b.fog,U=R.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?b.environment:null,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=e.get(m.envMap||z,G),Y=f[m.type];let D=n.precision;m.precision!==null&&(D=n.getMaxPrecision(m.precision),D!==m.precision&&Le("WebGLProgram.getParameters:",m.precision,"not supported, using",D,"instead."));const V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ee=V!==void 0?V.length:0;let ae=0;U.morphAttributes.position!==void 0&&(ae=1),U.morphAttributes.normal!==void 0&&(ae=2),U.morphAttributes.color!==void 0&&(ae=3);let me,J,le,Se;if(Y){const xe=_i[Y];me=xe.vertexShader,J=xe.fragmentShader}else{me=m.vertexShader,J=m.fragmentShader;const xe=o.getVertexShaderStage(m),$e=o.getFragmentShaderStage(m);o.update(m,xe,$e),le=xe.id,Se=$e.id}const Ie=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ge=R.isInstancedMesh===!0,zt=R.isBatchedMesh===!0,Fe=!!m.map,dt=!!m.matcap,bt=!!O,it=bt&&O.isPMREMTexture===!0,$t=!!m.aoMap,It=!!m.lightMap,Nn=!!m.bumpMap&&m.wireframe===!1,Et=!!m.normalMap,Wn=!!m.displacementMap,jt=!!m.emissiveMap,Sn=!!m.metalnessMap,Dn=!!m.roughnessMap,Un=m.anisotropy>0,H=m.clearcoat>0,Fn=m.diffuseRoughness>0,wt=m.dispersion>0,Tt=m.retroreflectivity>0,he=m.iridescence>0,Vt=m.sheen>0,Oe=m.transmission>0,Ve=Un&&!!m.anisotropyMap,N=H&&!!m.clearcoatMap,C=H&&!!m.clearcoatNormalMap,W=H&&!!m.clearcoatRoughnessMap,ne=Fn&&!!m.diffuseRoughnessMap,Q=he&&!!m.iridescenceMap,ce=he&&!!m.iridescenceThicknessMap,fe=Vt&&!!m.sheenColorMap,$=Vt&&!!m.sheenRoughnessMap,j=!!m.specularMap,ue=!!m.specularColorMap,we=!!m.specularIntensityMap,B=Oe&&!!m.transmissionMap,Z=Oe&&!!m.thicknessMap,ie=!!m.gradientMap,oe=!!m.alphaMap,ge=m.alphaTest>0,ve=!!m.alphaHash,Be=!!m.extensions;let se=qi;m.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(se=i.toneMapping);const Ke=it?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Pe={shaderID:Y,shaderType:m.type,shaderName:m.name,vertexShader:me,fragmentShader:J,defines:m.defines,customVertexShaderID:le,customFragmentShaderID:Se,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:D,batching:zt,batchingColor:zt&&R._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&R.instanceColor!==null,instancingMorph:Ge&&R.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Fe,matcap:dt,envMap:bt,envMapMode:bt&&O.mapping,envMapPMREM:it,envMapMaxLod:it?Ke.length-1:null,envMapSize:it?Ke[0].width:null,aoMap:$t,lightMap:It,bumpMap:Nn,normalMap:Et,displacementMap:Wn,emissiveMap:jt,normalMapObjectSpace:Et&&m.normalMapType===Yp,normalMapTangentSpace:Et&&m.normalMapType===Po,packedNormalMap:Et&&m.normalMapType===Po&&v5(m.normalMap.format),metalnessMap:Sn,roughnessMap:Dn,anisotropy:Un,anisotropyMap:Ve,clearcoat:H,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:W,diffuseRoughness:Fn,diffuseRoughnessMap:ne,dispersion:wt,retroreflection:Tt,iridescence:he,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:Vt,sheenColorMap:fe,sheenRoughnessMap:$,specularMap:j,specularColorMap:ue,specularIntensityMap:we,transmission:Oe,transmissionMap:B,thicknessMap:Z,gradientMap:ie,opaque:m.transparent===!1&&m.blending===ra&&m.alphaToCoverage===!1,alphaMap:oe,alphaTest:ge,alphaHash:ve,combine:m.combine,mapUv:Fe&&d(m.map.channel),aoMapUv:$t&&d(m.aoMap.channel),lightMapUv:It&&d(m.lightMap.channel),bumpMapUv:Nn&&d(m.bumpMap.channel),normalMapUv:Et&&d(m.normalMap.channel),displacementMapUv:Wn&&d(m.displacementMap.channel),emissiveMapUv:jt&&d(m.emissiveMap.channel),metalnessMapUv:Sn&&d(m.metalnessMap.channel),roughnessMapUv:Dn&&d(m.roughnessMap.channel),anisotropyMapUv:Ve&&d(m.anisotropyMap.channel),clearcoatMapUv:N&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(m.sheenRoughnessMap.channel),specularMapUv:j&&d(m.specularMap.channel),specularColorMapUv:ue&&d(m.specularColorMap.channel),specularIntensityMapUv:we&&d(m.specularIntensityMap.channel),transmissionMapUv:B&&d(m.transmissionMap.channel),thicknessMapUv:Z&&d(m.thicknessMap.channel),alphaMapUv:oe&&d(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Et||Un),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Fe||oe),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&Et===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ae,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Fe&&m.map.isVideoTexture===!0&&nt.getTransfer(m.map.colorSpace)===pt,decodeVideoTextureEmissive:jt&&m.emissiveMap.isVideoTexture===!0&&nt.getTransfer(m.emissiveMap.colorSpace)===pt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===fn,flipSided:m.side===pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Be&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&m.extensions.multiDraw===!0||zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function M(m){const v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(const w in m.defines)v.push(w),v.push(m.defines[w]);return m.isRawShaderMaterial===!1&&(p(v,m),g(v,m)),v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function g(m,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function x(m){const v=f[m.type];let w;if(v){const b=_i[v];w=n0.clone(b.uniforms)}else w=m.uniforms;return w}function y(m,v){let w=u.get(v);return w!==void 0?++w.usedTimes:(w=new p5(i,v,m,s),c.push(w),u.set(v,w)),w}function S(m){if(--m.usedTimes===0){const v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:x,acquireProgram:y,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:E}}function M5(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function y5(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ff(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,M,p,g){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:g},i[e]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=_,x.materialVariant=a(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=p,x.group=g),e++,x}function l(f,d,_,M,p,g,x){x.reversedDepth===!0&&(p=-p);const y=o(f,d,_,M,p,g);_.transmission>0?n.push(y):_.transparent===!0?s.push(y):t.push(y)}function c(f,d,_,M,p,g){const x=o(f,d,_,M,p,g);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,d){t.length>1&&t.sort(f||y5),n.length>1&&n.sort(d||Uf),s.length>1&&s.sort(d||Uf)}function h(){for(let f=e,d=i.length;f<d;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function S5(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ff,i.set(n,[a])):s>=r.length?(a=new Ff,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function b5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Re};break;case"SpotLight":t={position:new F,direction:new F,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function E5(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let w5=0;function T5(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A5(i){const e=new b5,t=E5(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Ye,a=new Ye;function o(c){let u=0,h=0,f=0,d=0,_=0,M=0,p=0,g=0,x=0,y=0,S=0,A=0,E=0,m=0,v=0,w=0;c.sort(T5);for(let R=0,P=c.length;R<P;R++){const I=c[R],U=I.color,z=I.intensity,G=I.distance;let O=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Us?O=I.shadow.map.texture:O=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=U.r*z,h+=U.g*z,f+=U.b*z;else if(I.isSunLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const D=I.shadow,V=t.get(I);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[_]=V,n.sunShadowMap[_]=O;const ee=D.getViewportCount();for(let ae=0;ae<ee;ae++)n.sunShadowMatrix[M+ae]=D.getMatrix(ae),n.sunShadowCascade[M+ae]=D._cascadeData[ae];M+=ee,_++}n.sun[d]=Y,d++}else if(I.isDirectionalLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const D=I.shadow,V=t.get(I);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=Y,p++}else if(I.isSpotLight){const Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(U).multiplyScalar(z),Y.distance=G,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[x]=Y;const D=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,D.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=D.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=O,m++}x++}else if(I.isRectAreaLight){const Y=e.get(I);Y.color.copy(U).multiplyScalar(z),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[y]=Y,y++}else if(I.isPointLight){const Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){const D=I.shadow,V=t.get(I);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,V.shadowCameraNear=D.camera.near,V.shadowCameraFar=D.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=Y,g++}else if(I.isHemisphereLight){const Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(z),Y.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[S]=Y,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const b=n.hash;(b.sunLength!==d||b.directionalLength!==p||b.pointLength!==g||b.spotLength!==x||b.rectAreaLength!==y||b.hemiLength!==S||b.numSunShadows!==_||b.numDirectionalShadows!==A||b.numPointShadows!==E||b.numSpotShadows!==m||b.numSpotMaps!==v)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,b.sunLength=d,b.directionalLength=p,b.pointLength=g,b.spotLength=x,b.rectAreaLength=y,b.hemiLength=S,b.numSunShadows=_,b.numDirectionalShadows=A,b.numPointShadows=E,b.numSpotShadows=m,b.numSpotMaps=v,n.version=w5++)}function l(c,u){let h=0,f=0,d=0,_=0,M=0,p=0;const g=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const S=c[x];if(S.isSunLight){const A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),h++}else if(S.isDirectionalLight){const A=n.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(S.isSpotLight){const A=n.spot[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(S.isRectAreaLight){const A=n.rectArea[M];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Of(i){const e=new A5(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function R5(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Of(i),e.set(s,[o])):r>=a.length?(o=new Of(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const C5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P5=`uniform sampler2D shadow_pass;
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
}`,L5=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],I5=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Bf=new Ye,qr=new F,Wl=new F;function N5(i,e,t){let n=new ba;const s=new Ee,r=new Ee,a=new rt,o=new gm,l=new _m,c={},u=t.maxTextureSize,h={[ms]:pn,[pn]:ms,[fn]:fn},f=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:C5,fragmentShader:P5}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new gt;_.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ue(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let g=this.type;this.render=function(E,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Sp&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);const w=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ur),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const I=g!==this.type;I&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=E.length;U<z;U++){const G=E[U],O=G.shadow;if(O===void 0){Le("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const Y=O.getFrameExtents();s.multiply(Y),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,O.mapSize.y=r.y));const D=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=D,O.map===null||I===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===jr){if(G.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ni(s.x,s.y,{format:Us,type:si,minFilter:qt,magFilter:qt,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new br(s.x,s.y,Mn),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=Zi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=At,O.map.depthTexture.magFilter=At}else G.isPointLight?(O.map=new Ou(s.x),O.map.depthTexture=new $d(s.x,wi)):(O.map=new ni(s.x,s.y),O.map.depthTexture=new br(s.x,s.y,wi)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=Zi,this.type===sa?(O.map.depthTexture.compareFunction=D?Od:Fd,O.map.depthTexture.minFilter=qt,O.map.depthTexture.magFilter=qt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=At,O.map.depthTexture.magFilter=At);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const V=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,v);const ee=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let ae=0;ae<V;ae++){const me=O.getCamera(ae);if(G.isPointLight){const J=O.camera,le=O.matrix,Se=G.distance||J.far;Se!==J.far&&(J.far=Se,J.updateProjectionMatrix()),qr.setFromMatrixPosition(G.matrixWorld),J.position.copy(qr),Wl.copy(J.position),Wl.add(L5[ae]),J.up.copy(I5[ae]),J.lookAt(Wl),J.updateMatrixWorld(),le.makeTranslation(-qr.x,-qr.y,-qr.z),Bf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Bf,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(O.map),i.clear());const J=O.getViewport(ae);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(a)}n=O.getFrustum(ae),S(m,v,me,G,ee,this.type)}O.isPointLightShadow!==!0&&this.type===jr&&x(O,v),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(w,b,R)};function x(E,m){const v=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new ni(s.x,s.y,{format:Us,type:si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(m,null,v,f,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(m,null,v,d,M,null)}function y(E,m,v,w){let b=null;const R=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=v.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const P=b.uuid,I=m.uuid;let U=c[P];U===void 0&&(U={},c[P]=U);let z=U[I];z===void 0&&(z=b.clone(),U[I]=z,m.addEventListener("dispose",A)),b=z}if(b.visible=m.visible,b.wireframe=m.wireframe,w===jr?b.side=m.shadowSide!==null?m.shadowSide:m.side:b.side=m.shadowSide!==null?m.shadowSide:h[m.side],b.alphaMap=m.alphaMap,b.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,b.map=m.map,b.clipShadows=m.clipShadows,b.clippingPlanes=m.clippingPlanes,b.clipIntersection=m.clipIntersection,b.displacementMap=m.displacementMap,b.displacementScale=m.displacementScale,b.displacementBias=m.displacementBias,b.wireframeLinewidth=m.wireframeLinewidth,b.linewidth=m.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const P=i.properties.get(b);P.light=v}return b}function S(E,m,v,w,b,R){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===jr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);const U=e.update(E),z=E.material;if(Array.isArray(z)){const G=U.groups;for(let O=0,Y=G.length;O<Y;O++){const D=G[O],V=z[D.materialIndex];if(V&&V.visible){const ee=y(E,V,w,R);E.onBeforeShadow(i,E,m,v,U,ee,D),i.renderBufferDirect(v,null,U,ee,E,D),E.onAfterShadow(i,E,m,v,U,ee,D)}}}else if(z.visible){const G=y(E,z,w,R);E.onBeforeShadow(i,E,m,v,U,G,null),i.renderBufferDirect(v,null,U,G,E,null),E.onAfterShadow(i,E,m,v,U,G,null)}}const I=E.children;for(let U=0,z=I.length;U<z;U++)S(I[U],m,v,w,b,R)}function A(E){E.target.removeEventListener("dispose",A);for(const v in c){const w=c[v],b=E.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function D5(i,e){function t(){let B=!1;const Z=new rt;let ie=null;const oe=new rt(0,0,0,0);return{setMask:function(ge){ie!==ge&&!B&&(i.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){B=ge},setClear:function(ge,ve,Be,se,Ke){Ke===!0&&(ge*=se,ve*=se,Be*=se),Z.set(ge,ve,Be,se),oe.equals(Z)===!1&&(i.clearColor(ge,ve,Be,se),oe.copy(Z))},reset:function(){B=!1,ie=null,oe.set(-1,0,0,0)}}}function n(){let B=!1,Z=!1,ie=null,oe=null,ge=null;return{setReversed:function(ve){if(Z!==ve){const Be=e.get("EXT_clip_control");ve?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Z=ve;const se=ge;ge=null,this.setClear(se)}},getReversed:function(){return Z},setTest:function(ve){ve?_e(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(ve){ie!==ve&&!B&&(i.depthMask(ve),ie=ve)},setFunc:function(ve){if(Z&&(ve=s1[ve]),oe!==ve){switch(ve){case ec:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case nc:i.depthFunc(i.LESS);break;case _a:i.depthFunc(i.LEQUAL);break;case ic:i.depthFunc(i.EQUAL);break;case sc:i.depthFunc(i.GEQUAL);break;case rc:i.depthFunc(i.GREATER);break;case ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=ve}},setLocked:function(ve){B=ve},setClear:function(ve){ge!==ve&&(ge=ve,Z&&(ve=1-ve),i.clearDepth(ve))},reset:function(){B=!1,ie=null,oe=null,ge=null,Z=!1}}}function s(){let B=!1,Z=null,ie=null,oe=null,ge=null,ve=null,Be=null,se=null,Ke=null;return{setTest:function(Pe){B||(Pe?_e(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Pe){Z!==Pe&&!B&&(i.stencilMask(Pe),Z=Pe)},setFunc:function(Pe,xe,$e){(ie!==Pe||oe!==xe||ge!==$e)&&(i.stencilFunc(Pe,xe,$e),ie=Pe,oe=xe,ge=$e)},setOp:function(Pe,xe,$e){(ve!==Pe||Be!==xe||se!==$e)&&(i.stencilOp(Pe,xe,$e),ve=Pe,Be=xe,se=$e)},setLocked:function(Pe){B=Pe},setClear:function(Pe){Ke!==Pe&&(i.clearStencil(Pe),Ke=Pe)},reset:function(){B=!1,Z=null,ie=null,oe=null,ge=null,ve=null,Be=null,se=null,Ke=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,_=[],M=null,p=!1,g=null,x=null,y=null,S=null,A=null,E=null,m=null,v=new Re(0,0,0),w=0,b=!1,R=null,P=null,I=null,U=null,z=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Y=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(D)[1]),O=Y>=1):D.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),O=Y>=2);let V=null,ee={};const ae=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),J=new rt().fromArray(ae),le=new rt().fromArray(me);function Se(B,Z,ie,oe){const ge=new Uint8Array(4),ve=i.createTexture();i.bindTexture(B,ve),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ie;Be++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Z+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ve}const Ie={};Ie[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(_a),Et(!1),Wn(dh),_e(i.CULL_FACE),It(ur);function _e(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Ge(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function zt(B,Z){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[B]===Z?!1:(i.bindFramebuffer(B,Z),f[B]=Z,!0)}function Fe(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function dt(B,Z){let ie=_,oe=!1;if(B){ie=d.get(Z),ie===void 0&&(ie=[],d.set(Z,ie));const ge=B.textures;if(ie.length!==ge.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Be=ge.length;ve<Be;ve++)ie[ve]=i.COLOR_ATTACHMENT0+ve;ie.length=ge.length,oe=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ie)}function bt(B){return M!==B?(i.useProgram(B),M=B,!0):!1}const it={[ir]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[wp]:i.FUNC_REVERSE_SUBTRACT};it[Tp]=i.MIN,it[Ap]=i.MAX;const $t={[Rp]:i.ZERO,[Cp]:i.ONE,[Pp]:i.SRC_COLOR,[vd]:i.SRC_ALPHA,[Fp]:i.SRC_ALPHA_SATURATE,[Dp]:i.DST_COLOR,[Ip]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[xd]:i.ONE_MINUS_SRC_ALPHA,[Up]:i.ONE_MINUS_DST_COLOR,[Np]:i.ONE_MINUS_DST_ALPHA,[Op]:i.CONSTANT_COLOR,[Bp]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function It(B,Z,ie,oe,ge,ve,Be,se,Ke,Pe){if(B===ur){p===!0&&(Ge(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),B!==bp){if(B!==g||Pe!==b){if((x!==ir||A!==ir)&&(i.blendEquation(i.FUNC_ADD),x=ir,A=ir),Pe)switch(B){case ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",B);break}else switch(B){case ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",B);break}y=null,S=null,E=null,m=null,v.set(0,0,0),w=0,g=B,b=Pe}return}ge=ge||Z,ve=ve||ie,Be=Be||oe,(Z!==x||ge!==A)&&(i.blendEquationSeparate(it[Z],it[ge]),x=Z,A=ge),(ie!==y||oe!==S||ve!==E||Be!==m)&&(i.blendFuncSeparate($t[ie],$t[oe],$t[ve],$t[Be]),y=ie,S=oe,E=ve,m=Be),(se.equals(v)===!1||Ke!==w)&&(i.blendColor(se.r,se.g,se.b,Ke),v.copy(se),w=Ke),g=B,b=!1}function Nn(B,Z){B.side===fn?Ge(i.CULL_FACE):_e(i.CULL_FACE);let ie=B.side===pn;Z&&(ie=!ie),Et(ie),B.blending===ra&&B.transparent===!1?It(ur):It(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const oe=B.stencilWrite;o.setTest(oe),oe&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Sn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Et(B){R!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),R=B)}function Wn(B){B!==Mp?(_e(i.CULL_FACE),B!==P&&(B===dh?i.cullFace(i.BACK):B===yp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),P=B}function jt(B){B!==I&&(O&&i.lineWidth(B),I=B)}function Sn(B,Z,ie){B?(_e(i.POLYGON_OFFSET_FILL),(U!==Z||z!==ie)&&(U=Z,z=ie,a.getReversed()&&(Z=-Z,ie=-ie),i.polygonOffset(Z,ie))):Ge(i.POLYGON_OFFSET_FILL)}function Dn(B){B?_e(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function Un(B){B===void 0&&(B=i.TEXTURE0+G-1),V!==B&&(i.activeTexture(B),V=B)}function H(B,Z,ie){ie===void 0&&(V===null?ie=i.TEXTURE0+G-1:ie=V);let oe=ee[ie];oe===void 0&&(oe={type:void 0,texture:void 0},ee[ie]=oe),(oe.type!==B||oe.texture!==Z)&&(V!==ie&&(i.activeTexture(ie),V=ie),i.bindTexture(B,Z||Ie[B]),oe.type=B,oe.texture=Z)}function Fn(){const B=ee[V];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function he(){try{i.texSubImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function N(){try{i.texStorage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function W(){try{i.texImage2D(...arguments)}catch(B){ze("WebGLState:",B)}}function ne(){try{i.texImage3D(...arguments)}catch(B){ze("WebGLState:",B)}}function Q(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function ce(B,Z){h[B]!==Z&&(i.pixelStorei(B,Z),h[B]=Z)}function fe(B){J.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),J.copy(B))}function $(B){le.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),le.copy(B))}function j(B,Z){let ie=c.get(Z);ie===void 0&&(ie=new WeakMap,c.set(Z,ie));let oe=ie.get(B);oe===void 0&&(oe=i.getUniformBlockIndex(Z,B.name),i.uniformBlockBinding(Z,oe,oe),ie.set(B,oe))}function ue(B,Z,ie){const ge=c.get(Z).get(B);l[ge]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ie),l[ge]=ie)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,ee={},f={},l={},d=new WeakMap,_=[],M=null,p=!1,g=null,x=null,y=null,S=null,A=null,E=null,m=null,v=new Re(0,0,0),w=0,b=!1,R=null,P=null,I=null,U=null,z=null,J.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Ge,bindFramebuffer:zt,getBoundFramebuffer:Fe,drawBuffers:dt,useProgram:bt,setBlending:It,setMaterial:Nn,setFlipSided:Et,setCullFace:Wn,setLineWidth:jt,setPolygonOffset:Sn,setScissorTest:Dn,activeTexture:Un,bindTexture:H,unbindTexture:Fn,compressedTexImage2D:wt,compressedTexImage3D:Tt,texImage2D:W,texImage3D:ne,pixelStorei:ce,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:ue,texStorage2D:N,texStorage3D:C,texSubImage2D:he,texSubImage3D:Vt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ve,scissor:fe,viewport:$,reset:we}}function U5(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap,h=new Set;let f;const d=new WeakMap,_=new Set,M=new FinalizationRegistry(N=>_.delete(N));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,C){return p?new OffscreenCanvas(N,C):Sa("canvas")}function x(N,C,W){let ne=1;const Q=Ve(N);if((Q.width>W||Q.height>W)&&(ne=W/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ce=Math.floor(ne*Q.width),fe=Math.floor(ne*Q.height);f===void 0&&(f=g(ce,fe));const $=C?g(ce,fe):f;return $.width=ce,$.height=fe,$.getContext("2d").drawImage(N,0,0,ce,fe),Le("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+fe+")."),$}else return"data"in N&&Le("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),N;return N}function y(N){return N.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){i.generateMipmap(N)}function A(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(N,C,W,ne,Q,ce=!1){if(N!==null){if(i[N]!==void 0)return i[N];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=C;if(C===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8),W===i.UNSIGNED_SHORT&&fe&&($=fe.R16_EXT),W===i.SHORT&&fe&&($=fe.R16_SNORM_EXT)),C===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),C===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8),W===i.UNSIGNED_SHORT&&fe&&($=fe.RG16_EXT),W===i.SHORT&&fe&&($=fe.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),C===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),C===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),C===i.RGB&&(W===i.UNSIGNED_SHORT&&fe&&($=fe.RGB16_EXT),W===i.SHORT&&fe&&($=fe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),C===i.RGBA){const j=ce?Lo:nt.getTransfer(Q);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=j===pt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&fe&&($=fe.RGBA16_EXT),W===i.SHORT&&fe&&($=fe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function m(N,C){let W;return N?C===null||C===wi||C===yr?W=i.DEPTH24_STENCIL8:C===Mn?W=i.DEPTH32F_STENCIL8:C===va&&(W=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===wi||C===yr?W=i.DEPTH_COMPONENT24:C===Mn?W=i.DEPTH_COMPONENT32F:C===va&&(W=i.DEPTH_COMPONENT16),W}function v(N,C){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==At&&N.minFilter!==qt?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function w(N){const C=new WeakRef(N);n.get(N).__ref=C,_.add(C),M.register(N,C,C)}function b(N){const C=n.get(N).__ref;C!==void 0&&(_.delete(C),M.unregister(C))}function R(N){I(N.target)}function P(N){U(N.target)}function I(N){N.removeEventListener("dispose",R),b(N),G(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function U(N){N.removeEventListener("dispose",P),b(N),Y(N)}function z(){for(const N of _){const C=N.deref();C!==void 0&&(C.isRenderTarget===!0?U(C):I(C))}_.clear(),h.clear()}function G(N){const C=n.get(N);if(C.__webglInit===void 0)return;const W=N.source,ne=d.get(W);if(ne){const Q=ne[C.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(N),Object.keys(ne).length===0&&d.delete(W)}n.remove(N)}function O(N){const C=n.get(N);i.deleteTexture(C.__webglTexture);const W=N.source,ne=d.get(W);delete ne[C.__cacheKey],a.memory.textures--}function Y(N){const C=n.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();const W=N.depthTexture;if(W&&W.renderTarget===N&&I(W),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(C.__webglFramebuffer[Q]))for(let ce=0;ce<C.__webglFramebuffer[Q].length;ce++)i.deleteFramebuffer(C.__webglFramebuffer[Q][ce]);else i.deleteFramebuffer(C.__webglFramebuffer[Q]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Q])}else{if(Array.isArray(C.__webglFramebuffer))for(let Q=0;Q<C.__webglFramebuffer.length;Q++)i.deleteFramebuffer(C.__webglFramebuffer[Q]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Q=0;Q<C.__webglColorRenderbuffer.length;Q++)C.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Q]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ne=N.textures;for(let Q=0,ce=ne.length;Q<ce;Q++){const fe=n.get(ne[Q]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(ne[Q])}n.remove(N)}let D=0;function V(){D=0}function ee(){return D}function ae(N){D=N}function me(){const N=D;return N>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,N}function J(N){const C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function le(N,C){const W=n.get(N);if(N.isVideoTexture&&Vt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){const ne=N.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{It(W,N,C);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+C)}function Se(N,C){const W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){It(W,N,C);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+C)}function Ie(N,C){const W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){It(W,N,C);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+C)}function _e(N,C){const W=n.get(N);if(N.version>0&&W.__version!==N.version){Nn(W,N,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+C)}const Ge={[Ji]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},zt={[At]:i.NEAREST,[xo]:i.NEAREST_MIPMAP_NEAREST,[oc]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Rd]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Fe={[Jp]:i.NEVER,[Bd]:i.ALWAYS,[Zp]:i.LESS,[Fd]:i.LEQUAL,[$p]:i.EQUAL,[Od]:i.GEQUAL,[jp]:i.GREATER,[Qp]:i.NOTEQUAL};function dt(N,C){let W=C.magFilter,ne=C.minFilter;if(C.type===Mn&&C.format!==Zi&&C.format!==zi&&e.has("OES_texture_float_linear")===!1&&((W!==At||ne!==At&&ne!==xo)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=At,ne=ne!==At&&ne!==qt&&C.mipmaps.length>0?xo:At),i.texParameteri(N,i.TEXTURE_WRAP_S,Ge[C.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Ge[C.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Ge[C.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,zt[W]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,zt[ne]),C.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Fe[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===At||C.minFilter!==oc&&C.minFilter!==Ei||C.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function bt(N,C){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",R),w(C));const ne=C.source;let Q=d.get(ne);Q===void 0&&(Q={},d.set(ne,Q));const ce=J(C);if(ce!==N.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Q[ce].usedTimes++;const fe=Q[N.__cacheKey];fe!==void 0&&(Q[N.__cacheKey].usedTimes--,fe.usedTimes===0&&O(C)),N.__cacheKey=ce,N.__webglTexture=Q[ce].texture}return W}function it(N,C,W){return Math.floor(Math.floor(N/W)/C)}function $t(N,C,W,ne){const ce=N.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,W,ne,C.data);else{ce.sort((we,B)=>we.start-B.start);let fe=0;for(let we=1;we<ce.length;we++){const B=ce[fe],Z=ce[we],ie=B.start+B.count,oe=it(Z.start,C.width,4),ge=it(B.start,C.width,4);Z.start<=ie+1&&oe===ge&&it(Z.start+Z.count-1,C.width,4)===oe?B.count=Math.max(B.count,Z.start+Z.count-B.start):(++fe,ce[fe]=Z)}ce.length=fe+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let we=0,B=ce.length;we<B;we++){const Z=ce[we],ie=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),ge=ie%C.width,ve=Math.floor(ie/C.width),Be=oe,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,ge,ve,Be,se,W,ne,C.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function It(N,C,W){let ne=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ne=i.TEXTURE_3D);const Q=bt(N,C),ce=C.source;t.bindTexture(ne,N.__webglTexture,i.TEXTURE0+W);const fe=n.get(ce);if(ce.version!==fe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const se=nt.getPrimaries(nt.workingColorSpace),Ke=C.colorSpace===us?null:nt.getPrimaries(C.colorSpace),Pe=C.colorSpace===us||se===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let j=x(C.image,!1,s.maxTextureSize);j=Oe(C,j);const ue=r.convert(C.format,C.colorSpace),we=r.convert(C.type);let B=E(C.internalFormat,ue,we,C.normalized,C.colorSpace,C.isVideoTexture);dt(ne,C);let Z;const ie=C.mipmaps,oe=C.isVideoTexture!==!0,ge=fe.__version===void 0||Q===!0,ve=ce.dataReady,Be=v(C,j);if(C.isDepthTexture)B=m(C.format===zi,C.type),ge&&(oe?t.texStorage2D(i.TEXTURE_2D,1,B,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,B,j.width,j.height,0,ue,we,null));else if(C.isDataTexture)if(ie.length>0){oe&&ge&&t.texStorage2D(i.TEXTURE_2D,Be,B,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)Z=ie[se],oe?ve&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,we,Z.data):t.texImage2D(i.TEXTURE_2D,se,B,Z.width,Z.height,0,ue,we,Z.data);C.generateMipmaps=!1}else oe?(ge&&t.texStorage2D(i.TEXTURE_2D,Be,B,j.width,j.height),ve&&$t(C,j,ue,we)):t.texImage2D(i.TEXTURE_2D,0,B,j.width,j.height,0,ue,we,j.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){oe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,B,ie[0].width,ie[0].height,j.depth);for(let se=0,Ke=ie.length;se<Ke;se++)if(Z=ie[se],C.format!==jn)if(ue!==null)if(oe){if(ve)if(C.layerUpdates.size>0){const Pe=_f(Z.width,Z.height,C.format,C.type);for(const xe of C.layerUpdates){const $e=Z.data.subarray(xe*Pe/Z.data.BYTES_PER_ELEMENT,(xe+1)*Pe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,xe,Z.width,Z.height,1,ue,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,ue,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,B,Z.width,Z.height,j.depth,0,Z.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,j.depth,ue,we,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,B,Z.width,Z.height,j.depth,0,ue,we,Z.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{oe&&ge&&t.texStorage2D(i.TEXTURE_2D,Be,B,ie[0].width,ie[0].height);for(let se=0,Ke=ie.length;se<Ke;se++)Z=ie[se],C.format!==jn?ue!==null?oe?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,se,B,Z.width,Z.height,0,Z.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ve&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z.width,Z.height,ue,we,Z.data):t.texImage2D(i.TEXTURE_2D,se,B,Z.width,Z.height,0,ue,we,Z.data)}else if(C.isDataArrayTexture)if(oe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,B,j.width,j.height,j.depth),ve)if(C.layerUpdates.size>0){const se=_f(j.width,j.height,C.format,C.type);for(const Ke of C.layerUpdates){const Pe=j.data.subarray(Ke*se/j.data.BYTES_PER_ELEMENT,(Ke+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,j.width,j.height,1,ue,we,Pe)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,we,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,j.width,j.height,j.depth,0,ue,we,j.data);else if(C.isData3DTexture)oe?(ge&&t.texStorage3D(i.TEXTURE_3D,Be,B,j.width,j.height,j.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,we,j.data)):t.texImage3D(i.TEXTURE_3D,0,B,j.width,j.height,j.depth,0,ue,we,j.data);else if(C.isFramebufferTexture){if(ge)if(oe)t.texStorage2D(i.TEXTURE_2D,Be,B,j.width,j.height);else{let se=j.width,Ke=j.height;for(let Pe=0;Pe<Be;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,B,se,Ke,0,ue,we,null),se>>=1,Ke>>=1}}else if(C.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==se){se.appendChild(j),h.add(C),se.onpaint=$e=>{const Ht=$e.changedElements;for(const Xn of h)Ht.includes(Xn.image)&&(Xn.needsUpdate=!0)},se.requestPaint();return}let Ke;try{Ke=se.getElementImageDefaultSize(j)}catch($e){if($e.name!=="InvalidStateError")throw $e;se.requestPaint();return}const Pe=Math.ceil(Ke.width),xe=Math.ceil(Ke.height);if(Pe===0||xe===0)return;(ge||N.__width!==Pe||N.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Pe,N.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Pe,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(oe&&ge){const se=Ve(ie[0]);t.texStorage2D(i.TEXTURE_2D,Be,B,se.width,se.height)}for(let se=0,Ke=ie.length;se<Ke;se++)Z=ie[se],oe?ve&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ue,we,Z):t.texImage2D(i.TEXTURE_2D,se,B,ue,we,Z);C.generateMipmaps=!1}else if(oe){if(ge){const se=Ve(j);t.texStorage2D(i.TEXTURE_2D,Be,B,se.width,se.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,we,j)}else t.texImage2D(i.TEXTURE_2D,0,B,ue,we,j);y(C)&&C.mipmapsAutoUpdate===!0&&S(ne),fe.__version=ce.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Nn(N,C,W){if(C.image.length!==6)return;const ne=bt(N,C),Q=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);const ce=n.get(Q);if(Q.version!==ce.__version||ne===!0){t.activeTexture(i.TEXTURE0+W);const fe=nt.getPrimaries(nt.workingColorSpace),$=C.colorSpace===us?null:nt.getPrimaries(C.colorSpace),j=C.colorSpace===us||fe===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ue=C.isCompressedTexture||C.image[0].isCompressedTexture,we=C.image[0]&&C.image[0].isDataTexture,B=[];for(let xe=0;xe<6;xe++)!ue&&!we?B[xe]=x(C.image[xe],!0,s.maxCubemapSize):B[xe]=we?C.image[xe].image:C.image[xe],B[xe]=Oe(C,B[xe]);const Z=B[0],ie=r.convert(C.format,C.colorSpace),oe=r.convert(C.type);let ge=E(C.internalFormat,ie,oe,C.normalized,C.colorSpace);const ve=C.isVideoTexture!==!0,Be=ce.__version===void 0||ne===!0,se=Q.dataReady;let Ke=v(C,Z);dt(i.TEXTURE_CUBE_MAP,C);let Pe;if(C.isDepthTexture){if(ge=m(C.format===zi,C.type),Be)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,Z.width,Z.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,Z.width,Z.height,0,ie,oe,null)}else if(ue){ve&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ge,Z.width,Z.height);for(let xe=0;xe<6;xe++){Pe=B[xe].mipmaps;for(let $e=0;$e<Pe.length;$e++){const Ht=Pe[$e];C.format!==jn?ie!==null?ve?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,Ht.width,Ht.height,ie,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,ge,Ht.width,Ht.height,0,Ht.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,Ht.width,Ht.height,ie,oe,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,ge,Ht.width,Ht.height,0,ie,oe,Ht.data)}}}else{if(Pe=C.mipmaps,ve&&Be){Pe.length>0&&Ke++;const xe=Ve(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,ge,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(we){ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,B[xe].width,B[xe].height,ie,oe,B[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,B[xe].width,B[xe].height,0,ie,oe,B[xe].data);for(let $e=0;$e<Pe.length;$e++){const Xn=Pe[$e].image[xe].image;ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,Xn.width,Xn.height,ie,oe,Xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,ge,Xn.width,Xn.height,0,ie,oe,Xn.data)}}else{ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ie,oe,B[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,ie,oe,B[xe]);for(let $e=0;$e<Pe.length;$e++){const Ht=Pe[$e];ve?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,ie,oe,Ht.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,ge,ie,oe,Ht.image[xe])}}}y(C)&&C.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ce.__version=Q.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function Et(N,C,W,ne,Q,ce){const fe=r.convert(W.format,W.colorSpace),$=r.convert(W.type),j=E(W.internalFormat,fe,$,W.normalized,W.colorSpace),ue=n.get(C),we=n.get(W);if(we.__renderTarget=C,!ue.__hasExternalTextures){const B=Math.max(1,C.width>>ce),Z=Math.max(1,C.height>>ce);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,j,B,Z,C.depth,0,fe,$,null):t.texImage2D(Q,ce,j,B,Z,0,fe,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),he(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Q,we.__webglTexture,0,Tt(C)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,Q,we.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(N,C,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),C.depthBuffer){const ne=C.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,ce=m(C.stencilBuffer,Q),fe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(C),ce,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(C),ce,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,N)}else{const ne=C.textures;for(let Q=0;Q<ne.length;Q++){const ce=ne[Q],fe=r.convert(ce.format,ce.colorSpace),$=r.convert(ce.type),j=E(ce.internalFormat,fe,$,ce.normalized,ce.colorSpace);he(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt(C),j,C.width,C.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt(C),j,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,j,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(N,C,W){const ne=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(C.depthTexture);Q.__renderTarget=C;const ce=ne?C.depthTexture.image[0]:C.depthTexture.image;(!Q.__webglTexture||ce.width!==C.width||ce.height!==C.height)&&(ce.width=C.width,ce.height=C.height,C.depthTexture.needsUpdate=!0),ne?_e(C.depthTexture,0):le(C.depthTexture,0);const fe=Q.__webglTexture,$=Tt(C),j=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ue=C.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Zi)he(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,j,fe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ue,j,fe,0);else if(C.depthTexture.format===zi)he(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,j,fe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,ue,j,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(N){const C=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){const ne=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ne){const Q=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),C.__depthDisposeCallback=Q}C.__boundDepthTexture=ne}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(W)for(let ne=0;ne<6;ne++)jt(C.__webglFramebuffer[ne],N,ne);else N.texture.mipmaps.length>0?jt(C.__webglFramebuffer[0],N,0):jt(C.__webglFramebuffer,N,0);else if(W){C.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ne]),C.__webglDepthbuffer[ne]===void 0)C.__webglDepthbuffer[ne]=i.createRenderbuffer(),Wn(C.__webglDepthbuffer[ne],N,!1);else{const Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=C.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ce)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Wn(C.__webglDepthbuffer,N,!1);else{const Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dn(N,C,W){const ne=n.get(N);C!==void 0&&Et(ne.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Sn(N)}function Un(N){const C=N.texture,W=n.get(N),ne=n.get(C);N.addEventListener("dispose",P),w(N);const Q=N.textures,ce=N.isWebGLCubeRenderTarget===!0,fe=Q.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=C.version,a.memory.textures++),ce){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(C.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let j=0;j<C.mipmaps.length;j++)W.__webglFramebuffer[$][j]=i.createFramebuffer()}else W.__webglFramebuffer[$]=i.createFramebuffer()}else{if(C.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<C.mipmaps.length;$++)W.__webglFramebuffer[$]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(fe)for(let $=0,j=Q.length;$<j;$++){const ue=n.get(Q[$]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&he(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){const j=Q[$];W.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[$]);const ue=r.convert(j.format,j.colorSpace),we=r.convert(j.type),B=E(j.internalFormat,ue,we,j.normalized,j.colorSpace,N.isXRRenderTarget===!0),Z=Tt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,B,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,W.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Wn(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),dt(i.TEXTURE_CUBE_MAP,C);for(let $=0;$<6;$++)if(C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)Et(W.__webglFramebuffer[$][j],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Et(W.__webglFramebuffer[$],N,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);y(C)?S(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let $=0,j=Q.length;$<j;$++){const ue=Q[$],we=n.get(ue);let B=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,we.__webglTexture),dt(B,ue),Et(W.__webglFramebuffer,N,ue,i.COLOR_ATTACHMENT0+$,B,0),y(ue)&&S(B)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&($=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ne.__webglTexture),dt($,C),C.mipmaps.length>0)for(let j=0;j<C.mipmaps.length;j++)Et(W.__webglFramebuffer[j],N,C,i.COLOR_ATTACHMENT0,$,j);else Et(W.__webglFramebuffer,N,C,i.COLOR_ATTACHMENT0,$,0);y(C)?S($):C.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Sn(N)}function H(N){const C=N.textures;for(let W=0,ne=C.length;W<ne;W++){const Q=C[W];if(y(Q)&&Q.mipmapsAutoUpdate===!0){const ce=A(N),fe=n.get(Q).__webglTexture;t.bindTexture(ce,fe),S(ce),t.unbindTexture()}}}const Fn=[];function wt(N){if(N.samples>0){if(he(N)===!1){const C=N.textures,W=N.width,ne=N.height;let Q=i.COLOR_BUFFER_BIT;const ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(N),$=C.length>1;if($)for(let ue=0;ue<C.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<C.length;ue++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);const we=n.get(C[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,W,ne,0,0,W,ne,Q,i.NEAREST),l===!0&&(Fn.length=0,Fn.push(i.COLOR_ATTACHMENT0+ue),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Fn.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let ue=0;ue<C.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);const we=n.get(C[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const C=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Tt(N){return Math.min(s.maxSamples,N.samples)}function he(N){const C=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Vt(N){const C=a.render.frame;u.get(N)!==C&&(u.set(N,C),N.update())}function Oe(N,C){const W=N.colorSpace,ne=N.format,Q=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Ln&&W!==us&&(nt.getTransfer(W)===pt?(ne!==jn||Q!==xn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",W)),C}function Ve(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=V,this.getTextureUnits=ee,this.setTextureUnits=ae,this.setTexture2D=le,this.setTexture2DArray=Se,this.setTexture3D=Ie,this.setTextureCube=_e,this.rebindTextures=Dn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=he,this.dispose=z}function F5(i,e){function t(n,s=us){let r;const a=nt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===uu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Id)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cd)return i.BYTE;if(n===Pd)return i.SHORT;if(n===va)return i.UNSIGNED_SHORT;if(n===cu)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===Nd)return i.ALPHA;if(n===Dd)return i.RGB;if(n===jn)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===fu)return i.RED;if(n===du)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===pu)return i.RG_INTEGER;if(n===mu)return i.RGBA_INTEGER;if(n===Mo||n===yo||n===So||n===bo)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===uc||n===hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===Ro||n===_c)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===dc)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ro)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vc||n===xc||n===Mc||n===yc||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Nc||n===Dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===Co||n===Oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const O5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B5=`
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

}`;class k5{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new jd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ti({vertexShader:O5,fragmentShader:B5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z5 extends ks{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null;const M=typeof XRWebGLBinding<"u",p=new k5,g={},x=t.getContextAttributes();let y=null,S=null;const A=[],E=[],m=new Ee;let v=null,w=null;const b=new un;b.viewport=new rt;const R=new un;R.viewport=new rt;const P=[b,R],I=new km;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=A[J];return le===void 0&&(le=new Ml,A[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=A[J];return le===void 0&&(le=new Ml,A[J]=le),le.getGripSpace()},this.getHand=function(J){let le=A[J];return le===void 0&&(le=new Ml,A[J]=le),le.getHandSpace()};function G(J){const le=E.indexOf(J.inputSource);if(le===-1)return;const Se=A[le];Se!==void 0&&(Se.update(J.inputSource,J.frame,c||a),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Y);for(let J=0;J<A.length;J++){const le=E[J];le!==null&&(E[J]=null,A[J].disconnect(le))}U=null,z=null,p.reset();for(const J in g)delete g[J];if(e.setRenderTarget(y),d=null,f=null,h=null,s=null,S=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),w!==null){const J=w.camera;J.fov=w.fov,J.zoom=w.zoom,J.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ie=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=x.stencil?zi:Zi,Ie=x.stencil?yr:wi);const Ge={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ge),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ni(f.textureWidth,f.textureHeight,{format:jn,type:xn,depthTexture:new br(f.textureWidth,f.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new ni(d.framebufferWidth,d.framebufferHeight,{format:jn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(J){for(let le=0;le<J.removed.length;le++){const Se=J.removed[le],Ie=E.indexOf(Se);Ie>=0&&(E[Ie]=null,A[Ie].disconnect(Se))}for(let le=0;le<J.added.length;le++){const Se=J.added[le];let Ie=E.indexOf(Se);if(Ie===-1){for(let Ge=0;Ge<A.length;Ge++)if(Ge>=E.length){E.push(Se),Ie=Ge;break}else if(E[Ge]===null){E[Ge]=Se,Ie=Ge;break}if(Ie===-1)break}const _e=A[Ie];_e&&_e.connect(Se)}}function D(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let le=J.near,Se=J.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),I.near=R.near=b.near=le,I.far=R.far=b.far=Se,(U!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,z=I.far),I.layers.mask=J.layers.mask|6,b.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;const Ie=J.parent,_e=I.cameras;D(I,Ie);for(let Ge=0;Ge<_e.length;Ge++)D(_e[Ge],Ie);I.projectionMatrix.copy(b.projectionMatrix),I.projectionMatrixInverse.copy(b.projectionMatrixInverse),w===null&&J.isPerspectiveCamera&&(w={camera:J,fov:J.fov,zoom:J.zoom}),V(J,I,Ie)};function V(J,le,Se){Se===null?J.matrix.copy(le.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(le.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Sr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(J){return g[J]};let ee=null;function ae(J,le){if(u=le.getViewerPose(c||a),_=le,u!==null){const Se=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Ie=!1;Se.length!==I.cameras.length&&(I.cameras.length=0,Ie=!0);for(let Fe=0;Fe<Se.length;Fe++){const dt=Se[Fe];let bt=null;if(d!==null)bt=d.getViewport(dt);else{const $t=h.getViewSubImage(f,dt);bt=$t.viewport,Fe===0&&(e.setRenderTargetTextures(S,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(S))}let it=P[Fe];it===void 0&&(it=new un,it.layers.enable(Fe),it.viewport=new rt,P[Fe]=it),it.matrix.fromArray(dt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(dt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(bt.x,bt.y,bt.width,bt.height),Fe===0&&(I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ie===!0&&I.cameras.push(it)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();const Fe=h.getDepthInformation(Se[0]);Fe&&Fe.isValid&&Fe.texture&&p.init(Fe,s.renderState)}if(_e&&_e.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<Se.length;Fe++){const dt=Se[Fe].camera;if(dt){let bt=g[dt];bt||(bt=new jd,g[dt]=bt);const it=h.getCameraImage(dt);bt.sourceTexture=it}}}}for(let Se=0;Se<A.length;Se++){const Ie=E[Se],_e=A[Se];Ie!==null&&_e!==void 0&&_e.update(Ie,le,c||a)}ee&&ee(J,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),_=null}const me=new u0;me.setAnimationLoop(ae),this.setAnimationLoop=function(J){ee=J},this.dispose=function(){}}}const H5=new Ye,y0=new We;y0.set(-1,0,0,0,1,0,0,0,1);function G5(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,t0(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,y,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),M(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===pn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===pn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=e.get(g),y=x.envMap,S=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(H5.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(y0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){const x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V5(i,e,t,n){let s={},r={};function a(x,y){const S=y.program;n.uniformBlockBinding(x,S,s[x.id])}function o(x,y){let S=s[x.id];S===void 0&&(_(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",p));const A=y.program;n.updateUBOMapping(x,A);const E=e.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){const y=i.createBuffer(),S=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],S=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,m=S.length;E<m;E++){const v=S[E];if(Array.isArray(v))for(let w=0,b=v.length;w<b;w++)u(v[w],E,w,A);else u(v,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,S,A){if(f(x,y,S,A)===!0){const E=x.__offset,m=x.value;if(Array.isArray(m)){let v=0;for(let w=0;w<m.length;w++){const b=m[w],R=M(b,!0);h(b,x.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function h(x,y,S){typeof x=="number"||typeof x=="boolean"?y[S]=x:x.isMatrix3?(y[S]=x.elements[0],y[S+1]=x.elements[1],y[S+2]=x.elements[2],y[S+3]=0,y[S+4]=x.elements[3],y[S+5]=x.elements[4],y[S+6]=x.elements[5],y[S+7]=0,y[S+8]=x.elements[6],y[S+9]=x.elements[7],y[S+10]=x.elements[8],y[S+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-S),S):x.toArray(y,S)}function f(x,y,S,A){const E=x.value,m=y+"_"+S;if(Array.isArray(E)){A[m]===void 0&&(A[m]=[]);const v=A[m];let w=!1;for(let b=0;b<E.length;b++)d(E[b],v,b)===!0&&(w=!0);return w}return d(E,A,m)}function d(x,y,S){if(y[S]===void 0)return typeof x=="number"||typeof x=="boolean"?y[S]=x:ArrayBuffer.isView(x)?y[S]=x.slice():y[S]=x.clone(),!0;{const A=y[S];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return y[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function _(x){const y=x.uniforms;let S=0;const A=16;for(let m=0,v=y.length;m<v;m++){const w=Array.isArray(y[m])?y[m]:[y[m]];for(let b=0,R=w.length;b<R;b++){const P=w[b],I=Array.isArray(P.value)?P.value:[P.value],U=Array.isArray(y[m])||Array.isArray(P.value);let z=S;for(let O=0,Y=I.length;O<Y;O++){const D=I[O],V=M(D,U),ee=S%A,ae=ee%V.boundary,me=ee+ae;S+=ae,me!==0&&A-me<V.storage&&(S+=A-me),O===0&&(z=S),S+=V.storage}const G=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new G((S-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}const E=S%A;return E>0&&(S+=A-E),x.__size=S,x.__cache={},this}function M(x,y){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(x){const y=x.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const W5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let di=null;function X5(){return di===null&&(di=new La(W5,16,16,Us,si),di.name="DFG_LUT",di.minFilter=qt,di.magFilter=qt,di.wrapS=Mi,di.wrapT=Mi,di.generateMipmaps=!1,di.needsUpdate=!0),di}class q5{constructor(e={}){const{canvas:t=n1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=xn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=d,p=new Set([mu,pu,du]),g=new Set([xn,wi,va,yr,uu,hu]),x=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,E=null;const m=[],v=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let R=!1,P=null,I=null,U=null,z=null;this._outputColorSpace=Ot;let G=0,O=0,Y=null,D=-1,V=null;const ee=new rt,ae=new rt;let me=null;const J=new Re(0);let le=0,Se=t.width,Ie=t.height,_e=1,Ge=null,zt=null;const Fe=new rt(0,0,Se,Ie),dt=new rt(0,0,Se,Ie);let bt=!1;const it=new ba,$t=new Eu;let It=!1,Nn=!1;const Et=new Ye,Wn=new F,jt=new rt,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dn=!1;function Un(){return Y===null?_e:1}let H=n;function Fn(L,k){return t.getContext(L,k)}let wt,Tt,he,Vt,Oe,Ve,N,C,W,ne,Q,ce,fe,$,j,ue,we,B,Z,ie,oe,ge,ve;try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ou}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),H===null){const k="webgl2";if(H=Fn(k,L),H===null)throw Fn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(L){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ze("WebGLRenderer: "+L.message),L}function Be(){wt=new J2(H),wt.init(),oe=new F5(H,wt),Tt=new B2(H,wt,e,oe),he=new D5(H,wt),Tt.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),I=H.createFramebuffer(),U=H.createFramebuffer(),z=H.createFramebuffer(),Vt=new j2(H),Oe=new M5,Ve=new U5(H,wt,he,Oe,Tt,oe,Vt),N=new K2(b),C=new Zm(H),ge=new F2(H,C),W=new Z2(H,C,Vt,ge),ne=new e4(H,W,C,ge,Vt),B=new Q2(H,Tt,Ve),j=new k2(Oe),Q=new x5(b,N,wt,Tt,ge,j),ce=new G5(b,Oe),fe=new S5,$=new R5(wt),we=new U2(b,N,he,ne,_,l),ue=new N5(b,ne,Tt),ve=new V5(H,Vt,Tt,he),Z=new O2(H,wt,Vt),ie=new $2(H,wt,Vt),Vt.programs=Q.programs,b.capabilities=Tt,b.extensions=wt,b.properties=Oe,b.renderLists=fe,b.shadowMap=ue,b.state=he,b.info=Vt}M!==xn&&(w=new n4(M,t.width,t.height,o,s,r));const se=new z5(b,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const L=wt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=wt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(L){L===void 0||L===_e||(_e=L,this.setSize(Se,Ie,!1))},this.getSize=function(L){return L.set(Se,Ie)},this.setSize=function(L,k,K=!0){if(se.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=L,Ie=k,t.width=Math.floor(L*_e),t.height=Math.floor(k*_e),K===!0&&(t.style.width=L+"px",t.style.height=k+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,L,k)},this.getDrawingBufferSize=function(L){return L.set(Se*_e,Ie*_e).floor()},this.setDrawingBufferSize=function(L,k,K){Se=L,Ie=k,_e=K,t.width=Math.floor(L*K),t.height=Math.floor(k*K),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,L,k)},this.setEffects=function(L){if(M===xn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let k=0;k<L.length;k++)if(L[k].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(ee)},this.getViewport=function(L){return L.copy(Fe)},this.setViewport=function(L,k,K,X){L.isVector4?Fe.set(L.x,L.y,L.z,L.w):Fe.set(L,k,K,X),he.viewport(ee.copy(Fe).multiplyScalar(Un()).round())},this.getScissor=function(L){return L.copy(dt)},this.setScissor=function(L,k,K,X){L.isVector4?dt.set(L.x,L.y,L.z,L.w):dt.set(L,k,K,X),he.scissor(ae.copy(dt).multiplyScalar(Un()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(L){he.setScissorTest(bt=L)},this.setOpaqueSort=function(L){Ge=L},this.setTransparentSort=function(L){zt=L},this.getClearColor=function(L){return L.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(L=!0,k=!0,K=!0){let X=0;if(L){let q=!1;if(Y!==null){const de=Y.texture.format;q=p.has(de)}if(q){const de=Y.texture.type,Te=g.has(de),pe=we.getClearColor(),be=we.getClearAlpha(),De=pe.r,ke=pe.g,st=pe.b;Te?(x[0]=De,x[1]=ke,x[2]=st,x[3]=be,H.clearBufferuiv(H.COLOR,0,x)):(y[0]=De,y[1]=ke,y[2]=st,y[3]=be,H.clearBufferiv(H.COLOR,0,y))}else X|=H.COLOR_BUFFER_BIT}k&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),P=L},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),w!==null&&w.dispose(),we.dispose(),fe.dispose(),$.dispose(),Ve.dispose(),Oe.dispose(),N.dispose(),ne.dispose(),W.dispose(),ge.dispose(),ve.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",th),se.removeEventListener("sessionend",nh),Ms.stop()};function Ke(L){L.preventDefault(),Io("WebGLRenderer: Context Lost."),R=!0}function Pe(){Io("WebGLRenderer: Context Restored."),R=!1;const L=Vt.autoReset,k=ue.enabled,K=ue.autoUpdate,X=ue.needsUpdate,q=ue.type;Be(),Vt.autoReset=L,ue.enabled=k,ue.autoUpdate=K,ue.needsUpdate=X,ue.type=q}function xe(L){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function $e(L){const k=L.target;k.removeEventListener("dispose",$e),Ht(k)}function Ht(L){Xn(L),Oe.remove(L)}function Xn(L){const k=Oe.get(L).programs;k!==void 0&&(k.forEach(function(K){Q.releaseProgram(K)}),(L.isShaderMaterial||L.isNodeMaterial)&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,k,K,X,q,de){k===null&&(k=Sn);const Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=np(L,k,K,X,q);he.setMaterial(X,Te);let be=K.index,De=1;if(X.wireframe===!0){if(be=W.getWireframeAttribute(K),be===void 0)return;De=2}const ke=K.drawRange,st=K.attributes.position;let Ce=ke.start*De,tt=(ke.start+ke.count)*De;de!==null&&(Ce=Math.max(Ce,de.start*De),tt=Math.min(tt,(de.start+de.count)*De)),be!==null?(Ce=Math.max(Ce,0),tt=Math.min(tt,be.count)):st!=null&&(Ce=Math.max(Ce,0),tt=Math.min(tt,st.count));const Nt=tt-Ce;if(Nt<0||Nt===1/0)return;ge.setup(q,X,pe,K,be);let xt,_t=Z;if(be!==null&&(xt=C.get(be),_t=ie,_t.setIndex(xt)),q.isMesh)X.wireframe===!0?(he.setLineWidth(X.wireframeLinewidth*Un()),_t.setMode(H.LINES)):_t.setMode(H.TRIANGLES);else if(q.isLine){let en=X.linewidth;en===void 0&&(en=1),he.setLineWidth(en*Un()),q.isLineSegments?_t.setMode(H.LINES):q.isLineLoop?_t.setMode(H.LINE_LOOP):_t.setMode(H.LINE_STRIP)}else q.isPoints?_t.setMode(H.POINTS):q.isSprite&&_t.setMode(H.TRIANGLES);if(q.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))_t.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const en=q._multiDrawStarts,Ae=q._multiDrawCounts,an=q._multiDrawCount,ht=be?C.get(be).bytesPerElement:1,ys=Oe.get(X).currentProgram.getUniforms();for(let tn=0;tn<an;tn++)ys.setValue(H,"_gl_DrawID",tn),_t.render(en[tn]/ht,Ae[tn])}else if(q.isInstancedMesh)_t.renderInstances(Ce,Nt,q.count);else if(K.isInstancedBufferGeometry){const en=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ae=Math.min(K.instanceCount,en);_t.renderInstances(Ce,Nt,Ae)}else _t.render(Ce,Nt)};function eh(L,k,K,X){P!==null&&L.isNodeMaterial&&P.setObject(X,L),It===!0&&j.setState(L,K,!1),L.transparent===!0&&L.side===fn&&L.forceSinglePass===!1?(L.side=pn,L.needsUpdate=!0,Fr(L,k,X),L.side=ms,L.needsUpdate=!0,Fr(L,k,X),L.side=fn):Fr(L,k,X)}this.compile=function(L,k,K=null){K===null&&(K=L),P!==null&&P.renderStart(L,k,K),E=$.get(K),E.init(k),v.push(E),K.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),L!==K&&L.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),Nn=this.localClippingEnabled,It=j.init(this.clippingPlanes,Nn),It===!0&&j.setGlobalState(this.clippingPlanes,k),P!==null&&ue.render(E.state.shadowsArray,K,k);const X=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const de=q.material;if(de)if(Array.isArray(de))for(let Te=0;Te<de.length;Te++){const pe=de[Te];eh(pe,K,k,q),X.add(pe)}else eh(de,K,k,q),X.add(de)}),E=v.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(L,k,K=null){const X=this.compile(L,k,K);return new Promise(q=>{function de(){if(X.forEach(function(Te){const be=Oe.get(Te).currentProgram;(be===void 0||be.isReady())&&X.delete(Te)}),X.size===0){q(L);return}setTimeout(de,10)}wt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ll=null;function ep(L){ll&&ll(L)}function th(){Ms.stop()}function nh(){Ms.start()}const Ms=new u0;Ms.setAnimationLoop(ep),typeof self<"u"&&Ms.setContext(self),this.setAnimationLoop=function(L){ll=L,se.setAnimationLoop(L),L===null?Ms.stop():Ms.start()},se.addEventListener("sessionstart",th),se.addEventListener("sessionend",nh),this.render=function(L,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(L,k);const K=se.enabled===!0&&se.isPresenting===!0,X=w!==null&&(Y===null||K)&&w.begin(b,Y);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(k),k=se.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,k,Y),E=$.get(L,v.length),E.init(k),E.state.textureUnits=Ve.getTextureUnits(),v.push(E),Et.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?$t.setFromArrayCamera(k):it.setFromProjectionMatrix(Et,Qn,k.reversedDepth),Nn=this.localClippingEnabled,It=j.init(this.clippingPlanes,Nn),A=fe.get(L,m.length),A.init(),m.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Te=b.xr.getDepthSensingMesh();Te!==null&&cl(Te,k,-1/0,b.sortObjects)}cl(L,k,0,b.sortObjects),A.finish(),P!==null&&P.updateLights(E.state.lightsArray),b.sortObjects===!0&&A.sort(Ge,zt),Dn=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Dn&&we.addToRenderList(A,L),this.info.autoReset===!0&&this.info.reset(),It===!0&&j.beginShadows();const q=E.state.shadowsArray;if(ue.render(q,L,k),It===!0&&j.endShadows(),(X&&w.hasRenderPass())===!1){const Te=A.opaque,pe=A.transmissive;if(E.setupLights(),k.isArrayCamera){const be=k.cameras;if(pe.length>0)for(let De=0,ke=be.length;De<ke;De++){const st=be[De];sh(Te,pe,L,st)}Dn&&we.render(L);for(let De=0,ke=be.length;De<ke;De++){const st=be[De];ih(A,L,st,st.viewport)}}else pe.length>0&&sh(Te,pe,L,k),Dn&&we.render(L),ih(A,L,k)}Y!==null&&O===0&&(Ve.updateMultisampleRenderTarget(Y),Ve.updateRenderTargetMipmap(Y)),X&&w.end(b),L.isScene===!0&&L.onAfterRender(b,L,k),ge.resetDefaultState(),D=-1,V=null,v.pop(),v.length>0?(E=v[v.length-1],Ve.setTextureUnits(E.state.textureUnits),It===!0&&j.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,P!==null&&P.renderEnd()};function cl(L,k,K,X){if(L.visible===!1)return;if(L.layers.test(k.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(k);else if(L.isLight)E.pushLight(L),L.castShadow&&E.pushShadow(L);else if(L.isSprite){const Te=k.isArrayCamera?$t:it;if(!L.frustumCulled||L.intersectsFrustum(Te)){X&&jt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Et);const pe=ne.update(L),be=L.material;be.visible&&A.push(L,pe,be,K,jt.z,null,k)}}else if(L.isMesh||L.isLine||L.isPoints){const Te=k.isArrayCamera?$t:it;if(!L.frustumCulled||L.intersectsFrustum(Te)){const pe=ne.update(L),be=L.material;if(X&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),jt.copy(L.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),jt.copy(pe.boundingSphere.center)),jt.applyMatrix4(L.matrixWorld).applyMatrix4(Et)),Array.isArray(be)){const De=pe.groups;for(let ke=0,st=De.length;ke<st;ke++){const Ce=De[ke],tt=be[Ce.materialIndex];tt&&tt.visible&&A.push(L,pe,tt,K,jt.z,Ce,k)}}else be.visible&&A.push(L,pe,be,K,jt.z,null,k)}}}const de=L.children;for(let Te=0,pe=de.length;Te<pe;Te++)cl(de[Te],k,K,X)}function ih(L,k,K,X){const{opaque:q,transmissive:de,transparent:Te}=L;E.setupLightsView(K),It===!0&&j.setGlobalState(b.clippingPlanes,K),X&&he.viewport(ee.copy(X)),q.length>0&&Ia(q,k,K),de.length>0&&Ia(de,k,K),Te.length>0&&Ia(Te,k,K),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function sh(L,k,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){const Ce=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new ni(1,1,{generateMipmaps:!0,type:Ce?si:xn,minFilter:Ei,samples:Math.max(4,Tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const de=E.state.transmissionRenderTarget[X.id],Te=X.viewport||ee;de.setSize(Te.z*b.transmissionResolutionScale,Te.w*b.transmissionResolutionScale);const pe=b.getRenderTarget(),be=b.getActiveCubeFace(),De=b.getActiveMipmapLevel();b.setRenderTarget(de),b.getClearColor(J),le=b.getClearAlpha(),le<1&&b.setClearColor(16777215,.5),b.clear(),Dn&&we.render(K);const ke=b.toneMapping;b.toneMapping=qi;const st=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),It===!0&&j.setGlobalState(b.clippingPlanes,X),Ia(L,K,X),Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let tt=0,Nt=k.length;tt<Nt;tt++){const xt=k[tt],{object:_t,geometry:en,material:Ae,group:an}=xt;if(Ae.side===fn&&_t.layers.test(X.layers)){const ht=Ae.side;Ae.side=pn,Ae.needsUpdate=!0,rh(_t,K,X,en,Ae,an),Ae.side=ht,Ae.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de))}b.setRenderTarget(pe,be,De),b.setClearColor(J,le),st!==void 0&&(X.viewport=st),b.toneMapping=ke}function Ia(L,k,K){const X=k.isScene===!0?k.overrideMaterial:null;for(let q=0,de=L.length;q<de;q++){const Te=L[q],{object:pe,geometry:be,group:De}=Te;let ke=Te.material;ke.allowOverride===!0&&X!==null&&(ke=X),pe.layers.test(K.layers)&&rh(pe,k,K,be,ke,De)}}function rh(L,k,K,X,q,de){P!==null&&q.isNodeMaterial&&P.setObject(L,q),L.onBeforeRender(b,k,K,X,q,de),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(b,k,K,X,L,de),q.transparent===!0&&q.side===fn&&q.forceSinglePass===!1?(q.side=pn,q.needsUpdate=!0,b.renderBufferDirect(K,k,X,q,L,de),q.side=ms,q.needsUpdate=!0,b.renderBufferDirect(K,k,X,q,L,de),q.side=fn):b.renderBufferDirect(K,k,X,q,L,de),L.onAfterRender(b,k,K,X,q,de)}function ah(L){let k=0;for(const K of L)K.texture!==null&&k++;return k}function Fr(L,k,K){k.isScene!==!0&&(k=Sn);const X=Oe.get(L),q=E.state.lights,de=E.state.shadowsArray,Te=q.state.version,pe=Q.getParameters(L,q.state,de,k,K,E.state.lightProbeGridArray),be=Q.getProgramCacheKey(pe);let De=X.programs;X.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;const ke=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;X.envMap=N.get(L.envMap||X.environment,ke),X.envMapRotation=X.environment!==null&&L.envMap===null?k.environmentRotation:L.envMapRotation,De===void 0&&(L.addEventListener("dispose",$e),De=new Map,X.programs=De,X.programVariants=new Map);let st=De.get(be);if(st!==void 0){if(X.currentProgram===st&&X.lightsStateVersion===Te)return lh(L,pe),st}else pe.uniforms=Q.getUniforms(L),P!==null&&L.isNodeMaterial&&P.build(L,K,pe),L.onBeforeCompile(pe,b),st=Q.acquireProgram(pe,be),De.set(be,st),X.uniforms=pe.uniforms;const Ce=X.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ce.clippingPlanes=j.uniform),lh(L,pe),X.needsLights=sp(L),X.lightsStateVersion=Te,X.needsLights&&(Ce.ambientLightColor.value=q.state.ambient,Ce.sunLights.value=q.state.sun,Ce.sunLightShadows.value=q.state.sunShadow,Ce.directionalLights.value=q.state.directional,Ce.directionalLightShadows.value=q.state.directionalShadow,Ce.spotLights.value=q.state.spot,Ce.spotLightShadows.value=q.state.spotShadow,Ce.rectAreaLights.value=q.state.rectArea,Ce.ltc_1.value=q.state.rectAreaLTC1,Ce.ltc_2.value=q.state.rectAreaLTC2,Ce.pointLights.value=q.state.point,Ce.pointLightShadows.value=q.state.pointShadow,Ce.hemisphereLights.value=q.state.hemi,Ce.sunShadowMatrix.value=q.state.sunShadowMatrix,Ce.sunShadowCascade.value=q.state.sunShadowCascade,Ce.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ce.spotLightMatrix.value=q.state.spotLightMatrix,Ce.spotLightMap.value=q.state.spotLightMap,Ce.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=ah(E.state.lightProbeGridArray),X.currentProgram=st,X.uniformsList=null,st}function tp(L,k,K,X,q){const de=Oe.get(L),Te=de.currentProgram.id+","+X+","+q;let pe=de.programVariants.get(Te);return pe===void 0?(pe=Fr(L,k,K),de.programVariants.set(Te,pe)):(de.currentProgram=pe,de.uniformsList=null,de.outputColorSpace=X,de.toneMapping=q),pe}function oh(L){if(L.uniformsList===null){const k=L.currentProgram.getUniforms();L.uniformsList=Eo.seqWithValue(k.seq,L.uniforms)}return L.uniformsList}function lh(L,k){const K=Oe.get(L);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function np(L,k,K,X,q){k.isScene!==!0&&(k=Sn),Ve.resetTextureUnits();const de=k.fog,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,pe=Y===null?b.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nt.workingColorSpace,be=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,De=N.get(X.envMap||Te,be),ke=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,st=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!K.morphAttributes.position,tt=!!K.morphAttributes.normal,Nt=!!K.morphAttributes.color;let xt=qi;X.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(xt=b.toneMapping);const _t=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,en=_t!==void 0?_t.length:0,Ae=Oe.get(X),an=E.state.lights;if(It===!0&&(Nn===!0||L!==V)){const yt=L===V&&X.id===D;j.setState(X,L,yt)}let ht=!1,ys=!1;X.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==an.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==De||X.fog===!0&&Ae.fog!==de||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==ke||Ae.vertexTangents!==st||Ae.morphTargets!==Ce||Ae.morphNormals!==tt||Ae.morphColors!==Nt||Ae.morphTargetsCount!==en||Ae.numLightProbeGrids!==ah(E.state.lightProbeGridArray)?ht=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==xt)&&(ys=!0):(ht=!0,Ae.__version=X.version);let tn=Ae.currentProgram;(ht===!0||ys===!0)&&(tn=ys===!0?tp(X,k,q,pe,xt):Fr(X,k,q),P&&X.isNodeMaterial&&P.onUpdateProgram(X,tn,Ae));let Na=!1,Qi=!1,Ss=!1;const ot=tn.getUniforms(),Zt=Ae.uniforms;if(he.useProgram(tn.program)&&(Na=!0,Qi=!0,Ss=!0),X.id!==D&&(D=X.id,Qi=!0),Na||V!==L){he.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ot.setValue(H,"projectionMatrix",L.projectionMatrix),ot.setValue(H,"viewMatrix",L.matrixWorldInverse);const Wt=ot.map.cameraPosition;Wt!==void 0&&Wt.setValue(H,Wn.setFromMatrixPosition(L.matrixWorld)),Tt.logarithmicDepthBuffer&&ot.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ot.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),V!==L&&(V=L,Qi=!0,Ss=!0)}if(Ae.needsLights&&(an.state.sunShadowMap.length>0&&ot.setValue(H,"sunShadowMap",an.state.sunShadowMap,Ve),an.state.directionalShadowMap.length>0&&ot.setValue(H,"directionalShadowMap",an.state.directionalShadowMap,Ve),an.state.spotShadowMap.length>0&&ot.setValue(H,"spotShadowMap",an.state.spotShadowMap,Ve),an.state.pointShadowMap.length>0&&ot.setValue(H,"pointShadowMap",an.state.pointShadowMap,Ve)),q.isSkinnedMesh){ot.setOptional(H,q,"bindMatrix"),ot.setOptional(H,q,"bindMatrixInverse");const yt=q.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),ot.setValue(H,"boneTexture",yt.boneTexture,Ve))}q.isBatchedMesh&&(ot.setOptional(H,q,"batchingTexture"),ot.setValue(H,"batchingTexture",q._matricesTexture,Ve),ot.setOptional(H,q,"batchingIdTexture"),ot.setValue(H,"batchingIdTexture",q._indirectTexture,Ve),ot.setOptional(H,q,"batchingColorTexture"),q._colorsTexture!==null&&ot.setValue(H,"batchingColorTexture",q._colorsTexture,Ve));const qn=K.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&B.update(q,K,tn),(Qi||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,ot.setValue(H,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(Zt.envMapIntensity.value=k.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=X5()),Qi){if(ot.setValue(H,"toneMappingExposure",b.toneMappingExposure),Ae.needsLights&&ip(Zt,Ss),de&&X.fog===!0&&ce.refreshFogUniforms(Zt,de),ce.refreshMaterialUniforms(Zt,X,_e,Ie,E.state.transmissionRenderTarget[L.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const yt=S;let Wt=0;for(const ui of E.state.lightProbeGridArray)ui.texture!==null&&(yt.textures[Wt]=ui.texture,yt.min[Wt]=ui.boundingBox.min,yt.max[Wt]=ui.boundingBox.max,yt.resolution[Wt]=ui.resolution,yt.intensity[Wt]=ui.intensity,Wt++);for(const ui in yt)yt[ui].length=Wt;Zt.probesSH.value=yt.textures,Zt.probesMin.value=yt.min,Zt.probesMax.value=yt.max,Zt.probesResolution.value=yt.resolution,Zt.probesIntensity.value=yt.intensity}Eo.upload(H,oh(Ae),Zt,Ve)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Eo.upload(H,oh(Ae),Zt,Ve),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ot.setValue(H,"center",q.center),ot.setValue(H,"modelViewMatrix",q.modelViewMatrix),ot.setValue(H,"normalMatrix",q.normalMatrix),ot.setValue(H,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const yt=X.uniformsGroups;for(let Wt=0,ui=yt.length;Wt<ui;Wt++){const uh=yt[Wt];ve.update(uh,tn),ve.bind(uh,tn)}}return tn}function ip(L,k){L.ambientLightColor.needsUpdate=k,L.sunLights.needsUpdate=k,L.sunLightShadows.needsUpdate=k,L.directionalLights.needsUpdate=k,L.directionalLightShadows.needsUpdate=k,L.pointLights.needsUpdate=k,L.pointLightShadows.needsUpdate=k,L.spotLights.needsUpdate=k,L.spotLightShadows.needsUpdate=k,L.rectAreaLights.needsUpdate=k,L.hemisphereLights.needsUpdate=k}function sp(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(L,k,K){const X=Oe.get(L);X.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Oe.get(L.texture).__webglTexture=k,Oe.get(L.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,k){const K=Oe.get(L);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(L,k=0,K=0){Y=L,G=k,O=K;let X=null,q=!1,de=!1;if(L){const pe=Oe.get(L);if(pe.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(H.FRAMEBUFFER,pe.__webglFramebuffer),ee.copy(L.viewport),ae.copy(L.scissor),me=L.scissorTest,he.viewport(ee),he.scissor(ae),he.setScissorTest(me),D=-1;return}else if(pe.__webglFramebuffer===void 0)Ve.setupRenderTarget(L);else if(pe.__hasExternalTextures)Ve.rebindTextures(L,Oe.get(L.texture).__webglTexture,Oe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const ke=L.depthTexture;if(pe.__boundDepthTexture!==ke){if(ke!==null&&Oe.has(ke)&&(L.width!==ke.image.width||L.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(L)}}const be=L.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(de=!0);const De=Oe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(De[k])?X=De[k][K]:X=De[k],q=!0):L.samples>0&&Ve.useMultisampledRTT(L)===!1?X=Oe.get(L).__webglMultisampledFramebuffer:Array.isArray(De)?X=De[K]:X=De,ee.copy(L.viewport),ae.copy(L.scissor),me=L.scissorTest}else ee.copy(Fe).multiplyScalar(_e).round(),ae.copy(dt).multiplyScalar(_e).round(),me=bt;if(K!==0&&(X=I),he.bindFramebuffer(H.FRAMEBUFFER,X)&&he.drawBuffers(L,X),he.viewport(ee),he.scissor(ae),he.setScissorTest(me),q){const pe=Oe.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,K)}else if(de){const pe=k;for(let be=0;be<L.textures.length;be++){const De=Oe.get(L.textures[be]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+be,De.__webglTexture,K,pe)}}else if(L!==null&&K!==0){const pe=Oe.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,K)}D=-1};function ch(L){const k=Oe.get(L);return(k.__readFormat!==L.format||k.__readType!==L.type)&&(k.__readFormat=L.format,k.__readType=L.type,k.__formatReadable=Tt.textureFormatReadable(L.format),k.__typeReadable=Tt.textureTypeReadable(L.type)),k}this.readRenderTargetPixels=function(L,k,K,X,q,de,Te,pe=0){if(!(L&&L.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Oe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),Array.isArray(be)&&(be=be[0]),be){const De=he.getBoundFramebuffer(H.READ_FRAMEBUFFER);he.bindFramebuffer(H.READ_FRAMEBUFFER,be);try{const ke=L.textures[pe],st=ke.format,Ce=ke.type;L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);const tt=ch(ke);if(tt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=L.width-X&&K>=0&&K<=L.height-q&&H.readPixels(k,K,X,q,oe.convert(st),oe.convert(Ce),de)}finally{he.bindFramebuffer(H.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(L,k,K,X,q,de,Te,pe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Oe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Te!==void 0&&(be=be[Te]),Array.isArray(be)&&(be=be[0]),be)if(k>=0&&k<=L.width-X&&K>=0&&K<=L.height-q){const De=he.getBoundFramebuffer(H.READ_FRAMEBUFFER);he.bindFramebuffer(H.READ_FRAMEBUFFER,be);const ke=L.textures[pe],st=ke.format,Ce=ke.type;L.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);const tt=ch(ke);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.bufferData(H.PIXEL_PACK_BUFFER,de.byteLength,H.STREAM_READ),H.readPixels(k,K,X,q,oe.convert(st),oe.convert(Ce),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),he.bindFramebuffer(H.READ_FRAMEBUFFER,De);const xt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await i1(H,xt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,de),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Nt),H.deleteSync(xt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,k=null,K=0){const X=Math.pow(2,-K),q=Math.floor(L.image.width*X),de=Math.floor(L.image.height*X),Te=k!==null?k.x:0,pe=k!==null?k.y:0;Ve.setTexture2D(L,0),he.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Te,pe,q,de),he.unbindTexture()},this.copyTextureToTexture=function(L,k,K=null,X=null,q=0,de=0){let Te,pe,be,De,ke,st,Ce,tt,Nt;const xt=L.isCompressedTexture?L.mipmaps[de]:L.image;if(K!==null)Te=K.max.x-K.min.x,pe=K.max.y-K.min.y,be=K.isBox3?K.max.z-K.min.z:1,De=K.min.x,ke=K.min.y,st=K.isBox3?K.min.z:0;else{const ot=Math.pow(2,-q);Te=Math.floor(L.width*ot),pe=Math.floor(L.height*ot),L.isDataArrayTexture?be=xt.depth:L.isData3DTexture?be=Math.floor(xt.depth*ot):be=1,De=0,ke=0,st=0}X!==null?(Ce=X.x,tt=X.y,Nt=X.z):(Ce=0,tt=0,Nt=0);const _t=oe.convert(k.format),en=oe.convert(k.type);let Ae;k.isData3DTexture?(Ve.setTexture3D(k,0),Ae=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ve.setTexture2DArray(k,0),Ae=H.TEXTURE_2D_ARRAY):(Ve.setTexture2D(k,0),Ae=H.TEXTURE_2D),he.activeTexture(H.TEXTURE0),he.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),he.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),he.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);const an=he.getParameter(H.UNPACK_ROW_LENGTH),ht=he.getParameter(H.UNPACK_IMAGE_HEIGHT),ys=he.getParameter(H.UNPACK_SKIP_PIXELS),tn=he.getParameter(H.UNPACK_SKIP_ROWS),Na=he.getParameter(H.UNPACK_SKIP_IMAGES);he.pixelStorei(H.UNPACK_ROW_LENGTH,xt.width),he.pixelStorei(H.UNPACK_IMAGE_HEIGHT,xt.height),he.pixelStorei(H.UNPACK_SKIP_PIXELS,De),he.pixelStorei(H.UNPACK_SKIP_ROWS,ke),he.pixelStorei(H.UNPACK_SKIP_IMAGES,st);const Qi=L.isDataArrayTexture||L.isData3DTexture,Ss=k.isDataArrayTexture||k.isData3DTexture;if(L.isDepthTexture){const ot=Oe.get(L),Zt=Oe.get(k),qn=Oe.get(ot.__renderTarget),yt=Oe.get(Zt.__renderTarget);he.bindFramebuffer(H.READ_FRAMEBUFFER,qn.__webglFramebuffer),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Wt=0;Wt<be;Wt++)Qi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.get(L).__webglTexture,q,st+Wt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.get(k).__webglTexture,de,Nt+Wt)),H.blitFramebuffer(De,ke,De+Te,ke+pe,Ce,tt,Ce+Te,tt+pe,H.DEPTH_BUFFER_BIT,H.NEAREST);he.bindFramebuffer(H.READ_FRAMEBUFFER,null),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(q!==0||L.isRenderTargetTexture||Oe.has(L)){const ot=Oe.get(L),Zt=Oe.get(k);he.bindFramebuffer(H.READ_FRAMEBUFFER,U),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,z);for(let qn=0;qn<be;qn++)Qi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.__webglTexture,q,st+qn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ot.__webglTexture,q),Ss?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Zt.__webglTexture,de,Nt+qn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Zt.__webglTexture,de),q!==0?H.blitFramebuffer(De,ke,De+Te,ke+pe,Ce,tt,Ce+Te,tt+pe,H.COLOR_BUFFER_BIT,H.NEAREST):Ss?H.copyTexSubImage3D(Ae,de,Ce,tt,Nt+qn,De,ke,Te,pe):H.copyTexSubImage2D(Ae,de,Ce,tt,De,ke,Te,pe);he.bindFramebuffer(H.READ_FRAMEBUFFER,null),he.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ss?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(Ae,de,Ce,tt,Nt,Te,pe,be,_t,en,xt.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Ae,de,Ce,tt,Nt,xt.width,xt.height,be,_t,xt.data):H.texSubImage3D(Ae,de,Ce,tt,Nt,Te,pe,be,_t,en,xt):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,de,Ce,tt,Te,pe,_t,en,xt.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,de,Ce,tt,xt.width,xt.height,_t,xt.data):H.texSubImage2D(H.TEXTURE_2D,de,Ce,tt,Te,pe,_t,en,xt);he.pixelStorei(H.UNPACK_ROW_LENGTH,an),he.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ht),he.pixelStorei(H.UNPACK_SKIP_PIXELS,ys),he.pixelStorei(H.UNPACK_SKIP_ROWS,tn),he.pixelStorei(H.UNPACK_SKIP_IMAGES,Na),de===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Ae),he.unbindTexture()},this.initRenderTarget=function(L){Oe.get(L).__webglFramebuffer===void 0&&Ve.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Ve.setTextureCube(L,0):L.isData3DTexture?Ve.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Ve.setTexture2DArray(L,0):Ve.setTexture2D(L,0),he.unbindTexture()},this.resetState=function(){G=0,O=0,Y=null,he.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}function Nr(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new gt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in h.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(h.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in h.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(h.morphAttributes[_]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=h.index.count;else if(h.attributes.position!==void 0)_=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,u),c+=_}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let _=0;_<d.count;++_)h.push(d.getX(_)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=kf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let M=0;M<a[u].length;++M)d.push(a[u][M][f]);const _=kf(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}}return l}function kf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const h=u.isInterleavedBufferAttribute?Mn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Pn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,d=u.count;f<d;f++)for(let _=0;_<t;_++){const M=u.getComponent(f,_);o.setComponent(f+h,_,M)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}const Y5=new Float64Array(1);new Int32Array(Y5.buffer);function zf(i,e){if(e===Xp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Bc||e===Ud){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Bc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const Bu=["সুরমা নদী","মালনীছড়া চা বাগান","জৈন্তাপুর","জৈন্তাপুর বাজার","জাফলং","বিছানাকান্দি",...Ai.map(i=>i.bn)],ku=[{label:"Keane Bridge · সুরমা",x:-10,d:12,story:"Red steel crosses the Surma at Keane Bridge. Beside it stands the riverside clock tower of Ali Amjad. Look up at the dial to check the time.",action:"Sketch the bridge",flag:"bridge"},{label:"Malnicherra · চা বাগান",x:re(402)-12,d:402,story:"Pick the tender tip with two young leaves. Anila will brew a cup of garden tea for you.",action:"Pick two leaves and a bud",flag:"leaves"},{label:"Jaflong · পিয়াইন নদী",x:re(1470)-11,d:1461,story:"The Piyain runs down from the Khasi Hills. Watch the boats drift past the smooth stones on its banks.",action:"Record a river memory",flag:"piyain"},...Ai.map(i=>({...i,label:i.name+" · "+i.bn,x:re(i.d)-9}))];function K5(i,e){const o=[];let l=new ft;const c=new Map;function u(m){l=new ft,l.position.set(re(m),qe(m),-m),i.add(l),o.push({group:l,d:m})}function h(m,v,w,b,R,P=0,I=0,U=0){m.index&&(m=m.toNonIndexed()),m.rotateX(P),m.rotateY(I),m.rotateZ(U),m.translate(w,b,R),c.has(v)||c.set(v,[]),c.get(v).push(m)}function f(m,v,w,b,R,P,I,U=0){h(new Rt(R,P,I),m,v,w,b,0,0,U)}function d(){for(const[m,v]of c){const w=new Ue(Nr(v),new vt({color:m,map:[9735296,5791064,12958631,7500910].includes(m)?e:null,bumpMap:[16052959,15262936,12371140,16775399].includes(m)?e:null,bumpScale:.035,roughness:.63}));w.castShadow=w.receiveShadow=!0,l.add(w)}c.clear()}function _(m,v,w,b,R,P,I=0){const U=document.createElement("canvas");U.width=768,U.height=176;const z=U.getContext("2d");z.fillStyle="#075548",z.fillRect(0,0,768,176),z.strokeStyle=z.fillStyle="#fff4cc",z.lineWidth=6,z.strokeRect(9,9,750,158),z.textAlign="center",z.font="700 78px Sylhet, sans-serif",z.fillText(m,384,115,700);const G=new Qo(U);G.colorSpace=Ot;const O=new Ue(new oi(R,P),new kt({map:G}));l.add(O),O.position.set(v,w,b),O.rotation.y=I}for(let m=0;m<Mt.length;m++)u(Mt[m]-21),_(Bu[m],5.8,3.12,0,4,.89);u(0),f(2041639,-35,3.36,-22,46,.53,5.7);for(let m=0;m<3;m++){const v=-19.5-m*15;f(8811617,v+6.8,-.8,-22,1.55,8.32,6);for(const w of[-24.55,-19.45]){f(12072481,v,3.74,w,15,.43,.31),f(12072481,v,8.46,w,9,.35,.32),f(12072481,v,4.7,w,15,.13,.15);for(const b of[-1,1])f(12072481,v+b*6,6.1,w,5.62,.32,.31,-b*1.01);for(let b=-1;b<=1;b++)f(12072481,v+3*b,6.1,w,5.4,.17,.2,b===0?1.01:-1.01),f(12072481,v+3*b+1.5,6.1,w,.18,4.7,.21)}for(let w=-4;w<=4;w+=2)f(12072481,v+w,8.49,-22,.24,.2,5.32)}const M=-10.4,p=-17;f(9518633,M,3.49,p,2.5,7,2.5);for(const m of[-1.18,1.18])for(const v of[-1.18,1.18])f(16769953,M+m,3.68,p+v,.16,7.35,.16);for(const m of[.28,.67,5.29,5.56,7.47,10.49,10.86])f(16769953,M,m,p,2.91,.22,2.91);f(9384480,M,8.64,p,2.55,3.79,2.55),h(new _s(2.17,2.64,4),4274996,M,12.23,p,0,Math.PI/4),f(16769953,M,13.7,p,.06,1.1,.06);for(let m=0;m<4;m++){const v=m*Math.PI/2;for(const w of[-.67,0,.67])f(2041639,M+1.26*Math.sin(v)+w*Math.cos(v),3.55,p+1.26*Math.cos(v)-w*Math.sin(v),m%2?.04:.37,2.56,m%2?.37:.04)}vn.push([M,-p,1.43,1.43]);const g=[];for(let m=0;m<4;m++){const v=new ft;v.rotation.y=m*Math.PI/2,v.position.set(M,9,p),l.add(v);const w=new Ue(new fr(1.1,48),new kt({color:16769953}));w.position.z=1.295,v.add(w);for(let b=0;b<12;b++){const R=new Ue(new Rt(.056,.182,.013),new kt({color:2041639}));R.rotation.z=-Math.PI*b/6,R.position.set(.91*Math.sin(-R.rotation.z),.91*Math.cos(R.rotation.z),1.32),v.add(R)}for(const b of[.54,.79]){const R=new ft,P=new Ue(new Rt(.066,b,.032),new kt({color:2041639}));R.position.z=1.36,P.position.y=b/2,R.add(P),v.add(R),g.push(R)}}_("কীন ব্রিজ • সিলেট",-10,1.82,-12,3.3,.83,.6),f(7421218,-10,.78,-12,.12,1.65,.12),d();const x=[],y=[],S=[];for(const m of $r){if(u(m),m===1470){for(let v=0;v<260;v++){const w=m+Math.sin(v*31.44)*23,b=Je(w).near+Math.sin(v*4.61)*1.63+.32,R=.13+.49*Math.sin(v*43.53)**4,P=Math.max(yn(b,w)-.21,Je(w).level-R*.38);h(new ls(R,1).scale(1.28,.8,.91),[9735296,5791064,12958631,7500910][v%4],b-re(m),P-qe(m),m-w,0,v,v*.16)}_("জাফলং • পিয়াইন",-11,1.84,9,3,.78,Math.PI/2),f(7421218,-11,.78,9,.12,1.65,.12)}d(),u(m),y.push(l);for(let v=0;v<10;v++)f(v%2?8803121:10249022,-.85+v*.23,.34,0,.216,.13,1.65);for(const v of[-.77,.77])f(7421218,-.82,-.23,v,.12,2.24,.12),f(16759875,-.82,.84,v,.15,.16,.15);f(7421218,.7,1.45,-.78,.09,2.26,.1),_("নৌকা • BOAT",.7,2.28,-.78,2.25,.56,1.31),d();for(let v=0;v<3;v++){u(m),x.push(l);const w=[12072481,362076,2315899][v];for(const b of[-1,1])for(let R=0;R<3;R++){const P=new oi(1,1,32,1),I=P.attributes.position;for(let z=0;z<=32;z++){const G=(z-16)/16;for(let O=0;O<=1;O++){const Y=R+O,D=[.54,.75,.85,.88][Y]*(1-G*G),V=[-.28,.12,.38,.434][Y]+.52*G**4;I.setXYZ(z+O*33,b*D,V,G*3.65)}}P.computeVertexNormals();const U=new Ue(P,new vt({color:[7421218,w,13409113][R],side:fn}));U.castShadow=!0,l.add(U)}for(let b=-6;b<=6;b++)f(7421218,0,.155+.44*(b/8)**4,b*.42,1.5*(1-(b/8)**2),.1,.4);for(const b of[-1.69,1.94])f(11897169,0,.33,b,1.22,.09,.33);if(v!==2){for(const b of[-.98,-.26,.46,1.18,1.9])h(new li(.82,.029,6,20,Math.PI),7421218,0,.38,b);h(new Ut(.796,.796,2.84,24,1,!0,-Math.PI/2,Math.PI),v===0?11963224:3565689,0,.38,.46,-Math.PI/2)}if(v===2){f(12618571,0,.505,0,1.68,.105,.47);for(const b of[-1,1]){const R=new ft;R.position.set(b*.27,.73,.41),l.add(R),S.push(R);for(const[P,I,U,z,G]of[[1.02,2.25,.046,.046,13277018],[2.22,.72,.11,.21,7815458]]){const O=new Ue(new Rt(I,U,z),new vt({color:G}));O.position.x=b*P,R.add(O)}}d();continue}f(2041639,0,.85,-1.76,.043,1.6,.05),f(362076,.399,1.42,-1.76,.76,.45,.036),h(new fr(.14,24),15019556,.385,1.42,-1.735),h(new fr(.14,24),15019556,.385,1.42,-1.79,0,Math.PI),d()}}const A=[];for(const m of Ai){const v=m.d;u(v);const w=l;A.push({board:w,x:re(v)-9,d:v}),_(m.bn,-9,1.91,0,3.4,.84,.92),_("PHOTO   •   FUEL",-9,1.23,0,2.5,.48,.92);for(const b of[-1,1])f(7421218,-9+b*.58,.79,-b*.78,.11,1.65,.11);if(d(),u(v),f(16769953,-9,.72,3,.72,1.44,.72),f(12072481,-9,.42,3,.76,.84,.76),f(2041639,-8.62,1.13,3,.06,.32,.55),f(12072481,-9,1.48,3,.83,.12,.83),_("FUEL",-8.57,1.15,3,.55,.24,Math.PI/2),vn.push([re(v)-9,v-3,.44,.44]),m.flag==="stones")for(let b=0;b<355;b++){const R=v+Math.sin(b*2.43)*39,P=Je(R),U=b%3===0||Math.abs(R-2506)<2.4?P.far-.8+Math.cos(b*4.2)**2:P.near+.2+2.2*Math.sin(b*14.3)**2,z=.16+.78*Math.sin(b*4.17)**6,G=Math.max(yn(U,R)-.26,4.9-z*.22);h(new ls(z,1).scale(1.34,.77,1),[16052959,15262936,12371140,16775399][b%4],U-re(v),G-qe(v),v-R,0,b,b*.14)}if(m.flag==="swamp")for(const[b,R]of ps.entries()){const P=R.x-re(v),I=v-R.d,U=Je(R.d).level-qe(v),z=[4601894,5325614,5851701][b%3];h(new Ut(.24,.46,6.4,10),z,P,U+2.9,I);for(let G=0;G<6;G++){const O=b*1.6+G*Math.PI/3,Y=(ee,ae,me,J,le)=>{const Se=new F(me*Math.cos(O),J,me*Math.sin(O)),Ie=new Ut(le*.4,le,Se.length(),7);Ie.applyQuaternion(new ri().setFromUnitVectors(new F(0,1,0),Se.clone().normalize())),h(Ie,z,P+ee*Math.cos(O)+Se.x/2,U+ae+J/2,I+ee*Math.sin(O)+Se.z/2)};Y(.16,1.1+G*.11,1.05,-2.1,.24);const D=3.4+1.55*Math.cos(G+b),V=1.85+G*.38+.4*Math.sin(b);Y(.05,V,D,2.55,.23),Y(D*.56,V+1.4,D*.13,2.3,.11),G%2===0&&Y(D*.9,V+2.3,.36,-1.35-.54*Math.sin(b),.027)}}if(m.flag==="swamp"||m.flag==="estate"){const b=m.flag==="swamp",R=-14,P=-5,I=b?8:2.9,U=b?7421218:15784880;vn.push([re(v)+R,v-P,2.18,2.18]);for(const G of[-1,1])for(const O of[-1,1])if(f(U,R+1.86*G,I*.5-.31,P+1.86*O,.23,I+1,.23),b)for(let Y=0;Y<2;Y++)f(7421218,R,1.65+Y*2.85,P+1.86*O,4.65,.14,.15,G*.61);const z=I-2.38;f(7421218,R,z,P,4.74,.24,4.74);for(const G of[-1,1]){f(U,R+2.21*G,z+1,P,.1,.14,4.5),f(U,R,z+1,P+2.21*G,4.5,.14,.1);for(let O=-5;O<=5;O++)f(U,R+O*.4,z+.5,P+2.21*G,.056,1,.056),f(U,R+2.21*G,z+.5,P+O*.4,.056,1,.056)}for(let G=0;G<2;G++)h(new _s(4-G*.42,1.52,4),G?11749672:7614243,R,I+.55+G*.34,P,0,Math.PI/4);if(!b){for(let G=0;G<5;G++)f(11766113,R+2.5+G*.28,.32-G*.12,P,.4,.31,2);for(let G=0;G<7;G++)h(new Ut(.26,.18,.51,10),11959352,R+3.3,.29,P+3+G*.58)}}if(m.flag==="haor")for(const b of[-16,15,29]){const R=Je(v-b).near-re(v)+.2;f(7421218,R,1.9,b,.11,6,.11),f(7421218,R-2,2.6,b,8,.11,.11,-.29);for(let P=-5;P<=5;P++){const I=P*.48,U=.29+I*I*.067;f(12363132,R-5.8,U,b+I,4.8,.026,.028),f(12363132,R-5.8+I,U,b,.026,.025,4.8)}for(const P of[-1,1])for(const I of[-1,1]){const U=new F(P*2.4,-2.96,I*2.4),z=new Ut(.034,.046,U.length(),6);z.applyQuaternion(new ri().setFromUnitVectors(new F(0,1,0),U.clone().normalize())),h(z,11174214,R-5.8+P*1.2,2.19,b+I*1.2)}}d()}u(6350);const E=l;for(let m=0;m<15;m++){const v=-35+Math.sin(m*7)*4,w=6+Math.sin(m*3)+m*.17,b=m*1.72-14,R=m%3?2828325:16774886;for(const P of[-1,1])h(new Rt(.19,.06,.52),R,v,w+.086,b+P*.233,-P*.39),h(new Rt(.12,.05,.4),R,v,w+.134,b+P*.652,P*.23);f(R,v,w,b,.42,.1,.095)}d();for(const m of[Ki-3,Ct+3]){u(m);for(let v=-5;v<=5;v++)f(v%2?16769953:12072481,v,.72,0,1,.47,.21);for(const v of[-1,1])f(7421218,v*1.5,1,0,.16,2.4,.16);_("↶   TURN AROUND",0,2.12,0,4,.88,m<0?Math.PI:0),d()}u(402),_("মালনীছড়া চা বাগান",-12,1.92,0,3.65,.9,.66),f(7421218,-12,.86,0,.13,1.8,.13),d();for(const m of[0,390,660,1120,1470,1770,2500,4300,5250,6350]){u(m);const v=(b,R)=>re(m-R)-re(m)+b,w=(b,R)=>yn(re(m)+b,m-R)-qe(m);if(m===0||m===5250){const b=m===0?8:17,R=Je(m-b),P=R.near-re(m);for(let I=0;I<10;I++){const U=(R.level-qe(m))*(1-I/10);f(m?10051875:11574917,P+.58*I,U-.15,b,.64,.35,5.1);for(const z of[-1,1])f(m?7620899:9735296,P+.58*I,U,b+2.42*z,.62,.46,.28)}for(const I of[-1,1]){f(7421218,P+.26,1.06,b+2.4*I,.13,4.8,.13);for(let U=0;U<5;U++)f(16769953,P+.26,.41+U*.083,b+2.4*I,.157,.048,.157)}_(m?"সারি নদী • লালাখাল":"সুরমা ঘাট",P+.26,2.72,b,4.86,.64,Math.PI/2)}if(m===390||m===4300)for(let b=0;b<8;b++){const R=(m===390?-8:8)+.72*(b%4),P=v(-11.7-Math.floor(b/4)*.82,R),I=w(P,R);h(new Ut(.343,.202,.77,14),11763009,P,I+.383,R);for(let U=0;U<6;U++)h(new li(.223+U*.023,.018,4,16),7423263,P,I+.107+U*.121,R,Math.PI/2);for(let U=0;U<6;U++)h(new ls(.159,0),[5803300,8760888,4352291][U%3],P+.16*Math.sin(U),I+.738+.046*Math.cos(b+U),R+.16*Math.cos(U))}if(m===660){for(let R=0;R<24;R++){const P=R>=18?10:3+Math.max(0,Math.floor((R-12)/3));for(let I=0;I<10;I++)I>=P&&I<10-P||R>20&&I%4<R-21||f([9917241,11563595,8406578,7819838][(I*7+R*R)%4],-11.9,.19*R-.15,(I-4.5)*.484+.1*(R%2),1.36-.02*R,.185,.477)}for(const R of[-1,1]){vn.push([re(m)+-11.9,m+R*1.7,.75,.79]);for(let P=0;P<14;P++)h(new ls(.31,0),4742443,-11.9+.32*Math.cos(P),3.65+.33*Math.sin(P),1.64*R+.51*Math.cos(5*P))}}if(m===1120)for(let b=0;b<4;b++){const R=7+b*4.1,P=v(-9.6,R),I=w(P,R);for(const U of[-1,1])f(7421218,P,I+1.06,R+U*1.65,.105,2.69,.105);for(let U=-5;U<=5;U++)f(U%2?16769953:[362076,12072481,14391591,1404307][b],P,I+2.38,R+U*.343,2.92,.085,.35,.13);f(7421218,P,I+.553,R,1.18,1.13,3.38),vn.push([re(m)+P,m-R,.61,1.75]);for(let U=0;U<40;U++)h(new ls(.14,0),[9218105,15309095,13058595,13087831][(b+Math.floor(U/20))%4],P+.31*Math.cos(U),I+1.23+.16*Math.sin(U)**2,R+1.46*Math.sin(7*U))}if(m===1770||m===1470||m===2500)for(let b=0;b<300;b++){const R=42*Math.sin(b*5.31),P=Je(m-R),I=P?P.far-re(m)-4.6*Math.sin(b*2.2)**2:v(-13.7-4*Math.sin(b*2.12),R);if(!P&&Math.abs(R)<7)continue;const U=.15+.68*Math.sin(b*7.61)**6;h(new ls(U,0).scale(1.36,.72,1),m===2500?[12371140,16775399][b%2]:[9735296,5791064,7500910][b%3],I,w(I,R)-.08,R,0,b)}if(m===5250||m===6350)for(const b of m===6350?[-27,-17,12]:[-11]){const R=Je(m-b).far-re(m)-2;for(const P of[-1,1]){for(const I of[-1,1])f(7421218,R+1.45*P,.54,b+1.92*I,.145,5.44,.145);f(5535867,R+.98*P,3.21,b,2.2,.099,5.06,-P*.38)}f(7421218,R,.99,b,3.6,.19,4.5);for(let P=0;P<32;P++)f(P%3?11237441:9003065,R-1.57,1.99,b+P*.122-1.89,.085,2.03,.116)}d()}for(const m of[0,1120]){u(m);const v=8,w=3;f(362076,v,.79,w,1.38,.79,2.29),f(362076,v,.7,w-.99,1.07,.62,.93),f(2041639,v,1.89,w,1.52,.19,2.39),f(2041639,v,1.55,w+.91,1.37,.65,.43),f(16769953,v,1.33,w+1.154,.62,.19,.019),f(3625555,v,1.51,w-1.08,1.32,.65,.056);for(const b of[-1,1]){for(const R of[-1.1,.82])f(2041639,v+b*.651,1.48,w+R,.06,.84,.071);f(16769953,v+b*.695,.968,w,.026,.047,2.3),f(12072481,v+b*.59,.87,w+1.15,.097,.31,.08)}for(const b of[-.71,0,.71]){const R=b===0?w-1.25:w+.664;for(const P of[.325,.17])h(new Ut(P,P,P>.2?.165:.19,20),P>.2?2041639:11252131,v+b,.337,R,0,0,Math.PI/2)}vn.push([re(m)+v,m-w,.78,1.52]),d()}return(m,v,w,b)=>{o.forEach(R=>R.group.visible=Math.abs(m-R.d)<150);for(const{board:R,x:P,d:I}of A){if(b.mode!=="walk"||Math.abs(b.pd-I)>6)continue;const U=P-b.px,z=I-b.pd,G=-U*Math.sin(b.pa)-z*Math.cos(b.pa);G>-.35&&G<5&&Math.abs(U*Math.cos(b.pa)-z*Math.sin(b.pa))<1.92&&(R.visible=!1)}E.position.z=-6350+31*Math.sin(w*.1),E.position.y=qe(6350)+1.6*Math.cos(w*.41),g.forEach((R,P)=>R.rotation.z=-Math.PI*2*v/(P%2?60:720)),y.forEach((R,P)=>{const I=$r[P],U=Bs(b,I);R.visible=Math.abs(m-I)<150&&!(b.mode==="boat"&&Math.abs(b.pd-I)<100),R.position.set(Je(U.d).near,Je(U.d).level,-U.d)}),S.forEach((R,P)=>{const I=P%2?1:-1,U=b.mode==="boat"&&Math.abs(b.pd-$r[Math.floor(P/2)])<100;R.visible=U,R.rotation.z=I*(-.285+.116*Math.cos(b.stroke)),R.rotation.y=I*.42*Math.sin(b.stroke)}),x.forEach((R,P)=>{const I=ga(b,$r[Math.floor(P/3)],P%3,w);R.position.set(I.x,I.y,-I.d),R.rotation.y=I.angle,R.rotation.z=.018*Math.sin(w*1.2+P)})}}const J5=JSON.parse("[[[23,511,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[36,511,63,3,5,8,10,12,15,17,19,21,23,24,26,28,29,30,31,32,33,33,33,33,33,33,33,32,31,30,29,28,26,24,23,21,19,17,15,12,10,8,5,3],[49,511,108,3,7,11,15,19,23,27,30,33,37,40,42,45,47,49,51,52,53,54,55,55,55,54,53,52,51,49,47,45,42,40,37,33,30,27,23,19,15,11,7,3],[63,511,130,3,8,13,18,22,27,31,36,40,44,47,51,54,56,59,61,62,64,65,65,66,65,65,64,62,61,59,56,54,51,47,44,40,36,31,27,22,18,13,8,3],[76,511,147,3,9,14,19,25,30,35,40,45,49,53,57,60,63,66,68,70,72,73,73,74,73,73,72,70,68,66,63,60,57,53,49,45,40,35,30,25,19,14,9,3],[89,511,160,3,9,15,21,27,32,38,43,48,53,57,62,65,69,72,74,76,78,79,80,80,80,79,78,76,74,72,69,65,62,57,53,48,43,38,32,27,21,15,9,3],[102,511,171,3,9,16,22,28,34,40,46,51,56,61,65,69,73,76,79,81,83,84,85,85,85,84,83,81,79,76,73,69,65,61,56,51,46,40,34,28,22,16,9,3],[115,511,180,3,10,17,23,30,36,42,48,54,59,64,69,73,77,80,83,85,87,88,89,89,89,88,87,85,83,80,77,73,69,64,59,54,48,42,36,30,23,17,10,3],[129,511,188,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,92,93,94,93,92,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[142,511,196,3,10,18,25,32,39,46,52,58,64,70,75,79,83,87,90,93,95,96,97,97,97,96,95,93,90,87,83,79,75,70,64,58,52,46,39,32,25,18,10,3],[155,511,203,3,11,18,26,33,40,47,54,60,66,72,77,82,86,90,93,96,98,99,100,100,100,99,98,96,93,90,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[168,511,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[181,511,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,100,102,103,103,103,102,100,98,95,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[195,511,209,3,11,19,26,34,41,49,55,62,68,74,79,84,88,92,96,98,100,102,103,103,103,102,100,98,96,92,88,84,79,74,68,62,55,49,41,34,26,19,11,3],[208,511,209,3,11,19,26,34,42,49,56,62,68,74,80,84,89,93,96,99,101,102,103,104,103,102,101,99,96,93,89,84,80,74,68,62,56,49,42,34,26,19,11,3],[221,511,210,3,11,19,27,34,42,49,56,62,69,74,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,74,69,62,56,49,42,34,27,19,11,3],[234,511,210,3,11,19,27,34,42,49,56,62,69,75,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,75,69,62,56,49,42,34,27,19,11,3],[247,511,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,96,99,101,102,103,103,103,102,101,98,96,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[261,511,211,3,11,19,27,34,42,49,56,63,69,75,80,84,89,93,96,98,100,102,103,103,102,101,100,98,95,92,88,84,80,75,69,63,56,49,42,34,27,19,11,3],[274,511,211,3,11,19,27,34,42,49,56,63,69,75,80,84,89,93,96,98,100,102,102,103,102,101,100,98,95,91,87,82,78,74,69,63,56,49,42,34,27,19,11,3],[287,511,211,3,11,19,27,34,42,49,56,63,69,74,79,85,89,93,97,99,101,102,103,103,102,102,100,98,95,92,87,82,76,71,68,63,56,49,42,34,27,19,11,3],[300,511,211,3,11,19,27,34,42,49,56,62,68,74,80,86,91,95,98,100,102,103,103,103,103,102,101,99,96,93,88,83,76,69,64,62,56,49,42,34,27,19,11,3],[313,511,211,3,11,19,27,34,42,49,56,60,67,75,83,88,93,96,99,101,102,103,104,104,103,103,101,100,97,94,90,85,78,70,62,61,56,49,42,34,27,19,11,3],[327,511,211,3,11,19,27,34,42,49,55,60,68,78,85,90,93,96,98,100,101,103,104,104,103,102,101,99,97,94,91,87,81,72,62,57,55,49,42,34,27,19,11,3],[340,511,210,3,11,19,27,34,42,49,53,59,70,79,85,89,92,94,95,96,98,100,102,103,102,100,98,96,94,92,90,87,82,74,64,55,53,49,42,34,27,19,11,3],[353,511,210,3,11,19,27,34,42,47,51,59,70,78,83,86,88,90,91,91,93,96,100,101,99,95,92,91,90,89,87,84,80,74,64,54,49,48,42,34,27,19,11,3],[366,511,209,3,11,19,26,34,41,45,50,60,69,75,79,82,84,86,86,86,88,93,98,101,97,91,87,86,85,85,83,80,76,71,64,54,47,46,41,34,26,19,11,3],[379,511,208,3,11,19,26,34,41,45,51,59,67,71,75,78,81,83,84,84,86,92,100,103,99,90,84,83,83,82,79,76,72,68,62,54,46,43,41,34,26,19,11,3],[393,511,207,3,11,19,26,34,41,46,52,59,65,70,73,77,80,82,83,84,87,95,104,108,103,93,86,83,82,81,78,75,71,67,62,55,47,43,41,34,26,19,11,3],[406,511,207,3,11,19,26,34,41,46,53,60,66,70,74,77,80,82,84,86,90,99,109,113,108,98,89,85,83,81,79,76,72,68,63,57,49,43,41,34,26,19,11,3],[419,511,206,3,11,18,26,34,40,45,54,61,67,72,76,79,81,83,85,88,95,105,114,117,113,103,94,88,85,83,80,78,74,70,65,58,50,44,41,34,26,18,11,3],[432,511,205,3,11,18,26,33,39,45,54,62,68,73,77,80,83,85,87,91,99,110,119,122,118,109,98,91,87,84,82,79,76,72,66,59,51,44,40,33,26,18,11,3],[445,511,204,3,11,18,26,33,38,43,54,63,69,74,79,82,84,87,90,95,104,115,123,126,123,114,103,94,89,86,84,81,78,73,67,61,51,43,40,33,26,18,11,3],[459,511,203,3,11,18,26,33,38,44,54,64,70,75,80,83,86,88,91,97,107,118,124,127,124,117,107,96,90,88,85,82,79,74,68,62,52,43,38,33,26,18,11,3],[472,511,202,3,11,18,26,33,38,44,54,63,70,76,80,84,86,89,91,97,106,115,121,123,121,114,106,96,91,88,86,83,80,75,69,62,53,42,37,33,26,18,11,3],[485,511,201,3,11,18,26,33,38,44,54,63,70,76,80,84,87,88,91,96,102,108,113,116,113,108,101,95,90,88,86,83,80,75,69,63,53,42,37,33,26,18,11,3],[498,511,199,4,11,19,26,33,38,45,54,63,70,75,80,83,86,88,91,95,99,103,106,108,106,103,99,95,91,88,85,83,79,74,69,62,53,44,38,33,26,19,11,4],[511,511,198,6,13,20,27,34,39,45,54,62,69,74,79,82,85,88,91,95,99,102,104,105,104,102,98,95,91,87,84,82,78,73,68,61,53,45,39,34,27,20,13,6],[525,511,196,8,15,22,29,36,40,45,53,60,67,72,77,81,84,87,90,94,98,101,103,104,103,102,98,94,90,86,83,80,77,72,66,59,52,44,40,36,29,22,15,8],[538,511,193,12,19,25,32,38,42,46,52,59,65,71,75,79,82,85,88,92,97,100,102,103,102,100,97,92,88,84,81,78,75,70,64,58,51,44,41,38,32,25,19,12],[551,511,191,16,22,28,34,40,45,46,50,57,63,69,73,77,79,82,85,89,94,97,100,101,100,98,95,90,85,81,79,76,73,69,63,56,49,44,42,40,34,28,22,16],[564,511,188,21,27,32,38,43,48,46,48,55,61,67,72,75,78,80,84,88,93,96,99,99,99,97,94,89,84,80,77,75,71,67,61,55,48,44,44,43,38,32,27,21],[577,511,184,26,31,36,41,46,51,49,48,53,59,65,70,74,77,80,84,88,92,96,98,99,98,97,93,89,84,80,77,73,70,65,59,53,48,46,49,46,41,36,31,26],[591,511,180,31,36,40,45,49,54,55,49,51,57,63,68,72,76,79,83,87,91,94,96,97,96,95,92,88,84,80,76,72,68,63,57,51,47,50,53,49,45,40,36,31],[604,511,175,37,41,45,49,53,57,59,52,49,54,60,66,71,75,79,83,86,90,92,93,94,94,92,90,87,84,80,76,71,67,61,55,50,51,57,56,53,49,45,41,37],[617,511,170,42,45,49,53,56,59,62,61,53,53,58,64,70,74,79,82,86,89,91,92,93,92,91,90,87,83,80,75,71,66,60,54,55,61,62,59,56,53,49,45,42],[630,511,162,47,50,53,56,59,62,65,67,65,59,60,65,70,75,79,83,86,88,90,91,92,91,91,89,87,84,80,76,71,66,61,60,66,67,65,62,59,56,53,50,47],[643,511,152,51,54,57,59,62,64,67,69,71,70,66,68,72,76,79,82,85,87,88,89,90,89,89,88,86,84,81,77,73,69,67,70,71,69,67,64,62,59,57,54,51],[657,511,139,56,58,60,62,64,66,68,70,72,73,73,72,74,77,79,81,83,85,85,86,86,86,86,85,84,82,80,78,75,73,73,73,72,70,68,66,64,62,60,58,56],[670,511,122,59,61,62,64,66,67,69,70,72,73,74,75,76,77,78,79,80,81,82,82,82,82,82,81,81,80,79,77,76,75,74,73,72,70,69,67,66,64,62,61,59],[683,511,93,62,63,64,65,66,68,69,70,71,72,73,73,74,75,75,76,76,77,77,77,77,77,77,77,76,76,75,75,74,73,73,72,71,70,69,68,66,65,64,63,62],[696,511,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[709,511,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,511,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[50,511,64,3,5,8,10,13,15,17,19,21,23,25,27,28,29,31,32,32,33,34,34,34,34,34,33,32,32,31,29,28,27,25,23,21,19,17,15,13,10,8,5,3],[63,511,110,3,7,11,15,19,23,27,31,34,37,40,43,46,48,50,52,53,54,55,56,56,56,55,54,53,52,50,48,46,43,40,37,34,31,27,23,19,15,11,7,3],[76,511,133,3,8,13,18,23,27,32,36,40,44,48,51,55,57,60,62,64,65,66,67,67,67,66,65,64,62,60,57,55,51,48,44,40,36,32,27,23,18,13,8,3],[89,511,150,3,9,14,20,25,31,36,41,45,50,54,58,61,64,67,70,72,73,74,75,75,75,74,73,72,70,67,64,61,58,54,50,45,41,36,31,25,20,14,9,3],[102,511,163,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,79,81,81,82,81,81,79,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[115,511,174,3,10,16,23,29,35,41,47,52,57,62,67,71,74,78,80,83,84,86,86,87,86,86,84,83,80,78,74,71,67,62,57,52,47,41,35,29,23,16,10,3],[127,511,183,3,10,17,24,30,37,43,49,55,60,65,70,74,78,82,84,87,89,90,91,91,91,90,89,87,84,82,78,74,70,65,60,55,49,43,37,30,24,17,10,3],[140,511,192,3,10,17,25,32,38,45,51,57,63,68,73,78,82,85,88,91,93,94,95,95,95,94,93,91,88,85,82,78,73,68,63,57,51,45,38,32,25,17,10,3],[153,511,200,3,11,18,25,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,25,18,11,3],[166,511,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,97,100,101,102,102,102,101,100,97,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[179,511,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,101,103,104,104,104,103,101,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[192,511,212,3,11,19,27,34,42,49,56,63,69,75,80,85,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,85,80,75,69,63,56,49,42,34,27,19,11,3],[205,511,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,98,100,102,104,105,105,105,104,102,100,98,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[218,511,214,3,11,19,27,35,42,50,57,63,70,76,81,86,91,94,98,101,103,104,105,106,105,104,103,101,98,94,91,86,81,76,70,63,57,50,42,35,27,19,11,3],[231,511,214,3,11,19,27,35,42,50,57,64,70,76,81,86,91,95,98,101,103,105,106,106,106,105,103,101,98,95,91,86,81,76,70,64,57,50,42,35,27,19,11,3],[244,511,215,3,11,19,27,35,43,50,57,64,70,76,81,87,91,95,98,101,103,104,105,106,105,104,103,101,98,95,91,87,81,76,70,64,57,50,43,35,27,19,11,3],[257,511,215,3,11,19,27,35,43,50,57,64,70,76,81,86,90,94,97,100,102,103,104,104,104,103,102,100,97,94,90,86,81,76,70,64,57,50,43,35,27,19,11,3],[270,511,216,3,11,19,27,35,43,50,57,64,70,76,80,84,89,93,96,99,101,102,103,103,103,102,101,99,96,92,88,84,79,75,70,64,57,50,43,35,27,19,11,3],[282,511,216,3,11,19,27,35,43,50,57,64,69,73,78,83,88,92,96,98,100,102,102,103,102,101,100,98,95,91,87,82,77,72,69,64,57,50,43,35,27,19,11,3],[295,511,216,3,11,19,27,35,43,50,57,64,66,70,77,83,88,92,96,98,100,101,102,102,102,101,100,98,95,91,87,82,76,69,65,63,57,50,43,35,27,19,11,3],[308,511,216,3,11,19,27,35,43,50,57,62,64,71,78,85,89,93,96,98,100,101,102,102,102,101,100,98,95,92,88,83,77,69,63,61,57,50,43,35,27,19,11,3],[321,511,216,3,11,19,27,35,43,50,55,57,63,72,80,86,90,93,96,98,100,101,102,102,101,101,99,98,95,92,89,84,78,70,61,56,55,50,43,35,27,19,11,3],[334,511,215,3,11,19,27,35,43,49,51,54,63,73,81,86,90,92,95,97,98,100,101,101,101,100,98,96,94,92,89,85,79,71,61,52,50,49,43,35,27,19,11,3],[347,511,215,3,11,19,27,35,42,49,49,54,64,74,80,85,88,90,91,93,95,97,99,100,99,97,95,92,91,89,87,84,79,73,63,53,48,49,42,35,27,19,11,3],[360,511,214,3,11,19,27,35,42,47,48,55,65,73,78,82,84,86,87,88,90,94,97,99,97,93,90,88,87,86,84,81,77,72,64,53,47,47,42,35,27,19,11,3],[373,511,213,3,11,19,27,35,42,44,47,55,64,70,75,78,81,83,84,84,86,90,96,99,96,90,86,84,84,83,81,78,74,70,63,54,46,43,42,35,27,19,11,3],[386,511,212,3,11,19,27,35,42,44,48,56,63,68,72,76,79,81,83,83,84,89,97,101,97,89,84,82,82,81,78,75,71,67,62,54,46,43,41,35,27,19,11,3],[399,511,212,3,11,19,27,34,42,45,50,57,63,67,71,75,79,81,82,83,85,91,100,104,99,90,84,82,82,80,78,74,70,66,61,55,48,44,41,34,27,19,11,3],[412,511,211,3,11,19,27,34,42,47,52,58,64,68,72,76,79,81,83,84,88,95,104,108,104,94,87,84,82,81,78,75,71,67,62,56,49,45,41,34,27,19,11,3],[425,511,210,3,11,19,27,34,42,46,52,60,66,70,74,78,80,82,84,86,91,100,109,113,108,99,90,86,83,81,79,76,73,69,64,58,51,45,41,34,27,19,11,3],[437,511,209,3,11,19,26,34,41,45,52,60,67,72,76,79,82,84,86,89,94,104,114,117,113,103,93,88,85,83,81,78,75,71,65,59,51,45,41,34,26,19,11,3],[450,511,208,3,11,19,26,34,40,44,52,61,68,73,78,81,83,86,88,91,98,109,118,122,118,108,97,90,87,85,82,80,76,72,66,60,51,44,41,34,26,19,11,3],[463,511,207,3,11,19,26,34,39,43,53,62,69,74,79,82,85,87,89,93,101,113,122,124,121,112,101,92,89,86,84,81,78,73,67,61,52,44,40,34,26,19,11,3],[476,511,206,3,11,19,26,34,38,43,53,62,69,75,80,83,86,88,90,95,104,115,123,125,122,114,103,94,90,87,85,82,79,74,68,61,52,43,39,34,26,19,11,3],[489,511,205,3,11,18,26,33,37,42,52,62,69,75,80,84,87,88,90,95,103,112,119,121,119,112,103,94,90,88,86,83,79,74,68,61,52,41,37,33,26,18,11,3],[502,511,203,4,11,19,26,34,37,42,53,62,69,75,80,84,86,88,90,94,99,105,111,114,111,105,99,93,90,88,86,83,79,74,68,61,52,42,37,34,26,19,11,4],[515,511,202,6,13,20,28,35,38,42,52,62,69,74,79,83,86,88,90,94,97,102,105,107,105,101,97,93,90,87,85,82,79,74,68,61,52,43,39,35,28,20,13,6],[528,511,200,8,16,23,29,36,39,42,51,60,67,73,78,82,85,87,91,94,98,101,104,104,103,101,97,93,90,87,84,81,78,72,66,60,51,43,40,36,29,23,16,8],[541,511,197,12,19,25,32,38,43,45,51,59,65,71,77,80,83,86,90,94,98,101,103,104,103,101,97,93,89,86,83,80,76,71,64,58,51,45,43,38,32,25,19,12],[554,511,195,16,22,29,35,41,46,47,49,56,63,70,75,79,82,84,88,92,96,100,102,103,102,100,96,92,87,84,81,78,74,69,63,56,49,47,46,41,35,29,22,16],[567,511,191,21,27,32,38,44,48,46,47,54,61,68,73,77,80,82,85,90,94,98,100,101,100,97,94,89,85,82,79,76,72,67,61,53,47,46,48,44,38,32,27,21],[580,511,188,26,31,36,42,47,51,48,47,53,59,66,71,75,78,81,85,89,94,97,99,100,99,97,94,89,84,81,78,75,71,65,59,52,47,48,51,47,42,36,31,26],[592,511,183,31,36,41,45,50,54,55,49,51,57,63,69,73,77,81,85,89,93,96,98,99,98,96,93,89,84,80,77,73,69,63,57,51,49,55,54,50,45,41,36,31],[605,511,179,37,41,45,49,53,57,59,52,48,54,61,67,72,76,80,84,88,91,94,96,96,96,94,91,88,84,80,76,72,67,61,54,49,53,59,57,53,49,45,41,37],[618,511,173,42,46,49,53,56,60,63,61,53,52,59,65,70,75,80,84,87,90,92,94,94,94,92,90,87,84,80,75,70,65,59,53,54,62,63,60,56,53,49,46,42],[631,511,166,47,50,53,56,59,62,65,67,65,59,59,65,70,75,80,84,87,89,91,92,93,92,91,89,87,84,80,75,70,65,60,59,66,67,65,62,59,56,53,50,47],[644,511,155,51,54,57,59,62,64,67,69,71,70,66,67,72,76,80,84,86,88,90,90,91,90,90,88,86,83,80,76,72,68,66,70,71,69,67,64,62,59,57,54,51],[657,511,142,56,58,60,62,64,66,68,70,72,74,73,73,74,77,80,82,84,86,87,87,87,87,87,86,84,82,80,77,74,72,73,74,72,70,68,66,64,62,60,58,56],[670,511,125,59,61,63,64,66,68,69,71,72,74,75,76,77,77,79,80,81,82,82,83,83,83,82,82,81,80,79,77,76,75,75,74,72,71,69,68,66,64,63,61,59],[683,511,95,62,63,64,65,67,68,69,70,71,72,73,74,74,75,76,76,77,77,77,77,78,77,77,77,77,76,76,75,74,74,73,72,71,70,69,68,67,65,64,63,62],[696,511,52,63,64,65,65,66,66,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[709,511,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[40,515,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[52,515,62,3,5,8,10,12,14,17,19,21,22,24,26,27,28,30,31,31,32,32,33,33,33,32,32,31,31,30,28,27,26,24,22,21,19,17,14,12,10,8,5,3],[65,515,106,3,7,11,15,19,23,26,30,33,36,39,42,44,46,48,50,51,53,53,54,54,54,53,53,51,50,48,46,44,42,39,36,33,30,26,23,19,15,11,7,3],[77,515,128,3,8,13,17,22,27,31,35,39,43,46,50,53,55,58,60,61,63,64,64,64,64,64,63,61,60,58,55,53,50,46,43,39,35,31,27,22,17,13,8,3],[90,515,145,3,8,14,19,24,30,35,39,44,48,52,56,59,62,65,67,69,71,72,72,72,72,72,71,69,67,65,62,59,56,52,48,44,39,35,30,24,19,14,8,3],[102,515,157,3,9,15,21,26,32,37,43,47,52,57,61,64,68,70,73,75,77,78,78,79,78,78,77,75,73,70,68,64,61,57,52,47,43,37,32,26,21,15,9,3],[115,515,168,3,9,16,22,28,34,40,45,50,55,60,64,68,72,75,78,80,81,83,83,84,83,83,81,80,78,75,72,68,64,60,55,50,45,40,34,28,22,16,9,3],[127,515,177,3,10,16,23,29,35,42,47,53,58,63,68,72,75,79,81,84,86,87,88,88,88,87,86,84,81,79,75,72,68,63,58,53,47,42,35,29,23,16,10,3],[139,515,185,3,10,17,24,31,37,43,50,55,61,66,71,75,79,82,85,88,90,91,92,92,92,91,90,88,85,82,79,75,71,66,61,55,50,43,37,31,24,17,10,3],[152,515,193,3,10,18,25,32,38,45,51,58,63,69,74,78,82,86,89,91,93,95,95,96,95,95,93,91,89,86,82,78,74,69,63,58,51,45,38,32,25,18,10,3],[164,515,199,3,11,18,25,33,40,46,53,59,65,71,76,80,85,88,91,94,96,98,98,99,98,98,96,94,91,88,85,80,76,71,65,59,53,46,40,33,25,18,11,3],[177,515,203,3,11,18,26,33,40,47,54,60,66,72,77,82,86,90,93,96,98,99,100,101,100,99,98,96,93,90,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[189,515,204,3,11,18,26,33,41,48,54,61,67,72,78,82,87,90,94,96,98,100,101,101,101,100,98,96,94,90,87,82,78,72,67,61,54,48,41,33,26,18,11,3],[202,515,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,102,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[214,515,206,3,11,18,26,34,41,48,55,61,67,73,78,83,87,91,94,97,99,101,102,102,102,101,99,97,94,91,87,83,78,73,67,61,55,48,41,34,26,18,11,3],[226,515,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[239,515,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,97,100,101,102,102,102,101,99,97,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[251,515,207,3,11,19,26,34,41,48,55,62,68,73,79,84,88,92,95,97,99,101,102,102,102,101,99,97,94,91,87,83,79,73,68,62,55,48,41,34,26,19,11,3],[264,515,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,99,101,102,102,101,101,99,97,94,91,87,82,78,73,68,62,55,48,41,34,26,19,11,3],[276,515,208,3,11,19,26,34,41,48,55,62,68,74,79,84,89,92,95,98,100,101,102,102,102,101,99,97,94,91,87,82,76,72,68,62,55,48,41,34,26,19,11,3],[288,515,208,3,11,19,26,34,41,48,55,62,68,74,80,85,90,93,96,99,100,101,102,102,102,101,100,98,95,92,88,83,77,71,67,62,55,48,41,34,26,19,11,3],[301,515,208,3,11,19,26,34,41,48,55,61,67,75,82,87,91,95,97,99,101,102,102,102,102,101,100,98,96,93,89,85,78,71,64,60,55,48,41,34,26,19,11,3],[313,515,208,3,11,19,26,34,41,48,55,61,68,77,84,89,92,95,98,100,101,102,102,103,102,101,100,98,96,93,90,86,80,72,63,57,55,48,41,34,26,19,11,3],[326,515,207,3,11,19,26,34,41,48,54,61,70,78,84,88,91,94,96,98,100,101,102,102,101,100,98,96,94,92,89,86,81,73,63,55,53,48,41,34,26,19,11,3],[338,515,207,3,11,19,26,34,41,48,53,61,71,78,83,87,89,91,93,95,97,99,100,101,100,97,95,93,91,89,87,84,80,74,64,54,49,48,41,34,26,19,11,3],[351,515,206,3,11,18,26,34,41,46,52,61,70,77,81,84,87,88,89,90,93,96,99,99,98,94,91,89,88,87,84,82,78,72,64,54,48,47,41,34,26,18,11,3],[363,515,205,3,11,18,26,33,40,45,52,61,69,74,78,81,84,86,86,87,89,93,97,99,96,91,87,86,85,84,82,79,75,70,64,55,48,46,41,34,26,18,11,3],[375,515,205,3,11,18,26,33,39,44,52,61,67,72,75,79,82,84,85,85,86,91,98,101,97,90,85,84,84,83,80,76,73,68,63,56,47,43,40,33,26,18,11,3],[388,515,204,3,11,18,26,33,39,45,53,60,66,70,74,78,81,83,84,84,86,92,100,103,99,91,85,84,83,82,80,76,72,68,63,57,49,44,40,33,26,18,11,3],[400,515,203,3,11,18,26,33,39,46,54,61,66,71,74,78,81,83,84,85,88,95,103,107,103,94,88,85,84,82,80,77,73,69,65,59,51,46,40,33,26,18,11,3],[413,515,202,3,11,18,26,33,40,47,55,62,68,72,76,79,81,83,85,87,91,99,107,111,107,99,91,87,84,83,81,78,75,71,66,60,52,45,40,33,26,18,11,3],[425,515,202,3,11,18,26,33,40,47,56,63,69,74,77,80,82,84,86,89,94,102,111,115,112,103,94,89,86,84,82,80,77,73,68,61,52,44,40,33,26,18,11,3],[438,515,201,3,11,18,26,33,38,45,55,64,70,75,79,82,84,86,88,91,97,106,115,119,116,107,97,91,88,86,84,81,78,74,69,62,53,44,40,33,26,18,11,3],[450,515,200,3,11,18,25,33,38,45,56,64,71,76,80,83,85,87,89,93,100,110,119,122,120,112,101,93,89,87,85,82,79,75,70,63,54,45,40,33,25,18,11,3],[462,515,199,3,10,18,25,32,38,45,56,65,71,76,81,84,86,88,90,94,102,112,120,123,122,115,104,94,90,88,86,83,80,76,70,63,54,45,39,33,25,18,10,3],[475,515,197,3,10,18,25,32,37,44,55,64,71,76,81,84,87,88,90,94,102,111,118,121,119,112,103,94,90,88,86,84,81,76,70,63,53,44,39,32,25,18,10,3],[487,515,196,4,11,18,26,33,38,44,54,64,70,76,80,84,86,88,90,93,98,104,111,114,112,106,99,93,90,88,86,84,80,76,70,61,52,44,39,33,26,18,11,4],[500,515,194,6,13,20,27,34,40,45,54,63,70,75,80,83,86,87,89,92,96,100,104,106,105,101,97,93,90,87,85,83,80,75,68,58,48,43,40,34,27,20,13,6],[512,515,192,8,15,22,29,35,41,45,53,61,68,73,78,82,84,86,89,92,96,99,102,103,102,100,97,93,89,86,84,81,78,73,67,58,49,44,41,35,29,22,15,8],[525,515,190,12,18,25,31,37,43,46,51,59,65,71,76,80,82,85,88,91,95,99,101,102,102,100,97,92,88,84,82,79,76,71,65,58,50,46,43,37,31,25,18,12],[537,515,187,16,22,28,34,40,45,46,49,56,63,69,74,77,80,82,85,89,94,97,100,101,100,98,95,90,86,82,79,77,74,69,63,56,48,45,45,40,34,28,22,16],[549,515,184,21,26,32,37,43,48,47,46,52,60,66,71,75,78,80,83,87,92,95,98,99,98,97,93,89,84,80,78,75,72,67,61,54,47,47,47,43,37,32,26,21],[562,515,181,26,31,36,41,46,51,52,47,50,57,63,69,73,76,79,82,86,91,95,97,98,98,96,93,89,84,80,76,73,70,65,59,52,49,52,51,46,41,36,31,26],[574,515,177,31,36,40,45,49,53,56,50,48,54,60,66,70,74,78,81,86,90,94,96,97,97,95,92,88,84,79,76,72,67,62,56,51,52,56,53,49,45,40,36,31],[587,515,172,37,41,45,49,53,56,60,59,51,51,57,63,68,73,77,81,84,88,91,93,94,94,93,90,87,83,79,75,70,65,59,53,53,60,60,56,53,49,45,41,37],[599,515,167,42,45,49,52,56,59,62,65,63,55,55,60,66,71,76,80,84,87,89,91,92,92,91,89,86,83,79,74,69,63,57,56,63,65,62,59,56,52,49,45,42],[612,515,160,47,50,53,56,59,62,65,67,69,67,60,61,65,71,76,80,83,86,88,89,90,90,89,88,85,83,79,74,69,63,60,66,69,67,65,62,59,56,53,50,47],[624,515,150,51,54,57,59,62,64,66,69,71,72,71,67,68,72,76,80,83,85,87,88,88,88,88,87,85,82,79,75,71,67,67,71,71,69,66,64,62,59,57,54,51],[636,515,137,56,58,60,62,64,66,68,70,71,73,74,74,73,74,77,79,81,83,84,85,85,85,85,84,83,81,79,76,74,74,74,73,71,70,68,66,64,62,60,58,56],[649,515,120,59,61,62,64,66,67,69,70,72,73,74,75,76,77,77,78,79,80,81,81,81,81,81,81,80,79,78,77,76,75,74,73,72,70,69,67,66,64,62,61,59],[661,515,92,62,63,64,65,66,67,69,70,71,71,72,73,74,75,75,76,76,76,77,77,77,77,77,76,76,76,75,74,74,73,72,71,71,70,69,67,66,65,64,63,62],[674,515,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,70,71,71,71,71,71,71,71,71,71,70,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[686,515,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[27,495,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[40,495,64,3,5,8,10,13,15,17,19,21,23,25,27,28,29,31,32,32,33,34,34,34,34,34,33,32,32,31,29,28,27,25,23,21,19,17,15,13,10,8,5,3],[52,495,110,3,7,11,15,19,23,27,31,34,37,40,43,46,48,50,52,53,54,55,56,56,56,55,54,53,52,50,48,46,43,40,37,34,31,27,23,19,15,11,7,3],[65,495,133,3,8,13,18,23,27,32,36,41,44,48,52,55,57,60,62,64,65,66,67,67,67,66,65,64,62,60,57,55,52,48,44,41,36,32,27,23,18,13,8,3],[78,495,150,3,9,14,20,25,31,36,41,45,50,54,58,61,65,67,70,72,73,74,75,75,75,74,73,72,70,67,65,61,58,54,50,45,41,36,31,25,20,14,9,3],[90,495,164,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,79,81,81,82,81,81,79,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[103,495,174,3,10,16,23,29,35,41,47,52,57,62,67,71,74,78,80,83,84,86,87,87,87,86,84,83,80,78,74,71,67,62,57,52,47,41,35,29,23,16,10,3],[116,495,184,3,10,17,24,30,37,43,49,55,60,65,70,74,78,82,85,87,89,90,91,91,91,90,89,87,85,82,78,74,70,65,60,55,49,43,37,30,24,17,10,3],[128,495,192,3,10,17,25,32,38,45,51,57,63,68,73,78,82,85,88,91,93,94,95,96,95,94,93,91,88,85,82,78,73,68,63,57,51,45,38,32,25,17,10,3],[141,495,201,3,11,18,25,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,25,18,11,3],[154,495,207,3,11,19,26,34,41,48,55,61,68,73,79,83,88,92,95,98,100,101,102,102,102,101,100,98,95,92,88,83,79,73,68,61,55,48,41,34,26,19,11,3],[166,495,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,102,103,104,104,104,103,102,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[179,495,212,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[191,495,213,3,11,19,27,35,42,49,57,63,70,75,81,86,90,94,98,100,103,104,105,105,105,104,103,100,98,94,90,86,81,75,70,63,57,49,42,35,27,19,11,3],[204,495,214,3,11,19,27,35,42,50,57,63,70,76,81,86,91,95,98,101,103,105,105,106,105,105,103,101,98,95,91,86,81,76,70,63,57,50,42,35,27,19,11,3],[217,495,215,3,11,19,27,35,42,50,57,64,70,76,81,86,91,95,98,101,103,105,106,106,106,105,103,101,98,95,91,86,81,76,70,64,57,50,42,35,27,19,11,3],[229,495,215,3,11,19,27,35,43,50,57,64,70,76,81,86,91,94,98,101,103,104,105,105,105,104,103,100,97,94,90,86,81,76,70,64,57,50,43,35,27,19,11,3],[242,495,215,3,11,19,27,35,43,50,57,64,70,76,81,85,90,94,97,100,102,103,104,104,104,103,102,99,96,93,89,84,79,75,70,64,57,50,43,35,27,19,11,3],[255,495,216,3,11,19,27,35,43,50,57,64,70,75,80,85,90,93,97,99,101,102,103,103,103,102,100,98,95,92,87,82,76,72,69,64,57,50,43,35,27,19,11,3],[267,495,216,3,11,19,27,35,43,50,57,63,68,73,80,85,90,94,97,99,101,102,102,102,102,101,100,98,95,91,87,81,75,68,64,63,57,50,43,35,27,19,11,3],[280,495,216,3,11,19,27,35,43,50,57,61,66,74,80,86,90,94,96,99,100,101,102,102,101,100,99,97,94,91,87,81,74,66,59,60,57,50,43,35,27,19,11,3],[293,495,216,3,11,19,27,35,43,50,56,59,66,75,82,87,90,93,95,97,99,100,100,100,100,98,96,95,92,90,86,81,74,65,56,54,56,50,43,35,27,19,11,3],[305,495,216,3,11,19,27,35,43,50,52,57,67,76,82,86,89,91,92,93,95,97,99,99,97,95,92,91,89,87,84,80,74,65,55,48,52,50,43,35,27,19,11,3],[318,495,215,3,11,19,27,35,43,48,50,57,67,76,81,84,86,87,88,89,91,94,97,97,94,90,88,86,86,84,82,78,73,66,55,46,46,49,43,35,27,19,11,3],[331,495,215,3,11,19,27,35,42,45,48,57,67,74,78,81,83,84,85,85,87,91,96,96,92,87,84,83,83,81,78,75,71,65,56,47,45,48,42,35,27,19,11,3],[343,495,214,3,11,19,27,35,42,44,48,57,65,71,74,78,80,82,82,82,84,90,97,98,92,85,82,82,81,79,76,72,68,64,57,49,45,47,42,35,27,19,11,3],[356,495,213,3,11,19,27,35,42,45,50,57,64,68,72,75,78,81,82,82,84,91,100,102,95,86,82,81,80,78,75,71,67,63,57,50,44,42,42,35,27,19,11,3],[369,495,213,3,11,19,27,35,42,46,51,57,63,67,71,75,78,81,82,83,87,95,104,106,100,90,84,82,81,79,76,73,69,64,59,52,44,41,41,35,27,19,11,3],[381,495,212,3,11,19,27,34,42,47,52,58,64,68,72,76,79,81,83,85,90,100,109,111,105,95,88,84,82,80,78,75,71,66,61,54,46,42,41,34,27,19,11,3],[394,495,211,3,11,19,27,34,42,46,52,59,65,70,74,77,80,82,84,87,94,104,114,116,110,100,91,86,84,82,80,77,73,68,63,56,47,43,41,34,27,19,11,3],[407,495,210,3,11,19,27,34,41,46,52,60,66,71,76,79,82,84,86,90,97,109,118,121,115,105,95,89,86,84,81,79,75,70,64,57,47,42,41,34,27,19,11,3],[419,495,210,3,11,19,27,34,41,44,51,60,67,72,77,80,83,86,88,93,101,113,122,124,120,111,99,92,88,86,83,80,76,71,65,58,48,42,40,34,27,19,11,3],[432,495,209,3,11,19,26,34,41,44,51,60,67,73,78,82,84,87,90,95,105,116,123,125,122,114,103,94,89,87,84,81,77,72,66,59,49,42,38,34,26,19,11,3],[444,495,208,3,11,19,26,34,41,45,51,61,68,73,79,83,85,88,91,97,106,115,121,123,120,113,104,95,90,88,85,82,78,73,66,59,50,41,37,34,26,19,11,3],[457,495,206,3,11,19,26,34,41,43,50,60,67,73,79,83,86,88,90,95,102,109,115,117,114,108,101,94,90,88,86,83,78,73,67,60,50,41,37,33,26,19,11,3],[470,495,205,3,11,18,26,33,40,43,49,59,67,73,79,83,86,88,90,94,98,104,108,109,107,103,98,94,90,88,85,83,78,73,67,60,52,44,39,33,26,18,11,3],[482,495,204,4,11,19,26,34,41,44,50,59,67,73,78,82,85,88,90,94,97,101,104,105,104,102,98,94,91,88,85,82,78,73,67,60,53,45,39,34,26,19,11,4],[495,495,202,6,13,20,28,35,41,45,50,59,66,72,77,81,85,87,91,94,98,101,104,105,104,102,99,95,91,88,84,81,77,72,66,59,52,44,40,35,28,20,13,6],[508,495,200,8,16,23,30,36,42,44,49,57,64,70,75,80,84,87,90,94,98,101,104,105,104,102,99,95,90,87,83,80,76,71,65,58,52,45,41,36,30,23,16,8],[520,495,198,12,19,25,32,38,44,45,48,55,62,68,74,79,82,85,88,92,97,100,103,104,103,101,98,93,89,85,82,79,75,70,64,57,50,45,42,38,32,25,19,12],[533,495,195,16,22,29,35,41,46,45,46,53,60,67,73,77,80,83,86,90,94,98,101,101,101,99,96,91,87,83,80,78,74,69,63,57,50,45,43,41,35,29,22,16],[546,495,192,21,27,32,38,44,49,47,45,50,58,65,71,76,79,81,84,88,93,97,100,101,100,99,96,92,87,83,80,77,73,68,62,56,51,46,46,44,38,32,27,21],[558,495,188,26,31,36,42,47,51,52,47,50,57,64,70,74,78,81,84,88,93,97,99,100,100,99,96,92,87,83,80,76,72,67,61,56,51,49,50,47,42,36,31,26],[571,495,184,31,36,41,45,50,54,57,51,49,55,62,68,73,77,80,84,88,92,95,98,98,98,97,95,91,87,83,80,75,71,66,60,55,51,52,54,50,45,41,36,31],[584,495,179,37,41,45,49,53,57,61,59,50,52,60,66,71,76,80,84,87,91,94,95,96,96,95,93,91,87,83,79,75,70,65,59,54,54,58,57,53,49,45,41,37],[596,495,173,42,46,49,53,56,60,63,64,54,51,57,64,70,75,79,83,87,90,93,94,95,95,94,93,90,87,84,79,75,70,64,59,58,63,63,60,56,53,49,46,42],[609,495,166,47,50,53,56,59,62,65,68,65,58,59,64,70,75,79,83,87,90,92,93,94,94,93,92,90,87,84,80,76,70,65,62,66,68,65,62,59,56,53,50,47],[622,495,156,51,54,57,59,62,65,67,69,71,70,66,67,71,76,80,83,86,88,90,91,92,92,91,90,89,86,84,81,77,72,68,67,70,69,67,65,62,59,57,54,51],[634,495,142,56,58,60,62,64,66,68,70,72,74,73,73,74,77,79,82,84,86,87,87,88,88,87,87,86,84,82,80,77,74,72,72,72,70,68,66,64,62,60,58,56],[647,495,125,59,61,63,64,66,68,69,71,72,74,75,76,76,77,79,80,81,82,83,83,83,83,83,82,82,81,80,78,77,76,75,73,72,71,69,68,66,64,63,61,59],[660,495,95,62,63,64,65,67,68,69,70,71,72,73,74,74,75,76,76,77,77,77,78,78,78,77,77,77,76,76,75,74,74,73,72,71,70,69,68,67,65,64,63,62],[672,495,52,63,64,65,65,66,66,67,68,68,69,69,69,70,70,71,71,71,71,71,71,71,71,71,71,71,71,71,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[685,495,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,523,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[49,523,63,3,5,8,10,12,15,17,19,21,23,24,26,27,29,30,31,32,32,33,33,33,33,33,32,32,31,30,29,27,26,24,23,21,19,17,15,12,10,8,5,3],[61,523,107,3,7,11,15,19,23,26,30,33,36,39,42,45,47,49,51,52,53,54,54,54,54,54,53,52,51,49,47,45,42,39,36,33,30,26,23,19,15,11,7,3],[73,523,129,3,8,13,17,22,27,31,35,39,43,47,50,53,56,58,60,62,63,64,65,65,65,64,63,62,60,58,56,53,50,47,43,39,35,31,27,22,17,13,8,3],[84,523,146,3,9,14,19,25,30,35,40,44,49,53,56,60,63,66,68,70,71,72,73,73,73,72,71,70,68,66,63,60,56,53,49,44,40,35,30,25,19,14,9,3],[96,523,159,3,9,15,21,27,32,38,43,48,53,57,61,65,68,71,74,76,77,79,79,79,79,79,77,76,74,71,68,65,61,57,53,48,43,38,32,27,21,15,9,3],[108,523,169,3,9,16,22,28,34,40,46,51,56,61,65,69,72,76,78,80,82,83,84,84,84,83,82,80,78,76,72,69,65,61,56,51,46,40,34,28,22,16,9,3],[120,523,178,3,10,16,23,30,36,42,48,53,59,64,68,72,76,79,82,85,86,88,89,89,89,88,86,85,82,79,76,72,68,64,59,53,48,42,36,30,23,16,10,3],[132,523,187,3,10,17,24,31,37,44,50,56,61,67,71,76,80,83,86,89,90,92,93,93,93,92,90,89,86,83,80,76,71,67,61,56,50,44,37,31,24,17,10,3],[144,523,195,3,10,18,25,32,39,46,52,58,64,69,74,79,83,86,90,92,94,96,96,97,96,96,94,92,90,86,83,79,74,69,64,58,52,46,39,32,25,18,10,3],[156,523,201,3,11,18,26,33,40,47,54,60,66,71,77,81,85,89,92,95,97,98,99,100,99,98,97,95,92,89,85,81,77,71,66,60,54,47,40,33,26,18,11,3],[167,523,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,102,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[179,523,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[191,523,207,3,11,19,26,34,41,48,55,62,68,73,79,84,88,92,95,98,100,101,102,103,102,101,100,98,95,92,88,84,79,73,68,62,55,48,41,34,26,19,11,3],[203,523,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,95,98,100,102,103,103,103,102,100,98,95,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[215,523,208,3,11,19,26,34,41,48,55,62,68,74,79,84,88,92,96,98,100,102,103,103,103,102,100,98,96,92,88,84,79,74,68,62,55,48,41,34,26,19,11,3],[227,523,209,3,11,19,26,34,41,49,55,62,68,74,79,84,88,92,95,97,99,101,102,102,101,101,99,97,95,92,88,84,79,74,68,62,55,49,41,34,26,19,11,3],[239,523,209,3,11,19,26,34,42,49,56,62,68,74,79,83,86,89,92,94,96,98,99,99,99,98,96,94,92,89,86,83,79,74,68,62,56,49,42,34,26,19,11,3],[250,523,210,3,11,19,27,34,42,49,56,62,68,72,74,78,82,86,89,92,94,95,96,96,96,95,93,91,88,85,81,78,78,74,68,62,56,49,42,34,27,19,11,3],[262,523,210,3,11,19,27,34,42,49,56,62,67,67,70,75,81,85,88,90,92,93,94,94,94,93,91,89,86,83,78,74,71,71,68,62,56,49,42,34,27,19,11,3],[274,523,210,3,11,19,27,34,42,49,56,62,65,63,69,75,80,84,87,89,91,92,92,92,92,91,90,88,85,82,78,72,66,62,64,62,56,49,42,34,27,19,11,3],[286,523,210,3,11,19,27,34,42,49,55,59,58,62,69,76,80,84,86,87,88,89,91,91,91,90,89,87,84,82,78,73,65,56,54,60,56,49,42,34,27,19,11,3],[298,523,210,3,11,19,27,34,42,49,52,50,53,62,70,76,79,82,83,84,84,86,88,90,89,88,86,84,82,80,77,73,66,56,49,55,55,49,42,34,27,19,11,3],[310,523,209,3,11,19,26,34,41,48,46,46,54,63,70,75,77,79,80,80,81,83,86,89,88,86,82,79,78,77,75,72,67,58,47,47,54,49,41,34,26,19,11,3],[322,523,209,3,11,19,26,34,41,46,44,47,56,64,69,72,75,78,79,78,78,80,86,90,89,84,78,76,76,75,73,70,66,59,48,44,52,49,41,34,26,19,11,3],[333,523,208,3,11,19,26,34,41,43,44,50,57,64,68,71,74,76,78,78,78,81,88,94,92,85,77,75,74,73,71,67,64,58,49,43,49,48,41,34,26,19,11,3],[345,523,207,3,11,19,26,34,40,43,46,53,59,64,68,71,74,77,78,79,80,84,93,99,98,89,80,75,74,72,70,66,62,57,49,41,43,47,41,34,26,19,11,3],[357,523,207,3,11,19,26,34,39,43,49,56,61,66,70,73,76,78,80,81,84,90,99,106,105,96,85,78,76,73,70,67,62,57,50,42,41,46,41,34,26,19,11,3],[369,523,206,3,11,18,26,34,39,44,52,59,64,69,73,76,79,81,82,84,88,96,105,112,111,103,91,82,78,75,73,69,65,60,53,45,42,46,41,34,26,18,11,3],[381,523,205,3,11,18,26,33,40,46,54,62,67,72,76,79,81,83,85,88,93,101,111,117,117,109,97,87,81,78,75,72,68,63,56,48,43,46,41,33,26,18,11,3],[393,523,204,3,11,18,26,33,40,47,56,64,69,74,78,81,84,86,88,91,97,107,116,121,120,114,103,92,85,81,78,75,71,65,59,51,44,45,41,33,26,18,11,3],[405,523,204,3,11,18,26,33,40,48,57,65,71,76,80,83,86,88,90,94,101,110,117,121,121,116,106,95,88,84,81,77,73,68,61,52,42,41,40,33,26,18,11,3],[416,523,203,3,11,18,26,33,41,49,59,67,72,77,82,85,88,90,91,95,102,108,114,117,117,113,105,96,90,86,83,80,75,69,63,53,42,40,40,33,26,18,11,3],[428,523,202,3,11,18,26,33,41,50,60,68,74,78,83,86,89,91,93,95,100,105,109,111,111,107,102,96,90,87,85,81,77,71,64,56,46,41,39,33,26,18,11,3],[440,523,201,3,11,18,26,33,41,51,60,69,75,79,83,87,90,92,94,96,100,103,106,107,107,104,100,96,91,88,86,82,77,72,65,57,47,41,39,33,26,18,11,3],[452,523,199,3,11,18,25,33,42,52,61,69,75,80,84,87,90,92,95,98,101,104,106,107,107,105,101,97,93,89,86,83,78,73,66,57,46,40,39,33,25,18,11,3],[464,523,198,4,11,19,26,34,43,52,62,69,75,80,84,87,90,93,96,99,102,105,108,108,108,106,102,98,94,90,86,83,78,72,66,58,48,42,39,33,26,19,11,4],[476,523,196,6,13,20,27,35,43,53,62,69,75,80,84,87,90,93,96,99,103,106,108,108,108,106,102,98,94,90,86,82,78,72,65,58,49,43,40,34,27,20,13,6],[488,523,194,8,15,22,29,36,45,54,62,69,75,80,84,87,90,92,95,98,102,105,107,107,106,104,101,97,92,89,86,82,77,71,65,57,49,43,42,36,29,22,15,8],[499,523,192,12,19,25,31,38,46,55,63,69,75,80,84,87,90,92,94,97,101,105,106,107,106,104,100,95,91,88,85,81,77,71,64,56,49,45,43,38,31,25,19,12],[511,523,189,16,22,28,34,41,48,56,63,70,76,80,84,87,90,92,94,98,102,105,107,108,107,105,101,96,91,88,85,81,77,71,64,55,48,45,45,40,34,28,22,16],[523,523,186,21,27,32,38,43,50,57,64,70,76,80,84,87,90,93,96,99,102,105,107,107,106,105,101,97,92,89,85,81,77,71,64,56,48,47,48,43,38,32,27,21],[535,523,183,26,31,36,41,46,52,58,64,71,76,80,84,87,90,93,96,99,102,104,105,105,105,103,101,97,93,89,85,81,77,71,64,57,52,53,51,46,41,36,31,26],[547,523,178,31,36,40,45,49,54,59,65,71,76,80,84,88,91,94,97,99,102,103,104,104,104,102,100,97,93,90,86,81,76,71,64,57,54,57,54,49,45,40,36,31],[559,523,174,37,41,45,49,53,56,61,65,71,76,80,84,88,91,95,98,100,102,104,104,104,104,102,100,97,94,90,86,81,76,70,63,57,56,59,56,53,49,45,41,37],[571,523,168,42,45,49,52,56,59,63,66,71,76,80,84,88,92,95,98,101,103,104,105,105,104,103,101,98,95,91,86,81,76,70,64,61,63,62,59,56,52,49,45,42],[582,523,161,47,50,53,56,59,62,65,68,71,75,80,84,88,91,95,97,100,101,102,103,103,102,101,100,97,94,90,86,82,76,71,67,68,67,65,62,59,56,53,50,47],[594,523,151,51,54,57,59,62,64,67,69,71,75,79,83,86,89,92,94,96,97,98,98,98,98,97,96,94,91,89,85,81,77,73,72,71,69,67,64,62,59,57,54,51],[606,523,138,56,58,60,62,64,66,68,70,72,74,77,80,83,85,87,89,90,91,91,92,92,91,91,90,89,87,85,83,80,77,75,73,72,70,68,66,64,62,60,58,56],[618,523,122,59,61,62,64,66,67,69,70,72,73,75,76,78,80,81,82,83,84,84,85,85,84,84,84,83,82,81,79,78,76,74,73,72,70,69,67,66,64,62,61,59],[630,523,93,62,63,64,65,66,68,69,70,71,72,72,73,74,75,75,76,76,77,77,77,78,77,77,77,77,76,75,75,74,73,72,72,71,70,69,68,66,65,64,63,62],[642,523,50,63,64,65,65,66,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,66,65,65,64,63],[653,523,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[37,515,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[50,515,66,3,6,8,10,13,15,17,20,22,24,26,27,29,30,31,32,33,34,34,35,35,35,34,34,33,32,31,30,29,27,26,24,22,20,17,15,13,10,8,6,3],[63,515,113,3,7,12,16,20,24,28,31,35,38,42,44,47,49,52,53,55,56,57,57,57,57,57,56,55,53,52,49,47,44,42,38,35,31,28,24,20,16,12,7,3],[76,515,137,3,8,13,18,23,28,33,37,42,46,49,53,56,59,62,64,65,67,68,68,69,68,68,67,65,64,62,59,56,53,49,46,42,37,33,28,23,18,13,8,3],[89,515,155,3,9,15,20,26,31,37,42,47,51,56,59,63,66,69,72,74,75,76,77,77,77,76,75,74,72,69,66,63,59,56,51,47,42,37,31,26,20,15,9,3],[101,515,168,3,9,16,22,28,34,40,45,51,56,60,65,68,72,75,78,80,82,83,84,84,84,83,82,80,78,75,72,68,65,60,56,51,45,40,34,28,22,16,9,3],[114,515,179,3,10,16,23,30,36,42,48,54,59,64,69,73,76,80,83,85,87,88,89,89,89,88,87,85,83,80,76,73,69,64,59,54,48,42,36,30,23,16,10,3],[127,515,189,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,93,93,94,93,93,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[140,515,198,3,10,18,25,32,39,46,53,59,65,70,75,80,84,88,91,93,96,97,98,98,98,97,96,93,91,88,84,80,75,70,65,59,53,46,39,32,25,18,10,3],[153,515,206,3,11,19,26,34,41,48,55,61,67,73,78,83,88,91,95,97,99,101,102,102,102,101,99,97,95,91,88,83,78,73,67,61,55,48,41,34,26,19,11,3],[166,515,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,98,100,102,104,105,105,105,104,102,100,98,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[179,515,217,3,11,19,27,35,43,50,57,64,71,77,82,87,92,96,99,102,104,106,107,107,107,106,104,102,99,96,92,87,82,77,71,64,57,50,43,35,27,19,11,3],[192,515,218,3,11,19,27,35,43,51,58,65,71,77,83,88,92,96,100,103,105,107,108,108,108,107,105,103,100,96,92,88,83,77,71,65,58,51,43,35,27,19,11,3],[205,515,219,3,11,19,28,36,43,51,58,65,71,77,83,88,93,97,100,103,105,107,108,108,108,107,105,103,100,97,93,88,83,77,71,65,58,51,43,36,28,19,11,3],[218,515,220,3,11,20,28,36,43,51,58,65,72,78,83,89,93,97,101,104,106,107,108,109,108,107,106,104,101,97,93,89,83,78,72,65,58,51,43,36,28,20,11,3],[230,515,221,3,11,20,28,36,44,51,58,65,72,78,84,89,93,97,101,104,106,108,109,109,109,108,106,104,101,97,93,89,84,78,72,65,58,51,44,36,28,20,11,3],[243,515,221,3,11,20,28,36,44,51,59,65,72,78,84,89,94,98,101,104,106,108,109,109,109,108,106,104,101,98,94,89,84,78,72,65,59,51,44,36,28,20,11,3],[256,515,222,3,11,20,28,36,44,51,59,66,72,78,84,89,93,96,99,102,104,106,107,107,107,106,105,103,100,97,94,89,84,78,72,66,59,51,44,36,28,20,11,3],[269,515,222,3,11,20,28,36,44,51,59,66,72,78,83,86,90,93,97,100,102,104,105,105,105,104,103,101,98,95,92,89,84,78,72,66,59,51,44,36,28,20,11,3],[282,515,222,3,11,20,28,36,44,51,59,66,72,77,79,82,87,92,95,98,101,102,103,104,104,103,102,100,97,94,90,86,82,78,72,66,59,51,44,36,28,20,11,3],[295,515,222,3,11,20,28,36,44,51,59,66,70,71,75,81,87,91,95,98,100,102,102,103,103,102,101,99,97,94,90,85,80,76,71,65,59,51,44,36,28,20,11,3],[308,515,222,3,11,20,28,36,44,51,59,62,62,67,74,81,87,91,95,98,100,101,102,102,102,102,101,99,97,94,90,86,81,74,67,63,59,51,44,36,28,20,11,3],[321,515,222,3,11,20,28,36,44,51,57,55,57,67,76,83,88,92,96,98,100,101,102,103,102,102,101,100,98,95,92,88,83,76,68,61,58,51,44,36,28,20,11,3],[334,515,221,3,11,20,28,36,44,51,57,53,58,69,78,85,89,93,96,98,100,102,102,103,103,102,101,100,98,96,93,89,85,78,70,61,56,51,44,36,28,20,11,3],[346,515,221,3,11,20,28,36,44,51,54,52,60,71,80,85,89,92,94,96,98,100,102,102,102,101,100,98,97,95,93,90,86,80,71,62,54,50,44,36,28,20,11,3],[359,515,220,3,11,20,28,36,44,50,48,50,61,71,78,83,86,89,91,92,94,97,100,101,101,99,96,94,94,92,91,88,85,80,73,63,53,48,43,36,28,20,11,3],[372,515,220,3,11,20,28,36,43,49,47,51,60,69,74,79,82,85,86,86,88,92,97,100,99,95,91,89,89,88,87,85,82,78,72,63,53,46,42,36,28,20,11,3],[385,515,219,3,11,19,28,35,43,48,47,52,59,66,71,75,78,81,82,83,84,89,96,101,98,92,87,85,85,84,83,81,77,74,69,62,52,45,41,35,28,19,11,3],[398,515,218,3,11,19,27,35,43,44,46,53,59,64,69,73,77,79,81,81,83,89,99,104,101,92,85,83,82,82,80,77,74,70,66,60,53,45,40,35,27,19,11,3],[411,515,217,3,11,19,27,35,42,42,46,54,60,66,70,74,77,80,81,83,86,94,104,109,106,96,87,83,82,81,80,76,73,69,64,59,53,45,40,35,27,19,11,3],[424,515,216,3,11,19,27,35,42,43,47,56,62,68,72,76,79,81,83,85,91,100,110,114,111,101,92,86,83,82,80,77,73,69,65,60,53,45,40,35,27,19,11,3],[437,515,216,3,11,19,27,35,42,43,48,57,64,70,74,78,81,83,85,89,95,106,115,120,116,106,96,89,85,83,81,79,75,71,67,61,54,45,40,35,27,19,11,3],[450,515,215,3,11,19,27,35,42,43,50,59,66,72,76,80,83,85,88,92,101,112,121,124,121,112,100,92,88,85,83,80,77,73,68,62,54,45,40,35,27,19,11,3],[463,515,214,3,11,19,27,35,41,44,52,61,67,73,78,81,84,87,90,96,106,117,124,127,124,116,105,95,90,87,85,82,79,74,69,63,54,44,39,35,27,19,11,3],[475,515,212,3,11,19,27,34,39,42,52,62,68,74,79,83,86,88,91,97,107,117,124,127,125,118,107,96,91,88,86,83,80,75,69,63,54,44,39,34,27,19,11,3],[488,515,211,3,11,19,27,34,38,42,53,62,69,75,80,83,86,88,91,97,104,113,119,122,120,114,105,96,91,89,87,84,80,75,70,63,54,44,39,34,27,19,11,3],[501,515,210,4,12,19,27,35,39,44,54,62,69,75,79,83,86,88,91,96,101,106,111,113,111,107,101,95,91,89,87,84,80,75,70,63,54,43,39,34,27,19,12,4],[514,515,208,6,13,21,28,35,40,46,54,62,68,74,79,83,86,88,92,96,100,103,106,107,106,103,99,95,91,89,86,84,80,75,69,63,54,44,39,35,28,21,13,6],[527,515,206,8,16,23,30,37,41,45,53,60,67,73,78,82,85,88,92,96,100,103,105,105,105,102,99,95,91,88,86,83,79,74,68,62,53,45,41,37,30,23,16,8],[540,515,203,12,19,26,33,39,42,46,52,59,65,72,76,80,83,86,90,95,99,102,104,105,104,102,98,94,90,87,84,81,77,72,66,60,52,45,42,39,33,26,19,12],[553,515,200,16,23,29,35,41,44,45,51,58,64,70,75,78,81,84,88,93,97,100,102,103,102,100,96,92,88,85,82,79,75,70,64,57,51,47,46,42,35,29,23,16],[566,515,197,21,27,33,39,44,46,46,50,57,63,69,73,77,80,83,87,92,96,99,100,101,100,98,94,89,85,82,80,77,73,68,61,54,48,47,49,44,39,33,27,21],[579,515,193,26,31,37,42,47,51,49,51,56,62,67,72,76,79,83,87,91,95,98,100,100,99,97,93,88,84,81,78,75,71,66,59,52,46,47,51,47,42,37,31,26],[592,515,189,31,36,41,46,50,54,53,51,54,60,66,71,75,79,83,87,90,94,96,97,98,97,95,92,88,84,81,77,74,69,64,57,51,47,50,54,50,46,41,36,31],[604,515,184,37,41,45,49,54,58,58,52,53,58,64,70,74,79,83,87,90,93,94,95,95,95,93,90,87,84,80,76,72,67,61,54,49,51,58,57,54,49,45,41,37],[617,515,178,42,46,49,53,57,60,62,56,52,57,63,69,74,79,83,87,90,92,94,94,94,94,92,90,87,83,79,75,70,65,59,52,50,60,63,60,57,53,49,46,42],[630,515,171,47,50,53,57,60,63,66,65,58,58,64,70,75,79,83,87,90,92,93,94,94,93,92,90,87,83,79,75,70,65,59,55,58,67,66,63,60,57,53,50,47],[643,515,160,51,54,57,60,62,65,67,69,69,66,67,72,76,80,84,86,89,90,91,92,92,91,90,88,86,83,80,76,72,68,66,69,70,70,67,65,62,60,57,54,51],[656,515,146,56,58,60,62,64,67,69,71,72,73,72,74,77,80,82,84,86,87,87,88,88,88,87,86,84,82,80,77,74,73,74,74,72,71,69,67,64,62,60,58,56],[669,515,129,59,61,63,64,66,68,69,71,73,74,75,76,77,79,80,81,82,83,83,83,83,83,83,82,81,80,79,78,76,76,75,74,73,71,69,68,66,64,63,61,59],[682,515,98,62,63,64,65,67,68,69,70,71,72,73,74,75,75,76,77,77,78,78,78,78,78,78,77,77,77,76,75,75,74,73,72,71,70,69,68,67,65,64,63,62],[695,515,53,63,64,65,65,66,67,67,68,68,69,69,70,70,70,71,71,71,71,71,72,72,72,71,71,71,71,71,70,70,70,69,69,68,68,67,67,66,65,65,64,63],[708,515,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[28,512,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[41,512,64,3,5,8,10,12,15,17,19,21,23,25,26,28,29,30,31,32,33,33,34,34,34,33,33,32,31,30,29,28,26,25,23,21,19,17,15,12,10,8,5,3],[54,512,109,3,7,11,15,19,23,27,30,34,37,40,43,45,48,50,51,53,54,55,55,55,55,55,54,53,51,50,48,45,43,40,37,34,30,27,23,19,15,11,7,3],[67,512,131,3,8,13,18,23,27,32,36,40,44,48,51,54,57,59,61,63,64,65,66,66,66,65,64,63,61,59,57,54,51,48,44,40,36,32,27,23,18,13,8,3],[80,512,149,3,9,14,20,25,30,35,40,45,49,54,57,61,64,67,69,71,72,74,74,74,74,74,72,71,69,67,64,61,57,54,49,45,40,35,30,25,20,14,9,3],[93,512,162,3,9,15,21,27,33,38,44,49,54,58,62,66,69,72,75,77,79,80,81,81,81,80,79,77,75,72,69,66,62,58,54,49,44,38,33,27,21,15,9,3],[106,512,173,3,10,16,22,29,35,41,46,52,57,62,66,70,74,77,80,82,84,85,86,86,86,85,84,82,80,77,74,70,66,62,57,52,46,41,35,29,22,16,10,3],[119,512,182,3,10,17,23,30,36,43,49,54,60,65,69,74,77,81,84,86,88,89,90,90,90,89,88,86,84,81,77,74,69,65,60,54,49,43,36,30,23,17,10,3],[131,512,190,3,10,17,24,31,38,45,51,57,62,68,73,77,81,85,88,90,92,93,94,95,94,93,92,90,88,85,81,77,73,68,62,57,51,45,38,31,24,17,10,3],[144,512,198,3,10,18,25,32,39,46,53,59,65,70,76,80,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,76,70,65,59,53,46,39,32,25,18,10,3],[157,512,205,3,11,18,26,33,41,48,54,61,67,73,78,83,87,91,94,97,99,100,101,101,101,100,99,97,94,91,87,83,78,73,67,61,54,48,41,33,26,18,11,3],[170,512,209,3,11,19,26,34,41,49,55,62,68,74,79,84,89,92,96,98,101,102,103,103,103,102,101,98,96,92,89,84,79,74,68,62,55,49,41,34,26,19,11,3],[183,512,210,3,11,19,27,34,42,49,56,62,69,74,80,85,89,93,96,99,101,103,104,104,104,103,101,99,96,93,89,85,80,74,69,62,56,49,42,34,27,19,11,3],[196,512,211,3,11,19,27,34,42,49,56,63,69,75,80,85,89,93,97,99,102,103,104,104,104,103,102,99,97,93,89,85,80,75,69,63,56,49,42,34,27,19,11,3],[209,512,212,3,11,19,27,34,42,49,56,63,69,75,80,85,90,94,97,100,102,103,104,105,104,103,102,100,97,94,90,85,80,75,69,63,56,49,42,34,27,19,11,3],[222,512,212,3,11,19,27,35,42,49,56,63,69,75,81,86,90,94,97,100,102,104,105,105,105,104,102,100,97,94,90,86,81,75,69,63,56,49,42,35,27,19,11,3],[235,512,213,3,11,19,27,35,42,49,56,63,69,75,81,86,90,93,97,99,102,103,104,104,104,103,101,99,97,93,90,85,81,75,69,63,56,49,42,35,27,19,11,3],[248,512,213,3,11,19,27,35,42,50,57,63,70,75,80,84,88,92,96,98,100,102,103,103,103,102,100,98,95,92,88,84,80,75,70,63,57,50,42,35,27,19,11,3],[261,512,213,3,11,19,27,35,42,50,57,63,70,75,79,83,87,91,95,98,100,101,102,102,102,101,99,97,94,91,87,82,78,75,70,63,57,50,42,35,27,19,11,3],[274,512,214,3,11,19,27,35,42,50,57,63,68,72,77,83,87,91,95,97,99,100,101,101,101,100,98,96,94,90,86,81,75,71,68,63,57,50,42,35,27,19,11,3],[287,512,214,3,11,19,27,35,42,50,57,62,64,70,77,83,88,92,95,97,99,100,100,100,100,99,98,96,94,91,87,81,75,68,63,61,57,50,42,35,27,19,11,3],[300,512,214,3,11,19,27,35,42,50,56,57,61,70,79,84,89,92,94,96,97,99,99,100,99,98,97,95,93,90,87,82,76,68,59,55,56,50,42,35,27,19,11,3],[312,512,213,3,11,19,27,35,42,49,54,54,61,72,80,85,88,90,91,93,94,96,98,98,98,96,94,91,90,88,85,82,77,69,59,51,53,49,42,35,27,19,11,3],[325,512,213,3,11,19,27,35,42,49,50,53,63,73,79,83,86,87,88,89,90,93,96,97,96,93,89,87,86,85,83,80,76,70,60,50,47,49,42,35,27,19,11,3],[338,512,213,3,11,19,27,35,42,47,47,53,64,72,77,81,83,85,85,85,86,89,94,97,95,89,85,83,83,82,80,78,74,69,60,50,45,48,42,35,27,19,11,3],[351,512,212,3,11,19,27,34,42,44,46,54,63,70,74,78,80,82,83,83,83,87,95,99,95,88,82,81,81,80,78,75,71,67,60,51,45,46,42,34,27,19,11,3],[364,512,211,3,11,19,27,34,41,44,48,55,63,68,72,75,79,81,82,82,83,88,97,102,98,89,82,80,80,79,76,72,69,64,59,51,44,42,41,34,27,19,11,3],[377,512,210,3,11,19,27,34,41,45,50,57,63,68,72,75,78,81,82,83,85,92,102,107,103,93,85,81,80,78,76,72,68,64,59,52,44,41,41,34,27,19,11,3],[390,512,210,3,11,19,27,34,41,45,51,59,64,69,73,76,79,81,83,85,89,98,108,112,109,99,89,83,81,79,77,73,70,65,60,53,44,41,41,34,27,19,11,3],[403,512,209,3,11,19,26,34,40,45,53,61,66,71,75,79,81,83,85,88,93,103,113,118,114,104,93,87,83,81,78,76,72,68,62,55,46,42,41,34,26,19,11,3],[416,512,208,3,11,19,26,34,39,45,54,62,68,74,78,81,83,85,87,91,98,109,119,123,120,110,98,90,86,83,80,78,74,70,64,57,49,43,41,34,26,19,11,3],[429,512,207,3,11,19,26,34,38,44,55,64,70,75,80,83,85,87,90,94,103,114,123,125,123,115,103,94,88,85,83,80,76,72,66,59,50,43,40,34,26,19,11,3],[442,512,206,3,11,19,26,34,39,45,56,65,71,77,81,84,87,89,92,97,107,117,124,126,124,118,107,97,90,87,84,81,78,73,67,61,51,43,40,34,26,19,11,3],[455,512,205,3,11,18,26,33,39,46,57,66,73,78,82,86,88,90,92,97,106,114,120,123,121,115,107,97,91,88,86,83,79,74,68,62,53,43,39,33,26,18,11,3],[468,512,204,3,11,18,26,33,39,46,57,67,73,78,83,86,88,90,92,97,103,108,113,116,114,109,103,96,91,88,86,84,80,75,69,62,52,42,37,33,26,18,11,3],[481,512,203,3,11,18,26,33,40,47,58,67,74,79,83,86,88,90,93,96,101,105,108,109,108,104,100,96,91,88,86,83,80,75,70,63,53,42,37,33,26,18,11,3],[494,512,202,4,11,19,26,34,41,49,58,67,73,78,82,85,87,90,93,97,100,104,106,106,105,103,100,96,92,88,85,83,79,75,69,62,54,44,38,33,26,19,11,4],[506,512,200,6,13,20,27,35,42,50,58,65,71,77,81,84,87,89,93,97,101,104,105,106,105,103,100,96,92,88,85,82,78,73,68,61,53,45,40,34,27,20,13,6],[519,512,198,8,15,22,29,36,42,49,57,64,70,75,79,82,85,88,92,96,100,103,105,106,105,103,100,96,91,86,83,80,76,71,66,60,53,46,42,36,29,22,15,8],[532,512,196,12,19,25,32,38,44,49,56,63,68,73,77,80,83,85,89,94,98,101,103,104,103,101,98,94,88,84,81,78,74,70,64,58,51,47,44,38,32,25,19,12],[545,512,193,16,22,29,35,41,45,48,54,61,67,72,76,79,81,84,88,93,97,99,101,102,101,99,96,92,87,82,79,76,73,68,63,56,49,46,46,41,35,29,22,16],[558,512,190,21,27,32,38,43,46,48,54,60,66,71,75,78,81,84,88,93,97,100,102,102,101,100,97,92,87,82,79,75,72,67,61,55,48,46,48,43,38,32,27,21],[571,512,186,26,31,36,41,46,48,49,54,59,64,69,74,77,81,84,88,93,97,100,102,102,102,100,97,92,87,83,78,75,71,66,60,54,48,49,51,46,41,36,31,26],[584,512,182,31,36,41,45,50,53,53,53,57,63,68,72,77,81,84,88,92,96,99,100,101,100,98,95,91,87,83,78,74,69,64,58,52,50,55,54,50,45,41,36,31],[597,512,177,37,41,45,49,53,57,58,56,56,61,66,71,76,80,84,88,92,95,97,98,99,98,97,94,91,87,83,78,73,68,62,55,50,53,59,57,53,49,45,41,37],[610,512,171,42,45,49,53,56,60,63,63,59,60,65,71,76,80,85,89,92,95,97,98,98,98,96,94,91,87,83,78,73,67,60,54,54,62,63,60,56,53,49,45,42],[623,512,164,47,50,53,56,59,62,65,67,67,64,66,71,76,81,85,88,91,94,96,97,97,96,95,93,91,87,83,78,73,67,62,60,66,67,65,62,59,56,53,50,47],[636,512,154,51,54,57,59,62,64,67,69,71,71,70,73,77,81,84,87,90,92,93,93,94,93,93,91,89,86,83,79,74,70,68,70,71,69,67,64,62,59,57,54,51],[649,512,141,56,58,60,62,64,66,68,70,72,73,74,75,77,80,83,85,86,88,88,89,89,89,88,87,86,84,82,79,76,74,74,73,72,70,68,66,64,62,60,58,56],[662,512,124,59,61,63,64,66,67,69,71,72,73,75,76,77,78,80,81,82,83,83,83,84,83,83,83,82,81,79,78,76,75,75,73,72,71,69,67,66,64,63,61,59],[675,512,94,62,63,64,65,66,68,69,70,71,72,73,73,74,75,76,76,77,77,77,77,78,77,77,77,77,76,76,75,74,73,73,72,71,70,69,68,66,65,64,63,62],[688,512,51,63,64,65,65,66,66,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,66,66,65,65,64,63],[700,512,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]],[[36,517,0,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3],[48,517,61,3,5,8,10,12,14,16,18,20,22,24,25,27,28,29,30,31,31,32,32,32,32,32,31,31,30,29,28,27,25,24,22,20,18,16,14,12,10,8,5,3],[61,517,104,3,7,11,15,18,22,26,29,32,35,38,41,43,46,47,49,50,51,52,53,53,53,52,51,50,49,47,46,43,41,38,35,32,29,26,22,18,15,11,7,3],[73,517,125,3,8,12,17,22,26,30,34,38,42,46,49,52,54,57,59,60,61,62,63,63,63,62,61,60,59,57,54,52,49,46,42,38,34,30,26,22,17,12,8,3],[85,517,141,3,8,14,19,24,29,34,39,43,47,51,55,58,61,64,66,68,69,70,71,71,71,70,69,68,66,64,61,58,55,51,47,43,39,34,29,24,19,14,8,3],[97,517,154,3,9,15,20,26,31,37,42,47,51,55,59,63,66,69,71,73,75,76,77,77,77,76,75,73,71,69,66,63,59,55,51,47,42,37,31,26,20,15,9,3],[110,517,164,3,9,15,21,27,33,39,44,49,54,59,63,67,70,73,76,78,80,81,82,82,82,81,80,78,76,73,70,67,63,59,54,49,44,39,33,27,21,15,9,3],[122,517,173,3,10,16,22,29,35,41,46,52,57,62,66,70,74,77,80,82,84,85,86,86,86,85,84,82,80,77,74,70,66,62,57,52,46,41,35,29,22,16,10,3],[134,517,181,3,10,17,23,30,36,43,49,54,60,65,69,73,77,81,83,86,88,89,90,90,90,89,88,86,83,81,77,73,69,65,60,54,49,43,36,30,23,17,10,3],[147,517,189,3,10,17,24,31,38,44,50,56,62,67,72,76,80,84,87,89,91,93,93,94,93,93,91,89,87,84,80,76,72,67,62,56,50,44,38,31,24,17,10,3],[159,517,195,3,10,18,25,32,39,46,52,58,64,69,74,79,83,86,90,92,94,95,96,97,96,95,94,92,90,86,83,79,74,69,64,58,52,46,39,32,25,18,10,3],[171,517,199,3,10,18,25,32,40,46,53,59,65,70,76,80,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,76,70,65,59,53,46,40,32,25,18,10,3],[184,517,200,3,11,18,25,33,40,47,53,59,65,71,76,81,85,89,92,94,96,98,99,99,99,98,96,94,92,89,85,81,76,71,65,59,53,47,40,33,25,18,11,3],[196,517,201,3,11,18,26,33,40,47,53,60,66,71,76,81,85,89,92,95,97,98,99,99,99,98,97,95,92,89,85,81,76,71,66,60,53,47,40,33,26,18,11,3],[208,517,201,3,11,18,26,33,40,47,54,60,66,71,77,81,86,89,92,95,97,99,99,100,99,99,97,95,92,89,86,81,77,71,66,60,54,47,40,33,26,18,11,3],[220,517,202,3,11,18,26,33,40,47,54,60,66,72,77,82,86,89,93,95,97,99,100,100,100,99,97,95,93,89,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[233,517,202,3,11,18,26,33,40,47,54,60,66,72,77,82,85,89,92,95,97,98,99,99,99,98,97,95,92,89,86,82,77,72,66,60,54,47,40,33,26,18,11,3],[245,517,203,3,11,18,26,33,40,47,54,60,66,72,77,81,84,88,91,94,96,97,98,98,98,97,96,94,91,88,84,80,77,72,66,60,54,47,40,33,26,18,11,3],[257,517,203,3,11,18,26,33,40,47,54,60,66,71,75,79,84,87,91,93,95,96,97,97,97,96,95,93,90,87,83,78,74,71,66,60,54,47,40,33,26,18,11,3],[270,517,203,3,11,18,26,33,40,47,54,60,65,69,74,79,84,88,91,93,95,96,96,97,96,95,94,92,90,87,83,78,72,68,65,60,54,47,40,33,26,18,11,3],[282,517,203,3,11,18,26,33,40,47,54,59,62,68,74,80,85,88,91,93,94,96,96,96,96,95,94,92,90,87,83,78,72,65,61,60,54,47,40,33,26,18,11,3],[294,517,203,3,11,18,26,33,40,47,54,55,60,68,76,81,85,88,90,92,93,94,95,95,95,94,93,91,89,86,83,79,73,65,58,58,54,47,40,33,26,18,11,3],[307,517,203,3,11,18,26,33,40,47,52,53,60,70,77,81,84,86,87,89,90,92,94,94,94,92,90,88,86,85,82,79,74,66,57,53,53,47,40,33,26,18,11,3],[319,517,203,3,11,18,26,33,40,47,49,53,62,70,76,80,82,84,85,85,87,89,92,94,93,90,87,85,83,82,80,78,74,67,58,51,51,47,40,33,26,18,11,3],[331,517,202,3,11,18,26,33,40,46,47,53,62,70,74,78,80,82,83,83,84,87,91,94,92,88,83,82,81,80,78,76,72,67,58,49,46,46,40,33,26,18,11,3],[343,517,202,3,11,18,26,33,40,44,47,54,62,68,72,76,78,81,81,81,82,85,92,96,93,86,81,80,79,78,76,73,70,65,58,49,45,46,40,33,26,18,11,3],[356,517,201,3,11,18,26,33,40,44,48,55,62,67,71,74,77,80,81,81,81,86,94,99,96,87,81,79,79,77,75,71,68,63,57,50,45,45,40,33,26,18,11,3],[368,517,200,3,11,18,25,33,39,44,50,57,63,67,71,75,78,80,81,82,84,90,99,104,101,91,83,80,79,77,75,71,67,63,58,51,44,42,39,33,25,18,11,3],[380,517,200,3,11,18,25,33,38,44,51,59,64,69,73,76,79,81,82,84,87,95,104,110,107,97,87,82,80,78,76,72,69,64,59,53,45,41,39,33,25,18,11,3],[393,517,199,3,10,18,25,32,38,44,53,61,67,71,75,78,81,82,84,86,91,100,110,115,112,102,92,85,82,80,77,75,71,67,61,55,47,41,39,33,25,18,10,3],[405,517,198,3,10,18,25,32,39,46,55,63,69,74,78,81,83,85,87,90,95,105,115,119,117,108,96,88,85,82,80,77,74,69,63,56,48,42,39,32,25,18,10,3],[417,517,197,3,10,18,25,32,39,47,57,65,70,75,80,83,85,87,89,93,100,110,119,122,120,112,101,92,87,85,82,79,76,71,65,58,48,41,39,32,25,18,10,3],[430,517,196,3,10,18,25,32,39,47,57,66,72,77,81,84,87,89,91,95,103,112,119,122,121,114,104,94,89,86,84,81,78,73,67,59,49,42,39,32,25,18,10,3],[442,517,195,3,10,18,25,32,40,48,59,67,73,78,82,86,88,90,91,95,102,110,115,118,117,111,103,95,90,88,85,83,79,74,68,61,50,43,39,32,25,18,10,3],[454,517,194,3,10,18,25,32,40,49,59,68,74,79,83,86,88,90,92,95,100,105,109,112,110,106,100,95,90,88,86,84,80,75,69,62,51,43,38,32,25,18,10,3],[466,517,193,3,10,18,25,32,39,48,59,68,75,79,83,86,88,90,92,95,99,103,106,107,106,103,99,95,91,88,86,84,80,76,70,63,52,43,38,32,25,18,10,3],[479,517,192,4,11,18,25,32,39,49,59,68,74,79,83,86,88,90,93,96,100,103,105,105,105,103,99,95,92,89,86,83,80,75,70,63,54,45,39,32,25,18,11,4],[491,517,190,6,13,20,26,33,40,50,59,67,73,78,82,85,87,89,92,96,100,103,105,105,105,103,100,96,92,88,85,83,79,74,69,62,54,46,40,33,26,20,13,6],[503,517,188,8,15,22,28,35,41,50,59,66,72,77,81,83,85,88,91,95,99,102,104,105,104,102,99,95,91,87,84,81,77,73,67,61,53,46,41,35,28,22,15,8],[516,517,186,12,18,25,31,37,43,50,58,65,71,76,79,82,84,86,88,92,97,100,102,103,102,100,97,93,89,85,82,80,76,71,66,60,52,47,43,37,31,25,18,12],[528,517,183,16,22,28,34,39,44,50,56,64,70,75,78,81,83,85,88,93,97,99,101,102,101,99,97,93,88,84,81,78,75,70,65,58,51,47,45,39,34,28,22,16],[540,517,180,21,26,32,37,42,46,50,56,63,68,73,77,80,83,86,89,93,97,100,102,103,102,100,97,93,88,84,81,78,74,69,64,57,49,47,47,42,37,32,26,21],[553,517,177,26,31,36,41,45,49,51,56,62,67,72,76,79,83,86,90,93,97,100,102,103,102,100,97,93,88,84,80,77,73,68,63,56,50,49,50,45,41,36,31,26],[565,517,173,31,36,40,45,49,52,53,56,61,66,71,75,79,83,86,90,93,96,99,100,101,100,99,96,92,88,84,80,76,72,67,61,55,52,54,53,49,45,40,36,31],[577,517,168,37,41,44,48,52,55,55,55,59,64,69,74,78,83,86,90,93,96,98,99,100,99,98,95,92,89,84,80,76,71,65,59,54,55,58,56,52,48,44,41,37],[589,517,163,42,45,49,52,55,59,60,58,60,63,68,73,78,83,87,91,94,96,98,99,99,99,98,95,92,89,85,80,75,70,64,58,57,61,62,59,55,52,49,45,42],[602,517,156,47,50,53,56,59,61,64,66,66,66,69,73,78,83,87,90,93,95,97,98,98,97,96,94,92,89,85,80,75,70,65,63,66,66,64,61,59,56,53,50,47],[614,517,146,51,54,56,59,61,64,66,68,70,71,72,74,78,82,85,88,91,92,94,94,94,94,93,92,90,87,84,80,76,72,69,70,70,68,66,64,61,59,56,54,51],[626,517,134,56,58,60,62,64,66,68,69,71,73,74,75,78,81,83,85,86,88,88,89,89,89,88,87,86,84,82,79,76,74,73,73,71,69,68,66,64,62,60,58,56],[639,517,118,59,61,62,64,66,67,69,70,71,73,74,75,76,78,79,81,82,82,83,83,83,83,83,82,81,80,79,78,76,75,74,73,71,70,69,67,66,64,62,61,59],[651,517,90,62,63,64,65,66,67,68,69,70,71,72,73,74,74,75,75,76,76,77,77,77,77,77,76,76,76,75,74,74,73,72,71,70,69,68,67,66,65,64,63,62],[663,517,49,63,64,65,65,66,66,67,67,68,68,69,69,69,70,70,70,71,71,71,71,71,71,71,71,71,70,70,70,69,69,69,68,68,67,67,66,66,65,65,64,63],[676,517,0,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64,64]]]");function S0(i){const{x:e,d:t,a:n,v:s,steer:r,px:a,pd:o,pa:l,boatSpeed:c,stroke:u,distance:h}=i;return{x:e,d:t,a:n,v:s,steer:r,px:a,pd:o,pa:l,boatSpeed:c,stroke:u,distance:h}}function Z5(i,e,t){const n={...i};for(const s of Object.keys(e))n[s]=e[s]+(i[s]-e[s])*Xt(t,0,1);return n}function fa(i,e){const t=Math.min(Math.abs(i-re(e)),Math.abs(i-ct(e)));return yn(i,e)+(t<5?.065:t<12?.02:-.09)}function b0(i,e,t){return vn.some(([n,s,r,a])=>Math.abs(i-n)<r+t&&Math.abs(e-s)<a+t)}function E0(i,e,t,n){const s=e-i.x,r=t-i.d;return Math.abs(s*Math.cos(i.a)-r*Math.sin(i.a))<1.14+n&&Math.abs(s*Math.sin(i.a)+r*Math.cos(i.a))<2.55+n}function $5(i,e,t,n){const s=Math.max(1,Math.hypot(e,t)),r=(n?5:2.55)/60/s,a=Math.cos(i.pa),o=Math.sin(i.pa),l=r*(a*e+o*t),c=r*(a*t-o*e),u=i.px,h=i.pd;function f(d,_){var M;return!(_<Ki||_>Ct||Math.min(Math.abs(d-re(_)),Math.abs(d-ct(_)))>36||d<(((M=Je(_))==null?void 0:M.near)??-1/0)+1||i.tent&&Math.hypot(d-re(1770)+9,_-1774)<2.1||Math.abs(yn(d,_)-yn(u,h))>.33||b0(d,_,.23)||E0(i,d,_,.2))}return f(u+l,h+c)?(i.px+=l,i.pd+=c):f(u+l,h)?i.px+=l:f(u,h+c)&&(i.pd+=c),Math.hypot(i.px-u,i.pd-h)}class j5{constructor(){bs(this,"heading",0);bs(this,"radius",0);bs(this,"tilt",0)}update(e,t,n,s,r,a){const o=e.mode==="drive",l=o?e.x:e.px,c=o?e.d:e.pd,u=a?1:-Math.expm1(-r*(o?11:20)),h=t-this.heading;this.heading+=Math.atan2(Math.sin(h),Math.cos(h))*u,this.tilt+=(n-this.tilt)*u;const f=Math.sin(this.heading),d=-Math.cos(this.heading);let _=s;const M=o?2.9:e.mode==="sit"?1.55:.48;for(let y=M;y<s;y+=.13){const S=l-f*y,A=c+d*y;if(e.mode==="boat"&&Jo(S,A,1.45)||b0(S,A,.19)||!o&&E0(e,S,A,.14)||e.mode!=="boat"&&yn(S,A)>fa(l,c)+1.25){_=Math.max(M,y-.19);break}}e.mode==="boat"&&Math.abs(c-3350)<80&&(this.radius=Math.min(this.radius,_)),this.radius+=(_-this.radius)*(a?1:-Math.expm1(-r*(_<this.radius?24:6)));const g=(e.mode==="boat"?Je(c).level:o?qe(c)+.07:fa(l,c))+(o?1.3:e.mode==="sit"?1.04:1.22),x=(o?.25:e.mode==="boat"?.38:.29)-this.tilt;return{x:l-f*this.radius,d:c+d*this.radius,y:Math.max(g+this.radius*x,fa(l-f*this.radius,c+d*this.radius)+.35),aimY:g}}}const Q5=new a0,w0=[];function Hf(){return Promise.all(w0)}function mn(i,e=!1){let t,n;w0.push(new Promise((r,a)=>{t=r,n=a}));const s=Q5.load(i,()=>t(),void 0,()=>n(new Error("Could not load scenery. Check your connection and reload.")));return e||(s.colorSpace=Ot),s.wrapS=s.wrapT=Ji,s.anisotropy=4,s}function e6(){const i=mn("./reflection.webp");i.mapping=aa;const e=mn("./tarmac.webp"),t=mn("./tarmac-n.webp",!0),n=mn("./tarmac-r.webp",!0),s=new vt({map:e,normalMap:t,normalScale:new Ee(.29,.29),roughnessMap:n,roughness:.58,envMap:i,envMapIntensity:.56,vertexColors:!0});s.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <roughnessmap_fragment>",`
 #include <roughnessmap_fragment>
 float damp = texture2D(roughnessMap, vRoughnessMapUv * .19).g;
 roughnessFactor *= mix(.68,1.42,smoothstep(.63,.85,damp));
 `)};const r=mn("./earth.webp"),a=new vt({map:r,vertexColors:!0}),o=new vt({map:mn("./meadow.webp"),color:9747548,vertexColors:!0}),l=new vt({map:n,vertexColors:!0,roughness:.65}),c=new vt({map:mn("./stone.webp"),color:11574147}),u=mn("./trees.webp"),h=mn("./plants.webp");u.anisotropy=h.anisotropy=1;const f=p=>new kt({map:p,alphaTest:.39,side:fn,vertexColors:!0,forceSinglePass:!0}),d=new vt({map:mn("./verge.webp"),vertexColors:!0}),_=mn("./planks.webp"),M=mn("./iron.webp");return _.repeat.set(2,1.2),{env:i,planks:_,verge:d,iron:M,asphalt:s,grass:o,earth:a,stripe:l,stone:c,canopy:f(u),understory:f(h)}}const t6=[[[.01,.35],[.01,.35],[.01,.35],[.01,.354],[.01,.354]],[[.379,.625],[.38,.626],[.382,.66],[.354,.686],[.35,.686]],[[.64,.999],[.64,.999],[.66,.999],[.69,.999],[.69,.999]]];function Gf(i,e){const t=[],n=[],s=[],r=[];function a(l,c,u,h,f,d,_,M,p=!1){const g=e?4:1,x=t.length/3;for(let y=0;y<=g;y++){const S=y/g,A=M*(e?.22+.67*S:.07+.66*S);for(let E=0;E<=1;E++){const m=f*(E-.5);if(t.push(c+m*Math.cos(_),u+S*d,-h-m*Math.sin(_)),e){const v=p?l===0?.236:.078:0;n.push(t6[l][y][E],.005+.993*(v+(1-v)*S))}else n.push(l%2*.5+.006+E*.488,(l<2?.515:.012)+S*.48);s.push(A,A*.994,A*.93)}if(y>0){const E=x+y*2;r.push(E-2,E-1,E,E,E-1,E+1)}}}function o(){const l=new gt;l.setAttribute("position",new He(t,3)),l.setAttribute("uv",new He(n,2)),l.setAttribute("color",new He(s,3)),l.setIndex(r);const c=new Ue(l,i);return c.castShadow=e,c}return{add:a,mesh:o}}function n6(i,e,t,n){const s=Gf(t.canopy,!0),r=Gf(t.understory,!1);function a(o,l,c,u){const h=Je(l);if(l>=3600&&l<4e3&&o<re(l)&&o>re(l)-47||Math.abs(l-6350)<95&&h&&o<h.far-10||h&&o<re(l)-7&&o>h.far-4)return;const f=yn(o,l)-.52,d=(n()-.5)*.86+(h&&o<h.far?1.53:-Math.sign(o-re(l))*.49),_=c*(u===1?.68:.72+n()*.25),M=.45+n()*.51;s.add(u,o,f,l,_,c,d,M)}for(const[o,{x:l,d:c,h:u}]of ps.entries()){if(c<e||c>=e+100)continue;const h=Je(c).level;for(let f=0;f<3;f++){const d=o+f*Math.PI/3;s.add(f===1?0:2,l,h+4.1+.42*Math.sin(o),c,u*1.52,u*.76,d,1.06+.19*Math.sin(o),!0),r.add(2,l+Math.cos(d)*1.5,h+4.16+.44*Math.sin(o+f),c+Math.sin(d)*1.5,7,4.3,d,.8)}}for(let o=0;o<(e<1900?360:185);o++){const l=e+n()*100,c=re(l)+(n()-.5)*205,u=Math.min(Math.abs(c-re(l)),Math.abs(c-ct(l)));u<16||hh(l)&&u<42||a(c,l,8+n()*18,o%9===0?1:o%2?2:0)}for(let o=e;o<e+100;o+=.5){const l=Je(o);if(l&&l.offset<100&&Number.isInteger(o)){const f=l.far-1.1-3.1*Math.sin(o*1.61)**2,d=1.65+2.3*Math.sin(o*2.354)**2;r.add(o%2?2:3,f,yn(f,o)-.6,o,d*1.36,d,1.54+.52*Math.sin(o*4.37),.42+.22*Math.sin(o*1.84)**2),o>6200?o%5===0&&Math.sin(o*.078)>.03&&a(l.far-5,o,4+Math.sin(o*3.4)**2*6,o%3):o%4===0&&a(l.far-5,o,10+6*Math.sin(o*.8)**2,2)}const c=Mt.some(f=>Math.abs(o-f)<15),u=hh(o),h=qe(o);for(const f of[-1,1]){const d=re(o);if(f<0&&o>=3600&&o<4e3){if(Number.isInteger(o))for(let _=0;_<16;_++){const M=d-8.8-_*1.94;r.add(0,M,h+.12,o,2.44,.63+n()*.26,.8+n()*.6,.81)}continue}if(c){if(o>1900||u){if(u&&Number.isInteger(o))for(let _=0;_<10;_++){const M=d+f*(19+_*2.62);r.add(2,M,yn(M,o)-.34,o,3.5,2,-f*.8,.79)}continue}Number.isInteger(o)&&f===1&&(a(d+17+n()*9,o,10+n()*11,o%4===0?1:2),r.add(3,d+14,h-.31,o,5.6,4.7,-.7,.8));continue}if(!(f<0&&Math.abs(d-ct(o))>1&&Math.abs(d-ct(o))<21)){if(o%7===0&&(!u||o%24===0)){const _=d+f*(9+n()*5);a(_,o,9+n()*10,n()<.205?1:n()>.5?0:2)}for(let _=0;_<(e<1900?3:2);_++){const M=d+f*(5.16+n()*3.9),p=.35+n()*.83;r.add(_<2?0:1,M,h-.23,o+n(),p*1.61,p,.8*(n()-.5),.52+n()*.59)}if(Number.isInteger(o)){const _=1+n()*2.1;if(r.add(o%5===0?3:o%3===0?2:1,d+f*(8.2+n()*(f<0&&Je(o)?2:4)),h-.36,o,_*1.53,_,n()-.5,.72),u)for(let M=0;M<10;M++){const p=d+f*(12+3.2*M);r.add(2,p,yn(p,o)-.36,o,3.42,1.98,-f*.8,.65+n()*.31)}}}}}i.add(s.mesh(),r.mesh())}function i6(i,e){const t=new F,n=new Ti({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{sunUv:{value:new Ee},light:{value:0},aspect:{value:1}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;uniform vec2 sunUv;uniform float light,aspect;
 void main(){
 vec2 p=(st-sunUv)*vec2(aspect,1.);
 float d=length(p);
 float glare=light*(.28*exp(-5.*d)+.32*exp(-19.*d));
 float edge=.27*smoothstep(.32,.79,length(st-.5));
 gl_FragColor=vec4(mix(vec3(.005,.012,.019),vec3(1.,.69,.29),glare/max(.001,glare+edge)),glare+edge);
 #include <colorspace_fragment>
 }`}),s=new Ue(new oi(2,2),n);return s.frustumCulled=!1,s.renderOrder=100,i.add(s),(r,a)=>{e.updateMatrixWorld(),t.set(.066,.142,-1).transformDirection(e.matrixWorldInverse),n.uniforms.light.value=t.z<-.2&&!r&&!a?1:0,t.applyMatrix4(e.projectionMatrix),n.uniforms.sunUv.value.set(t.x*.5+.5,t.y*.5+.5),n.uniforms.aspect.value=innerWidth/innerHeight}}const Hc=[1518145,7612471,16772571,15655350,12917302,1648715,6797222,3553345],Gc=[0,1,2,-1,3,4,5,-1,-1];function T0(i){const e=new Uint8Array(65536);for(let n=0;n<128;n++)for(let s=0;s<128;s++){const r=(s+n*128)*4,a=7*Math.sin(s*39+n*19)+6*((s+n)%2),o=i&&s%16<2?48:0;e[r]=e[r+1]=e[r+2]=194+a+o,e[r+3]=255}const t=new La(e,128,128);return t.wrapS=t.wrapT=Ji,t.generateMipmaps=!0,t.minFilter=Ei,t.magFilter=qt,t.repeat.set(5,2),t.needsUpdate=!0,t}const s6=T0(!1),r6=T0(!0),a6=new Tr(1,18,14),Xl=new Map;function o6(i){if(!Xl.has(i)){const e=Hc.includes(i)||i===1911100||i===15458508;Xl.set(i,new vt({color:i,roughness:e?.97:.79,map:e?i===Hc[7]?r6:s6:null}))}return Xl.get(i)}function rs(i,e,t,n){const s=new ft;return i.add(s),s.position.set(e,t,n),s}function yi(i,e,t,n,s,r){const a=new Ue(e,typeof t=="number"?o6(t):t);return a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,i.add(a),a}function gn(i,e,t,n,s,r,a,o){const l=yi(i,a6,e,t,n,s);return l.scale.set(r,a,o),l}function Fi(i,e,t){const n=t.map(([a,o])=>new Ee(o,a)),s=new Pu(n,40),r=s.attributes.position;for(let a=0;a<r.count;a++){const[,o,l,c=0]=t[a%t.length],u=r.getY(a),h=Math.atan2(r.getX(a),r.getZ(a)),d=1+Math.min(1,o*10)*Math.sin(Math.PI*(a%t.length)/(t.length-1))*(.024*Math.sin(9*h+3*u)+.018*Math.sin(15*h-11*u));r.setX(a,r.getX(a)*d),r.setZ(a,r.getZ(a)*l/(o||1)*d+c)}return s.computeVertexNormals(),yi(i,s,e,0,0,0)}function as(i,e,t,...n){const s=new Cu(n.map(([r,a,o])=>new F(r,a,o)));return yi(i,new tl(s,12,t,6,!1),e,0,0,0)}function l6(i,e,t,n){const s=rs(i,0,.669,.004),r=1446676,a=J5[e],o=[],l=[],c=[],u=[],h=[],f=new Re(n),d=new Re(r),_=Hd.smoothstep,M=80;for(let x=0;x<a.length;x++){const[y,S,A,...E]=a[x],m=x/(a.length-1),v=_(m,.67,1),w=A*445e-6,b=.157-m*.267,R=.003+.061*v;for(let P=0;P<M;P++){const I=(P-20)*Math.PI/40,U=Math.cos(I),z=Math.sin(I),G=Math.max(U,0),O=z*w,Y=P<=40?E[P]/1e3:R+U*w*(1.34-.48*v),D=.32+.33*_(-U,-.24,.57)+.025*Math.sin(4*I),V=1-_(m,D-.035,D+.03),ae=.001*(V*(1-_(U,.15,.85)))*Math.sin(P*7+x*11);o.push(O+z*ae,b+ae,Y+U*ae),l.push((e%4+(S+z*A)/1e3)/4,1-(Math.floor(e/4)+y/1e3)/2);const me=f.clone().lerp(d,V);if(c.push(me.r,me.g,me.b),u.push(_(G,.12,.68)*_(m,.018,.135)*(1-_(m,.93,1))),x){const J=x*M+P,le=x*M+(P+1)%M;h.push(J-M,J,le,le,le-M,J-M)}}}const p=new gt;for(const[x,y,S]of[["position",o,3],["uv",l,2],["color",c,3],["blend",u,1]])p.setAttribute(x,new He(y,S));p.setIndex(h),p.computeVertexNormals();const g=new vt({map:t,vertexColors:!0,roughness:.84});g.onBeforeCompile=x=>{x.vertexShader=`attribute float blend;varying float portraitMix;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
portraitMix=blend;`),x.fragmentShader=`varying float portraitMix;
`+x.fragmentShader.replace("#include <map_fragment>","").replace("#include <color_fragment>",`#include <color_fragment>
    diffuseColor.rgb=mix(diffuseColor.rgb, texture2D(map,vMapUv).rgb,portraitMix);`)},yi(s,p,g,0,0,0);for(const x of[-1,1])gn(s,n,.096*x,.001,.001,.015,.03,.018),gn(s,n,.096*x,-.019,.003,.012,.016,.013),(e===6||e===7)&&as(s,1578009,.003,[x*.072,.021,.063],[x*.087,.018,.041],[x*.101,.024,-.007]);if(e===1||e===2){const x=e===1,y=[],S=[],A=[[],[]];for(const[m,v,w,b]of[[.169,.003,.004,.9],[.158,.055,.071,.85],[.13,.09,.111,.82],[.086,.11,.136,.85],[.015,.121,.141,.91],[-.045,.125,.143,.89],[-.124,.136,.148,.77],[-.184,.16,.144,.92],[-.262,.175,.148,1.48],[-.334,.159,.15,1.71]]){const R=y.length/3;for(let P=0;P<=44;P++){const I=b+(2*Math.PI-2*b)*P/44,U=.003*Math.sin(13*I+m*3)*_(-m,-.04,.24),z=Math.sin(I)*(v+U),G=Math.cos(I)*(w+U)-.003;y.push(z,m,G),(P===0||P===44)&&A[P===0?0:1].push(new F(z,m,G));const O=R+P;R&&P&&S.push(O-46,O-1,O,O,O-45,O-46)}}const E=new gt;E.setAttribute("position",new He(y,3)),E.setIndex(S),E.computeVertexNormals(),yi(s,E,new vt({color:x?6758450:r,side:fn}),0,0,0);for(const m of A)yi(s,new tl(new Cu(m),32,x?.003:.009,6,!1),x?14462064:2301472,0,0,0)}return s}function po(i,e){const t=new ft,n=rs(t,0,.91,0),s=rs(n,0,0,0),r=Hc[i],a=[12154192,10379840,13141089,12089677,10971462,10183237,9920329,9590589][i],o=i===0||i===7,l=i>=1&&i<=4,c=i===1||i===2,u=l?15458508:1911100;Fi(s,r,[[l?-.23:-.077,.201,.14],[0,.185,.123],[.032,.19,.122],[.044,.184,.117],[.056,.187,.121],[.13,c?.15:.174,.108],[.22,.177,.115],[.32,.195,.122],[.39,.215,.121],[.432,.219,.114],[.48,.17,.098],[.523,.082,.072],[.526,.001,.001]]),Fi(s,a,[[.47,.091,.083],[.516,.067,.065],[.552,.058,.056,-.004],[.608,.055,.055,-.007],[.665,.062,.055,-.007]]);const h=rs(s,0,.004,0);if(Fi(h,o?16774106:i===6?5607299:r,[[.493,.098,.096],[.515,.09,.094],[o||l?.538:.522,.076,.083],[o||l?.538:.524,.062,.061]]),o){for(const p of[-1,1]){const g=new gt;g.setAttribute("position",new He([p*.061,.517,.102,p*.152,.462,.108,p*.113,.412,.128,p*.155,.406,.115,0,.171,.124,p*.047,.369,.137],3)),g.setIndex([0,1,2,0,2,5,5,2,3,5,3,4]),g.computeVertexNormals(),yi(s,g,new vt({color:i===0?2373452:4605262,side:fn}),0,0,0)}for(let p=0;p<2;p++)gn(s,1053722,0,.151-p*.09,.117,.009,.009,.004)}i===6&&(as(s,4816242,.006,[-.087,.506,.035],[-.06,.489,.089],[0,.478,.105],[.06,.489,.089],[.087,.506,.035]),as(s,5344642,.002,[-.129,.355,.096],[-.117,.287,.102],[-.084,.27,.114],[-.048,.29,.121],[-.047,.356,.125],[-.129,.355,.096]));const f=l6(s,i,e,a),d=new Ue(new fr(.37,24),new kt({color:1447698,transparent:!0,opacity:.31,depthWrite:!1}));if(d.rotation.x=-Math.PI/2,d.position.y=.024,d.scale.y=.72,t.add(d),i===6){for(const p of[-1,1])as(s,5519138,.019,[p*.159,.17,.066],[p*.158,.383,.099],[p*.132,.5,.016],[p*.129,.434,-.12],[p*.126,.22,-.148]);gn(s,5716777,0,.265,-.149,.166,.215,.088),gn(s,11168045,0,.231,-.177,.157,.178,.087),gn(s,8078887,0,.18,-.228,.118,.084,.057),as(s,5322017,.01,[-.133,.34,-.204],[0,.31,-.257],[.133,.34,-.204])}const _=[],M=[];for(const p of[-1,1]){const g=rs(n,.096*p,0,0);Fi(g,u,[[-.424,.065,.074],[-.35,.072,.077],[-.1,.085,.093],[.015,.076,.078],[.04,.068,.07]]);const x=rs(g,0,-.413,0);Fi(x,u,[[-.418,.059,.063],[-.39,.065,.06],[-.16,.067,.075],[-.04,.062,.068],[.036,.063,.069]]),gn(x,2105120,0,-.433,.037,.069,.058,.139),gn(x,i===6?14866107:1249810,0,-.47,.04,.071,.023,.14),_.push({thigh:g,shin:x});const y=rs(s,.196*p,.399,0);y.rotation.z=p*.116,Fi(y,i===6?a:r,[[-.322,.031,.037],[-.288,.052,.057],[-.244,.056,.062],[-.157,.065,.071],[-.1,.068,.074],[-.019,.074,.082],[.023,.069,.079],[.056,.05,.06],[.071,.021,.031],[.074,.001,.001]]),i===6&&Fi(y,r,[[-.176,.068,.074],[-.174,.076,.081],[-.163,.076,.081],[-.157,.074,.079],[-.09,.077,.085],[-.02,.079,.09],[.021,.076,.086],[.058,.058,.065],[.075,.024,.032],[.079,.001,.001]]);const S=rs(y,0,-.29,0);Fi(S,i===6?a:r,[[-.28,.032,.037],[-.248,.036,.039],[-.215,.041,.051],[-.066,.059,.062],[.027,.051,.055]]),i!==6&&Fi(S,r,[[-.265,.04,.046],[-.261,.044,.048],[-.224,.044,.049],[-.218,.04,.045]]),gn(S,a,0,-.292,.005,.032,.058,.047);for(let A=0;A<4;A++){const E=gn(S,a,-p*.008,-.352+.004*Math.abs(A-2),-.025+.02*A,.014,.039-.004*Math.abs(A-2),.011);E.rotation.z=-p*.24}gn(S,a,-p*.03,-.285,.038,.016,.043,.019),p===1&&gn(S,2105376,0,-.228,0,.046,.024,.061),M.push({shoulder:y,elbow:S})}if(o){const p=new gt;p.setAttribute("position",new He([-.065,.519,.089,0,.517,.096,.065,.519,.089,-.064,.435,.115,0,.435,.126,.064,.435,.115,-.045,.33,.128,0,.33,.132,.045,.33,.128,0,.207,.125],3)),p.setIndex([0,3,1,1,3,4,1,4,2,2,4,5,3,6,4,4,6,7,4,7,5,5,7,8,6,9,7,7,9,8]),p.computeVertexNormals(),yi(s,p,16774886,0,0,0);for(let g=0;g<3;g++)gn(s,12298386,0,.433-g*.068,.133,.005,.005,.004)}if(l||i===5){as(s,i===2?16358038:i===1?14064217:i===3?13408605:2695212,.012,[0,.49,.095],[0,.32,.124],[0,.185,.117]);for(let g=0;g<5;g++)gn(s,13806951,0,.453-g*.054,.133,.007,.007,.006)}if(c){const p=i===2?16361635:6957618;for(let g=0;g<4;g++)as(s,p,.023,[-.18,.437+g*.011,.051],[-.071,.384+g*.019,.136],[.048,.361+g*.022,.145],[.171,.417+g*.014,.082],[.154+g*.014,.267,.116],[.073+g*.021,-.16,.153]);as(s,i===2?16768975:14793083,.004,[-.18,.43,.073],[-.071,.379,.159],[.048,.356,.165],[.177,.421,.104],[.146,.27,.136],[.066,-.16,.171])}return t.scale.setScalar(c?.94:1),i===5&&(t.scale.x=1.13),{root:t,pose(p,g,x,y,S=0){n.position.y=x?.685:.91+Math.sin(p*2)*.018*g,s.rotation.y=Math.cos(p)*g*.14,s.rotation.x=S+(x?.13:g*.064),f.rotation.y=y,f.rotation.x=.025*Math.cos(p*2)*g,n.rotation.y=-.064*Math.cos(p)*g,s.rotation.z=.029*Math.sin(p)*g,_.forEach(({thigh:A,shin:E},m)=>{const v=Math.sin(p+m*Math.PI)*g;A.rotation.x=x?-1.57:-v*.55,E.rotation.x=x?1.54:Math.max(0,Math.cos(p+m*Math.PI))*g*.65,M[m].shoulder.rotation.x=x?-.58:v*.45+.052-S*1.55,M[m].elbow.rotation.z=(m?1:-1)*(-.11+.045*g),M[m].elbow.rotation.x=x?-.81:-.18-.35*g})}}}function c6(i,e){const t=mn("./people.webp"),n=[po(6,t),po(7,t)],s=Gc.map((d,_)=>{if(d<0)return;const M=po(d,t),p=e[_];return i.add(M.root),M.root.position.set(p.x,qe(p.d)+.04,-p.d),M}),r=[];function a(d){if(!r[d]){const _=po([1,4,2,3,5,3,4][d],t),M=yi(_.root,new Ut(.247,.17,.49,12),11763521,0,1,-.244);M.name="basket";const p=yi(_.root,new Rt(.22,.295,.22),13341511,.336,.604,.04);p.name="bag",i.add(_.root),r[d]=_}return r[d]}n.forEach(d=>i.add(d.root));let o=0,l=0,c=0,u=0,h=0,f=!1;return(d,_,M)=>{r.forEach(E=>E.root.visible=!1);const p=d.mode==="drive"?d.d:d.pd;if(_d(d,p).forEach(({x:E,d:m,phase:v,role:w,facing:b},R)=>{if(Math.abs(p-m)>39)return;const P=a(R),I=w==="pick";P.root.visible=!0,P.root.position.set(E,fa(E,m),-m),P.root.getObjectByName("basket").visible=I,P.root.getObjectByName("bag").visible=w==="shop",P.root.rotation.y=b,P.pose(v*22,w==="rest"?0:Math.abs(Math.cos(v))*.6,!1,.25*Math.sin(v),I?.36+.24*Math.sin(v*11):0)}),d.job===2&&!d.stage&&Math.abs(p-1120)<36){const E=a(6);E.root.visible=!0,E.root.getObjectByName("basket").visible=!1,E.root.getObjectByName("bag").visible=!0,E.root.position.set(re(1120)+5.7,qe(1120),-1117),E.root.rotation.y=-Math.PI/2,E.pose(0,0,!1,.23*Math.sin(M))}if(Je(p))for(let E=0;E<2;E++){const m=ga(d,bi(p),E,M);if(Math.abs(m.d-p)>62)continue;const v=a(5+E);v.root.visible=!0,v.root.getObjectByName("basket").visible=v.root.getObjectByName("bag").visible=!1,v.root.position.set(m.x+2.24*Math.sin(m.angle),m.y+.07,-m.d+2.24*Math.cos(m.angle)),v.root.rotation.y=m.angle+Math.PI,v.pose(0,0,!0,.26*Math.sin(M),.06*Math.cos(M*2))}const g=d.mode!=="drive",x=d.mode==="sit",y=d.px-u,S=d.pd-h,A=Math.hypot(y,S);if(!f||A>1)l=d.pa,c=0;else if(A>1e-4&&g){const E=Math.atan2(y,S)-l;l+=Math.atan2(Math.sin(E),Math.cos(E))*(1-Math.exp(-_*19)),o+=A*3.94}c+=(Math.min(1,A/Math.max(.001,_)/2.5)-c)*(1-Math.exp(-_*17)),f=g,u=d.px,h=d.pd,n.forEach((E,m)=>{if(E.root.visible=g&&m===Number(d.flags.includes("blazer")),!!E.root.visible){if(d.mode==="boat"){const v=ga(d,bi(h),2,M);E.root.position.set(u,v.y+.014,-h),E.root.rotation.y=v.angle,E.pose(0,0,!0,0);return}if(E.root.position.set(u,fa(u,h),-h),x){const v=[e[3],e[7],e[8]].find(w=>Math.hypot(w.x-u,w.d-h)<4);v&&E.root.position.set(v.x,qe(v.d),-v.d)}E.root.rotation.y=Math.PI-(x?-Math.PI/2:l),E.pose(o,c,x,0)}}),s.forEach((E,m)=>{if(!E)return;const v=e[m],w=(f?u:d.x)-v.x,b=(f?h:d.d)-v.d;if(E.root.visible=Math.abs(b)<58,!E.root.visible)return;const P=(Math.hypot(w,b)<6?Math.atan2(w,-b):Math.sign(-v.x)*1.18)-E.root.rotation.y;E.root.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-_*6)),E.pose(0,0,!1,.11*Math.sin(d.time*.38+m))})}}const mo=[370,245,164,116];class A0{constructor(){bs(this,"gear",0);bs(this,"rpm",840);bs(this,"shift",0)}display(e,t){return e<-.1?"R":t?"4L":Math.abs(e)<.14?"P":"D"+(this.gear+1)}update(e,t,n,s,r,a){const o=Math.abs(e),l=n||e*t<0,c=r&&!l&&t!==0,u=e<0||e===0&&t<0;if(this.shift=Math.max(0,this.shift-a),s||u||o<1)this.gear=0,this.shift=0;else if(!this.shift){const g=this.gear;for(;this.gear<mo.length-1&&o*mo[this.gear]>2680;)this.gear++;for(;this.gear>0&&o*mo[this.gear]<1260;)this.gear--;this.gear>g&&(this.shift=.135)}const h=o*(s?425:u?341:mo[this.gear]),f=1150+h*.33,d=c?Math.max(f,h+105):h,_=Math.max(840,Math.min(l?this.rpm:3380,d));this.rpm+=(_-this.rpm)*-Math.expm1(-a/(l?.052:_>this.rpm?.092:.075));const M=Math.min(1,Math.max(0,(this.rpm-900)/570)),p=c?1-.52*Math.min(1,this.shift/.1):l?.08:.23;return{rpm:this.rpm,load:p,blend:M,stopping:l,speed:o}}}const zu=["./0.mp3","./1.mp3","./2.mp3","./3.mp3","./4.mp3",null,"./6.mp3","./7.mp3","./8.mp3"];function u6(i,e){const t=i.sampleRate,[n,s]=e===8?[.382354,5.38]:e===3?[3.830938,7.87]:[e===0?.283229:.05,i.duration-.05],r=Math.round(n*t),a=Math.round(s*t),o=Math.round(.1*t);for(let l=0;l<i.numberOfChannels;l++){const c=i.getChannelData(l);for(let u=0;u<o;u++){const h=.5-.5*Math.cos(Math.PI*u/(o-1));c[a-o+u]=c[a-o+u]*(1-h)+c[r+u]*h}}return{start:(r+o)/t,end:a/t}}let hn,sr;const Vc=[],Hu=[];let zo=!1,R0=zu.map(()=>0),C0=zu.map(()=>1);function P0(i){if(zo=i,!i){hn==null||hn.suspend();return}if(window.AudioContext){if(!hn){const e=hn=new AudioContext,t=e.createDynamicsCompressor();t.threshold.value=-8,t.knee.value=6,t.ratio.value=12,t.connect(e.destination),zu.forEach(async(n,s)=>{if(n)try{const r=await e.decodeAudioData(await(await fetch(n)).arrayBuffer());if(Vc[s]=r,s===6)return;const a=e.createBufferSource(),o=e.createGain(),l=u6(r,s);a.loopStart=l.start,a.loopEnd=l.end,a.buffer=r,a.loop=!0,o.gain.value=0,s===8?(sr=e.createBiquadFilter(),sr.type="lowpass",sr.Q.value=-3,a.connect(sr).connect(o).connect(t)):a.connect(o).connect(t),a.start(0,l.start),Hu[s]={source:a,volume:o},L0(s)}catch{console.warn("Sound unavailable",s)}})}hn.resume().catch(()=>{})}}function L0(i){const e=Hu[i];!e||!hn||(e.volume.gain.setTargetAtTime(R0[i],hn.currentTime,i===8||i===0?.022:.054),e.source.playbackRate.setTargetAtTime(C0[i],hn.currentTime,.022))}function Vf(i){if(!hn||!zo||!Vc[6])return;const e=hn.createBufferSource(),t=hn.createGain();e.buffer=Vc[6],t.gain.value=i/55,e.connect(t).connect(hn.destination),e.start()}let ta=new A0;function h6(i,e){return ta.display(i,e)}function f6(i,e,t,n,s=0,r=!1,a=!1,o=0){!n&&(ta.rpm!==840||ta.gear!==0)&&(ta=new A0);const{speed:l,load:c,rpm:u,blend:h,stopping:f}=ta.update((n==null?void 0:n.v)??0,(n==null?void 0:n.pedal)??0,(n==null?void 0:n.brake)??!1,(n==null?void 0:n.low)??!1,!!(n!=null&&n.fuel),s),d=n!=null&&n.fuel?i/45:0,_=Math.min(1,l/14)**.76*(f?1.52:1),M=n?.05/(1+l*.18):1;zo&&sr&&hn&&sr.frequency.setTargetAtTime(1100+1.1*u+c*4e3,hn.currentTime,.036);const p=h*Math.PI/2;R0=[d*Math.cos(p)*(.69+.29*c),M*e/(r?29:11),r?e/(n?190:85):0,a?0:_*t/155,a?_*t/132:0,0,0,o*M*e/49,d*Math.sin(p)*(.23+.56*c)*(.8+.2*u/2700)],C0=[Math.min(1.8,u/840),1,1,.7+l*.022,.78+l*.028,1,1,1,u/1740],zo&&Hu.forEach((g,x)=>L0(x))}function d6(i){const e=[],t=new vt({color:4405542,emissive:16754232}),n=new Rt,s=new Tr(1,10,7),r=new Map;function a(y,S=re(y),A=yn(S,y)){const E=new ft;return E.position.set(S,A,-y),e.push({g:E,d:y}),i.add(E),E}function o(y,S,A,E,m,v,w,b,R=n){typeof S=="number"&&!r.has(S)&&r.set(S,new vt({color:S}));const P=new Ue(R,typeof S=="number"?r.get(S):S);return P.position.set(A,E,m),P.scale.set(v,w,b),y.add(P),P.castShadow=P.receiveShadow=!0,P}for(const y of[49,58,170,1140,1150,1722,1900,2730,3520,3532,4400,5262,6100,6112,6955,7530]){const S=a(y,re(y)+14);o(S,y%3?11307867:9073751,0,1.34,0,5.23,3.2,6.95),o(S,3615521,-2.63,1.126,0,.1,2.31,1.12);for(const A of[-1,1]){o(S,4020052,-.5,3.35,2*A,6.74,.123,4.49).rotation.x=A*.352,o(S,t,-2.65,1.61,2*A,.104,1.13,1.58);for(const E of[-1,0,1])o(S,3485217,-2.72,1.61,2*A+E*.77,.068,1.19,.069);o(S,5060897,-3.6,1.42,3*A,.13,3.35,.13)}}const l=a(770,ct(770));o(l,5780766,0,.42,0,9,.68,.71).rotation.y=.12;for(let y=0;y<6;y++)o(l,5454115,y-2,.91,-.56,.17,1.87,.16).rotation.x=-.62,o(l,3956769,y-2,1.34,-1,.95,.52,.81,s);const c=au.map(y=>{const S=a(y,re(y)-2,qe(y)+.059),A=o(S,new vt({color:6717575,roughness:.07,metalness:.41}),0,0,0,1.72,.014,4.8,s);return A.rotation.x=Math.atan(qe(y+.5)-qe(y-.5)),S}),u=a(dn.d,dn.x,Je(dn.d).level);for(let y=0;y<62;y++){const S=3.51*Math.sqrt(y/62);o(u,y%2?15525589:12433577,S*Math.sin(y*2.4),.36-S*.102,S*Math.cos(y*2.4),.85,.59,.776,s)}const h=a(Gi.d,Gi.x,Je(Gi.d).level),f=o(h,1277861,0,1.53,0,.157,.237,.16,s);o(h,13128225,.087,1.539,0,.103,.136,.098,s),o(h,1003877,0,1.741,0,.14,.134,.14,s),o(h,14909992,.185,1.747,0,.183,.032,.036,s),o(h,6307113,0,.58,0,.082,1.67,.085);for(const y of[570,2210,3870,7040]){const S=a(y,re(y)+12);for(const A of[-1.1,1.1])o(S,6308391,0,.38,A,.26,.72,.19);o(S,10052920,0,.72,0,.87,.11,2.55),o(S,8409130,.42,1.01,0,.096,.55,2.55)}const d=a(5250,re(5250)+11);for(const y of[-3,0,3]){o(d,5848870,0,1.43,y,.08,2.86,.08),o(d,y?12863778:15580777,0,2.61,y,1,.59,1,new _s(1.71,1,10)),o(d,9987118,0,.84,y,.96,.084,.96,s);for(const S of[-1,1])o(d,6836275,S,.275,y,.47,.55,.46)}const _=[1770,6350].map(y=>{const S=a(y,re(y)+10),A=o(S,13529650,0,1,0,1,1,1,new _s(2.3,2.6,5)),E=o(S,3222311,-1.16,.53,0,.11,1.14,1.28);E.rotation.z=-.54;const m=new ft,v=new ft,w=new ft;S.add(m,v,w),m.position.set(-.24,0,2.68);const b=o(m,4216899,.27,.889,0,.051,.63,.696);b.rotation.z=-.17,o(m,5400137,0,.566,0,.618,.043,.683);for(const I of[-1,1]){for(const U of[-1,1])o(m,3618615,0,.318,I*.323,.039,.813,.039).rotation.z=.68*U;o(m,12422499,0,.711,I*.344,.684,.059,.069),o(m,2500903,.291,.864,I*.332,.049,.78,.041).rotation.z=-.17}v.position.set(-2,.23,2.42),o(v,3487793,0,0,0,1,1,1,new Ut(.322,.251,.35,16));for(let I=0;I<12;I++){const U=I*Math.PI/6;o(v,7431768,Math.cos(U)*.31,.016,Math.sin(U)*.31,.032,.299,.024)}for(const I of[-1,1])o(v,4408904,I*.28,.335,0,.028,.514,.039),o(v,3750457,I*.31,.626,0,.194,.043,.046);o(v,9212558,0,.649,0,1,1,1,new Ut(.288,.23,.226,22)),o(v,5199191,0,.781,0,.309,.058,.309,s),o(v,1513496,0,.864,0,.062,.046,.062,s),w.position.set(-2,.508,2.42);const R=new kt({color:16756786});for(let I=0;I<8;I++)o(w,R,.161*Math.cos(I*.785),.06*Math.sin(I),.161*Math.sin(I*.785),.094,.194,.09,s);const P=new Iu(16745522,5,5);return P.position.copy(w.position),S.add(P),{g:S,d:y,tent:A,door:E,chair:m,back:b,stove:v,flame:w,glow:P}}),M=new bu(new oi(.215,.82).rotateX(-Math.PI/2),new kt({color:3156257,transparent:!0,opacity:.47,depthWrite:!1}),160);M.count=0,M.frustumCulled=!1,i.add(M);let p=0,g=-1;const x=new Pt;return(y,S,A)=>{var E;for(const{g:m,d:v}of e)m.visible=Math.abs(S-v)<110;t.emissiveIntensity=2.7*(1-Ko(y.time)),l.visible&&(l.visible=Pa(y)),c.forEach(m=>m.visible&&(m.visible=Cn(y))),f.rotation.z=.21*Math.sin(A*2);for(const m of _)(E=m.g).visible&&(E.visible=y.camp===m.d),m.tent.visible=m.door.visible=y.flags.includes("pitched"),m.chair.visible=m.back.visible=y.flags.includes("chair"),m.stove.visible=y.flags.includes("stove"),m.glow.visible=m.flame.visible=y.flags.includes("fire"),m.flame.scale.y=.94+.193*Math.sin(A*14),m.glow.intensity=6+Math.sin(A*13);if(y.distance<g&&(M.count=p=0,g=-1),y.distance-g>.58&&y.mode==="drive"&&(g=y.distance,y.mudLevel>.04||Cn(y)||Math.abs(y.x-re(y.d))>4.6))for(const m of[-1,1]){const v=y.x+.84*m*Math.cos(y.a)-1.4*Math.sin(y.a),w=y.d-.84*m*Math.sin(y.a)-1.4*Math.cos(y.a),b=Math.abs(v-re(w));x.position.set(v,qe(w)+(b<4.6?.055:b<5.35?.024:.036),-w),x.rotation.set(Math.atan(qe(w+.5)-qe(w-.5)),-y.a,0),x.updateMatrix(),M.setMatrixAt(p,x.matrix),p=(p+1)%160,M.count=Math.min(160,M.count+1),M.instanceMatrix.needsUpdate=!0}}}class rl extends Ue{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=t.color!==void 0?new Re(t.color):new Re(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||rl.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Bi,h=new F,f=new F,d=new F,_=new Ye,M=new F(0,0,-1),p=new rt,g=new F,x=new F,y=new rt,S=new Ye,A=new ni(r,a,{samples:c,type:si}),E=new Ti({name:l.name!==void 0?l.name:"unspecified",uniforms:n0.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=A.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=S,this.material=E,this.onBeforeRender=function(m,v,w){const b=this.getReflectionCamera(w);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(w.matrixWorld),_.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(_),g.subVectors(f,d),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(f),_.extractRotation(w.matrixWorld),M.set(0,0,-1),M.applyMatrix4(_),M.add(d),x.subVectors(f,M),x.reflect(h).negate(),x.add(f),b.position.copy(g),b.up.set(0,1,0),b.up.applyMatrix4(_),b.up.reflect(h),b.lookAt(x),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),b.projectionMatrix.elements[8]*=-1,b.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(b.projectionMatrix),S.multiply(b.matrixWorldInverse),S.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(b.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const P=b.projectionMatrix;b.isOrthographicCamera?(y.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],y.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],y.z=-w.far,y.w=1):(y.x=(Math.sign(p.x)+P.elements[8])/P.elements[0],y.y=(Math.sign(p.y)+P.elements[9])/P.elements[5],y.z=-1,y.w=(1+P.elements[10])/P.elements[14]),p.multiplyScalar(2/p.dot(y)),P.elements[2]=p.x,P.elements[6]=p.y,b.isOrthographicCamera?(P.elements[10]=p.z-o,P.elements[14]=p.w-1):(P.elements[10]=p.z+1-o,P.elements[14]=p.w),n.visible=!1;const I=m.getRenderTarget(),U=m.xr.enabled,z=m.shadowMap.autoUpdate;m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(A),m.state.buffers.depth.setMask(!0),m.autoClear===!1&&m.clear(),m.render(v,b),m.xr.enabled=U,m.shadowMap.autoUpdate=z,m.setRenderTarget(I);const G=w.viewport;G!==void 0&&m.state.viewport(G),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=()=>{super.dispose(),A.dispose(),n.material.dispose()},this.getReflectionCamera=function(m){let v=this._reflectionCameras.get(m);return v===void 0&&(v=m.clone(),this._reflectionCameras.set(m,v)),v}}}rl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function p6(){const e=new Uint8Array(262144);for(let n=0;n<256*256;n++){const s=n%256*Math.PI*2/256,r=Math.floor(n/256)*Math.PI*2/256;let a=0,o=0;for(let l=1;l<=19;l++){const c=Math.round(6*Math.cos(l*7.7)),u=Math.round(10*Math.sin(l*5.19)),h=Math.sin(s*c+r*u+l*7.53+Math.sin(s*2+r*3+l));a+=c*h,o+=u*h}e[4*n]=128+Math.min(125,Math.max(-125,a*5)),e[4*n+1]=128+Math.min(125,Math.max(-125,o*4)),e[4*n+3]=255}const t=new La(e,256,256);return t.wrapS=t.wrapT=Ji,t.generateMipmaps=!0,t.minFilter=Ei,t.magFilter=qt,t.needsUpdate=!0,t}const m6=`
uniform mat4 textureMatrix;
varying vec4 reflection;
varying vec3 world;
varying vec2 edge;
void main(){
 world=(modelMatrix*vec4(position,1.)).xyz;
 reflection=textureMatrix*vec4(position,1.);
 edge=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,g6=`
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
}`;function _6(i,e,t){const n=p6(),s=Ca.map(r=>{const a=[],o=[],l=[],c=[],u=[],h=[],f=[];for(let x=0;x<=224;x++){const y=r+x-112,{near:S,far:A}=Je(y);for(let m=0;m<=1;m++){const v=m?S+1:A-1;a.push(v,y-r,0),o.push(S-v,v-A)}const E=x*2;x&&l.push(E-2,E-1,E,E,E-1,E+1);for(let m=0;m<=20;m++){const v=S-2+Math.min(12,re(y)-10.98-S+2)*m/20;c.push(v,yn(v,y)-.109+.11*Math.max(0,(m-18)/2),-y),u.push(v/3.7,y/3.7);const w=.44+.48*Math.min(1,Math.max(0,(v-S)/3));h.push(w,w*.95,w*.83);const b=x*21+m;x&&m&&f.push(b-22,b-21,b,b,b-1,b-22)}}const d=new gt;d.setAttribute("position",new He(c,3)),d.setAttribute("uv",new He(u,2)),d.setAttribute("color",new He(h,3)),d.setIndex(f),d.computeVertexNormals();const _=new Ue(d,e);_.receiveShadow=!0,i.add(_);const M=new gt;M.setAttribute("position",new He(a,3)),M.setAttribute("uv",new He(o,2)),M.setIndex(l);const p=new rl(M,{textureWidth:t?256:640,textureHeight:t?144:360,multisample:0,shader:{vertexShader:m6,fragmentShader:g6,uniforms:{color:{value:new Re},textureMatrix:{value:null},tDiffuse:{value:null},seconds:{value:0},light:{value:1},propulsion:{value:0},ripples:{value:null},deep:{value:new Re},haze:{value:new Re},glint:{value:new Re},craft:{value:[new rt,new rt,new rt]}}}});p.getRenderTarget().texture.type=xn;const g=p.material.uniforms;return g.ripples.value=n,p.rotation.x=-Math.PI/2,p.position.set(0,Je(r).level,-r),i.add(p),{origin:r,water:p,bank:_,u:g}});return(r,a,o,l,c)=>{var u;for(const{origin:h,water:f,u:d,bank:_}of s){if(f.visible=_.visible=Math.abs(r-h)<220,!f.visible)continue;const M=Ko(a),p=M<.22,g=M<.85;d.seconds.value=o,d.propulsion.value=c.mode==="boat"?Math.min(1,Math.abs(c.boatSpeed)/3):0,d.light.value=.065+M*.935,d.haze.value.copy(l),d.deep.value.set(((u=Ai.find(x=>x.d===h))==null?void 0:u.water)??(h===0?2316629:1337705)).multiplyScalar(d.light.value),d.glint.value.set(p?6455459:g?16755804:16772550);for(let x=0;x<3;x++){const{x:y,d:S,angle:A}=ga(c,h,x,o),E=x===2&&c.boatSpeed<0?-1:1;d.craft.value[x].set(y,-S,E*Math.sin(A),E*Math.cos(A))}}}}const Yr=new F;function kn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Yr.copy(e),Yr[n]=0,Yr.normalize();const c=.5*a/(a+o),u=1-Yr.angleTo(i)/l;return Math.sign(Yr[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Fs extends Rt{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new F,c=new F,u=new F(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=h.length/6,M=new F,p=.5/a;for(let g=0,x=0;g<h.length;g+=3,x+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*r,h[g+1]=u.y*Math.sign(l.y)+c.y*r,h[g+2]=u.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/_)){case 0:M.set(1,0,0),d[x+0]=kn(M,c,"z","y",r,n),d[x+1]=1-kn(M,c,"y","z",r,t);break;case 1:M.set(-1,0,0),d[x+0]=1-kn(M,c,"z","y",r,n),d[x+1]=1-kn(M,c,"y","z",r,t);break;case 2:M.set(0,1,0),d[x+0]=1-kn(M,c,"x","z",r,e),d[x+1]=kn(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),d[x+0]=1-kn(M,c,"x","z",r,e),d[x+1]=1-kn(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),d[x+0]=1-kn(M,c,"x","y",r,e),d[x+1]=1-kn(M,c,"y","x",r,t);break;case 5:M.set(0,0,-1),d[x+0]=kn(M,c,"x","y",r,e),d[x+1]=1-kn(M,c,"y","x",r,t);break}}static fromJSON(e){return new Fs(e.width,e.height,e.depth,e.segments,e.radius)}}function v6(i,e,t,n,s,r,a,o,l){i.add(e);function c(D,V,ee=0,ae=0){return new In({color:D,roughness:V,metalness:ee,clearcoat:ae,clearcoatRoughness:.13,envMap:a,envMapIntensity:1.35})}const u=c(15886616,.26,.48,1),h=c(1516843,.13,.43,.88),f=c(16772304,.32,.22,.55),d=c(12107194,.29,.86),_=c(1317147,.44,.51),M=c(3356730,.59,.18),p=c(1119254,.92),g=c(2303011,.86),x=c(7627582,.91),y=c(12339224,.76),S=new kt({color:16729138}),A=new kt({color:16773839}),E=new kt({color:16750882}),m=new Map;function v(D,V,ee,ae,me,J=0,le=0,Se=0){D.index&&(D=D.toNonIndexed()),D.rotateX(J),D.rotateY(le),D.rotateZ(Se),D.translate(ee,ae,me),m.has(V)||m.set(V,[]),m.get(V).push(D)}function w(D,V,ee,ae,me,J,le,Se=0,Ie=0,_e=0,Ge=0){v(Se?new Fs(me,J,le,Se>.06?3:1,Se):new Rt(me,J,le),D,V,ee,ae,Ie,_e,Ge)}function b(D,V,ee,ae,me,J){v(new Ut(me,me,J,48),D,V,ee,ae,Math.PI/2)}function R(D,V,ee,ae,me,J){v(new li(me,J,8,48),D,V,ee,ae)}function P(D){for(const[V,ee]of m){const ae=new Ue(Nr(ee),V);ae.castShadow=ae.receiveShadow=!0,D.add(ae),ee.forEach(me=>me.dispose())}m.clear()}h.onBeforeCompile=D=>{D.uniforms.dawn={value:o},D.uniforms.leaves={value:l},D.fragmentShader=`uniform sampler2D dawn,leaves;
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
 `)};const I=new ft;b(p,0,0,0,.46,.32);for(const D of[-1,1]){R(p,0,0,D*.133,.363,.077),R(g,0,0,D*.197,.399,.006),b(_,0,0,D*.18,.288,.05),R(d,0,0,D*.209,.269,.012),b(M,0,0,D*.21,.094,.04),b(d,0,0,D*.231,.056,.01);for(let V=0;V<40;V++){const ee=V*Math.PI/20,ae=Math.cos(ee),me=Math.sin(ee);w(g,.455*ae,.455*me,D*.094,.055,.056,.18,0,.14*D,0,ee),V%5===0&&(w(M,.16*ae,.16*me,D*.207,.18,.045,.024,0,0,0,ee),b(d,.078*ae,.078*me,D*.231,.012,.014)),V%2===0&&b(d,.249*ae,.249*me,D*.209,.007,.013)}}P(I);for(const D of[-1,1])for(const V of[-1.44,1.44]){const ee=new ft,ae=I.clone();ae.rotation.y=D*Math.PI/2,ee.add(ae),i.add(ee),ee.position.set(D*.993,.48,V),t.push(ee)}w(_,0,.56,0,1.84,.36,4.46,.09),w(u,0,1.016,0,2.08,.873,4.53,.14),w(u,0,1.407,-1.64,2.01,.17,1.23,.085),w(u,0,1.483,-1.672,1.18,.094,.947,.045);for(const D of[-1,1]){w(M,D*.85,1.496,-1.586,.212,.018,.361,.009);for(let V=0;V<8;V++)w(_,D*.85,1.509,-1.735+V*.04,.173,.014,.016)}w(_,0,1.785,.474,1.99,.873,3.464,.124),w(h,0,1.79,.5,2.003,.798,3.453,.095),w(u,0,1.794,2.183,2.036,.92,.174,.085),w(_,0,1.803,2.263,1.86,.746,.06,.025),w(h,0,1.807,2.295,1.785,.677,.031,.014,-.035);for(let D=0;D<10;D++)w(M,0,1.52+D*.06,2.324-D*.0021,1.71,.003,.003);w(_,.38,1.583,2.34,.73,.034,.034,.009,0,0,.13),b(_,.724,1.633,2.34,.055,.062),w(_,-.893,2.52,1.839,.015,.635,.015,0,0,0,.11);for(let D=0;D<5;D++)w(M,-.307,2.45+D*.064,1.695,.68,.007,.006);for(const D of[-.68,-.51,.197])w(d,D,1.434,2.275,.027,.034,.023,.008);w(f,0,2.25,.487,2.083,.151,3.68,.072),w(_,0,2.18,.5,2.084,.033,3.66,.015),w(_,0,2.165,2.335,.59,.079,.09,.027),w(S,0,2.163,2.385,.48,.037,.012);for(const D of[-1,1]){for(const me of[-1.44,1.44])v(new li(.57,.091,8,28,Math.PI),M,D*1.078,.54,me,0,D*Math.PI/2),w(_,D*1.012,.31,me+.51,.36,.45,.052,.018);w(M,D*1.041,.56,0,.166,.256,1.76,.05),w(d,D*1.051,.418,0,.23,.054,1.75,.02);for(const me of[-1.146,-.122,.997,2.11])w(u,D*.99,1.774,me,.088,.9,.111,.035);for(const me of[-.14,.95])w(_,D*1.048,1.281,me-.16,.065,.054,.24,.022),w(M,D*1.04,1.036,me,.006,.607,.014);w(_,D*1.137,1.64,-.946,.307,.202,.161,.052),w(h,D*1.15,1.64,-.859,.245,.157,.018,.008),w(_,D*1.04,1.166,0,.024,.061,4.23),w(f,D*1.045,1.22,0,.013,.018,4.21),w(M,D*1.036,.721,0,.056,.083,2.03,.019);for(const me of[-.33,.96])w(_,D*1.006,1.785,me,.041,.8,.04);w(_,D*.699,1.198,2.293,.089,.285,.066,.016),w(_,D*.871,1.014,2.248,.263,.65,.103,.045);const V=new Ue(new Fs(.19,.44,.055,2,.025),c(10817547,.17,.24,.9));V.position.set(D*.871,1.059,2.307),n.push(V),e.add(V);for(const me of[-.098,.103])w(S,D*.871,1.059+me,2.34,.149,.024,.016),w(S,D*.871,1.139+me,2.34,.149,.021,.016),w(S,D*.934,1.1+me,2.34,.021,.093,.016);w(A,D*.87,.8,2.318,.152,.045,.038),w(E,D*.87,.729,2.318,.152,.036,.038),w(_,D*.681,.541,2.357,.25,.1,.044,.017),w(S,D*.681,.546,2.383,.171,.026,.016),R(y,D*.565,.383,2.304,.059,.022),w(_,D*.799,1.182,-2.247,.459,.32,.085,.04),b(h,D*.794,1.18,-2.305,.138,.06),R(A,D*.794,1.18,-2.342,.109,.014);const ee=new l0(16769716,0,65,.46,.59,1.52);ee.position.set(D*.74,1.24,-2.4),ee.target.position.set(D*2,.12,-19),e.add(ee,ee.target),s.push(ee);const ae=new Ue(new Rt(.7,.024,.018),_);ae.position.set(D*.425,1.598,-1.272),e.add(ae),r.push(ae),w(_,D*.892,2.51,.45,.047,.049,3.08,.015);for(let me=0;me<7;me++)w(_,D*.893,2.42,me*.49-1,.039,.21,.039)}for(const D of[-2.247,2.247])w(M,0,.556,D,2.189,.259,.222,.066),w(_,0,.448,D,1.91,.104,.255,.045),w(d,0,.465,D*1.06,.931,.082,.075,.021);w(_,0,1.151,-2.261,1.149,.394,.075,.031);for(let D=0;D<6;D++)w(M,0,1.01+D*.057,-2.305,1.056,.024,.028);for(let D=0;D<=8;D++)w(_,0,2.353,-1+D*.378,1.846,.059,.086,.023);for(const D of[-1.039,1.989])for(let V=0;V<3;V++)w(_,0,2.39+V*.061,D,1.81,.036,.035,.01);w(x,-.308,2.633,.815,1.04,.543,1.758,.171);for(const D of[-.62,-.059])w(_,D,2.631,.815,.074,.569,1.786,.031),w(d,D,2.692,1.721,.101,.073,.026,.01),w(_,D,2.692,1.736,.056,.034,.01);for(const D of[.298,1.13]){w(y,.523,2.638,D,.542,.516,.752,.062),w(_,.523,2.783,D,.555,.034,.77,.012);for(let V=0;V<4;V++)w(M,.358+V*.11,2.594,D+.375,.043,.236,.028,.013)}w(M,0,2.524,-.606,1.583,.32,.688,.09);for(const D of[.522,.798])w(_,D,1.72,2.41,.037,1.625,.054,.015);for(let D=0;D<7;D++)w(_,.66,1.052+D*.241,2.411,.279,.033,.061,.014);w(_,.47,.827,2.303,.656,.214,.073,.031),w(_,0,.697,2.259,1.36,.034,.029),P(e);const U=I.clone();U.position.set(-.137,1.287,2.518),e.add(U);const z=document.createElement("canvas");z.width=z.height=128;const G=z.getContext("2d"),O=G.createRadialGradient(64,64,1,64,64,64);O.addColorStop(0,"#000"),O.addColorStop(.61,"#000d"),O.addColorStop(1,"#0000"),G.fillStyle=O,G.fillRect(0,0,128,128);const Y=new Ue(new oi(3.94,7),new kt({map:new Qo(z),transparent:!0,depthWrite:!1}));Y.rotation.x=-Math.PI/2,Y.position.y=.098,Y.name="contactShadow",e.add(Y)}const Ps=document.createElement("canvas");function x6(i,e,t,n,s,r=!1){var m;const a=innerWidth,o=innerHeight;(Ps.width!==a||Ps.height!==o)&&(Ps.width=a,Ps.height=o);const l=Ps.getContext("2d"),c=i.mode==="drive",u=c?i.x:i.px,h=c?i.d:i.pd,f=(r?1.65:1)*Math.min(a/32,o/29)*(c?[1,1.38,.7][t]:1.32),d=(c?i.a:i.pa)+n,_=Math.ceil(Math.hypot(a,o)/f)+8,M=Cn(i);function p(v,w,b,R,P){l.fillStyle=v,l.fillRect(w,b,R,P)}function g(v,w,b,R,P=R){l.fillStyle=v,l.beginPath(),l.ellipse(w,b,R,P,0,0,Math.PI*2),l.fill()}p("#6e9149",0,0,a,o),l.save(),l.translate(a/2,o*.56),l.scale(f,f),l.rotate(-d),l.translate(-u,h);const x=Math.floor(h)-_,y=x+2*_;for(const v of Ca)if(!(Math.abs(v-h)>_+110)){for(let w=-110;w<110;w++){const{near:b,far:R}=Je(w+v);p("#b89f70",R,-v-w,b-R+3,1.1),p("#478d83",R,-v-w,b-R,1.1),p("#23615e",R+2,-v-w,b-R-5,1.1)}if(v===3350)for(const w of ps)g("#1e332d99",w.x,-w.d,3.9),g("#477643",w.x,-w.d,2.7),g("#8daf4d",w.x-.5,-w.d-.6,1.8),g("#53371f",w.x,-w.d,.72);for(let w=0;w<3;w++){const b=ga(i,v,w,performance.now()/1e3);l.save(),l.translate(b.x,-b.d),l.rotate(b.angle),g("#523620",0,0,.85,3.5),p(w===2?"#3e9be5":"#c6a366",-.74,w===2?-2:-1,1.48,w===2?4:2.5),w===2&&g("#ffe2a1",0,2.62,.37),l.restore()}}function S(v,w,b,R,P=!1,I=!1){l.strokeStyle=b,l.lineWidth=R,l.setLineDash(I?[3,5]:[]),l.beginPath();for(let U=Math.max(x,Ki);U<=Math.min(y,Ct);U++)!P||Yo(U)?l.lineTo(v(U)+w,-U):l.moveTo(v(U)+w,-U);l.stroke()}S(ct,0,M?"#754c32":"#ad8556",8,!0);for(const v of[-1,1])S(ct,v,"#5a453555",.58,!0);S(re,0,"#c9a574",10.8),S(re,0,M?"#344750":"#464e4e",9.2);for(const v of[-1,1])S(re,v*4.15,"#ece2b9",.14);S(re,0,"#e9be63",.15,!1,!0);for(let v=x;v<y;v+=1){const w=Math.sin(v*235.19)*12345,b=w-Math.floor(w);for(const R of[-1,1]){const P=(R<0?ct(v):re(v))+R*(6+b*12);if(P<(((m=Je(v))==null?void 0:m.near)??-1/0)+2||e.some(U=>Math.abs(U.d-v)<6&&Math.abs(U.x-P)<9))continue;const I=.45+b*1.86;g("#1a37294f",P+.45,-v+.55,I),g(v%3?"#335f39":"#386d47",P,-v,I),g(v%3?"#53883c":"#659947",P-.23,-v-.3,I*.76),g("#92ae54",P-.42,-v-.61,I*.43)}}function A(v,w,b){l.save(),l.translate(w,-b),l.rotate(d),l.scale(1/f,1/f),l.font="bold 13px sans-serif",l.textAlign="center";const R=l.measureText(v).width+16;p("#102e2a",-R/2,-32,R,22),l.fillStyle="#fff4d5",l.fillText(v,0,-17),l.restore()}if(!c&&i.mode!=="boat"){const v=Bs(i);Math.abs(h-v.d)<_&&A("Boat",v.x,v.d)}e.forEach((v,w)=>{if(Math.abs(v.d-h)>_)return;const b=Math.sign(v.x-re(v.d));if(w>=9){if(v.d>=2500)for(let R=0;R<30;R++){const P=v.x-10-R*7%13,I=-v.d+R*11%31-15;v.d===2500&&Math.abs(I+2506)>2&&g("#faf4e0",Je(-I).near+.4,I,.35+R%4*.15),v.d===4300&&p("#4b7523",v.x-3-R%6*2,-v.d+Math.floor(R/6)*4-10,1.4,3.9),v.d===5250&&R%10===0&&g(["#d29435","#963d26","#259a82"][R/10],P-4,I,1,3),v.d===6350&&R%5===0&&p("#d5c595",P,I,.21,4)}g("#ffcf65",v.x,-v.d,.36),A(v.label.split(" · ")[0],v.x,v.d);return}if([3,7,8].includes(w))p("#744127",v.x-.38,-v.d-1.2,.76,2.4),w===8&&i.tent&&(p("#ea9536",v.x-4,-v.d-6,4,4),p("#fbd079",v.x-4,-v.d-6,2,4));else{const R=v.x+b*5;p("#422f21",R-2.55,-v.d-3.7,5.1,7.4),p("#be5837",R-2.45,-v.d-3.6,4.9,7.2),p("#e18450",R-2.45,-v.d-3.6,2.45,7.2);for(let P=0;P<10;P++)p(P%2?"#ffdb94":"#af3b28",v.x+b*1.75-.79,-v.d-3+P*.6,1.58,.6);g("#ffc066",v.x,-v.d,.46),g("#452d25",v.x,-v.d,.29)}A(v.label.split(" · ")[0],v.x,v.d)}),l.save();for(const v of _d(i,h))g(v.role==="pick"?"#dd7146":"#ffd466",v.x,-v.d,.41),g("#492c19",v.x,-v.d,.18);if(M)for(const v of au)g("#60858f",re(v)-2,-v,1.66,4.7);Pa(i)&&p("#614128",ct(770)-4.5,-770,9,.94),g("#f4edcf",dn.x,-2543,4),i.camp&&g("#ee8e35",re(i.camp)+10,-i.camp,2);for(let v=0;v<10;v++){const w=v%2?1:-1,b=w*i.riverClock*10+v*76+46,R=b+Math.round((h-b)/760)*760;if(R<Ki||R>Ct||Math.abs(R-h)>_)continue;const P=re(R)-w*2.15;if(Math.hypot(P-i.x,R-i.d)<4)continue;const I=v===7?7:v===8?1.7:4;p(xi[(v+1)%xi.length][2],P-.81,-R-I/2,1.62,I),p("#172623",P-.737,-R-w*I*.32,1.474,.44)}l.translate(i.x,-i.d),l.rotate(i.a),p("#222727",-1.12,-2.22,2.24,4.44);for(const v of[-1,1]){for(const w of[-1.81,.95])p("#151f20",v*1.06-.24,w,.48,.92);p(s?"#ff2613":"#b33927",v*.77-.19,2.08,.38,.24),p("#fff3ad",v*.75-.19,-2.3,.38,.23)}const E=ye.vehicle===1?ye.paint:xi[ye.vehicle][2];if(p(E,-1,-2.04,2,4.06),p("#233c42",-.91,-1.15,1.82,2.96),ye.vehicle?(p(ye.vehicle===2?"#272a2e":E,-.9,-.52,1.8,1.69),ye.vehicle<=2&&g("#1c1f20",0,2.15,.48,.22),ye.vehicle===6&&p("#e4dfc8",-.91,-.24,1.82,2.15)):(p("#ffe6ac",-.92,-.55,1.84,2),p("#343834",-.79,-.45,1.58,1.76),p("#8c814d",-.65,-.3,1.3,1.47),p("#363726",-.05,-.3,.1,1.47),g("#20201e",0,2,.57,.3)),l.restore(),c||(l.save(),l.translate(u,-h),l.rotate(-d),g("#18222185",.07,.17,.59,.4),g(i.flags.includes("blazer")?"#353941":"#79cbb6",0,0,.48,.23),g("#a1724b",0,0,.21),g("#181919",0,.03,.195),l.restore()),l.restore(),p("rgba(19,32,71,"+.45*(1-Ko(i.time))+")",0,0,a,o),M)for(let v=0;v<100;v++)p("#cee2ed99",v*179%a,(performance.now()*.43+v*301)%o,1,8)}function M6(i){const e=new Map,t=new Map,n=i.clone();return I0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function I0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)I0(i.children[n],e.children[n],t)}class y6 extends Pr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new T6(t)}),this.register(function(t){return new A6(t)}),this.register(function(t){return new R6(t)}),this.register(function(t){return new O6(t)}),this.register(function(t){return new B6(t)}),this.register(function(t){return new k6(t)}),this.register(function(t){return new P6(t)}),this.register(function(t){return new L6(t)}),this.register(function(t){return new I6(t)}),this.register(function(t){return new N6(t)}),this.register(function(t){return new w6(t)}),this.register(function(t){return new D6(t)}),this.register(function(t){return new C6(t)}),this.register(function(t){return new F6(t)}),this.register(function(t){return new U6(t)}),this.register(function(t){return new b6(t)}),this.register(function(t){return new Wf(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wf(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new z6(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ha.extractUrlBase(e);a=ha.resolveURL(c,this.path)}else a=ha.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new r0(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===N0){try{a[Qe.KHR_BINARY_GLTF]=new H6(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new e_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:a[h]=new E6;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[h]=new G6(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[h]=new V6;break;case Qe.KHR_MESH_QUANTIZATION:a[h]=new W6;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function S6(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Lt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class b6{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Re(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ln);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new c0(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Iu(u),c.distance=h;break;case"spot":c=new l0(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class E6{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){const s=[];e.color=new Re(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ln),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}}class w6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class T6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(r,r)}return Promise.all(s)}}class A6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class R6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class C6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class P6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ot)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class L6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class I6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(r[0],r[1],r[2],Ln),Promise.all(s)}}class N6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class D6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(r[0],r[1],r[2],Ln),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ot)),Promise.all(s)}}class U6{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class F6{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Lt(this.parser,e,this.name)!==null?In:null}extendMaterialParams(e,t){const n=Lt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class O6{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class B6{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class k6{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Wf{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class z6{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==zn.TRIANGLES&&c.mode!==zn.TRIANGLE_STRIP&&c.mode!==zn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(const _ of h){const M=new Ye,p=new F,g=new ri,x=new F(1,1,1),y=new bu(_.geometry,_.material,f);for(let A=0;A<f;A++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,A),l.SCALE&&x.fromBufferAttribute(l.SCALE,A),y.setMatrixAt(A,M.compose(p,g,x));let S=null;for(const A in l)if(A==="_COLOR_0"){const E=l[A];y.instanceColor=new Do(E.array,E.itemSize,E.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(S===null){const m=y.geometry;S=new gt,S.name=m.name;for(const v in m.attributes)S.setAttribute(v,m.attributes[v]);for(const v in m.morphAttributes)S.morphAttributes[v]=m.morphAttributes[v];m.index!==null&&S.setIndex(m.index),S.morphTargetsRelative=m.morphTargetsRelative;for(const v of m.groups)S.addGroup(v.start,v.count,v.materialIndex);m.boundingBox!==null&&(S.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(S.boundingSphere=m.boundingSphere.clone()),S.drawRange.start=m.drawRange.start,S.drawRange.count=m.drawRange.count,S.userData=Object.assign({},m.userData),y.geometry=S}const E=l[A];S.setAttribute(A,new Do(E.array,E.itemSize,E.normalized))}Pt.prototype.copy.call(y,_),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const N0="glTF",Kr=12,Xf={JSON:1313821514,BIN:5130562};class H6{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==N0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Kr,r=new DataView(e,Kr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Xf.JSON){const c=new Uint8Array(e,Kr+a,o);this.content=n.decode(c)}else if(l===Xf.BIN){const c=Kr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class G6{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Wc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Wc[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[e.attributes[u]],d=dr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const _ in d.attributes){const M=d.attributes[_],p=l[_];p!==void 0&&(M.normalized=p)}h(d)},o,c,Ln,f)})})}}class V6{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class W6{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}}class D0 extends Ar{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,_=e*c,M=_-c,p=-2*d+3*f,g=d-f,x=1-p,y=g-f+h;for(let S=0;S!==o;S++){const A=a[M+S+o],E=a[M+S+l]*u,m=a[_+S+o],v=a[_+S]*u;r[S]=x*A+y*E+p*m+g*v}return r}}const X6=new ri;class q6 extends D0{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return X6.fromArray(r).normalize().toArray(r),r}}const zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},dr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qf={9728:At,9729:qt,9984:xo,9985:Rd,9986:oc,9987:Ei},Yf={33071:Mi,33648:Ao,10497:Ji},ql={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Y6={CUBICSPLINE:void 0,LINEAR:Ma,STEP:xa},Yl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function K6(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ms})),i.DefaultMaterial}function Cs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function J6(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Z6(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $6(i){let e;const t=i.extensions&&i.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Kl(t.attributes):e=i.indices+":"+Kl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Kl(i.targets[n]);return e}function Kl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function j6(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Q6=new Ye;class e_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new S6,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new a0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new r0(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Cs(r,o,s),gi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(ha.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=ql[s.type],o=dr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Pn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=ql[s.type],c=dr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0;let M,p;if(d&&d!==h){const g=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let y=t.cache.get(x);y||(M=new c(o,g*d,s.count*d/u),y=new B1(M,d/u),t.cache.add(x,y)),p=new yu(y,l,f%d/u,_)}else o===null?M=new c(s.count*l):M=new c(o,f,s.count*l),p=new Pn(M,l,_);if(s.sparse!==void 0){const g=ql.SCALAR,x=dr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,A=new x(a[1],y,s.sparse.count*g),E=new c(a[2],S,s.sparse.count*l);o!==null&&(p=new Pn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let m=0,v=A.length;m<v;m++){const w=A[m];if(p.setX(w,E[m*l]),l>=2&&p.setY(w,E[m*l+1]),l>=3&&p.setZ(w,E[m*l+2]),l>=4&&p.setW(w,E[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=_}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=qf[f.magFilter]||qt,u.minFilter=qf[f.minFilter]||Ei,u.wrapS=Yf[f.wrapS]||Ji,u.wrapT=Yf[f.wrapT]||Ji,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==At&&u.minFilter!==qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,_){t.parse(f,d,_)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,_){let M=d;t.isImageBitmapLoader===!0&&(M=function(p){const g=new Yt(p);g.needsUpdate=!0,d(g)}),t.load(ha.resolveURL(f,r.path),M,void 0,_)})})}const h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),gi(f,a),f.userData.mimeType=a.mimeType||j6(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Tu,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Kd,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){const h=s[Qe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Ln),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ot)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=fn);const u=r.alphaMode||Yl.OPAQUE;if(u===Yl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Yl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==kt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==kt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==kt){const h=r.emissiveFactor;o.emissive=new Re().setRGB(h[0],h[1],h[2],Ln)}return r.emissiveTexture!==void 0&&a!==kt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Cs(s,h,r),h})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){const n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Kf(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=$6(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Kf(new gt,c,t),c.mode===zn.TRIANGLE_STRIP?f=f.then(d=>zf(d,Ud)):c.mode===zn.TRIANGLE_FAN&&(f=f.then(d=>zf(d,Bc))),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?K6(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,_=u.length;d<_;d++){const M=u[d],p=a[d];let g;const x=c[d];if(p.mode===zn.TRIANGLES||p.mode===zn.TRIANGLE_STRIP||p.mode===zn.TRIANGLE_FAN||p.mode===void 0){const y=r.isSkinnedMesh===!0,S=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");y&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&S?new W1(M,x):new Ue(M,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===zn.LINES)g=new K1(M,x);else if(p.mode===zn.LINE_STRIP)g=new wu(M,x);else if(p.mode===zn.LINE_LOOP)g=new J1(M,x);else if(p.mode===zn.POINTS)g=new Jd(M,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Z6(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),gi(g,r),p.extensions&&Cs(s,g,p),t.assignFinalMaterial(g),h.push(g)}for(let d=0,_=h.length;d<_;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Cs(s,h[0],r),h[0];const f=new ft;r.extensions&&Cs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,_=h.length;d<_;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(Hd.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Nu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const f=new Ye;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Su(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],_=s.samplers[d.sampler],M=d.target,p=M.node,g=s.parameters!==void 0?s.parameters[_.input]:_.input,x=s.parameters!==void 0?s.parameters[_.output]:_.output;M.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(_),u.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],_=h[2],M=h[3],p=h[4],g=[];for(let y=0,S=f.length;y<S;y++){const A=f[y],E=d[y],m=_[y],v=M[y],w=p[y];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const b=n._createAnimationTracks(A,E,m,v,w);if(b)for(let R=0;R<b.length;R++)g.push(b[R])}const x=new Am(r,void 0,g);return gi(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Q6)});for(let d=0,_=h.length;d<_;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){const d=u.userData.pivot,_=h[0];u.pivot=new F().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],_.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Yd:c.length>1?u=new ft:c.length===1?u=c[0]:u=new Pt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),gi(u,r),r.extensions&&Cs(n,u,r),r.matrix!==void 0){const h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new ft;n.name&&(r.name=s.createUniqueName(n.name)),gi(r,n),n.extensions&&Cs(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const f=l[u];f.parent!==null?r.add(M6(f)):r.add(f)}const c=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof ii||f instanceof Yt)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}ss[r.path]===ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(ss[r.path]){case ss.weights:u=Ea;break;case ss.rotation:u=wa;break;case ss.translation:case ss.scale:u=Oo;break;default:switch(n.itemSize){case 1:u=Ea;break;case 2:case 3:default:u=Oo;break}break}const h=s.interpolation!==void 0?Y6[s.interpolation]:Ma,f=this._getArrayFromAccessor(n);for(let d=0,_=l.length;d<_;d++){const M=new u(l[d]+"."+ss[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Xc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof wa?q6:D0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function t_(i,e,t){const n=e.attributes,s=new ai;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){const u=Xc(dr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new F,l=new F;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){const M=Xc(dr[f.componentType]);l.multiplyScalar(M)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Ci;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Kf(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Wc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return nt.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),gi(i,e),t_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?J6(i,e.targets,t):i})}function al(){const i=new ft,e=new ft,t=[],n=[];return i.add(e),{root:i,body:e,wheels:t,brakes:n}}function Gu(i,e,t,n){const s=new ft;return s.position.set(e,t,n),s.userData.radius=t,i.wheels.push(s),i.root.add(s),s}function ol(i,e){const t=(d,_=.35,M=.32)=>new vt({color:d,envMap:e,metalness:_,roughness:M}),n=t(1119770,.25,.5),s=t(14476261,.87,.19),r=t(1517619,.56,.13),a=new kt({color:16774607}),o=new Map;function l(d,_,M,p,g){o.has(d)||o.set(d,[]),o.get(d).push((_.index?_.toNonIndexed():_).translate(M,p,g))}function c(d,_,M,p,g,x,y,S=0){l(d,new Fs(g,x,y,1,.035).rotateX(S),_,M,p)}function u(d,_,M,p,g,x){l(d,new li(g,x,6,48),_,M,p)}function h(d,_,M,p,g){const x=new Ue(new Fs(p,g,.028,2,.012),t(11276561,.22,.18));x.position.set(d,_,M),i.brakes.push(x),i.body.add(x)}function f(){for(const[d,_]of o){const M=new Ue(Nr(_),d);i.body.add(M)}return i.root.traverse(d=>{d instanceof Ue&&(d.castShadow=d.receiveShadow=!0)}),i}return{add:l,box:c,ring:u,finish:t,black:n,chrome:s,glass:r,white:a,brake:h,bake:f}}function qc(i,e,t,n,s){const r=new vt({color:1448218,roughness:.86}),a=new vt({color:12306644,envMap:e,metalness:.86,roughness:.21}),o=new vt({color:2369579,envMap:e,metalness:.66}),l=new ft,c=(h,f,d,_)=>{const M=new Ue(new Ut(f,f,d,40),h);M.rotation.z=Math.PI/2,M.position.x=_,l.add(M)};c(r,s,.287,0),c(o,s*.71,.295,0);const u=[];for(const h of[-1,1]){c(a,s*.137,.028,h*.16);const f=new Ue(new li(s*.662,.014,6,42).rotateY(Math.PI/2),a);f.position.x=.15*h,l.add(f);for(let d=0;d<10;d++)for(const _ of[-1,1])u.push(new Rt(.018,s*.56,.013).rotateX(_*.141).translate(h*.157,s*.36,0).rotateX(d*Math.PI/5))}l.add(new Ue(Nr(u),a));for(const h of[-t,t])for(const f of[-n,n])Gu(i,h,s,f).add(l.clone())}function n_(i){const e=al(),{box:t,ring:n,black:s,white:r,chrome:a,glass:o,brake:l,bake:c,add:u}=ol(e,i),h=new In({color:4213070,envMap:i,metalness:.65,roughness:.22,clearcoat:1,clearcoatRoughness:.15});h.name="graphite",t(s,0,.51,0,1.61,.28,4.32),t(h,0,.953,.039,1.783,.727,4.356),t(h,0,1.307,-1.502,1.687,.13,1.402),t(h,0,1.366,-1.46,1.212,.06,1.27),t(h,0,1.997,.776,1.827,.124,2.87),t(s,0,1.926,.76,1.836,.045,2.883),t(o,0,1.626,-.766,1.716,.643,.087,-.425),t(o,0,1.624,2.154,1.715,.626,.089),t(h,0,1.226,2.194,1.797,.09,.103),t(s,0,.567,2.224,1.93,.206,.138),t(s,0,.578,-2.2,1.902,.22,.186),t(s,0,.797,-2.17,1.874,.239,.13);for(const p of[-1,1]){t(h,p*.865,1.644,-.754,.095,.685,.108,-.425),t(h,p*.856,1.616,2.146,.103,.704,.132),t(h,p*.827,1.263,-1.475,.203,.156,1.32),t(r,p*.802,1.38,-1.946,.121,.065,.222),t(s,p*.897,1.009,.038,.052,.079,4.327),t(a,p*.926,1.016,.038,.012,.013,4.32),t(s,p*.91,.593,.012,.068,.11,1.99),t(s,p*.952,1.364,-.724,.252,.068,.083),t(h,p*1.025,1.45,-.711,.218,.162,.105),t(a,p*1.025,1.454,-.655,.186,.134,.017);for(let g=0;g<3;g++){const x=-.319+g*.975;if(t(o,p*.867,1.592,x,.041,.633,.991),t(h,p*.875,1.619,x+.463,.065,.641,.073),t(s,p*.896,.918,x+.462,.015,.694,.017),g<2){t(s,p*.916,1.18,x+.284,.079,.063,.202);for(const y of[.717,1.156])t(h,p*.926,y,x-.458,.053,.065,.103)}}for(const g of[-1.46,1.46]){t(h,p*.902,.983,g,.229,.166,1.09);for(const x of[-1,1])t(h,p*.915,.777,g+.527*x,.214,.134,.49,1.29*x)}}for(const[p,g,x,y]of[[.414,.344,2.396,a],[.398,.052,2.583,h],[.342,.018,2.614,s]])u(y,new Ut(p,p,g,60).rotateX(Math.PI/2),0,1.21,x);qc(e,i,.871,1.46,.445);const f=new ft;f.name="rack",e.body.add(f);for(let p=0;p<7;p++){const g=new Ue(new Rt(1.67,.055,.072),s);g.position.set(0,2.117,-.38+p*.371),f.add(g)}for(const p of[-1,1]){const g=new Ue(new Rt(.075,.105,2.38),a);g.position.set(p*.79,2.158,.725),f.add(g)}const d=new Ue(new Fs(1.39,.334,1.68,3,.134),s);d.position.set(0,2.333,.774),d.name="carrier",f.add(d),f.visible=!1;function _(p,g,x,y,S,A,E=!1){const m=document.createElement("canvas");m.width=512,m.height=112;const v=m.getContext("2d");E&&(v.fillStyle="#10191c",v.fillRect(0,0,512,112)),v.textAlign="center",v.font="italic bold 86px sans-serif",v.fillStyle="#f0f2ea",v.fillText(p,256,86,470);const w=new Qo(m);w.colorSpace=Ot;const b=new Ue(new oi(S,A),new kt({map:w,alphaTest:.42}));b.position.set(g,x,y),y<0&&(b.rotation.y=Math.PI),e.body.add(b)}_("G 63",.583,1.232,2.282,.233,.048),_("AMG",-.583,1.232,2.282,.24,.047),_("SYL  0063",0,.592,2.303,.461,.119,!0),_("SYL  0063",0,.772,-2.364,.461,.119,!0),t(s,0,1.009,-2.257,1.047,.412,.189);for(let p=-6;p<=6;p++)t(a,p*.077,1.01,-2.363,.019,.346,.02);for(const[p,g,x]of[[-2.401,1.01,.131],[2.65,1.21,.123]]){const y=new Ue(new Ut(x,x,.043,40),s);y.rotation.x=Math.PI/2,y.position.set(0,g,p-Math.sign(p)*.027),e.body.add(y),n(a,0,g,p,x,.011);for(let S=0;S<3;S++){const A=S*2*Math.PI/3,E=new Ue(new _s(x*.13,x,5),a);E.position.set(-Math.sin(A)*x/2,g+Math.cos(A)*x/2,p),E.rotation.z=A,e.body.add(E)}}const M=new Ue(new li(.35,.012,8,56),a);M.rotation.x=-.086,M.position.set(0,1.21,2.599),e.body.add(M);for(const p of[-1,1]){t(s,p*.686,1.006,-2.225,.341,.338,.189),n(a,p*.686,1.006,-2.323,.143,.009),n(r,p*.686,1.006,-2.335,.12,.012),t(r,p*.686,1.006,-2.332,.178,.022,.016),t(s,p*.6,.69,-2.27,.354,.127,.068),t(a,p*.6,.69,-2.308,.324,.015,.019),t(s,p*.741,.565,2.345,.301,.122,.035),l(p*.741,.572,2.369,.261,.056),t(a,p*.939,.427,0,.144,.046,1.98);for(const g of[.64,.805]){const x=new Ue(new Ut(.063,.063,.22,22,1,!0),a);x.rotation.z=Math.PI/2,x.position.set(p*.91,.322,g),e.body.add(x),t(s,p*.962,.322,g,.018,.103,.103)}}return l(0,1.97,2.132,.39,.032),c()}function i_(i){const e=al(),{add:t,box:n,ring:s,black:r,chrome:a,glass:o,white:l,brake:c,bake:u,finish:h}=ol(e,i),f=h(14889497,.46,.21),d=h(1579804,.03,.82),_=h(2435372,.16,.64);n(r,0,.57,0,1.65,.4,4.34),n(f,0,.951,.55,1.81,.71,3.29),n(f,0,1.06,-1.58,1.43,.55,1.1),n(f,0,1.302,-1.57,1.49,.11,1.13),n(_,0,1.581,.79,1.8,.66,2.83),n(_,0,1.942,.74,1.87,.12,2.98),n(o,0,1.61,-.886,1.67,.626,.079,-.49),n(o,0,1.596,2.216,1.65,.53,.048),n(f,0,1.047,-2.15,1.67,.612,.12);for(let x=-3;x<=3;x++)n(r,x*.143,1.05,-2.217,.093,.456,.046);for(const x of[-1,1]){t(r,new Ut(.207,.207,.09,32).rotateX(Math.PI/2),x*.637,1.09,-2.22),s(l,x*.637,1.09,-2.276,.152,.021),n(f,x*.861,1.59,-.878,.09,.71,.107,-.49),n(r,x*1.002,1.439,-.91,.212,.219,.141),n(r,x*.936,.505,.08,.226,.103,2.26),n(r,x*.747,1.038,2.225,.257,.31,.113),c(x*.747,1.038,2.29,.202,.265);for(let y=0;y<3;y++){const S=y*.906-.126;if(n(o,x*.904,1.59,S,.033,.531,.832),y!==2){n(r,x*.91,.965,S-.441,.014,.656,.016),n(r,x*.923,1.199,S+.245,.044,.053,.207);for(const A of[.76,1.105])n(f,x*.929,A,S-.44,.053,.079,.117)}}for(const y of[-1.49,1.49]){n(r,x*.927,.994,y,.383,.155,.888);for(const S of[-1,1])n(r,x*.927,.814,y+S*.516,.38,.134,.459,S*.99)}n(r,0,.61,x*2.231,2.07,.263,.214),s(a,x*.735,.606,-2.344,.074,.015),n(a,x*.868,1.008,-1.49,.307,.051,.91),n(l,x*.747,1.038,2.311,.129,.047,.017);for(let y=0;y<4;y++)n(r,x*.728,1.167,-1.283-y*.058,.026,.11,.031)}const M=new Map;function p(x,y){M.has(x)||M.set(x,[]),M.get(x).push(y.index?y.toNonIndexed():y)}p(d,new Ut(.441,.441,.307,48).rotateX(Math.PI/2));for(let x=0;x<36;x++)p(_,new Rt(.057,.045,.326).translate(0,.441,0).rotateZ(x*Math.PI/18));for(const x of[-1,1]){p(a,new Ut(.065,.065,.021,16).rotateX(Math.PI/2).translate(0,0,x*.19)),p(a,new li(.274,.019,7,36).translate(0,0,x*.153));for(let y=0;y<5;y++)p(r,new Rt(.089,.265,.034).translate(0,.13,.164*x).rotateZ(y*2*Math.PI/5))}const g=new ft;for(const[x,y]of M)g.add(new Ue(Nr(y),x));for(const x of[-.928,.928])for(const y of[-1.49,1.49]){const S=g.clone();S.rotation.y=Math.PI/2,Gu(e,x,.464,y).add(S)}return g.position.set(0,1.19,2.408),e.body.add(g),u()}function er(i,e){const t=al(),{box:n,black:s,glass:r,white:a,finish:o,chrome:l,brake:c,bake:u}=ol(t,e),h=i==="bus",f=i==="bike",d=i==="cng",_=i==="classic",M=o(h?15243560:d?556360:_?7453107:10890530);if(f){qc(t,e,0,.69,.307),t.wheels.splice(2).forEach(p=>t.root.remove(p)),n(s,0,.52,0,.251,.317,1.479),n(M,0,.764,-.18,.438,.317,.612),n(s,0,.743,.359,.321,.19,.68),n(a,0,.9,-.72,.194,.173,.097),n(s,0,.949,-.638,.811,.044,.058),n(o(1724486),0,1.142,.144,.468,.657,.348,-.19),n(s,0,1.635,.058,.314,.36,.348);for(const p of[-1,1])n(s,p*.19,.587,.041,.143,.679,.187),n(M,p*.203,1.144,-.229,.139,.131,.759,-.51);c(0,.706,.739,.162,.062)}else{const p=h?2.227:d?1.36:1.818,g=h?7.58:d?2.845:4.5,x=h?3.156:d?1.907:1.465;if(qc(t,e,p/2-.144,g*.31,h?.46:d?.26:.337),d){t.root.remove(t.wheels.splice(2,1)[0]),t.wheels[0].position.x=0;for(let S=0;S<5;S++)n(s,0,.684+S*.059,g/2+.012,.584,.024,.027);for(const S of[-1,1])n(s,S*.63,.889,0,.15,.682,1.294),n(l,S*.697,.873,0,.039,.049,1.399),n(s,S*.754,1.26,-1.307,.149,.242,.06)}n(M,0,x*.397,0,p,x*.424,g);const y=_?2.424:g-.114;if(n(r,0,x*.747,.091,p-.093,x*.347,y),n(d?s:M,0,x*.943,.091,p,.128,y),_)for(const S of[-1,1])n(r,0,1.113,.091+S*1.39,1.643,.721,.083,S*.688);for(const S of[-1,1]){n(l,0,x*.281,S*g/2,p,.132,.116);for(let A=0;A<=(h?8:2);A++)n(M,S*(p/2-.041),x*.751,.091+y*(A/(h?8:2)-.5),.094,x*.366,.062);if(n(a,S*p*.35,x*.442,-g/2-.017,p*.161,.123,.049),c(S*p*.354,x*.444,g/2+.026,p*.176,.102),h)for(const A of[0,1,2])n(A===1?M:o(1336426),S*p*.5,1.06+A*.098,0,.014,.119,g-.017)}}return u()}async function Jl(i,e){const t=al(),{scene:n}=await new y6().loadAsync(i);n.rotation.y=Math.PI,n.position.z=-new ai().setFromObject(n,!0).getCenter(new F).z,t.body.add(n),n.updateMatrixWorld(!0);const s=[];n.traverse(r=>{if(/wheel_[fr]/i.test(r.name)&&s.push(r),!(r instanceof Ue))return;r.castShadow=r.receiveShadow=!0;const a=r.material;/Lamp_Red|LED_Red/.test(a.name)&&(r.material=a.clone(),r.material.emissiveIntensity=1,t.brakes.push(r)),/paint|glass|body|window/i.test(a.name)&&(a.envMap=e,a.envMapIntensity=.82,/glass|window/i.test(a.name)&&(a.color.set(2109497),a.opacity=.9,a.roughness=.15))});for(const r of s){const a=new ai().setFromObject(r,!0).getCenter(new F);Gu(t,a.x,a.y,a.z).attach(r)}if(!t.brakes.length){const{brake:r}=ol(t,e);for(const a of[-1,1])r(.55*a,.711,2.277,.243,.062),t.brakes.at(-1).rotation.y=.17*a}return t}async function s_(i,e,t,n){const s=await Promise.all([e,n_(n),i_(n),Jl("./sport-sedan.glb",n),Jl("./executive-sedan.glb",n),er("classic",n),Jl("./kei-truck-with-canopy.glb",n),er("cng",n),er("bus",n),er("bike",n)]),r=e.body.getObjectByName("contactShadow");for(const h of s.slice(1))h.body.add(r.clone()),i.add(h.root),h.root.visible=!1;for(const h of t)e.root.add(h,h.target);const a=[...s.slice(1),er("cng",n)].slice(0,10).map(({root:h,wheels:f,brakes:d},_)=>{const M=h.clone();i.add(M);const p=f.map(R=>M.children[h.children.indexOf(R)]),g=d.map(R=>R.material);M.traverse(R=>{R instanceof Ue&&g.includes(R.material)&&(R.material=R.material.clone(),R.material.emissive.set(9766912))});const x=new ft,y=_===7,S=_===8,A=[4213070,12925220,7501696,2114152,8111554,5538988,556360,15243560,3743005,556360][_],E=y?3.13:S?1.49:_<2?1.99:1.54,m=y?2.23:S?.51:1.72,v=y?7.58:S?1.66:_===6||_===9?2.85:4.48,w=new Ue(Nr([new Rt(m,E*.52,v).translate(0,E*.39,0),new Rt(m*.95,E*.41,v*(y?.94:.72)).translate(0,E*.78,0)]),new mm({color:A}));x.add(w);const b=new G1;return b.addLevel(M,0),b.addLevel(x,74),i.add(b),{other:b,tires:p}}),o=er("classic",n);i.add(o.root);const l=s[1],c=[];l.body.traverse(h=>{h instanceof Ue&&h.material.name==="graphite"&&(h.material=h.material.clone(),c.push(h.material))});const u=l.wheels.map(h=>{const f=new Ue(new li(.283,.024,6,40),new vt({color:12948306,metalness:.76,roughness:.24,envMap:n}));return f.rotation.y=Math.PI/2,f.position.x=Math.sign(h.position.x)*.174,h.add(f),f});return(h,f,d,_,M,p={paint:"#40494e",gold:!1,rack:!1,carrier:!1})=>{if(h===1){for(const y of c)y.color.set(p.paint).lerp(new Re(6705465),f.mudLevel*.42);for(const y of u)y.visible=p.gold;l.body.getObjectByName("rack").visible=p.rack||p.carrier,l.body.getObjectByName("carrier").visible=p.carrier}const g=f.job===3?713:2430;o.root.visible=(f.job===3||f.job===4)&&Math.abs(d-g)<100,o.root.visible&&(o.root.position.set((f.job===3?ct:re)(g)+5.3,qe(g)+(f.stage?.21:f.job===3?-.16:.03),-g),o.root.rotation.z=f.stage?.105:-.047,o.wheels[0].scale.y=f.job===4?.58:1);const x=s[h]||e;for(const y of s)y.root.visible=y===x;for(const y of t)y.parent!==x.root&&x.root.add(y,y.target);return a.forEach(({other:y,tires:S},A)=>{const E=A%2?1:-1,m=E*_*10+A*76+46,v=m+Math.round((d-m)/760)*760;if(y.visible=v>-16&&v<Ct&&Math.abs(d-v)<(M?85:165),!y.visible)return;const w=-E*2.15;let b=w;for(const[R,P]of[[f.x,f.d],...f.mode==="walk"?[[f.px,f.pd]]:[]]){const I=R-re(P)-w;if(Math.abs(I)<2.55){const U=Xt((28-Math.abs(v-P))/21,0,1);b+=(I>0?-1:1)*(2.55-Math.abs(I))*U*U*(3-2*U)}}y.position.set(re(v)+b,qe(v)+.06,-v),y.rotation.set(E*Math.atan(qe(v+.5)-qe(v-.5)),(E<0?Math.PI:0)-Math.atan(re(v+.5)-re(v-.5)),0,"YXZ");for(const R of S)R.rotation.x=-_*10/R.userData.radius}),x}}let U0,F0,tr=0,O0,B0;const r_=new j5;let Jf="",k0,Yc,Bt,Ta=!1;const An=[["Pial · Guesthouse",-7,2],["Nazma Parvin · Fuel & supplies",7,8],["Anila · Tea house",-7,389],["Viewpoint bench",-9,398],["Najmush Sakib · Post runner",7,395],["Rana Shanto · Jaintapur Bazar",-7,1120],["Afran Sheikh Sujan · Workshop",7,1126],["Jaflong bench",-9,1470],["Bichanakandi Camp",-7,1770]].map(([i,e,t])=>({label:String(i),x:re(+t)+Number(e),d:+t}));An.push(...ku);const Vu=[],Jr=new un(33,2,.08,290),St=new N1,Dt=new un(61,1,.06,570),wn=new c0(16769184,2.25),wo=new Dm(16774883,8491117,1.45),da=new Mu(13098964,.008),Zl=new ft,go=new ft,pi=new ft,Zf=[],$f=[],Kc=[],z0=[];let cn,Ho,pa,Jc="",jf=4221;const _n=()=>(jf=jf*16807%2147483647)/2147483647,$n=7750952,H0=1976360,Zc=16770222,a_=13912867,o_=15296544,Oi=new Rt,To=new Au(1);new Ut(1,1,1,12);const l_=new _s(1,1,8),$l=new Map;function Go(i,e,t,n,s,r,a,o,l){$l.has(t)||$l.set(t,new vt({color:t,roughness:.8}));const c=new Ue(e,$l.get(t));return c.position.set(n,s,r),c.scale.set(a,o,l),i.add(c),c.castShadow=c.receiveShadow=!0,c}function Ft(i,e,t,n,s,r,a,o){return Go(i,Oi,e,t,n,s,r,a,o)}function rr(i,e,t,n,s,r,a,o="#194339"){const l=document.createElement("canvas");l.width=512,l.height=128;const c=l.getContext("2d");c.fillStyle=o,c.fillRect(0,0,512,128),c.strokeStyle=c.fillStyle="#fff1c6",c.lineWidth=5,c.strokeRect(6,6,500,116),c.textAlign="center",c.font="bold 52px sans-serif",c.fillText(e,256,83,477);const u=new Qo(l);u.colorSpace=Ot;const h=new Ue(new oi(r,a),new kt({map:u,side:fn}));return h.position.set(t,n,s),i.add(h),h}let G0;async function c_(){St.add(Zl),v6(Zl,go,Zf,$f,Kc,z0,Bt.env,Yc,Bt.canopy.map),rr(go,"MM   042",.47,.827,2.344,.59,.158,"#c98017"),rr(go,"T A M A R",-.087,2.021,2.32,.67,.113,"#142124"),G0=await s_(St,{root:Zl,body:go,wheels:Zf,brakes:$f},Kc,Bt.env)}function nr(i,e,t,n,s,r,a,o=!1){const l=[],c=[],u=[],h=[],f=a===5264469,d=a===15392185,_=o?Ca.some(g=>g>=i-122&&g<=e+122)?320:70:f?20:1;for(let g=i;g<=e;g+=2)for(let x=0;x<=_;x++){const y=t(g)+n+(s-n)*x/_;c.push(y,(o?yn(y,g):qe(g))+r,-g);const S=n+(s-n)*x/_,A=o?6:f||d?4.6:3.4;l.push(S/A,g/A);const E=Math.pow(Math.sin(S*1.37),6),m=new Re(o||f?16777215:d?16774351:a===7488813?9136471:13680550);if(m.multiplyScalar(f?.89-.18*E+.045*Math.sin(g*.68)+.056*_n():o?.7+_n()*.48:.91+_n()*.09),h.push(m.r,m.g,m.b),g===i||!x)continue;const v=c.length/3-1;u.push(v-_-2,v-_-1,v,v,v-1,v-_-2)}const M=new gt;M.setAttribute("position",new He(c,3)),M.setAttribute("color",new He(h,3)),M.setAttribute("uv",new He(l,2)),M.setIndex(u),M.computeVertexNormals();const p=new Ue(M,o?Bt.grass:f?Bt.asphalt:d?Bt.stripe:t===ct?Bt.earth:Bt.verge);St.add(p),p.receiveShadow=!0,Vu.push({start:i,end:e,parts:[p]})}function u_(){for(let e=-200;e<Ct+200;e+=200){if(nr(e,e+200,()=>45,-210,210,-.15,7574594,!0),e>Ct)continue;const t=Math.max(Ki-4,e),n=Math.min(Ct+4,e+200);nr(t,n,re,-5.35,5.35,.01,12098675),nr(t,n,re,-4.6,4.6,.04,5264469);for(const s of[-4.2,4.2])nr(t,n,re,s,s+.1,.06,15392185)}for(const[e,t,n]of[[510,660,9598555],[660,896,7488813],[896,1020,9598555],...Ra.slice(1).map(([s,r])=>[s,r,9598555])])nr(e,t,ct,-4,4,.025,n);for(const e of Mt.filter(t=>t!==660))nr(e-14,e+18,re,-11,11,0,12821369);F0=_6(St,Bt.verge,ye.quality==="Low");for(let e=-100;e<Ct+100;e+=100){let t=function(a,o,l,c,u,h,f,d,_=0,M=0){if(!s.has(a)){const g=new bu(a,a===To?Bt.stone:new vt,e>=3600&&e<4e3?650:350);g.count=0,g.castShadow=g.receiveShadow=!0,St.add(g),s.set(a,g)}const p=s.get(a);r.position.set(l,c,-u),r.scale.set(h,f,d),r.rotation.set(0,_,M),r.updateMatrix(),p.setMatrixAt(p.count,r.matrix),p.setColorAt(p.count++,new Re(o))};const n=St.children.length,s=new Map,r=new Pt;if(n6(St,e,Bt,_n),e>=3600&&e<4e3)for(let a=e;a<e+100;a+=2)for(let o=0;o<4;o++){const l=re(a)-12-o*8;t(Oi,[11843145,9940791,13415244,9282617][(o+Math.floor(a/36))%4],l,qe(a)-.09,a,8.2,.65,2.05),t(Oi,7365159,l+3.91,qe(a),a,.31,.74,2.12)}for(let a=e;a<e+100;a+=4){if(!(a>16&&a<87||a>245&&a<366||a>1380&&a<1450))continue;const o=re(a)-5.74,l=qe(a);t(Oi,6244665,o,l+.49,a,.122,1.13,.13);const c=re(a+4)-re(a),u=qe(a+4)-l;for(const h of[.45,.89])t(Oi,9005131,o+c*.5,l+u*.5+h,a+2,.082,.139,Math.hypot(c,4)+.1,-Math.atan2(c,4))}for(let a=e;a<e+100;a+=2){const o=re(a),l=qe(a),c=Math.atan(re(a+1)-o);a>=Ki&&a<=Ct&&a%10===0&&t(Oi,16767875,o,l+.075,a,.13,.02,3,-c);for(const u of[-1,1])if(a%14===0&&(!Yo(a)||u===1)&&Mt.every(h=>Math.abs(a-h)>18)&&(t(Oi,Zc,o+u*5.2,l+.4,a,.17,1,.17),t(Oi,H0,o+u*5.2,l+.72,a,.18,.22,.18)),a>535&&a<1e3&&Math.abs(o-ct(a))>10&&(t(Oi,5847849,ct(a)+u*1,l+.047,a,.58,.02,2.2,ct(a)-ct(a+1)),_n()<.22&&t(To,10458496,ct(a)+u*3,l,a,.38,.29,.52)),_n()<.61&&Mt.every(h=>Math.abs(h-a)>15)){const h=o+u*(6.2+_n()*4);t(To,16777215,h,l-.21,a,.6+_n(),.32+_n()*.66,.69+_n(),_n()*3)}}Vu.push({start:e,end:e+100,parts:St.children.slice(n)})}const i=new Tr(1,22,15);for(let e=0;e<(Ct+200)/33;e++){const t=(e%2?1:-1)*(125+_n()*75);e*33>6100&&t<0||Go(St,i,3763810,Math.sign(t)*(Math.abs(t)+50),-58,-e*33,75,80+_n()*28,112)}}function h_(){for(const[i,{x:e,d:t,label:n}]of An.slice(0,9).entries()){const s=qe(t),r=Math.sign(e-re(t)),a=new ft;if(a.position.set(e,s,-t),St.add(a),i===3||i===7||i===8){for(const o of[-.9,.9])Ft(a,$n,0,.24,o,.47,.55,.14);for(const o of[-.24,0,.24])Ft(a,10774578,o,.57,0,.21,.1,2.38);if(Ft(a,$n,.32,.92,0,.08,.48,2.38),vn.push([e,t,.38,1.2]),i===8){St.add(pi),pi.position.set(e-2,s,-t-4);for(const l of[-.24,.24])Ft(pi,$n,2.6,.25,l,.62,.54,.08);Ft(pi,10705705,2.6,.55,0,.72,.11,.7),Ft(pi,10705705,2.9,.89,0,.11,.72,.7),Go(pi,l_,16750133,0,1,0,2.3,2.3,2.3),Ft(pi,H0,0,.54,1.42,.83,1,.28);const o=new Iu(16750390,12,7);o.position.set(1,1,2),pi.add(o),Ft(pi,16764534,1,.53,2,.3,.6,.3)}}else{const o=[14653786,10832940,6395787,0,10768946,15316834,6855064][i],l=Ft(a,o,r*5,1.63,0,4,3.7,7);l.material=new vt({map:Bt.planks,color:16766631});for(const c of[-1,1]){Ft(a,$n,r*5,1.8,c*3.52,3.98,.19,.09),Ft(a,$n,r*5,.35,c*3.52,3.98,.19,.09);for(const u of[-1,1])Ft(a,$n,r*5+u*1.9,1.65,c*3.52,.14,3.42,.13)}vn.push([e+r*5,t,2,3.5]);for(const c of[-1,1]){Ft(a,3231050,r*2.97,1.74,c*2,.12,1.5,1.56);for(const h of[-.7,0,.7])Ft(a,Zc,r*2.89,1.74,2*c+h,.1,1.6,.07);Ft(a,$n,r*1.6,1.6,c*3,.16,3.7,.16);const u=Ft(a,i%2?10700071:3429201,r*4,3.82,c*2,6.5,.18,4.65);u.material=u.material.clone(),u.material.map=Bt.iron,u.material.metalness=.3,u.rotation.x=c*.34}Ft(a,$n,r*2.91,1.14,0,.2,2.45,1.35),Ft(a,$n,r*1.24,.49,0,.8,.92,4),vn.push([e+r*1.24,t,.42,2]);for(let c=0;c<11;c++)Ft(a,c%2?Zc:a_,r*.88,2.94,c*.58-2.9,1.64,.13,.59).rotation.z=r*.24;rr(a,n.split(" · ")[1],r*.91,2.38,0,4,.92).rotation.y=-r*Math.PI/2;for(let c=0;c<15;c++)Go(a,To,c%3?o_:9546296,r*1.22,1,c*.25-1.7,.145,.16,.15);vn.push([e,t,.34,.32])}rr(a,n.split(" · ")[0],0,2.11,.6,n.split(" · ")[0].length>9?2.1:1.15,.29,"#133b32")}for(const[i,e]of Mt.entries()){const t=re(e-21)+5.8;Ft(St,$n,t,qe(e-21)+1,21-e,.13,2.7,.13),rr(St,ti[i],t,qe(e-21)+2.27,21-e,4,.89)}rr(St,"↖ RIDGE  •  MUD     |     PAVED ↗",re(526)+.5,qe(526)+4,-526,9,1.4);for(const i of[-1,1])Ft(St,$n,re(526)+i*5,qe(526)+2,-526,.17,4.8,.17)}const Qf=new F,jl=new F;async function f_(){if(cn||Ta)return Hf();const i=document.createElement("canvas"),e=location.search.includes("lite")?null:i.getContext("webgl2",{antialias:ye.quality!=="Low",preserveDrawingBuffer:!0}),t=e==null?void 0:e.getExtension("WEBGL_debug_renderer_info"),n=t&&/swiftshader|llvmpipe/i.test(e==null?void 0:e.getParameter(t.UNMASKED_RENDERER_WEBGL));if(!e||n&&!location.search.includes("3d")){Ta=!0,document.querySelector("#world").replaceChildren(Ps),An.slice(0,9).forEach(({x:r,d:a},o)=>{const l=Math.sign(r-re(a));[3,7,8].includes(o)?vn.push([r,a,.38,1.2]):vn.push([r+l*5,a,2,3.5],[r+l*1.24,a,.42,2],[r,a,.34,.32])});return}cn=new q5({canvas:i,context:e,antialias:ye.quality!=="Low",preserveDrawingBuffer:!0}),document.querySelector("#world").append(cn.domElement),await document.fonts.load("700 20px Sylhet","সিলেট").catch(()=>{}),Bt=e6(),k0=i6(St,Dt),Yc=mn("./dawn.webp"),cn.shadowMap.type=sa,St.add(wn,wn.target,wo),St.fog=da,wn.castShadow=!0,wn.shadow.mapSize.setScalar(ye.quality==="High"?2048:1536),wn.shadow.bias=-24e-5,wn.shadow.radius=2,wn.shadow.normalBias=.04,Object.assign(wn.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:.5,far:145}),Ho=new Ue(new Tr(470,48,24),new Ti({side:pn,uniforms:{horizon:{value:da.color},upper:{value:new Re(16777215)},skyMap:{value:Yc}},vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform sampler2D skyMap;uniform vec3 horizon,upper;void main(){

 vec3 n=normalize(p);
 float u=atan(n.x,-n.z)/3.14159265+.567;
 vec2 st=vec2(1.-abs(mod(u,2.)-1.),clamp(.119+asin(n.y)*.83,.008,.99));
 vec3 c=texture2D(skyMap,st).rgb*upper;
 c=mix(horizon,c,smoothstep(-.06,.112,n.y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})),St.add(Ho);const s=Array.from({length:3600},()=>_n()*36-18);pa=new Jd(new gt().setAttribute("position",new He(s,3)),new Tu({color:14939391,size:.075,transparent:!0,opacity:.7})),St.add(pa),u_(),h_(),U0=d6(St),B0=c6(St,An),O0=K5(St,Bt.stone.map),await Promise.all([c_(),Hf()])}const ed=new Re;let td="",nd=0,V0=1;function id(i){V0=i,Jc=""}function W0(i,e,t,n,s,r=!1,a=1/60,o=!1){if(Ta)return x6(i,An,e,t,s,o);tr+=a,B0(i,a,tr);const l=i.mode==="drive"?i.d:i.pd;U0(i,l,tr),O0(l,i.time,tr,i);const c=ye.quality==="Low"?145:ye.quality==="Medium"?260:405;for(const{start:O,end:Y,parts:D}of Vu)for(const V of D){const ee=V instanceof Ue&&V.material===Bt.understory?ye.quality==="Low"?55:120:c;V.visible=O<l+ee&&Y>l-ee}const u=ye.quality,h=[innerWidth,innerHeight,u].join();Jc!==h&&(Jc=h,Dt.aspect=innerWidth/innerHeight,Dt.fov=Dt.aspect<1?62:54,Dt.updateProjectionMatrix(),cn.setPixelRatio(V0*Math.min(devicePixelRatio,u==="High"?1.7:u==="Low"?.7:1)),cn.setSize(innerWidth,innerHeight),cn.shadowMap.enabled=u!=="Low");const f=o?23:Dt.aspect<1?62:54;Dt.fov!==f&&(Dt.fov=f,Dt.updateProjectionMatrix());const d=Cn(i),_=Ko(i.time),M=_<.45,p=u+d+Math.floor(i.time*2);if(td!==p){td=p;const O=Math.min(1,4*_*(1-_)),Y=(D,V,ee,ae)=>{D.set(V).lerp(ed.set(ee),_),d||D.lerp(ed.set(ae),O*.73)};Y(da.color,d?2503753:3688035,d?8492697:16768945,16756081),Y(Bt.canopy.color,3951978,d?11781057:16777215,16760202),Bt.understory.color.copy(Bt.canopy.color),da.density=(d?.017:u==="Low"?.013:.007)+md(i)*.022,Y(Ho.material.uniforms.upper.value,1385275,d?6654112:16775666,16745550),Bt.asphalt.roughness=d?.37:.76,Bt.asphalt.envMapIntensity=d?.91:.37,Y(wn.color,10008051,16765338,16748870),wn.intensity=.12+_*(d?.37:3.24),wo.color.set(13229822),wo.groundColor.set(7956563),wo.intensity=.46+_*.97}F0(l,i.time,tr,da.color,i),pa.visible=d,pi.visible=i.tent,wn.target.position.set(i.mode==="drive"?i.x:i.px,qe(l),-l),wn.position.copy(wn.target.position).add(Qf.set(42*Math.cos((i.time-360)*Math.PI/720),17+_*21,-45));const g=i.a,x=Math.sin(g),y=Math.cos(g),S=qe(i.d)+.07,{root:A,body:E,wheels:m,brakes:v}=G0(ye.vehicle,i,l,tr,ye.quality==="Low",ye);A.position.set(i.x,S,-i.d),A.rotation.y=-g;const w=Math.atan((qe(i.d+1)-qe(i.d-1))/2),b=Math.abs(i.x-re(i.d))>4.6&&!ye.motion?Math.sin(i.distance*1.15)*(ye.vehicle===1?.011:.017):0,R=r||ye.motion?1:-Math.expm1(-a*10);E.position.y+=(b-E.position.y)*R,E.rotation.x+=(w*y+(s&&i.v>1?-.035:0)-E.rotation.x)*R,E.rotation.z+=(-x*w+i.steer*i.v*.001-E.rotation.z)*R,m.forEach((O,Y)=>{const D=i.d-x*O.position.x-y*O.position.z;O.position.y=qe(D)+(O.userData.radius??.457)+.06-S+b*(Y%2?1:-1),O.rotation.order="YXZ",O.rotation.y=O.position.z>0?0:-i.steer*.42,O.rotation.x-=i.v*a/(O.userData.radius??.46)}),v.forEach(O=>O.material.emissive.set(s?16721920:10356736)),Kc.forEach(O=>O.intensity=i.lights||M?180:0),z0.forEach(O=>(O.visible=e!==1,O.rotation.z=d?.85+.8*Math.sin(nd*.13):0));const P=i.mode==="drive",I=(P?i.a:i.pa)+t+(P&&e===0&&!ye.motion?.285*Math.max(0,1-i.distance/26)**2:0),U=Math.sin(I),z=-Math.cos(I);E.visible=!P||e===0||e===1&&Math.abs(t)<.65,m.forEach(O=>O.visible=E.visible);const G=i.mode+(P?e:"");if(!P||e===0){const O=i.mode==="sit"?[An[3],An[7],An[8]].find(V=>Math.hypot(V.x-i.px,V.d-i.pd)<4):void 0,Y=O?{...i,px:O.x,pd:O.d}:i,D=r_.update(Y,I,n,i.mode==="boat"?9.4:P?8.3+Math.max(0,1-Dt.aspect)*5:4.1,a,r||Jf!==G||ye.motion);Dt.position.set(D.x,D.y,-D.d),i.mode==="boat"&&Math.abs(i.pd-3350)<80&&(Dt.position.y=Math.min(Dt.position.y,7.94)),i.mode==="boat"&&Math.abs(D.d-22)<4&&(Dt.position.y=Math.min(Dt.position.y,2.6)),jl.set(P?i.x:Y.px,D.aimY+(P?.88:0),P?-i.d:-Y.pd)}else{const O=e===1?1.31:.36;Dt.position.set(i.x+x*O,S+(e===1?1.798+w*y*O:1.89),-i.d-y*O),jl.copy(Dt.position).add(Qf.set(U,n-.06+w*y,z))}if(Jf=G,Dt.lookAt(jl),Ho.position.copy(Dt.position),pa.position.copy(Dt.position),pa.position.y-=nd++*.36%12,k0(d,M),cn.render(St,Dt),P&&e===2){Jr.position.copy(Dt.position),Jr.rotation.set(0,Math.PI-i.a,0);const O=innerWidth,Y=innerHeight;Jr.aspect=.22*O/(.089*Y),Jr.updateProjectionMatrix(),cn.setScissorTest(!0),cn.setScissor(.39*O,.746*Y,.22*O,.089*Y),cn.setViewport(.39*O,.746*Y,.22*O,.089*Y),cn.render(St,Jr),cn.setScissorTest(!1),cn.setViewport(0,0,O,Y)}}const $c=()=>Ta?Ps:cn.domElement,X0=new Promise((i,e)=>{const t=indexedDB.open("mile-monsoon",1);t.onupgradeneeded=()=>t.result.createObjectStore("trips"),t.onsuccess=()=>i(t.result),t.onerror=()=>e(t.error)});async function jc(i=!1){const e=await X0;for(const t of i?["backup"]:["current","backup"]){const n=await new Promise((s,r)=>{const a=e.transaction("trips").objectStore("trips").get(t);a.onsuccess=()=>s(a.result),a.onerror=r});if(n)try{return nu(n)}catch{}}}async function ma(i){const e=JSON.stringify(i),t=await X0;return new Promise((n,s)=>{const r=t.transaction("trips","readwrite"),a=r.objectStore("trips");if(r.oncomplete=()=>n(),r.onabort=()=>s(r.error),!i){a.clear();return}const o=a.get("current");o.onsuccess=()=>{if(o.result)try{nu(o.result),a.put(o.result,"backup")}catch{}a.put(e,"current")}})}const pr=()=>xi[ye.vehicle][1];let Hi=!1,Qc,mr=0,gr=0,_r=!1,T,vr=!1,ki=!1,vs=0,Qt=0,Gn=0,na=0,ar=0,sd=0,fs=!1,d_=0;const Rn=new Set,at=i=>T.flags.includes(i),q0=[["plan","Check the map with Pial"],["stock","Buy water from Nazma Parvin"],["tea","Sip tea at the viewpoint"],["parcel","Carry Najmush Sakib’s parcel to Rana Shanto"],["ridge","Park and get out at Jaintapur Bazar"],["charge","Charge at Afran Sheikh Sujan’s workshop"],["river","Sit for tea at Jaflong"],["bridge","Visit Keane Bridge by the Surma"],["leaves","Pick fresh tea at Malnicherra"],["piyain","Watch the boats at Jaflong"],["seven","Sip seven-layer tea"],["satkora","Taste satkora curry at the bazar"],["sleep","Pitch camp and sleep"],...Ai.map(i=>[i.flag,i.name+" · "+i.action])],p_=["Pial","Nazma Parvin","Anila","Viewpoint bench","Najmush Sakib","Rana Shanto","Afran Sheikh Sujan","Jaflong bench","Bichanakandi Camp",...ku.map(i=>i.label.split(" · ")[0])],Tn=(i,e)=>Math.hypot(T.px-i,T.pd-e),Wu=()=>String(Math.floor(T.time/60)).padStart(2,"0")+":"+String(Math.floor(T.time%60)).padStart(2,"0"),Vn=()=>T.mode==="drive"?T.d:T.pd,ds=()=>Mt.reduce((i,e,t)=>Math.abs(Vn()-e)<Math.abs(Vn()-Mt[i])?t:i,0);function Xu(){ma(T).catch(()=>Xe("Local save failed · export before leaving"))}function ut(i){if(!at(i)){T.flags.push(i);const e=q0.find(t=>t[0]===i);e&&Xe("Diary stamp · "+e[1])}}function qu(){let i=3.8,e=-1;return An.forEach((t,n)=>{const s=Tn(t.x,t.d);s<i&&(i=s,e=n)}),Tn(T.x,T.d)<Math.min(i,3.2)?-2:e}function or(i,e){const t=Math.atan2(i-T.px,e-T.pd)-T.pa-Qt;return"↑↗→↘↓↙←↖"[(Math.round(t*4/Math.PI)%8+8)%8]+" "+Math.ceil(Tn(i,e))+" m"}function m_(){if(T.mode==="boat"){if(at("birdHunt")&&!at("kingfisher")&&Math.abs(T.pd-3350)<80)return"Kingfisher "+or(Gi.x,Gi.d);if(at("islandHunt")&&!at("islet")&&Math.abs(T.pd-2500)<80)return"White island "+or(dn.x,dn.d)}if(Pa(T)&&Math.hypot(T.x-ct(770),T.d-770)<42)return"Fallen tree · Explore to clear";if(T.gps>=0&&T.mode==="drive")return Ju();if(T.mode==="drive"&&Math.abs(T.d-Mt[ds()])<25&&ds()>5)return"Explore · "+ti[ds()];if(T.mode==="boat"){const e={0:"Surma",1470:"Piyain",2500:"Dhalai",3350:"Ratargul",5250:"Lalakhal",6350:"Hakaluki"}[bi(T.pd)];if(Zo(T))return e+(Math.abs(T.boatSpeed)>.85?" · Stop to go ashore":" · At the bank");const t=dp(T);return e+" · Road bank "+or(t.x,t.d)}if(T.mode==="walk"&&Je(T.pd)){const e=Bs(T);if(ru(T))return"Blue boat · Board here";const t=qu();if(Tn(e.shore,e.d)<35&&(t<0||An[t].d===2500||An[t].d===3350))return"Blue boat "+or(e.shore,e.d)}if(T.mode==="sit"&&T.camp&&Math.abs(T.pd-T.camp)<5&&T.px>re(T.camp))return"At camp · E to stand up";if(T.mode==="drive"&&!T.fuel)return"Out of fuel · Pause → Recover";if(iu(T))return"Road ends · Stop to turn around";if(T.mode==="drive"&&(T.d>=1785||Math.cos(T.a)<0)){const e=Math.cos(T.a)>0,t=e?Mt.findIndex(s=>s>=T.d-14):Mt.reduce((s,r,a)=>r<=T.d+14?a:s,-1);if(t<0)return"Turning point ahead";const n=Math.abs(T.d-Mt[t]);return ti[t]+" · "+(n<=14?e?"Park left":"Park right":Math.round(n)+" m")}if(T.condition<40)return"Condition low · Visit Afran Sheikh Sujan";if(T.free&&T.mode==="drive")return T.d>1745?"Next · Bholaganj Sada Pathor":"Free Drive · Explore Sylhet";if(T.mode==="walk"){const e=An.reduce((t,n)=>Tn(t.x,t.d)<Tn(n.x,n.d)?t:n);return Tn(e.x,e.d)<24?e.label+" · "+Math.round(Tn(e.x,e.d))+" m":pr()+" · "+Math.round(Tn(T.x,T.d))+" m"}if(T.mode==="sit")return"Enjoy the view";if(T.d<30&&!at("plan"))return"Park & exit · Visit Pial on the left";if(T.d>25&&T.d<365&&!at("leaves"))return"Malnicherra Tea · "+Math.round(390-T.d)+" m";if(T.d>475&&T.d<665)return"Left · Hill track   /   Right · Paved";if(T.d>660&&T.d<1e3)return"Jaintapur Bazar ahead · L for low range";if(T.d>1750)return at("sleep")?"Next · Bholaganj Sada Pathor":"Camp on the left · Exit to set up";const i=[1,3,4,5].find(e=>Mt[e]+14>=T.d)??5;return ti[i]+" · "+(Mt[i]>T.d+12?Math.round(Mt[i]-T.d)+" m":i===3&&T.parcel==="active"?"Deliver to Rana Shanto":"Park & explore")}function Yu(i){const e=document.createElement("div");return e.className="portrait",e.style.backgroundPosition=i%4*100/3+"% "+Math.floor(i/4)*100+"%",e}function Vo(){Si.innerHTML='<div class="nav"></div><div class="cluster" id="buttons"></div><div class="meters"></div><div id="cockpit"></div><div class="touch" id="left" style="left:2vw"></div><div class="touch" id="right" style="right:2vw"></div>',T.mode!=="drive"&&Si.querySelector(".meters").before(Yu(at("blazer")?7:6));const i=(t,n,s)=>{const r=te(vi(t),s,"round",et("buttons"));r.title=n,r.setAttribute("aria-label",n)};i("Compass","Explore",xs),i("Map","Map",Dr),i("BookOpen","Diary",Aa),i("Backpack","Inventory",Mr),T.mode==="drive"?i("Camera","Camera",K0):i("Camera","Take photo",wr),i("Pause","Pause",xr);const e=te("",Y0,"prompt",Si);if(e.id="prompt",T.mode==="walk"){const t=te("<span></span>",()=>{},"stick",et("left"));t.setAttribute("aria-label","Walk");const n=r=>{if(!t.hasPointerCapture(r.pointerId))return;const a=t.getBoundingClientRect(),o=(r.clientX-a.x-a.width/2)/(a.width*.34),l=(r.clientY-a.y-a.height/2)/(a.height*.34),c=Math.max(1,Math.hypot(o,l));mr=o/c,gr=-l/c,t.firstChild.style.transform="translate("+mr*a.width*.34+"px,"+-gr*a.height*.34+"px)"};t.onpointerdown=r=>{t.setPointerCapture(r.pointerId),n(r)},t.onpointermove=n,t.onlostpointercapture=()=>{mr=gr=0,t.firstChild.style.transform=""};const s=te("Run",()=>{_r=!_r,s.classList.toggle("held",_r)},"",et("right"));te("↻",()=>{T.pa+=Math.PI},"",et("right")).title="Turn view around"}if(T.mode==="drive"||T.mode==="boat")for(const[t,n]of[["left","ChevronLeft"],["right","ChevronRight"],["back","ArrowDown"],["forward","ArrowUp"]]){const s=te(vi(n),()=>{},"",et(t==="left"||t==="right"?"left":"right"));s.setAttribute("aria-label",t),s.onpointerdown=r=>{s.setPointerCapture(r.pointerId),Rn.add(t),s.classList.add("held")},s.onlostpointercapture=()=>{Rn.delete(t),s.classList.remove("held")}}if(T.mode==="drive"||T.mode==="boat"){const t=te(T.mode==="boat"?"Stop":"P",()=>{},"",et("right"));t.title="Hold to brake",t.onpointerdown=n=>{fs=!1,t.setPointerCapture(n.pointerId),Rn.add("brake")},t.onlostpointercapture=()=>Rn.delete("brake"),T.mode==="drive"&&te(T.low?"4L":"4H",()=>{T.low=!T.low,Vo()},"",et("left")),ye.auto&&T.mode==="drive"&&te(fs?"Stop":"Auto",()=>{fs=!fs,Vo()},"",et("right"))}Ku()}function Ku(){const i=T.mode==="drive",e=Math.round((((i?T.a:T.pa)+Qt)*180/Math.PI+3600)%360),t=["N","NE","E","SE","S","SW","W","NW","N"][Math.round(e/45)],n=Math.round(Math.abs(T.v)*3.6),s=h6(T.v,T.low);Si.querySelector(".nav").innerHTML="<small>Day "+T.day+" · "+Wu()+" &nbsp; "+t+" "+e+"° · "+(Cn(T)?"Rain":md(T)>.35?"Fog":ti[ds()])+"</small><br>"+m_(),Si.querySelector(".meters").innerHTML=T.mode==="boat"?"<b>"+Math.round(Math.abs(T.boatSpeed)*3.6)+"</b><small>km/h · Boat<br>"+pr()+" · "+Math.round(Tn(T.x,T.d))+" m</small>":i?"<b>"+n+"</b><small>km/h · "+s+"<br>"+tu(T.x,T.d,Cn(T))+" · Fuel "+Math.ceil(T.fuel)+"%</small>":"<small>Cash "+T.money+" · "+Math.ceil(T.phone)+"% ☏</small>";const r=qu(),a=et("prompt");a.hidden=!1,a.style.display="flex";const o=T.mode==="boat"?Zo(T)?Math.abs(T.boatSpeed)>.85?"Slow down":"Go ashore":"":ru(T)?"Board boat":i?Math.abs(T.v)<.65?iu(T)?"Turn around":"Exit "+pr():"":T.mode==="sit"?"At the bench":r===-2?"Enter "+pr():r>=0?p_[r]:"";T.mode==="sit"&&T.camp&&Math.abs(T.pd-T.camp)<5&&T.px>re(T.camp)?a.textContent=ye.keys.interact.toUpperCase()+" · Stand up":o?a.textContent=ye.keys.interact.toUpperCase()+"  ·  "+o:a.style.display="none",et("cockpit").classList.toggle("wet",Cn(T));const l=i&&vs===2&&!Ta;if(Si.classList.toggle("inside",l),l){xp(et("cockpit"),T,ye.vehicle,s,Ju());return}et("cockpit").firstChild&&et("cockpit").replaceChildren()}function g_(){ki=!0,Rn.clear(),mr=gr=0,_r=!1,fs=!1,Ur(),Xu()}function Ne(){if(ye.vehicle===7&&!T.free&&!at("cng")){rn("Buy a CNG?",T.money+" credits · Own the Sylhet CNG for this journey. All other vehicles are included. Free Drive includes every vehicle.",()=>{ye.vehicle=0,Wi(),Ne()}),te("Buy CNG · 1,200",()=>{if(!Hn(T,1200))return Xe("Not enough credits");ut("cng"),Ne()},"primary"),te("Use Tamar 4×4",()=>{ye.vehicle=0,Wi(),Ne()});return}cr.innerHTML="",(Math.abs(Vn()-6350)>80||T.mode==="drive")&&(Hi=!1),Si.classList.toggle("binocular",Hi),ki=!1,na=performance.now(),Qc=S0(T),ar=0,Rn.clear(),mr=gr=0,_r=!1,Vo(),Xu()}function rn(i,e="",t=Ne,n="River to Ridge"){g_(),Os(i,t,e,n)}function xr(){rn("Paused","Ziaul Hasan Saikot · "+ti[ds()]+" · Day "+T.day+" · "+Wu());const i=document.createElement("div");i.className="row outfit",i.append(Yu(at("blazer")?7:6)),et("choices").append(i),te(at("blazer")?"Wear mint T-shirt":"Wear pinstripe blazer",()=>{at("blazer")?T.flags=T.flags.filter(e=>e!=="blazer"):ut("blazer"),xr()},"",i),te("Resume",Ne,"primary"),te("Explore & local requests",xs),te("Map & route",Dr),te("Journey diary",Aa),te("Backpack & vehicle",Mr),te("Recover "+pr()+" · "+(T.free||!T.fuel?"Free":Math.min(50,T.money)),()=>{cp(T),Qt=Gn=0,Ne()}),te("Settings",()=>Xo(xr)),te("Save & return to title",async()=>{vr=!1,await ma(T).catch(()=>Xe("Save failed")),Is()})}function Dr(){rn(T.phone?"Route map":"Paper map",`Sylhet, Bangladesh · Fictional route
7.6 km · Surma Ghat to Lawachara · Estimated range `+(T.fuel/26).toFixed(1)+` km
Jaintapur Ridge splits at 510 m. The paved road bends east. The shorter western track turns muddy in rain. Dirt forks at 1.92, 2.78 and 5.58 km. Tap a stop to navigate.`);const i=document.createElement("div");i.className="sylhet",i.textContent=Bu.join("  •  "),et("choices").append(i);const e=document.createElement("canvas");e.id="map",e.width=760,e.height=820,et("choices").append(e);const t=e.getContext("2d"),n=l=>133+l*1.45,s=l=>778-l*(740/Ct);for(const l of[ct,re]){t.beginPath();for(let c=0;c<=Ct;c+=5)t.lineTo(n(l(c)),s(c));t.lineWidth=8,t.strokeStyle=l===re?"#305448":"#b0773d",t.stroke()}if(T.gps>=0){t.beginPath();for(let l=Math.min(Vn(),T.gps);l<=Math.max(Vn(),T.gps);l++)t.lineTo(n(T.job===3&&l>510&&l<1020?ct(l):re(l)),s(l));t.strokeStyle="#eb8424",t.lineWidth=9,t.stroke()}for(const[l,c]of Ra){t.beginPath();for(let u=l;u<=c;u+=2)t.lineTo(n(ct(u)),s(u));t.strokeStyle="#ad7438",t.lineWidth=5,t.stroke()}Mt.forEach((l,c)=>{t.fillStyle="#203c34",t.beginPath(),t.arc(n(re(l)),s(l),10,0,7),t.fill(),t.font="bold 22px sans-serif",t.fillText((at("visit"+c)?"✓ ":"")+ti[c]+"   "+l+" m",318,s(l)+7,423)}),t.fillStyle="#e45111",t.beginPath(),t.arc(n(T.mode==="drive"?T.x:T.px),s(Vn()),14,0,7),t.fill();const r=l=>l.reduce((c,u)=>Math.abs(c-Vn())<Math.abs(u-Vn())?c:u),a=r(pd),o=r([1770,6350]);for(const[l,c,u]of[["F",a,"#006e62"],["C",o,"#a1551a"],["!",T.job<0?-1:T.stage?Xi[T.job].to:Xi[T.job].from,"#bc3225"],["◎",T.gps,"#b83228"]])c<0||(t.fillStyle=u,t.font="bold 28px sans-serif",t.fillText(l,l==="F"?15:l==="C"?44:l==="!"?75:n(re(c))-12,s(c)+9));e.onclick=l=>{const c=(778-(l.clientY-e.getBoundingClientRect().top)*820/e.clientHeight)*Ct/740;Ls(Mt.reduce((u,h)=>Math.abs(u-c)<Math.abs(h-c)?u:h))},te("F · Nearest fuel · "+a+" m",()=>Ls(a)),te("C · Nearest camp · "+o+" m",()=>Ls(o)),te("! · Local requests",Wo),T.gps>=0&&te("Clear GPS",()=>Ls(-1)),te("Back to the valley",Ne,"primary")}function Ls(i){T.gps=i,Ne(),Xe(i<0?"GPS off":"Route set · "+i+" m")}function Ju(){const i=T.gps-Vn();return T.gps<0?"":Math.abs(i)<15?"At marker · Explore":(i>0?"N ↑ ":"S ↓ ")+Math.round(Math.abs(i))+" m · "+(ti[Mt.indexOf(T.gps)]||"Waypoint")}function Wo(){if(rn("Local requests","Day "+T.day+" · "+T.money+` credits
Optional jobs refresh at midnight. Your accepted job travels with you.`,xs),T.job>=0){const i=Xi[T.job],e=T.stage?i.to:i.from,t=document.createElement("p");t.textContent=i.name+" · +"+i.reward+`
`+(T.job===3?"Western mud track":T.job===5?"Take the western fork at 1,920 m":ti[Mt.indexOf(e)]||"Main road")+" · "+e+" m",et("choices").append(t),te(T.stage?i.finish:i.action,()=>{const n=vp(T);Ne(),Xe(n)},"primary"),te("Navigate to "+e+" m",()=>Ls(e)),te("Release job",()=>{T.job=-1,T.stage=0,T.gps=-1,Wo()})}else for(const i of gd(T)){const e=Xi[i],t=at("paid"+T.day+"-"+i);te((t?"✓ ":"")+e.name+" · "+e.from+" m · +"+e.reward,()=>{_p(T,i)&&Wo()}).disabled=t}te("Back to the valley",Ne)}function __(){Ne(),Si.hidden=!0;const i=()=>{Si.hidden=!1,window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",i,!0)};window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",i,!0)}function ia(i){const e=Math.hypot(T.x-re(i),T.d-i)<24;if(rn(i===1770?"Bichanakandi camp":"Hakaluki camp",e?"The clearing is 10 m east of the road. Unpack the boot, set out a chair and cook on the stove.":"Bring your vehicle within 24 m of camp.",xs),!!e){if(T.mode==="drive"&&Math.abs(T.v)>.65){te("Stop before opening the boot",Ne);return}if(i===6350&&!at("haorPermit")){te("Unlock lakeside camp · 250",()=>{if(!Hn(T,T.free?0:250))return Xe("Not enough credits");ut("haorPermit"),ia(i)});return}if(!T.camp){te("Open boot",()=>{T.camp=i,ia(i)},"primary");return}if(T.camp!==i){te("Locate your camp",()=>Ls(T.camp));return}for(const[t,n]of[["pitched","Pitch tent"],["chair","Unfold chair"],["stove","Set out stove"]])at(t)||te(n+(t==="stove"&&!at("boughtStove")&&!T.free?" · Buy for 120":""),()=>{if(t==="stove"&&!at("boughtStove")){if(!Hn(T,T.free?0:120))return Xe("Not enough credits");ut("boughtStove")}ut(t),ia(i)});at("stove")&&!at("fire")&&te("Light stove",()=>{ut("fire"),ia(i)}),at("fire")&&(te("Boil tea",()=>{T.water=100,ut("brew"),Ne(),Xe("Tea ready · Water restored")}),te("Cook khichuri · 35",()=>{if(!Hn(T,35))return Xe("Not enough credits");T.food=100,ut("khichuri"),Ne()})),at("chair")&&T.mode!=="sit"&&te("Sit by the stove",()=>{T.px=re(i)+9.76,T.pd=i-2.68,T.mode="sit",T.pa=-Math.PI/2,Qt=0,Ne()}),at("pitched")&&te("Sleep until dawn",()=>{const t=Cn(T),n=()=>{T.time>=325&&T.day++,T.time=325,T.water=T.food=100,T.mode="walk",T.px=re(i)+7,T.pd=i,ut("sleep"),Ne()};if(!t||!ye.sound)return n();let s=!1;function r(){s||(s=!0,n())}rn("Rain on canvas","Resting until 05:25…",r),Ur(void 0,1/60,!0,!1,.55),te("Wake now",r),window.setTimeout(()=>{var a,o;((o=(a=et("choices"))==null?void 0:a.querySelector("h2"))==null?void 0:o.textContent)==="Rain on canvas"&&r()},4800)}),te("Pack boot",()=>{T.camp=0,T.flags=T.flags.filter(t=>!["chair","pitched","stove","fire"].includes(t)),T.mode==="sit"&&(T.mode="walk"),Ne()}),te("Return to camp",Ne,"primary")}}function lr(){rn("Glovebox",pr()+" · "+Math.round(T.fuel)+"% fuel · "+Math.round(T.phone)+`% phone
`+T.money+" credits · "+(T.charging?"USB connected":"USB idle"),xs),te("GPS & stops",Dr),te(T.charging?"Disconnect phone":"Plug phone into car",()=>{T.charging=!T.charging,lr()}),te("Headlights · "+(T.lights?"On":"Auto"),()=>{T.lights=!T.lights,lr()}),pd.some(i=>Math.hypot(re(i)-T.x,i-T.d)<19)&&te("Fill tank · "+(T.free?"Free":"220"),()=>{if(T.fuel===100)return Xe("Tank full");Hn(T,T.free?0:220)?(T.fuel=100,lr()):Xe("Not enough credits")}),T.mudLevel>0&&te("Wash vehicle · 30",()=>{Hn(T,30)?(T.mudLevel=0,lr()):Xe("Not enough credits")}),te("Backpack & supplies",Mr),te("Close glovebox",Ne,"primary")}function xs(){const i=Vn(),e=Mt[ds()],t=Math.abs(e-i)<33,n=T.mode==="boat";if(rn("Explore",ti[ds()]+" · "+Math.round(i)+" m · "+Wu()+`
`+(Ju()||"Choose your own pace."),Ne,"Sylhet  /  Day "+T.day),te(T.job>=0?Xi[T.job].name+" · "+(T.stage?Xi[T.job].finish:Xi[T.job].action):"Local requests · 3 today",Wo,"primary"),T.mode==="drive"&&te("Glovebox & fuel",lr),t){const r=document.createElement("p");r.textContent={2500:"Walk onto the beach for a picnic, or row north to the stone island.",3350:"Board the blue boat and follow the bird call into the trees.",4300:"Walk into the estate to gather, roll and steep tea.",5250:"Visit the café 11 m east of the sign or row from 17:15 to 19:00.",6350:"Look west through binoculars on foot. Photograph sunrise between 05:00 and 06:30."}[e]||"",r.textContent&&et("choices").append(r)}T.mode==="sit"&&te("Stand up",()=>{T.mode="walk",Ne()}),!n&&t&&(e===1770||e===6350)&&te("Boot & camping",()=>ia(e)),!n&&Pa(T)&&Math.hypot(T.x-ct(770),T.d-770)<26&&te("Move fallen branch",()=>{ut("clear"+T.day),Ne()});const s=(r,a,o=()=>{})=>{at(r)||te(a,()=>{o(),ut(r),T.notes.push("Day "+T.day+" · "+a),Ne(),Xe("Journal updated")})};if(n&&Math.abs(i-3350)<80&&(Tn(Gi.x,Gi.d)<8?s("kingfisher","Spot the kingfisher"):te("Find the hidden bird · "+or(Gi.x,Gi.d),()=>{ut("birdHunt"),Ne()})),n&&Math.abs(i-2500)<80&&(Tn(dn.x,dn.d)<13?s("islet","Reach the white stone island"):te("Rocky island · "+or(dn.x,dn.d),()=>{ut("islandHunt"),Ne()})),!n&&t&&e===2500&&T.mode==="walk"&&T.px<re(i)-8&&s("picnic","Picnic by the Dhalai",()=>{T.food=100}),t&&e===4300&&T.mode==="walk"&&(at("harvest")?at("rolled")?s("ownTea","Steep your own tea",()=>{T.water=100}):s("rolled","Roll and dry leaves"):s("harvest","Gather tea leaves")),Math.abs(i-5250)<80&&(n&&T.time>=1035&&T.time<=1140&&s("sunset","Sunset cruise on the Sari"),!n&&T.mode==="walk"&&Math.hypot(T.px-re(5250)-11,i-5250)<6&&te("River café · Lemon tea · 45",()=>{if(!Hn(T,45))return Xe("Not enough credits");ut("lemon"),T.water=100,Ne()})),Math.abs(i-6350)<80&&T.mode!=="drive"&&(te(Hi?"Lower binoculars":"Raise binoculars",()=>{Hi=!Hi,Ne()}),Hi&&T.time>300&&T.time<1120&&te("Identify the white birds",()=>{rn("Field guide","Look for long necks and white plumage above the nets.",xs),te("Little egret",()=>{ut("egret"),Hi=!1,Ne(),Xe("Little egret · Added to passport")}),te("Kingfisher",()=>Xe("Look for a larger white wader"))}),T.time>=300&&T.time<=390&&te("Photograph sunrise",wr)),T.mode==="walk")for(const r of[570,2210,3870,7040])Tn(re(r)+12,r)<5&&s("lookout"+r,"Discover viewpoint · "+r+" m");te("Map & GPS",Dr),te("Travel journal",Aa),te("Hide HUD · tap or press a key to restore",__),te("Back to the valley",Ne)}function Aa(){rn("Travel journal","Day "+T.day+"   /   "+(T.distance/1e3).toFixed(2)+" km   /   "+T.flags.filter(r=>r.startsWith("visit")).length+" of "+Mt.length+" stamps",Ne,"Ziaul Hasan Saikot");const i=document.createElement("div");i.className="passport";for(const[r,a]of ti.entries()){const o=te("",()=>Ls(Mt[r]),"stamp",i);o.innerHTML="<small>"+(at("visit"+r)?"✓ VISITED":"○ "+(Mt[r]/1e3).toFixed(2)+" KM")+"</small><strong>"+a+'</strong><span class="sylhet">'+Bu[r]+"</span>",o.classList.toggle("visited",at("visit"+r)),o.style.backgroundPosition="center,"+r*19%100+"% "+(15+r*7%80)+"%"}et("choices").append(i);const e=document.createElement("p"),t=[["seven","Seven-layer tea"],["satkora","Satkora curry"],["khichuri","Khichuri"],["lemon","Lemon tea"],["ownTea","Estate tea"]];e.textContent="Tastes of Sylhet · "+(t.filter(([r])=>at(r)).map(([,r])=>r).join(" • ")||"Try the local tea")+`
`+T.flags.filter(r=>r.startsWith("paid")).length+" requests · "+T.flags.filter(r=>r.startsWith("track")).length+" tracks · "+T.flags.filter(r=>r.startsWith("lookout")).length+" viewpoints"+(at("egret")?" · Little egret":"")+(at("sunrise")?" · Dawn at the haor":""),et("choices").append(e);const n=document.createElement("div");n.className="album";for(const r of T.photos){const a=document.createElement("img");a.src=r,a.alt="Trip photo",n.append(a)}et("choices").append(n);const s=document.createElement("p");if(s.textContent=T.notes.slice(-16).reverse().join(`
`),et("choices").append(s),te("Optional stamps & past entries",()=>rn("Field notes",q0.map(([r,a])=>(at(r)?"✓ ":"○ ")+a).join(`
`)+`
`+T.notes.join(`
`),Aa)),T.phone>=1){const r=document.createElement("textarea");r.placeholder="Write a memory…",r.maxLength=250,et("choices").append(r),te("Add entry",()=>{r.value.trim()&&(T.notes.push("Day "+T.day+" · "+r.value.trim()),T.phone--,Aa())},"primary")}te("Take a photo",wr)}function wr(){if(T.phone<2)return Xe("Charge your phone first");T.phone-=2,ut("photo"),Math.abs(Vn()-6350)<80&&T.time>=300&&T.time<=390&&ut("sunrise");const i=document.createElement("canvas");i.width=320,i.height=180,i.getContext("2d").drawImage($c(),0,0,320,180),T.photos=[i.toDataURL("image/jpeg",.76),...T.photos].slice(0,12),Q0($c().toDataURL("image/jpeg",.92),"valley-"+Date.now()+".jpg"),Ne(),Xe("Photo captured")}function Mr(){rn("Backpack",T.bag.length+"/8 slots · "+T.money+` credits
Food `+Math.ceil(T.food)+"% · Water "+Math.ceil(T.water)+"% · Phone "+Math.ceil(T.phone)+`%
Fuel `+Math.ceil(T.fuel)+"% · Condition "+T.condition+"%"),T.bag.forEach((i,e)=>te(i==="Fresh leaves"?"Fresh leaves · for Anila":i==="Parcel"?"Parcel · for Rana Shanto":"Use "+i,()=>{i==="Parcel"||i==="Fresh leaves"||(i==="Seven-layer tea"&&ut("seven"),i==="Satkora curry"&&ut("satkora"),T.bag.splice(e,1),i==="Snack"||i==="Meal"||i==="Satkora curry"?T.food=Math.min(100,T.food+48):T.water=Math.min(100,T.water+44),Mr())})),T.mode==="drive"&&(te(T.charging?"Disconnect phone":"Plug phone into car",()=>{T.charging=!T.charging,Mr()}),te("Headlights · "+(T.lights?"On":"Off"),()=>{T.lights=!T.lights,Mr()})),te("Done",Ne,"primary")}function eu(i){if(i>=9){const r=ku[i-9];rn(r.label.split(" · ")[0],r.story,Ne,"Sylhet · Bangladesh");const a=document.createElement("div");a.className="sylhet",a.textContent=r.label.split(" · ")[1],et("choices").querySelector("h2").after(a),r.d>1770&&(ut("visit"+Mt.indexOf(r.d)),T.free||te("Fuel · 220",()=>{if(T.fuel>=100)return Xe("Tank full");if(!Hn(T,220))return Xe("Not enough credits");T.fuel=100,Ne(),Xe("Tank full")})),at(r.flag)||te(r.action,()=>{if(r.flag==="leaves"&&!Hn(T,0,"Fresh leaves"))return Xe("Free one slot first");T.notes.push(r.label+" — "+r.story.split(".")[0]+"."),ut(r.flag),Ne()},"primary"),te("Local activities",xs),te("Take photo",wr),te("Leave",Ne);return}const e=[0,0,1,1,1,3,3,4,5][i];ut("visit"+e),e===3&&ut("ridge");const t=["Welcome to Sylhet! Follow the Surma north past my shop to see Keane Bridge and Ali Amjad’s clock. Malnicherra is the first tea stop.","Water for the climb? Take a snack too. My brother runs the workshop up at the market.","Try seven-layer tea, a specialty of the Sylhet region. You can also pick a bud and two leaves near the garden sign past the bench. Bring them to me for a free brew.","Sit for a moment and watch the mist roll through the tea.",T.parcel==="delivered"?"Rana Shanto sent his thanks!":T.parcel==="active"?"Rana Shanto has a yellow stall on the left at Jaintapur Bazar.":"Would you take this packet of tea to Rana Shanto at Jaintapur Bazar? He’ll pay you 350.",T.parcel==="delivered"?"The tea smells like home. Stay for lunch?":"Try the local beef curry with satkora. The citrus rind gives it a sharp, fragrant bite.","Leave your phone at the outlet. I’ll take a look at the suspension.","Welcome to Jaflong. Follow the stones south to the Piyain sign, or brew tea and watch the boats from here.",T.tent?"The lantern is lit. Rest as long as you like.":"A level clearing above the river. Your kit includes a tent and a chair."];rn(An[i].label,(T.time>1e3&&![3,7,8].includes(i)?"Evening, traveller! ":"")+t[i],Ne,T.money+" credits · "+T.bag.length+"/8 slots"),Gc[i]>=0&&et("choices").querySelector("h2").before(Yu(Gc[i]));const n=(r,a)=>te(r,a,"primary");function s(r,a){te(r+" · "+a,()=>{if(r==="Fuel"&&T.fuel>=100)return Xe("Tank full");if(!Hn(T,a,r==="Fuel"?void 0:r))return Xe("Check your balance and free slots");r==="Fuel"&&(T.fuel=100),r==="Water"&&ut("stock"),Ne(),Xe(r+" purchased · "+T.money+" left")})}if(i===0&&n("Plan the route",()=>{ut("plan"),Dr()}),(i===1||i===5)&&(i===5&&s("Satkora curry",145),s("Water",30),s(i===1?"Snack":"Meal",i===1?55:115),s("Fuel",220)),i===2&&(T.bag.includes("Fresh leaves")&&n("Brew fresh leaves · Free",()=>{T.bag[T.bag.indexOf("Fresh leaves")]="Tea",Ne(),Xe("Tea brewed · Find the viewpoint bench")}),s("Seven-layer tea",80),s("Tea",40),s("Coffee",65),te("Ask about the ridge",()=>rn("Anila","The old bridge is closed. Keep right at the split for pavement, or follow the gravel straight ahead. Low range helps on wet clay.",()=>eu(2)))),i===4&&T.parcel==="open"&&(n("Accept parcel",()=>{if(!Hn(T,0,"Parcel"))return Xe("Free one slot first");T.parcel="active",Ne()}),te("Decline",()=>{T.parcel="declined",Ne()})),i===5&&T.parcel==="active"&&n("Deliver parcel · +350",()=>{op(T)&&ut("parcel"),eu(5)}),i===6&&(n("Charge phone · Free",()=>{T.phone=100,ut("charge"),Ne()}),te("Repair · 160",()=>{if(T.condition===100)return Xe("Already in good condition");if(!Hn(T,160))return Xe("Not enough credits");T.condition=100,Ne()})),[3,7,8].includes(i)&&(i===8&&(T.free||s("Fuel",220),n(T.tent?"Pack up":"Set up camp",()=>{T.tent=!T.tent,Ne()}),T.tent&&n("Sleep until morning",()=>{T.time>=405&&T.day++,T.time=405,T.food=T.water=100,T.mode="walk",ut("sleep"),Ne(),Xe("Day "+T.day+" · Saved at Bichanakandi Camp")})),i!==8||T.tent))if(T.mode!=="sit")te("Sit down",()=>{T.mode="sit",T.pa=-Math.PI/2,Qt=0,Ne()});else{const r=T.bag.findIndex(a=>["Tea","Coffee","Seven-layer tea"].includes(a));(r>=0||i!==3)&&n(r>=0?"Sip "+T.bag[r]:"Brew & sip camp tea",()=>{r>=0&&(T.bag[r]==="Seven-layer tea"&&ut("seven"),T.bag.splice(r,1)),T.water=100,ut(i===3?"tea":i===7?"river":"brew"),Ne()}),te("Take photo",wr),te("Stand up",()=>{T.mode="walk",Ne()})}te("Leave",Ne)}function Y0(){if(T.mode==="sit"&&T.camp&&Math.abs(T.pd-T.camp)<5&&T.px>re(T.camp)){T.mode="walk",Ne();return}if(T.mode==="boat"){if(!pp(T))return Xe(Zo(T)?"Stop first":"Approach the bank beside the road");Qt=Gn=0,Ne(),Xe("Moored · Walk uphill to the road");return}if(fp(T)){fs=!1,vs=Qt=Gn=0,Ne(),Xe(matchMedia("(pointer: coarse)").matches?"Arrows to steer · Stop near the bank":"W/S move · A/D turn · Space to stop · E to land");return}if(T.mode==="drive"){if(Math.abs(T.v)>.65)return Xe("Brake to a stop first");if(lp(T)){fs=!1,Qt=Gn=0,Ne(),Xe(T.d>0?"Return via Hakaluki Haor":"North to Bichanakandi");return}for(const e of[-1,1,0]){const t=T.x+(e?e*1.92*Math.cos(T.a):-2.7*Math.sin(T.a)),n=T.d-(e?e*1.92*Math.sin(T.a):2.7*Math.cos(T.a));if(!ud(t,n,.3))continue;T.px=t,T.pd=n,T.pa=T.a,T.mode="walk",Vf(ye.fx),T.v=0,Qt=Gn=0;const s=ds();Math.abs(T.d-Mt[s])<22&&(ut("visit"+s),s===3&&ut("ridge")),Ne(),Xe(matchMedia("(pointer: coarse)").matches?"Joystick to walk · Drag to look · ↻ to turn":"Drag to orbit · V to face camera · Shift to run");return}return Xe("Move to an open spot")}const i=qu();i===-2?(Vf(ye.fx),T.mode="drive",Qt=Gn=0,Ne()):i>=0?eu(i):Xe("Walk closer to interact")}function K0(){vs=(vs+1)%3,Qt=Gn=0,Ku()}function v_(){const i=s=>({ArrowLeft:"left",ArrowRight:"right",ArrowUp:"forward",ArrowDown:"back"})[s.key]||Object.keys(ye.keys).find(r=>ye.keys[r]===s.key.toLowerCase())||"";window.onkeydown=s=>{var a;if(!vr)return;if(s.key==="Escape"){s.repeat||(ki?(a=et("close"))==null||a.click():xr());return}if(ki||s.repeat)return;if(s.key.toLowerCase()==="j")return xs();if(s.key.toLowerCase()==="g"&&T.mode==="drive")return lr();if(s.key==="Shift"){Rn.add("sprint");return}if(T.mode==="boat"&&s.key.toLowerCase()==="v"){Qt=Qt===0?Math.PI:0;return}if(T.mode!=="drive"&&s.key.toLowerCase()==="v"){T.pa+=Math.PI;return}const r=i(s);r&&(s.preventDefault(),Rn.add(r),r==="interact"&&Y0(),r==="camera"&&(T.mode==="drive"?K0():wr()),r==="map"&&Dr(),r==="low"&&T.mode!=="boat"&&(T.low=!T.low,Vo()),r==="lights"&&T.mode!=="boat"&&(T.lights=!T.lights,Xe(T.lights?"Lights on":"Lights off")))},window.onkeyup=s=>Rn.delete(s.key==="Shift"?"sprint":i(s)),window.onblur=window.onorientationchange=()=>{vr&&!ki&&xr()},document.onvisibilitychange=()=>{document.hidden&&vr&&!ki&&xr()};const e=$c();let t=0,n=0;e.onpointerdown=s=>{t=s.clientX,n=s.clientY,ki||e.setPointerCapture(s.pointerId)},e.onpointermove=s=>{if(ki||!e.hasPointerCapture(s.pointerId))return;const r=(s.clientX-t)*65e-6*ye.sensitivity;T.mode==="drive"||T.mode==="boat"?Qt+=r:T.pa+=r,Gn=Xt(Gn-(s.clientY-n)*.003,-.52,.48),t=s.clientX,n=s.clientY},e.onlostpointercapture=()=>{(T.mode==="drive"||T.mode==="boat")&&(Qt=Gn=0)},e.addEventListener("webglcontextlost",s=>{s.preventDefault(),rn("Graphics interrupted","Your progress was saved. Reload to restore the renderer.",()=>location.reload()),te("Reload",()=>location.reload())},{once:!0})}function J0(){const i=n=>Number(Rn.has(n)),e=(fs&&!Rn.has("back")?1:i("forward"))-i("back"),t=i("right")-i("left");return{throttle:e,turn:t,brake:Rn.has("brake")}}function x_(){const{throttle:i,turn:e,brake:t}=J0();up(T,i,e,t,1/60,ye.vehicle),T.mode==="walk"&&$5(T,e+mr,i+gr,_r||Rn.has("sprint"))}let Zr=[];function Z0(i){if(!vr||(requestAnimationFrame(Z0),ki))return;if(i>na&&Zr.push(i-na),Zr.length===60){Zr.sort((o,l)=>o-l);const a=Zr[56];a>55?id(.72):a<24&&id(1),Zr=[]}const e=Math.max(0,(i-na)/1e3),t=Math.min(e,.15);for(cd(T,e-t),ar+=t,na=i;ar>=1/60;)ar-=1/60,Qc=S0(T),x_();const{throttle:n,brake:s}=J0();W0(Z5(T,Qc,ar*60),vs,Qt,Gn,s||n*T.v<0,!1,t,Hi);const r=Je(Vn());Ur(T.mode==="drive"?{v:T.v,pedal:n,brake:s,low:T.low,fuel:T.fuel>0}:void 0,t,Cn(T),["Mud","Grass","Gravel"].includes(tu(T.x,T.d,Cn(T))),T.mode==="boat"?1:r?Xt(1-((T.mode==="drive"?T.x:T.px)-r.near)/13,0,1):0),(d_++%3===0||vs===2)&&Ku(),i-sd>8e3&&(sd=i,Xu())}async function M_(i){await f_(),Hi=!1,T=i,vs=Qt=Gn=ar=0,vr=!0,v_(),Ne(),W0(T,vs,0,0,!1,!0),requestAnimationFrame(Z0),Xe(matchMedia("(pointer: coarse)").matches?"Hold arrows to move · P to brake · Drag to look":"WASD to move · Space to brake · E to interact · Drag to look")}/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $0=([i,e,t])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(s=>{e[s]!=null&&n.setAttribute(s,String(e[s]))}),t!=null&&t.length&&t.forEach(s=>{const r=$0(s);n.appendChild(r)}),n},S_=(i,e={})=>{const n={...y_,...e};return $0(["svg",n,i])};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=[["path",{d:"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"}],["path",{d:"M8 10h8"}],["path",{d:"M8 18h8"}],["path",{d:"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"}],["path",{d:"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=[["path",{d:"m15 18-6-6 6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M6 12c0-1.7.7-3.2 1.8-4.2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M18 12c0 1.7-.7 3.2-1.8 4.2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B_=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k_=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G_=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],V_={Play:B_,Settings:k_,VolumeX:H_,Volume2:z_,Maximize:U_,Minimize:F_,ArrowRight:E_,Disc3:I_,X:G_,Map:D_,Pause:O_,Camera:R_,Backpack:T_,BookOpen:A_,ChevronLeft:C_,ChevronRight:P_,ArrowUp:w_,ArrowDown:b_,LoaderCircle:N_,Compass:L_},vi=i=>S_(V_[i]).outerHTML,cr=document.querySelector("#menu"),Si=document.querySelector("#hud"),et=i=>document.getElementById(i),ye={vehicle:0,paint:"#40494e",gold:!1,rack:!1,carrier:!1,quality:"Medium",sound:!1,engine:45,fx:55,nature:55,motion:!1,scale:100,sensitivity:100,auto:!1,keys:{forward:"w",back:"s",left:"a",right:"d",interact:"e",camera:"c",map:"m",low:"l",lights:"h",brake:" "}};try{Object.assign(ye,JSON.parse(localStorage.options||"{}"))}catch{}(!Number.isInteger(ye.vehicle)||!xi[ye.vehicle])&&(ye.vehicle=0);function Ur(i,e=0,t=!1,n=!1,s=0){f6(ye.engine,ye.nature,ye.fx,i,e,t,n,s)}function Wi(){try{localStorage.options=JSON.stringify(ye)}catch{}document.documentElement.style.fontSize=ye.scale+"%",P0(ye.sound)}Ur();document.addEventListener("pointerdown",()=>{ye.sound&&P0(!0)});Wi();let rd;function Xe(i){et("toast").textContent=i,clearTimeout(rd),rd=window.setTimeout(()=>et("toast").textContent="",2600)}function te(i,e,t="",n=et("choices")){const s=document.createElement("button");return s.innerHTML=i,s.className=t,s.onclick=e,n.append(s),s}function Os(i,e,t="",n="Mile & Monsoon"){var s;if(cr.querySelector(".home")||(cr.innerHTML=""),(s=cr.querySelector(".shade"))==null||s.remove(),cr.insertAdjacentHTML("beforeend",'<div class="shade"><section class="panel" id="choices"><div class="row"><small>'+n+'</small><button id="close" aria-label="Close" class="round">'+vi("X")+"</button></div><h2>"+i+"</h2></section></div>"),et("close").onclick=e,t){const r=document.createElement("p");r.textContent=t,et("choices").append(r)}}function Xo(i){Os("Settings",i);const e=document.createElement("label");e.textContent="Vehicle";const t=document.createElement("select");t.id="vehicle",xi.forEach(([u],h)=>t.add(new Option(u,String(h)))),t.value=String(ye.vehicle);const n=["./car0.webp","./car1.webp","./car2.webp","./car3.webp","./car4.webp","./car5.webp","./car6.webp","./car7.webp"],s=document.createElement("div");s.className="garage";const r=document.createElement("img"),a=()=>{r.src=n[ye.vehicle],r.alt=xi[ye.vehicle][0]},o=document.createElement("div");o.className="trim";function l(){if(o.hidden=ye.vehicle!==1,o.replaceChildren(),!o.hidden){for(const[u,h]of[["#40494e","Graphite"],["#d9d1c5","Ivory"],["#163c32","Forest"],["#75261e","Garnet"]]){const f=te(ye.paint===u?"✓":"",()=>{ye.paint=u,Wi(),l()},"paint",o);f.style.background=u,f.setAttribute("aria-label",h),f.title=h}for(const[u,h]of[["gold","Bronze rims"],["rack","Roof rack"],["carrier","Camp box"]])te((ye[u]?"✓ ":"")+h,()=>{ye[u]=!ye[u],u==="rack"&&!ye.rack&&(ye.carrier=!1),ye.carrier&&(ye.rack=!0),Wi(),l()},"",o)}}l(),t.onchange=()=>{ye.vehicle=+t.value,l(),Wi(),a()};for(const u of[-1,1])te(vi(u<0?"ChevronLeft":"ChevronRight"),()=>{t.selectedIndex=(ye.vehicle+u+xi.length)%xi.length,t.dispatchEvent(new Event("change"))},"",s).setAttribute("aria-label",u<0?"Previous vehicle":"Next vehicle"),u<0&&s.append(r);a(),e.append(t),et("choices").append(e,s,o);const c={sound:"Sound",engine:"Engine",fx:"Tires, doors & footsteps",nature:"Ambience",quality:"Graphics",motion:"Reduced motion",scale:"Text size",sensitivity:"Camera sensitivity",auto:"Auto throttle"};for(const u in c){const h=ye[u],f=document.createElement("label");f.innerHTML=c[u]+(u==="quality"?"<select><option>Low</option><option>Medium</option><option>High</option></select>":typeof h=="boolean"?'<input type="checkbox">':'<input type="range" min="'+(["scale","sensitivity"].includes(u)?70:0)+'" max="'+(["scale","sensitivity"].includes(u)?150:100)+'">');const d=f.lastChild;d.checked=!!h,d.value=h,d.oninput=()=>{ye[u]=typeof h=="number"?+d.value:typeof h=="boolean"?d.checked:d.value,Wi(),Ur()},et("choices").append(f)}te("Controls",()=>j0(()=>Xo(i))),te("Save management",()=>W_(()=>Xo(i))),te("Done",i,"primary")}function j0(i){Os("Controls",i,"Tap a binding and press a new key. Arrow keys also work. Esc pauses. Drag to look around.");for(const[e,t]of Object.entries(ye.keys)){const n=te(e.toUpperCase()+" · "+(t===" "?"Space":t),()=>{n.textContent="Press a key…",n.onkeydown=s=>{s.preventDefault(),s.stopPropagation();const r=s.key.toLowerCase();r.length===1&&!Object.values(ye.keys).includes(r)&&(ye.keys[e]=r,Wi()),j0(i)}})}}function Q0(i,e){const t=document.createElement("a");t.href=i,t.download=e,t.click()}async function W_(i){Os("Local saves",i,"Importing, restoring or resetting ends your current session.");const e=await jc().catch(()=>{});e&&te("Export journey",()=>Q0("data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(e)),"journey.json")),te("Import journey",()=>{const t=document.createElement("input");t.type="file",t.accept=".json",t.onchange=async()=>{try{const n=nu(await t.files[0].text());confirm("Replace current journey?")&&(await ma(n),location.reload())}catch{Xe("Cannot load this save")}},t.click()}),te("Restore previous save",async()=>{const t=await jc(!0);if(!t)return Xe("No backup yet");confirm("Restore previous save?")&&(await ma(t),location.reload())}),te("Reset journey",async()=>{confirm("Delete journey and backup?")&&(await ma(),location.reload())})}async function Is(){Si.innerHTML="",Ur();const i=await jc().catch(()=>{});cr.innerHTML=`<main class="home"><div class="hero">
 <svg class="badge" viewBox="0 0 120 44" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.6"><path d="M1 39h16L44 9l13 14L76 4l29 35h14M34 21l10-3 6 5 5-2M40 40L63 18l7 4 6-7 8 6 6 1M22 42h78M64 39l11-12 11 12"/><circle cx="32" cy="10" r="6" fill="currentColor" stroke="none"/></svg>
 <h1><div>Mile <span>&amp;</span></div><div>Monsoon</div></h1>
 <div class="sub">THE OVERLAND DIARIES</div><div class="actions" id="actions"></div></div>
 <div class="tools" id="tools"></div><div class="foot">V 1.0 <i></i> SYLHET &nbsp; / &nbsp; BANGLADESH</div>
 <div class="location"><div><strong>Sylhet · সুরমা নদী</strong>24°53′ N &nbsp; 91°52′ E</div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor"><circle cx="30" cy="32" r="21" stroke-dasharray="1 3"/><circle cx="30" cy="32" r="18"/><path d="M30 9l4 20 18 3-18 3-4 20-4-20-18-3 18-3Z"/><path fill="currentColor" d="M30 9l4 20-4 3-4-3Z"/><text x="30" y="7" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">N</text></svg></div></main>`;const e=(r,a,o,l=!1)=>te(vi(r)+a+(l?vi("ArrowRight"):""),o,l?"primary":"",et("actions"));i&&e("Play","Continue",()=>ad(i),!0);function t(r){const a=()=>ad(_o(r));if(!i)return a();Os("Start fresh?",Is,"Your current save will be replaced."),te("Start trip",a,"primary")}e(i?"BookOpen":"Play","New Journey",()=>t(!1),!i),e("Disc3","Free Drive",()=>t(!0)),e("Settings","Settings",()=>Xo(Is));const n=te(vi(ye.sound?"Volume2":"VolumeX"),()=>{ye.sound=!ye.sound,Wi(),n.innerHTML=vi(ye.sound?"Volume2":"VolumeX"),n.title=ye.sound?"Mute":"Enable sound"},"",et("tools"));n.title=ye.sound?"Mute":"Enable sound";const s=te(vi(document.fullscreenElement?"Minimize":"Maximize"),async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Xe("Fullscreen unavailable")}},"",et("tools"));s.title="Toggle fullscreen"}document.onfullscreenchange=()=>{et("tools")&&(et("tools").lastElementChild.innerHTML=vi(document.fullscreenElement?"Minimize":"Maximize"))};async function ad(i){Os("Loading valley…",Is);try{await M_(i)}catch(e){console.error(e),Os("Unable to start",Is,String(e)),te("Back",Is)}}"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(()=>Xe("Offline cache unavailable"));Is();
